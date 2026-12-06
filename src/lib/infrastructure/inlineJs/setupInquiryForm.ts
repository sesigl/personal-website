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

    form.addEventListener("submit", handleSubmit);

    async function handleSubmit(event: Event) {
        event.preventDefault();

        if (sending) {
            return;
        }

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

            showStatus(toStatusKind(error));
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
        panel.hidden = false;
        panel.focus({ preventScroll: true });
        // Centered, so the mobile navigation at the bottom does not cover the message.
        panel.scrollIntoView({ block: "center" });
    }
}

function toStatusKind(error: { code?: string }): StatusKind {
    if (isActionError(error) && error.code === "BAD_REQUEST") {
        return "invalid";
    }

    if (isActionError(error) && error.code === "TOO_MANY_REQUESTS") {
        return "busy";
    }

    return "error";
}
