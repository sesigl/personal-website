import type InquiryNotifier from "../../../lib/domain/inquiry/InquiryNotifier";
import type TrainingInquiry from "../../../lib/domain/inquiry/TrainingInquiry";

export default class InquiryFakeNotifier implements InquiryNotifier {
  private readonly notifiedInquiries: TrainingInquiry[] = [];
  private shouldFail = false;

  async notify(inquiry: TrainingInquiry): Promise<void> {
    if (this.shouldFail) {
      throw new Error("Fake notification failure");
    }

    this.notifiedInquiries.push(inquiry);
  }

  // Test utilities
  setShouldFail(shouldFail: boolean): void {
    this.shouldFail = shouldFail;
  }

  getNotifiedInquiries(): TrainingInquiry[] {
    return [...this.notifiedInquiries];
  }
}
