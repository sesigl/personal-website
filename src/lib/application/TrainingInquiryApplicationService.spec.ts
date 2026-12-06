import { beforeEach, describe, expect, it } from 'vitest';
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

  const validInput: SubmitInquiryInput = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    organization: 'Analytical Engines GmbH',
    audience: 'company',
    format: 'team-workshop',
    message: 'We are a team of twelve engineers and want to learn agentic coding.',
    locale: 'en',
  };

  beforeEach(() => {
    fakeNotifier = new InquiryFakeNotifier();
    repository = new PostgresTrainingInquiryRepository(getDb());
    service = new TrainingInquiryApplicationService(repository, fakeNotifier, 3);
  });

  describe('Submitting an inquiry', () => {
    it('should store the inquiry and notify the site owner', async () => {
      const { id } = await service.submitInquiry(validInput);

      const stored = await repository.findById(id);
      expect(stored).not.toBeNull();
      expect(stored!.name).toBe('Ada Lovelace');
      expect(stored!.email).toBe('ada@example.com');
      expect(stored!.organization).toBe('Analytical Engines GmbH');
      expect(stored!.audience).toBe('company');
      expect(stored!.format).toBe('team-workshop');
      expect(stored!.message).toBe(validInput.message);
      expect(stored!.locale).toBe('en');
      expect(stored!.isNotified()).toBe(true);

      const notified = fakeNotifier.getNotifiedInquiries();
      expect(notified).toHaveLength(1);
      expect(notified[0].id).toBe(id);
    });

    it('should trim input and store the email in lower case', async () => {
      const { id } = await service.submitInquiry({
        ...validInput,
        name: '  Ada Lovelace  ',
        email: '  Ada@Example.COM ',
        organization: '   ',
      });

      const stored = await repository.findById(id);
      expect(stored!.name).toBe('Ada Lovelace');
      expect(stored!.email).toBe('ada@example.com');
      expect(stored!.organization).toBeNull();
    });

    it('should keep the inquiry when the notification fails', async () => {
      fakeNotifier.setShouldFail(true);

      const { id } = await service.submitInquiry(validInput);

      const stored = await repository.findById(id);
      expect(stored).not.toBeNull();
      expect(stored!.isNotified()).toBe(false);
    });
  });

  describe('Rejecting invalid inquiries', () => {
    it.each([
      ['an empty name', { name: '   ' }],
      ['an invalid email', { email: 'not-an-email' }],
      ['an email with a line break', { email: 'ada@example.com\nbcc: someone@example.com' }],
      ['a message that is too short', { message: 'Hi' }],
      ['a message that is too long', { message: 'a'.repeat(5001) }],
      ['an unknown audience', { audience: 'robot' }],
      ['an unknown format', { format: 'free-lunch' }],
      ['an unknown locale', { locale: 'fr' }],
    ])('should reject %s', async (_label, override) => {
      await expect(
        service.submitInquiry({ ...validInput, ...override } as SubmitInquiryInput),
      ).rejects.toThrow(InvalidTrainingInquiryError);

      expect(await repository.countCreatedSince(new Date(0))).toBe(0);
      expect(fakeNotifier.getNotifiedInquiries()).toHaveLength(0);
    });
  });

  describe('Protecting the inbox', () => {
    it('should reject new inquiries once the hourly limit is reached', async () => {
      await service.submitInquiry(validInput);
      await service.submitInquiry(validInput);
      await service.submitInquiry(validInput);

      await expect(service.submitInquiry(validInput)).rejects.toThrow(TooManyInquiriesError);

      expect(await repository.countCreatedSince(new Date(0))).toBe(3);
      expect(fakeNotifier.getNotifiedInquiries()).toHaveLength(3);
    });
  });
});
