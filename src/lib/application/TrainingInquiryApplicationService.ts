import type InquiryNotifier from "../domain/inquiry/InquiryNotifier";
import TrainingInquiry, {
  TooManyInquiriesError,
  type TrainingInquiryDraft,
} from "../domain/inquiry/TrainingInquiry";
import type TrainingInquiryRepository from "../domain/inquiry/TrainingInquiryRepository";
import AwsSesInquiryNotifier from "../infrastructure/inquiry/AwsSesInquiryNotifier";
import PostgresTrainingInquiryRepository from "../infrastructure/inquiry/PostgresTrainingInquiryRepository";

export type SubmitInquiryInput = TrainingInquiryDraft;

const ONE_HOUR_IN_MS = 60 * 60 * 1000;

export default class TrainingInquiryApplicationService {
  constructor(
    private readonly inquiryRepository: TrainingInquiryRepository = new PostgresTrainingInquiryRepository(),
    private readonly inquiryNotifier: InquiryNotifier = new AwsSesInquiryNotifier({
      sourceEmail: "Sebastian Sigl <newsletter@sebastiansigl.com>",
      recipientEmail: "support@sebastiansigl.com",
    }),
    // The form is public. A cap keeps a flood of requests away from the inbox.
    private readonly maxInquiriesPerHour: number = 20
  ) {}

  async submitInquiry(input: SubmitInquiryInput): Promise<{ id: string }> {
    const inquiry = TrainingInquiry.submit(input);

    const oneHourAgo = new Date(Date.now() - ONE_HOUR_IN_MS);
    const recentInquiries = await this.inquiryRepository.countCreatedSince(oneHourAgo);

    if (recentInquiries >= this.maxInquiriesPerHour) {
      throw new TooManyInquiriesError();
    }

    // Store first: the database is the source of truth, the email is a hint.
    await this.inquiryRepository.save(inquiry);
    await this.notifyOwner(inquiry);

    return { id: inquiry.id };
  }

  private async notifyOwner(inquiry: TrainingInquiry): Promise<void> {
    try {
      await this.inquiryNotifier.notify(inquiry);
      inquiry.markNotified();
      await this.inquiryRepository.updateNotification(inquiry);
    } catch (error) {
      // The inquiry is stored with notified_at = NULL, so it can be found and answered later.
      console.error(`Inquiry ${inquiry.id} is stored, but the notification email failed:`, error);
    }
  }
}
