import { TURNSTILE_SECRET_KEY } from "astro:env/server";
import TrainingInquiryApplicationService, {
    type SubmitInquiryInput,
} from "../lib/application/TrainingInquiryApplicationService";
import TurnstileHumanCheck from "../lib/infrastructure/inquiry/TurnstileHumanCheck";

const trainingInquiryApplicationService = new TrainingInquiryApplicationService();
const humanCheck = new TurnstileHumanCheck(TURNSTILE_SECRET_KEY);

/** The sender did not pass the human check, so the inquiry was not looked at. */
export class HumanCheckFailedError extends Error {
    constructor() {
        super("The human check was not passed");
        this.name = "HumanCheckFailedError";
    }
}

interface Sender {
    /** The token of the Turnstile widget in the form. */
    humanToken: string | undefined;
    /** Host name of the page that sent the form. */
    hostname: string;
    remoteIp?: string;
}

/**
 * Checks that a person sent the form, then hands the inquiry to the application service.
 * The check runs first, so a bot neither stores an inquiry nor sends an email.
 */
export async function submitTrainingInquiry(input: SubmitInquiryInput, sender: Sender) {
    const human = await humanCheck.passes({
        token: sender.humanToken,
        // The dev server uses Cloudflare's test keys, which answer with fixed values.
        expectedHostname: import.meta.env.DEV ? null : sender.hostname,
        remoteIp: sender.remoteIp,
    });

    if (!human) {
        throw new HumanCheckFailedError();
    }

    return await trainingInquiryApplicationService.submitInquiry(input);
}
