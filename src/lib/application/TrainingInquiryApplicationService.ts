import type InquiryNotifier from "../domain/inquiry/InquiryNotifier";
import TrainingInquiry, {
  InquiryNotDeliveredError,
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

interface InquiryLimits {
  /** The first inquiries of an hour send an email. Later ones are stored without one. */
  maxNotificationsPerHour: number;
  /** Above this number of inquiries in an hour, new ones are not stored. */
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
    private readonly limits: InquiryLimits = DEFAULT_LIMITS,
    private readonly now: () => Date = () => new Date()
  ) {}

  /**
   * Stores the inquiry and tells the site owner about it.
   *
   * The call only succeeds when the owner was told. Otherwise it throws, so the
   * form can ask the visitor to write an email instead:
   * - `TooManyInquiriesError` when an hourly limit is reached,
   * - `InquiryNotDeliveredError` when the notification email failed.
   * In both cases, except above the storage limit, the inquiry is stored and
   * travels with a later notification. A visitor who sends the form again
   * stores a second inquiry, which is the smaller problem.
   *
   * @returns the id of the stored inquiry, or `null` when a bot submission was dropped
   */
  async submitInquiry({ honeypot, ...draft }: SubmitInquiryInput): Promise<{ id: string | null }> {
    if (honeypot) {
      console.warn("Training inquiry dropped: the honeypot field was filled");
      return { id: null };
    }

    const inquiry = TrainingInquiry.submit(draft, this.now());
    const oneHourAgo = new Date(inquiry.createdAt.getTime() - ONE_HOUR_IN_MS);

    // Requests that arrive at the same moment do not see each other here, so
    // the storage limit can be passed by the number of requests in flight.
    if ((await this.inquiryRepository.countCreatedSince(oneHourAgo)) >= this.limits.maxInquiriesPerHour) {
      throw new TooManyInquiriesError("The hourly storage limit is reached, the inquiry is not stored");
    }

    // Store first: the database is the source of truth, the email is a hint.
    await this.inquiryRepository.save(inquiry);

    // The position decides, not the total: when many requests arrive at the
    // same moment, the first ones still send their email.
    const position = await this.inquiryRepository.findPositionSince(inquiry, oneHourAgo);

    if (position > this.limits.maxNotificationsPerHour) {
      throw new TooManyInquiriesError(
        `Inquiry ${inquiry.id} is stored without a notification: it is number ${position} in the last hour`
      );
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
      throw new InquiryNotDeliveredError(inquiry.id, error);
    }

    try {
      await this.inquiryRepository.markNotified(delivered, this.now());
    } catch (error) {
      // The owner has the email, so the visitor gets a success.
      console.error(
        `The notification for inquiry ${inquiry.id} was sent, but it could not be marked as sent. The inquiry will appear again in a later notification:`,
        error
      );
    }
  }
}
