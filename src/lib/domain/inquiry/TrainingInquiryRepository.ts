import type TrainingInquiry from "./TrainingInquiry";

export default interface TrainingInquiryRepository {
  save(inquiry: TrainingInquiry): Promise<void>;
  updateNotification(inquiry: TrainingInquiry): Promise<void>;
  findById(id: string): Promise<TrainingInquiry | null>;
  countCreatedSince(since: Date): Promise<number>;
}
