import type TrainingInquiry from "./TrainingInquiry";

export default interface TrainingInquiryRepository {
  save(inquiry: TrainingInquiry): Promise<void>;
  /** Persists the notification state of the given inquiries. */
  updateNotification(inquiries: TrainingInquiry[]): Promise<void>;
  /** Inquiries whose notification never went out, oldest first. */
  findWithoutNotification(limit: number): Promise<TrainingInquiry[]>;
  countCreatedSince(since: Date): Promise<number>;
}
