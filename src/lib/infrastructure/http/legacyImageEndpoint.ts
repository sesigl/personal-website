import type { APIRoute } from "astro";
import { legacyImageTarget } from "./legacyImageUrl";

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const target = legacyImageTarget(url);

  if (!target) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(null, { status: 302, headers: { Location: target } });
};
