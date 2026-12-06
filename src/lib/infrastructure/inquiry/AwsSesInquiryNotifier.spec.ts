import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockSend = vi.fn();

vi.mock('@aws-sdk/client-ses', () => {
  class MockSESClient {
    send = mockSend;
  }
  class MockSendEmailCommand {
    constructor(public input: any) { }
  }
  return {
    SESClient: MockSESClient,
    SendEmailCommand: MockSendEmailCommand,
  };
});

import AwsSesInquiryNotifier from './AwsSesInquiryNotifier';
import TrainingInquiry from '../../domain/inquiry/TrainingInquiry';

const RECEIVED_AT = new Date('2026-12-06T10:00:00Z');

describe('AwsSesInquiryNotifier', () => {
  const notifier = new AwsSesInquiryNotifier({
    sourceEmail: 'Sebastian Sigl <newsletter@sebastiansigl.com>',
    recipientEmail: 'support@sebastiansigl.com',
  });

  beforeEach(() => {
    mockSend.mockClear();
    mockSend.mockResolvedValue({});
  });

  it('should send the inquiry to the site owner with the sender as reply-to', async () => {
    const inquiry = TrainingInquiry.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      organization: 'Analytical Engines GmbH',
      audience: 'company',
      format: 'team-workshop',
      message: 'We want to learn agentic coding.',
      locale: 'de',
    }, RECEIVED_AT);

    await notifier.notify(inquiry, []);

    expect(mockSend).toHaveBeenCalledTimes(1);
    const email = mockSend.mock.calls[0][0].input;

    expect(email.Source).toBe('Sebastian Sigl <newsletter@sebastiansigl.com>');
    expect(email.Destination.ToAddresses).toEqual(['support@sebastiansigl.com']);
    expect(email.ReplyToAddresses).toEqual(['ada@example.com']);
    expect(email.Message.Subject.Data).toBe('New training inquiry from Ada Lovelace');
    expect(email.Message.Body.Text.Data).toContain('Organization: Analytical Engines GmbH');
    expect(email.Message.Body.Text.Data).toContain('Interested in: Team workshop');
    expect(email.Message.Body.Text.Data).toContain('We want to learn agentic coding.');
  });

  it('should escape HTML and keep the subject on one line', async () => {
    // The aggregate rejects line breaks in a name. The notifier still guards
    // the subject on its own, so this inquiry is built from stored state.
    const inquiry = TrainingInquiry.fromState({
      id: '0b0b4c56-5f0c-4b61-9d39-3c3c8b0d1a11',
      name: 'Eve\nBcc: victim@example.com',
      email: 'eve@example.com',
      organization: null,
      audience: 'individual',
      format: 'not-sure',
      message: '<script>alert("hi")</script> and a long enough text',
      locale: 'en',
      createdAt: RECEIVED_AT,
      notifiedAt: null,
    });

    await notifier.notify(inquiry, []);

    const email = mockSend.mock.calls[0][0].input;

    expect(email.Message.Subject.Data).toBe('New training inquiry from Eve Bcc: victim@example.com');
    expect(email.Message.Body.Html.Data).not.toContain('<script>');
    expect(email.Message.Body.Html.Data).toContain('&lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt;');
  });

  it('should add earlier inquiries without a notification to the same email', async () => {
    const earlier = TrainingInquiry.submit({
      name: 'Grace Hopper',
      email: 'grace@example.com',
      audience: 'individual',
      format: 'individual-coaching',
      message: 'My first message never reached you.',
      locale: 'en',
    }, RECEIVED_AT);
    const inquiry = TrainingInquiry.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      audience: 'individual',
      format: 'talk',
      message: 'Can you speak at our meetup?',
      locale: 'en',
    }, RECEIVED_AT);

    await notifier.notify(inquiry, [earlier]);

    expect(mockSend).toHaveBeenCalledTimes(1);
    const email = mockSend.mock.calls[0][0].input;

    expect(email.Message.Subject.Data).toBe('New training inquiry from Ada Lovelace (+1 earlier)');
    expect(email.ReplyToAddresses).toEqual(['ada@example.com']);
    expect(email.Message.Body.Text.Data).toContain('Can you speak at our meetup?');
    expect(email.Message.Body.Text.Data).toContain('Email: grace@example.com');
    expect(email.Message.Body.Text.Data).toContain('My first message never reached you.');
    expect(email.Message.Body.Html.Data).toContain('My first message never reached you.');
  });

  it('should retry without reply-to when SES refuses the first attempt', async () => {
    mockSend.mockRejectedValueOnce(new Error('Illegal address'));

    const inquiry = TrainingInquiry.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      audience: 'individual',
      format: 'individual-coaching',
      message: 'I want a personal agent.',
      locale: 'en',
    }, RECEIVED_AT);

    await notifier.notify(inquiry, []);

    expect(mockSend).toHaveBeenCalledTimes(2);
    expect(mockSend.mock.calls[1][0].input.ReplyToAddresses).toBeUndefined();
    expect(mockSend.mock.calls[1][0].input.Message.Body.Text.Data).toContain('Email: ada@example.com');
  });

  it('should surface SES failures to the caller', async () => {
    mockSend.mockRejectedValue(new Error('SES is down'));

    const inquiry = TrainingInquiry.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      audience: 'individual',
      format: 'individual-coaching',
      message: 'I want a personal agent.',
      locale: 'en',
    }, RECEIVED_AT);

    await expect(notifier.notify(inquiry, [])).rejects.toThrow('SES is down');
  });
});
