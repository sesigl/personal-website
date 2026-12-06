import { actions, isActionError } from "astro:actions";

type StatusKind = "success" | "duplicate" | "error";
type StatusCopy = Record<StatusKind, { title: string; text: string }>;

/**
 * Wires one newsletter form root (see SubscribeForm.astro) to the
 * subscribeToNewsletter action. The root must contain a form, an email input,
 * a submit button, and a .js-newsletter-status panel. The texts come from the
 * page in its language; "{email}" in a text is replaced by the address.
 */
export function setupNewsletterForm(root: HTMLElement) {
    const form = root.querySelector<HTMLFormElement>("form");
    const submitButton = root.querySelector<HTMLButtonElement>("button[type=submit]");
    const emailField = root.querySelector<HTMLInputElement>("input[type=email]");
    const status = root.querySelector<HTMLElement>(".js-newsletter-status");
    const statusTitle = root.querySelector<HTMLElement>(".js-newsletter-status-title");
    const statusText = root.querySelector<HTMLElement>(".js-newsletter-status-text");

    const rawCopy = root.dataset.statusCopy;

    if (!form || !submitButton || !emailField || !status || !statusTitle || !statusText || !rawCopy) {
        return;
    }

    const statusCopy = JSON.parse(rawCopy) as StatusCopy;

    const newsletterForm: HTMLFormElement = form;
    const emailInput: HTMLInputElement = emailField;
    const button: HTMLButtonElement = submitButton;
    const panel: HTMLElement = status;
    const title: HTMLElement = statusTitle;
    const detail: HTMLElement = statusText;
    const idleLabel = button.textContent ?? "";
    const submittingLabel = root.dataset.submittingLabel ?? idleLabel;

    button.addEventListener("click", handleNewsletterSignUp);

    async function handleNewsletterSignUp(event: Event) {
        if (newsletterForm.checkValidity() === false) {
            return;
        }

        event.preventDefault();

        const email = emailInput.value;

        if (!email) {
            return;
        }

        panel.hidden = true;
        button.disabled = true;
        button.textContent = submittingLabel;

        let error;

        try {
            ({ error } = await actions.subscribeToNewsletter({ email }));
        } catch {
            // The request never reached the server, for example when the visitor is offline.
            error = {};
        }

        if (!error) {
            showStatus("success", email);
            return;
        }

        button.disabled = false;
        button.textContent = idleLabel;

        if (isDuplicateSubscription(error)) {
            showStatus("duplicate", email);
            return;
        }

        showStatus("error", email);
    }

    function showStatus(kind: StatusKind, email: string) {
        const copy = statusCopy[kind];

        title.textContent = copy.title;
        detail.textContent = copy.text.replace("{email}", () => email);
        panel.dataset.state = kind;
        panel.setAttribute("role", kind === "error" ? "alert" : "status");
        newsletterForm.hidden = kind !== "error";
        panel.hidden = false;
        panel.focus();
    }
}

function isDuplicateSubscription(error: { code?: string; message?: string }) {
    if (isActionError(error) && error.code === "CONFLICT") {
        return true;
    }

    return error.message === "Email already exists";
}
