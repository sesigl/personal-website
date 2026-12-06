import type TrainingInquiry from "./TrainingInquiry";

export default interface TrainingInquiryRepository {
  save(inquiry: TrainingInquiry): Promise<void>;
  /** Records that the site owner was told about the given inquiries at the given time. */
  markNotified(inquiries: TrainingInquiry[], notifiedAt: Date): Promise<void>;
  /** Inquiries the site owner was never told about, oldest first. */
  findWithoutNotification(limit: number): Promise<TrainingInquiry[]>;
  countCreatedSince(since: Date): Promise<number>;
  /**
   * The position of a stored inquiry among the inquiries created since the given time: 1 for
   * the oldest. Inquiries with the same creation time are ordered by id, so no two share a position.
   */
  findPositionSince(inquiry: TrainingInquiry, since: Date): Promise<number>;
}
