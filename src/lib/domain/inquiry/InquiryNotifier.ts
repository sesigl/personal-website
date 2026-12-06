import type TrainingInquiry from "./TrainingInquiry";

/** Tells the site owner that a new inquiry arrived. */
export default interface InquiryNotifier {
  /**
   * @param inquiry the inquiry that just arrived
   * @param earlierInquiries older inquiries whose notification never went out;
   *   they travel with this one, so a failed email does not hide an inquiry
   */
  notify(inquiry: TrainingInquiry, earlierInquiries: TrainingInquiry[]): Promise<void>;
}
