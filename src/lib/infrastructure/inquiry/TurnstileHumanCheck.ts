/** Public key of the Cloudflare Turnstile widget of the inquiry form. */
const PRODUCTION_SITE_KEY = "0x4AAAAAAGjJSJlX236qol98";

/** Cloudflare's test key: its widget always passes. Used by the dev server only. */
const ALWAYS_PASSING_TEST_SITE_KEY = "1x00000000000000000000AA";

export const TURNSTILE_SITE_KEY = import.meta.env.DEV ? ALWAYS_PASSING_TEST_SITE_KEY : PRODUCTION_SITE_KEY;

/** The widget and the server name the same action, so a token of another form is not accepted. */
export const INQUIRY_HUMAN_CHECK_ACTION = "inquiry";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;
const TIMEOUT_IN_MS = 10_000;

export interface HumanCheckRequest {
  /** The token that the Turnstile widget gave the browser. */
  token: string | undefined;
  /**
   * The host name of the page that sent the form. The token must come from this
   * site and from the inquiry form. `null` skips both comparisons: the dev
   * server uses Cloudflare's test keys, which answer with fixed values.
   */
  expectedHostname: string | null;
  remoteIp?: string;
}

/**
 * Asks Cloudflare Turnstile whether a person sent the form.
 *
 * Every doubt counts as "no": a missing token, an unreachable service, a token
 * of another site or of another form. A token is valid once, so the browser
 * needs a new one for every attempt.
 */
export default class TurnstileHumanCheck {
  constructor(
    private readonly secretKey: string,
    private readonly fetchFn: typeof fetch = (...args) => fetch(...args)
  ) {}

  async passes({ token, expectedHostname, remoteIp }: HumanCheckRequest): Promise<boolean> {
    if (!token || token.length > MAX_TOKEN_LENGTH) {
      return false;
    }

    const body = new URLSearchParams({ secret: this.secretKey, response: token });
    if (remoteIp) {
      body.set("remoteip", remoteIp);
    }

    try {
      const response = await this.fetchFn(SITEVERIFY_URL, {
        method: "POST",
        body,
        signal: AbortSignal.timeout(TIMEOUT_IN_MS),
      });

      if (!response.ok) {
        console.error(`Human check failed: Turnstile answered with status ${response.status}`);
        return false;
      }

      const result = (await response.json()) as {
        success?: boolean;
        action?: string;
        hostname?: string;
        "error-codes"?: string[];
      };

      if (result.success !== true) {
        console.warn(`Human check not passed: ${(result["error-codes"] ?? []).join(", ")}`);
        return false;
      }

      if (expectedHostname === null) {
        return true;
      }

      if (result.action !== INQUIRY_HUMAN_CHECK_ACTION) {
        console.warn("Human check not passed: the token belongs to another form");
        return false;
      }

      if (result.hostname !== expectedHostname) {
        console.warn("Human check not passed: the token belongs to another site");
        return false;
      }

      return true;
    } catch (error) {
      console.error("Human check failed: Turnstile could not be reached", error);
      return false;
    }
  }
}
