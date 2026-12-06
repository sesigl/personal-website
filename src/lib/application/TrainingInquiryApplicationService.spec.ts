import { beforeEach, describe, expect, it } from 'vitest';
import { asc } from 'drizzle-orm';
import TrainingInquiryApplicationService, { type SubmitInquiryInput } from './TrainingInquiryApplicationService';
import PostgresTrainingInquiryRepository from '../infrastructure/inquiry/PostgresTrainingInquiryRepository';
import InquiryFakeNotifier from '../../test/fake/inquiryNotifier/InquiryFakeNotifier';
import {
  InquiryNotDeliveredError,
  InvalidTrainingInquiryError,
  TooManyInquiriesError,
} from '../domain/inquiry/TrainingInquiry';
import { setupTestDatabase } from '../../test/testDatabase';
import { trainingInquiriesTable } from '../../test/setup/testTables';

describe('TrainingInquiryApplicationService', () => {
  let service: TrainingInquiryApplicationService;
  let fakeNotifier: InquiryFakeNotifier;
  let repository: PostgresTrainingInquiryRepository;

  const { getDb } = setupTestDatabase(trainingInquiriesTable);

  const NOTIFICATIONS_PER_HOUR = 3;
  const STORED_PER_HOUR = 6;

  const validInput: SubmitInquiryInput = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    organization: 'Analytical Engines GmbH',
    audience: 'company',
    format: 'team-workshop',
    message: 'We are a team of twelve engineers and want to learn agentic coding.',
    locale: 'en',
  };

  const storedInquiries = () =>
    getDb().select().from(trainingInquiriesTable).orderBy(asc(trainingInquiriesTable.createdAt));

  // The service reads the time from this clock, so a test can let time pass.
  let now: Date;
  const letTimePass = (minutes: number) => {
    now = new Date(now.getTime() + minutes * 60 * 1000);
  };

  beforeEach(() => {
    now = new Date('2026-12-06T10:00:00Z');
    fakeNotifier = new InquiryFakeNotifier();
    repository = new PostgresTrainingInquiryRepository(getDb());
    service = new TrainingInquiryApplicationService(
      repository,
      fakeNotifier,
      { maxNotificationsPerHour: NOTIFICATIONS_PER_HOUR, maxInquiriesPerHour: STORED_PER_HOUR },
      () => now,
    );
  });

  describe('Submitting an inquiry', () => {
    it('should store the inquiry and notify the site owner', async () => {
      const { id } = await service.submitInquiry(validInput);

      const [stored] = await storedInquiries();
      expect(stored.id).toBe(id);
      expect(stored.name).toBe('Ada Lovelace');
      expect(stored.email).toBe('ada@example.com');
      expect(stored.organization).toBe('Analytical Engines GmbH');
      expect(stored.audience).toBe('company');
      expect(stored.format).toBe('team-workshop');
      expect(stored.message).toBe(validInput.message);
      expect(stored.locale).toBe('en');
      expect(stored.notifiedAt).not.toBeNull();

      const notifications = fakeNotifier.getNotifications();
      expect(notifications).toHaveLength(1);
      expect(notifications[0].inquiry.id).toBe(id);
      expect(notifications[0].earlierInquiries).toHaveLength(0);
    });

    it('should trim input and store the email in lower case', async () => {
      await service.submitInquiry({
        ...validInput,
        name: '  Ada Lovelace  ',
        email: '  Ada@Example.COM ',
        organization: '   ',
      });

      const [stored] = await storedInquiries();
      expect(stored.name).toBe('Ada Lovelace');
      expect(stored.email).toBe('ada@example.com');
      expect(stored.organization).toBeNull();
    });
  });

  describe('Recovering from a failed notification', () => {
    it('should keep the inquiry and report the failure when the notification fails', async () => {
      fakeNotifier.setShouldFail(true);

      // The visitor must learn that the owner was not reached, so they can write an email.
      await expect(service.submitInquiry(validInput)).rejects.toThrow(InquiryNotDeliveredError);

      const stored = await storedInquiries();
      expect(stored).toHaveLength(1);
      expect(stored[0].name).toBe('Ada Lovelace');
      expect(stored[0].notifiedAt).toBeNull();
    });

    it('should deliver a missed inquiry together with the next notification', async () => {
      fakeNotifier.setShouldFail(true);
      await expect(service.submitInquiry({ ...validInput, name: 'Missed Inquiry' })).rejects.toThrow();
      const [missed] = await storedInquiries();
      fakeNotifier.setShouldFail(false);
      letTimePass(1);

      const next = await service.submitInquiry({ ...validInput, name: 'Next Inquiry' });

      const notifications = fakeNotifier.getNotifications();
      expect(notifications).toHaveLength(1);
      expect(notifications[0].inquiry.id).toBe(next.id);
      expect(notifications[0].earlierInquiries.map((inquiry) => inquiry.id)).toEqual([missed.id]);

      const stored = await storedInquiries();
      expect(stored.every((inquiry) => inquiry.notifiedAt !== null)).toBe(true);
    });

    it('should not repeat an inquiry that was already delivered', async () => {
      await service.submitInquiry(validInput);
      letTimePass(1);
      await service.submitInquiry(validInput);

      const notifications = fakeNotifier.getNotifications();
      expect(notifications).toHaveLength(2);
      expect(notifications[1].earlierInquiries).toHaveLength(0);
    });
  });

  describe('Rejecting invalid inquiries', () => {
    it.each([
      ['an empty name', { name: '   ' }],
      ['an invalid email', { email: 'not-an-email' }],
      ['an email without a top-level domain', { email: 'ada@localhost' }],
      ['an email with a line break', { email: 'ada@example.com\nbcc: someone@example.com' }],
      ['two email addresses', { email: 'ada@example.com,eve@example.com' }],
      ['a message that is too short', { message: 'Hi' }],
      ['a message that is too long', { message: 'a'.repeat(5001) }],
      ['a control character that the database cannot store', { message: 'A message with a \u0000 byte.' }],
      ['a line break in the name', { name: 'Ada\nLovelace' }],
      ['an unknown audience', { audience: 'robot' }],
      ['an unknown format', { format: 'free-lunch' }],
      ['an unknown locale', { locale: 'fr' }],
    ])('should reject %s and name the field', async (_label, override) => {
      const [field] = Object.keys(override);

      const submission = service.submitInquiry({ ...validInput, ...override } as SubmitInquiryInput);

      await expect(submission).rejects.toThrow(InvalidTrainingInquiryError);
      await expect(submission).rejects.toMatchObject({ field });

      expect(await storedInquiries()).toHaveLength(0);
      expect(fakeNotifier.getNotifications()).toHaveLength(0);
    });
  });

  describe('Protecting the inbox and the database', () => {
    it('should drop a submission that fills the honeypot field', async () => {
      const result = await service.submitInquiry({ ...validInput, honeypot: 'https://spam.example' });

      expect(result.id).toBeNull();
      expect(await storedInquiries()).toHaveLength(0);
      expect(fakeNotifier.getNotifications()).toHaveLength(0);
    });

    const submitUpToNotificationLimit = async () => {
      for (let i = 0; i < NOTIFICATIONS_PER_HOUR; i++) {
        await service.submitInquiry(validInput);
        letTimePass(1);
      }
    };

    it('should store an inquiry above the notification limit, send no email and ask the visitor to write', async () => {
      await submitUpToNotificationLimit();

      await expect(service.submitInquiry({ ...validInput, name: 'Above The Limit' })).rejects.toThrow(
        TooManyInquiriesError,
      );

      const stored = await storedInquiries();
      expect(stored).toHaveLength(NOTIFICATIONS_PER_HOUR + 1);
      expect(stored[NOTIFICATIONS_PER_HOUR].name).toBe('Above The Limit');
      expect(stored[NOTIFICATIONS_PER_HOUR].notifiedAt).toBeNull();
      expect(fakeNotifier.getNotifications()).toHaveLength(NOTIFICATIONS_PER_HOUR);
    });

    it('should deliver inquiries above the limit with the first notification after the busy hour', async () => {
      await submitUpToNotificationLimit();
      await expect(service.submitInquiry({ ...validInput, name: 'Above The Limit' })).rejects.toThrow(
        TooManyInquiriesError,
      );
      letTimePass(61);

      await service.submitInquiry({ ...validInput, name: 'An Hour Later' });

      const notifications = fakeNotifier.getNotifications();
      expect(notifications).toHaveLength(NOTIFICATIONS_PER_HOUR + 1);
      const last = notifications[NOTIFICATIONS_PER_HOUR];
      expect(last.inquiry.name).toBe('An Hour Later');
      expect(last.earlierInquiries.map((inquiry) => inquiry.name)).toEqual(['Above The Limit']);
    });

    it('should still notify the owner when many inquiries arrive at the same moment', async () => {
      const submissions = NOTIFICATIONS_PER_HOUR + 3;

      const results = await Promise.allSettled(
        Array.from({ length: submissions }, () => service.submitInquiry(validInput)),
      );

      // A burst must not silence the form: the first inquiries of the burst send their email.
      expect(await storedInquiries()).toHaveLength(submissions);
      expect(fakeNotifier.getNotifications().length).toBeGreaterThanOrEqual(1);
      expect(results.some((result) => result.status === 'fulfilled')).toBe(true);
      expect(results.some((result) => result.status === 'rejected')).toBe(true);
    });

    it('should reject new inquiries once the hourly storage limit is reached', async () => {
      await submitUpToNotificationLimit();
      for (let i = NOTIFICATIONS_PER_HOUR; i < STORED_PER_HOUR; i++) {
        await expect(service.submitInquiry(validInput)).rejects.toThrow(TooManyInquiriesError);
      }
      expect(await storedInquiries()).toHaveLength(STORED_PER_HOUR);

      await expect(service.submitInquiry(validInput)).rejects.toThrow(TooManyInquiriesError);

      expect(await storedInquiries()).toHaveLength(STORED_PER_HOUR);
    });
  });
});
