import { actions, isActionError } from "astro:actions";

type StatusKind = "success" | "invalid" | "busy" | "error";
type StatusCopy = Record<StatusKind, { title: string; text: string }>;

/**
 * Wires one inquiry form root (see InquiryForm.astro) to the
 * submitTrainingInquiry action. The texts come from the page, so the same
 * script serves the English and the German form.
 */
export function setupInquiryForm(root: HTMLElement) {
    const formElement = root.querySelector<HTMLFormElement>("form");
    const submitButton = root.querySelector<HTMLButtonElement>("button[type=submit]");
    const status = root.querySelector<HTMLElement>(".js-inquiry-status");
    const statusTitle = root.querySelector<HTMLElement>(".js-inquiry-status-title");
    const statusText = root.querySelector<HTMLElement>(".js-inquiry-status-text");
    const progress = root.querySelector<HTMLElement>(".js-inquiry-progress");
    const rawCopy = root.dataset.statusCopy;

    if (!formElement || !submitButton || !status || !statusTitle || !statusText || !rawCopy) {
        return;
    }

    const form: HTMLFormElement = formElement;
    const button: HTMLButtonElement = submitButton;
    const panel: HTMLElement = status;
    const title: HTMLElement = statusTitle;
    const detail: HTMLElement = statusText;
    const copy = JSON.parse(rawCopy) as StatusCopy;
    const idleLabel = button.textContent ?? "";
    const submittingLabel = form.dataset.submittingLabel ?? idleLabel;
    let sending = false;

    // The script validates the form itself (see handleSubmit), so it can trim
    // the texts before the browser checks them. Without the script the browser's
    // own validation stays active.
    form.noValidate = true;
    form.addEventListener("submit", handleSubmit);

    async function handleSubmit(event: Event) {
        event.preventDefault();

        if (sending) {
            return;
        }

        // The server trims the texts. Trim them here as well, so the browser
        // can point to a field that holds nothing but spaces.
        TRIMMED_FIELDS.forEach((name) => {
            const field = fieldByName(name);

            if (field) {
                field.value = field.value.trim();
            }
        });
        clearInvalidFields();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);
        const read = (name: string) => String(data.get(name) ?? "");

        // aria-disabled instead of disabled: the button keeps the focus, and a
        // screen reader announces the new label.
        sending = true;
        panel.hidden = true;
        button.setAttribute("aria-disabled", "true");
        button.textContent = submittingLabel;
        announce(submittingLabel);

        try {
            const { error } = await actions.submitTrainingInquiry({
                name: read("name"),
                email: read("email"),
                organization: read("organization"),
                audience: read("audience"),
                format: read("format"),
                message: read("message"),
                locale: read("locale"),
                honeypot: read("inquiry_subtitle"),
            });

            if (!error) {
                showStatus("success");
                return;
            }

            const kind = toStatusKind(error);
            showStatus(kind);

            if (kind === "invalid") {
                markInvalidField(error.message);
            }
        } catch {
            // The request never reached the server, for example when the visitor is offline.
            showStatus("error");
        }
    }

    function showStatus(kind: StatusKind) {
        const succeeded = kind === "success";

        title.textContent = copy[kind].title;
        detail.textContent = copy[kind].text;
        panel.dataset.state = succeeded ? "success" : "error";
        panel.setAttribute("role", succeeded ? "status" : "alert");
        form.hidden = succeeded;
        sending = false;
        button.removeAttribute("aria-disabled");
        button.textContent = idleLabel;
        announce("");
        panel.hidden = false;
        panel.focus({ preventScroll: true });
        // Centered, so the mobile navigation at the bottom does not cover the message.
        panel.scrollIntoView({ block: "center" });
    }

    function announce(text: string) {
        if (progress) {
            progress.textContent = text;
        }
    }

    function fieldByName(name: string) {
        const field = form.elements.namedItem(name);

        return field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
            ? field
            : null;
    }

    /**
     * The server answers an invalid inquiry with the name of the field that is
     * wrong. Mark that field and put the cursor there. The message stays visible
     * and is announced, because the panel has the alert role.
     */
    function markInvalidField(name: string) {
        const field = fieldByName(name);

        if (!field || field.type === "hidden") {
            return;
        }

        field.setAttribute("aria-invalid", "true");
        field.addEventListener("input", () => field.removeAttribute("aria-invalid"), { once: true });
        field.focus();
    }

    function clearInvalidFields() {
        form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
    }
}

const TRIMMED_FIELDS = ["name", "email", "organization", "message"];

function toStatusKind(error: { code?: string }): StatusKind {
    if (isActionError(error) && error.code === "BAD_REQUEST") {
        return "invalid";
    }

    if (isActionError(error) && error.code === "TOO_MANY_REQUESTS") {
        return "busy";
    }

    return "error";
}
