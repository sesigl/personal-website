import { describe, expect, it } from "vitest";
import { legacyImageTarget } from "./legacyImageUrl";

const target = (query: string) =>
  legacyImageTarget(new URL(`https://www.sebastiansigl.com/_vercel/image${query}`));

describe("legacyImageTarget", () => {
  it("returns the image path of a legacy link", () => {
    expect(target("?url=%2F_astro%2Fhero.abc123.jpg&w=1200&q=75")).toBe("/_astro/hero.abc123.jpg");
    expect(target("?url=%2Fimages%2Fphoto.png%3Fv%3D2&w=640")).toBe("/images/photo.png?v=2");
    expect(target("?url=_astro%2Fhero.abc123.jpg&w=640&q=100")).toBe("/_astro/hero.abc123.jpg");
  });

  it.each([
    ["no url", ""],
    ["an empty url", "?url="],
    ["another site", "?url=https%3A%2F%2Fevil.example%2Fa.png"],
    ["a protocol-relative url", "?url=%2F%2Fevil.example%2Fa.png"],
    ["a backslash url", "?url=%2F%5Cevil.example%2Fa.png"],
    ["a url with a tab", "?url=%2F%09%2Fevil.example"],
    // The browser reads a Location that starts with "//" as another host.
    ["a path that becomes protocol-relative", "?url=%2F.%2F%2Fevil.example%2Fa.png"],
    ["a path that becomes protocol-relative after ..", "?url=%2Fimages%2F..%2F%2Fevil.example%2Fa.png"],
    ["a script url", "?url=javascript%3Aalert(1)"],
    ["the legacy endpoint itself", "?url=%2F_vercel%2Fimage%3Furl%3D%2Fa.png"],
  ])("rejects %s", (_name, query) => {
    expect(target(query)).toBeNull();
  });
});
