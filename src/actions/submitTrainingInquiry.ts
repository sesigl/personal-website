import TrainingInquiryApplicationService, {
    type SubmitInquiryInput,
} from "../lib/application/TrainingInquiryApplicationService";

const trainingInquiryApplicationService = new TrainingInquiryApplicationService();

export async function submitTrainingInquiry(input: SubmitInquiryInput) {
    return await trainingInquiryApplicationService.submitInquiry(input);
}
