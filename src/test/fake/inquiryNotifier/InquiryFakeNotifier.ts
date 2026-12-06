import type InquiryNotifier from "../../../lib/domain/inquiry/InquiryNotifier";
import type TrainingInquiry from "../../../lib/domain/inquiry/TrainingInquiry";

interface FakeNotification {
  inquiry: TrainingInquiry;
  earlierInquiries: TrainingInquiry[];
}

export default class InquiryFakeNotifier implements InquiryNotifier {
  private readonly notifications: FakeNotification[] = [];
  private shouldFail = false;

  async notify(inquiry: TrainingInquiry, earlierInquiries: TrainingInquiry[]): Promise<void> {
    if (this.shouldFail) {
      throw new Error("Fake notification failure");
    }

    this.notifications.push({ inquiry, earlierInquiries });
  }

  // Test utilities
  setShouldFail(shouldFail: boolean): void {
    this.shouldFail = shouldFail;
  }

  getNotifications(): FakeNotification[] {
    return [...this.notifications];
  }
}
