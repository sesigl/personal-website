import { describe, expect, it, vi } from "vitest";
import TurnstileHumanCheck from "./TurnstileHumanCheck";

const request = { token: "token-from-widget", expectedHostname: "www.sebastiansigl.com", remoteIp: "203.0.113.7" };

function answering(result: unknown, status = 200) {
  return vi.fn(async (_url: string | URL | Request, _init?: RequestInit) =>
    new Response(JSON.stringify(result), { status })
  );
}

const passed = { success: true, action: "inquiry", hostname: "www.sebastiansigl.com" };

describe("TurnstileHumanCheck", () => {
  it("passes when Turnstile confirms the token for this form and this site", async () => {
    const fetchFn = answering(passed);

    const result = await new TurnstileHumanCheck("the-secret", fetchFn).passes(request);

    expect(result).toBe(true);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    const body = init?.body as URLSearchParams;
    expect(body.get("secret")).toBe("the-secret");
    expect(body.get("response")).toBe("token-from-widget");
    expect(body.get("remoteip")).toBe("203.0.113.7");
  });

  it.each([
    ["no token", undefined],
    ["an empty token", ""],
    ["an oversized token", "x".repeat(2049)],
  ])("does not pass and does not ask Turnstile with %s", async (_name, token) => {
    const fetchFn = answering(passed);

    const result = await new TurnstileHumanCheck("the-secret", fetchFn).passes({ ...request, token });

    expect(result).toBe(false);
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it.each([
    ["Turnstile rejects the token", { success: false, "error-codes": ["timeout-or-duplicate"] }],
    ["the token belongs to another form", { ...passed, action: "signup" }],
    ["the token has no action", { success: true, hostname: "www.sebastiansigl.com" }],
    ["the token belongs to another site", { ...passed, hostname: "evil.example" }],
  ])("does not pass when %s", async (_name, answer) => {
    const result = await new TurnstileHumanCheck("the-secret", answering(answer)).passes(request);

    expect(result).toBe(false);
  });

  it("does not pass when Turnstile answers with an error status", async () => {
    const result = await new TurnstileHumanCheck("the-secret", answering(passed, 500)).passes(request);

    expect(result).toBe(false);
  });

  it("does not pass when Turnstile cannot be reached", async () => {
    const fetchFn = vi.fn(async () => {
      throw new Error("network down");
    });

    const result = await new TurnstileHumanCheck("the-secret", fetchFn).passes(request);

    expect(result).toBe(false);
  });

  it("skips the form and site comparison when no host name is expected", async () => {
    const fetchFn = answering({ success: true, action: "", hostname: "example.com" });

    const result = await new TurnstileHumanCheck("the-secret", fetchFn).passes({ ...request, expectedHostname: null });

    expect(result).toBe(true);
  });

  it("still needs Turnstile to confirm the token when no host name is expected", async () => {
    const fetchFn = answering({ success: false, "error-codes": ["invalid-input-response"] });

    const result = await new TurnstileHumanCheck("the-secret", fetchFn).passes({ ...request, expectedHostname: null });

    expect(result).toBe(false);
  });
});
