import { actions, isActionError } from "astro:actions";

type StatusKind = "success" | "invalid" | "busy" | "check" | "error";
type StatusCopy = Record<StatusKind, { title: string; text: string }>;

/** The part of Cloudflare Turnstile's browser API that the form uses. */
interface Turnstile {
    render(container: HTMLElement, options: Record<string, unknown>): string;
    reset(widgetId: string): void;
}

declare global {
    interface Window {
        turnstile?: Turnstile;
    }
}

const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
/** How long a submit waits for the check. Most visitors pass within a second or two. */
const HUMAN_CHECK_TIMEOUT_IN_MS = 20_000;

let turnstileLoading: Promise<Turnstile | null> | null = null;

/** Loads the Turnstile script once per page. Resolves with `null` when it cannot be loaded. */
function loadTurnstile(): Promise<Turnstile | null> {
    turnstileLoading ??= new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = TURNSTILE_SCRIPT;
        script.async = true;
        script.onload = () => resolve(window.turnstile ?? null);
        script.onerror = () => {
            turnstileLoading = null;
            resolve(null);
        };
        document.head.append(script);
    });

    return turnstileLoading;
}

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
    const checkContainer = root.querySelector<HTMLElement>(".js-inquiry-check");
    const siteKey = root.dataset.humanCheckSiteKey;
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

    // The human check starts when the visitor begins to use the form, so it is
    // usually done before the form is sent. Visitors who only read the page
    // never load it.
    form.addEventListener("focusin", () => void startHumanCheck(), { once: true });

    let checkStarted: Promise<void> | null = null;
    let widget: { turnstile: Turnstile; id: string } | null = null;
    let humanToken = "";
    let tokenWaiter: ((token: string) => void) | null = null;

    function startHumanCheck(): Promise<void> {
        checkStarted ??= loadTurnstile().then((turnstile) => {
            if (!turnstile || !checkContainer || !siteKey) {
                checkStarted = null;
                return;
            }

            const id = turnstile.render(checkContainer, {
                sitekey: siteKey,
                action: root.dataset.humanCheckAction,
                language: root.dataset.locale,
                theme: "auto",
                // Shows nothing unless the visitor has to confirm something.
                appearance: "interaction-only",
                callback: (token: string) => {
                    humanToken = token;
                    tokenWaiter?.(token);
                },
                "expired-callback": () => {
                    humanToken = "";
                },
                "error-callback": () => {
                    tokenWaiter?.("");
                    // Handled here: the form shows its own message.
                    return true;
                },
            });
            widget = { turnstile, id };
        });

        return checkStarted;
    }

    /** The token of the passed check, or an empty text when the check did not complete in time. */
    async function waitForHumanToken(): Promise<string> {
        await startHumanCheck();

        if (humanToken || !widget) {
            return humanToken;
        }

        return new Promise((resolve) => {
            const timeout = window.setTimeout(() => finish(""), HUMAN_CHECK_TIMEOUT_IN_MS);
            const finish = (token: string) => {
                window.clearTimeout(timeout);
                tokenWaiter = null;
                resolve(token);
            };
            tokenWaiter = finish;
        });
    }

    /** A token is valid once. Every further attempt needs a new one. */
    function renewHumanCheck() {
        humanToken = "";
        widget?.turnstile.reset(widget.id);
    }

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
            const token = await waitForHumanToken();

            if (!token) {
                renewHumanCheck();
                showStatus("check");
                return;
            }

            const { error } = await actions.submitTrainingInquiry({
                name: read("name"),
                email: read("email"),
                organization: read("organization"),
                audience: read("audience"),
                format: read("format"),
                message: read("message"),
                locale: read("locale"),
                honeypot: read("inquiry_subtitle"),
                humanToken: token,
            });

            renewHumanCheck();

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
            renewHumanCheck();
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

    if (isActionError(error) && error.code === "FORBIDDEN") {
        return "check";
    }

    return "error";
}
