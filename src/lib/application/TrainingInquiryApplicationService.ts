import type InquiryNotifier from "../domain/inquiry/InquiryNotifier";
import TrainingInquiry, {
  TooManyInquiriesError,
  type TrainingInquiryDraft,
} from "../domain/inquiry/TrainingInquiry";
import type TrainingInquiryRepository from "../domain/inquiry/TrainingInquiryRepository";
import AwsSesInquiryNotifier from "../infrastructure/inquiry/AwsSesInquiryNotifier";
import PostgresTrainingInquiryRepository from "../infrastructure/inquiry/PostgresTrainingInquiryRepository";

export type SubmitInquiryInput = TrainingInquiryDraft & {
  /** Value of the hidden form field that only bots fill. */
  honeypot?: string;
};

export interface InquiryLimits {
  /** Above this number of inquiries in an hour, new ones are stored without an email. */
  maxNotificationsPerHour: number;
  /** Above this number of inquiries in an hour, new ones are rejected. */
  maxInquiriesPerHour: number;
}

const DEFAULT_LIMITS: InquiryLimits = {
  maxNotificationsPerHour: 20,
  maxInquiriesPerHour: 200,
};

const ONE_HOUR_IN_MS = 60 * 60 * 1000;

/** How many missed inquiries one notification email carries at most. */
const MAX_EARLIER_INQUIRIES_PER_EMAIL = 10;

export default class TrainingInquiryApplicationService {
  constructor(
    private readonly inquiryRepository: TrainingInquiryRepository = new PostgresTrainingInquiryRepository(),
    private readonly inquiryNotifier: InquiryNotifier = new AwsSesInquiryNotifier({
      sourceEmail: "Sebastian Sigl <newsletter@sebastiansigl.com>",
      recipientEmail: "support@sebastiansigl.com",
    }),
    // The form is public. The limits keep a flood of requests away from the inbox and the database.
    private readonly limits: InquiryLimits = DEFAULT_LIMITS
  ) {}

  /**
   * Stores the inquiry and tells the site owner about it.
   * @returns the id of the stored inquiry, or `null` when a bot submission was dropped
   */
  async submitInquiry({ honeypot, ...draft }: SubmitInquiryInput): Promise<{ id: string | null }> {
    if (honeypot) {
      console.warn("Training inquiry dropped: the honeypot field was filled");
      return { id: null };
    }

    const inquiry = TrainingInquiry.submit(draft);
    const oneHourAgo = new Date(Date.now() - ONE_HOUR_IN_MS);

    if ((await this.inquiryRepository.countCreatedSince(oneHourAgo)) >= this.limits.maxInquiriesPerHour) {
      throw new TooManyInquiriesError();
    }

    // Store first: the database is the source of truth, the email is a hint.
    await this.inquiryRepository.save(inquiry);

    // Count after the insert. Requests that arrive at the same time each see their
    // own row, so together they cannot send more emails than the limit allows.
    const inquiriesThisHour = await this.inquiryRepository.countCreatedSince(oneHourAgo);

    if (inquiriesThisHour > this.limits.maxNotificationsPerHour) {
      console.warn(
        `Inquiry ${inquiry.id} is stored without a notification: ${inquiriesThisHour} inquiries in the last hour. It will be delivered with a later notification.`
      );
      return { id: inquiry.id };
    }

    await this.notifyOwner(inquiry);

    return { id: inquiry.id };
  }

  /**
   * Sends one email for the new inquiry. Earlier inquiries without a notification
   * travel with it, so an inquiry whose email failed reaches the owner later.
   */
  private async notifyOwner(inquiry: TrainingInquiry): Promise<void> {
    let delivered: TrainingInquiry[];

    try {
      const withoutNotification = await this.inquiryRepository.findWithoutNotification(
        MAX_EARLIER_INQUIRIES_PER_EMAIL + 1
      );
      const earlierInquiries = withoutNotification
        .filter((earlier) => earlier.id !== inquiry.id)
        .slice(0, MAX_EARLIER_INQUIRIES_PER_EMAIL);

      await this.inquiryNotifier.notify(inquiry, earlierInquiries);
      delivered = [inquiry, ...earlierInquiries];
    } catch (error) {
      console.error(
        `Inquiry ${inquiry.id} is stored, but the notification email failed. It will be delivered with the next notification:`,
        error
      );
      return;
    }

    try {
      const notifiedAt = new Date();
      delivered.forEach((deliveredInquiry) => deliveredInquiry.markNotified(notifiedAt));
      await this.inquiryRepository.updateNotification(delivered);
    } catch (error) {
      console.error(
        `The notification for inquiry ${inquiry.id} was sent, but it could not be marked as sent. The inquiry will appear again in a later notification:`,
        error
      );
    }
  }
}
