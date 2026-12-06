import type TrainingInquiry from "./TrainingInquiry";

/** Tells the site owner that a new inquiry arrived. */
export default interface InquiryNotifier {
  notify(inquiry: TrainingInquiry): Promise<void>;
}
