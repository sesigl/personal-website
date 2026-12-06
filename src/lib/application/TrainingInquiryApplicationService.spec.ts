import { beforeEach, describe, expect, it } from 'vitest';
import { asc } from 'drizzle-orm';
import TrainingInquiryApplicationService, { type SubmitInquiryInput } from './TrainingInquiryApplicationService';
import PostgresTrainingInquiryRepository from '../infrastructure/inquiry/PostgresTrainingInquiryRepository';
import InquiryFakeNotifier from '../../test/fake/inquiryNotifier/InquiryFakeNotifier';
import { InvalidTrainingInquiryError, TooManyInquiriesError } from '../domain/inquiry/TrainingInquiry';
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

  beforeEach(() => {
    fakeNotifier = new InquiryFakeNotifier();
    repository = new PostgresTrainingInquiryRepository(getDb());
    service = new TrainingInquiryApplicationService(repository, fakeNotifier, {
      maxNotificationsPerHour: NOTIFICATIONS_PER_HOUR,
      maxInquiriesPerHour: STORED_PER_HOUR,
    });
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
    it('should keep the inquiry when the notification fails', async () => {
      fakeNotifier.setShouldFail(true);

      const { id } = await service.submitInquiry(validInput);

      const [stored] = await storedInquiries();
      expect(stored.id).toBe(id);
      expect(stored.notifiedAt).toBeNull();
    });

    it('should deliver a missed inquiry together with the next notification', async () => {
      fakeNotifier.setShouldFail(true);
      const missed = await service.submitInquiry({ ...validInput, name: 'Missed Inquiry' });
      fakeNotifier.setShouldFail(false);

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
      ['an unknown audience', { audience: 'robot' }],
      ['an unknown format', { format: 'free-lunch' }],
      ['an unknown locale', { locale: 'fr' }],
    ])('should reject %s', async (_label, override) => {
      await expect(
        service.submitInquiry({ ...validInput, ...override } as SubmitInquiryInput),
      ).rejects.toThrow(InvalidTrainingInquiryError);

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

    it('should store inquiries above the notification limit without sending more emails', async () => {
      for (let i = 0; i < NOTIFICATIONS_PER_HOUR + 2; i++) {
        await service.submitInquiry(validInput);
      }

      expect(await storedInquiries()).toHaveLength(NOTIFICATIONS_PER_HOUR + 2);
      expect(fakeNotifier.getNotifications()).toHaveLength(NOTIFICATIONS_PER_HOUR);
    });

    it('should not send more emails than the limit when inquiries arrive at the same time', async () => {
      await Promise.all(
        Array.from({ length: STORED_PER_HOUR }, () => service.submitInquiry(validInput)),
      );

      expect(fakeNotifier.getNotifications().length).toBeLessThanOrEqual(NOTIFICATIONS_PER_HOUR);
    });

    it('should reject new inquiries once the hourly storage limit is reached', async () => {
      for (let i = 0; i < STORED_PER_HOUR; i++) {
        await service.submitInquiry(validInput);
      }

      await expect(service.submitInquiry(validInput)).rejects.toThrow(TooManyInquiriesError);

      expect(await storedInquiries()).toHaveLength(STORED_PER_HOUR);
    });
  });
});
