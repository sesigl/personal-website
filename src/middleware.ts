import { defineMiddleware } from "astro/middleware";
import { ADMIN_PASSWORD } from "astro:env/server";
import { hasAdminCredentials, isAdminPath } from "./lib/infrastructure/http/adminAccess";

/** The admin panel and the admin actions ask for a password; every other route is public. */
export const onRequest = defineMiddleware(async (context, next) => {
    if (!isAdminPath(context.url.pathname)) {
        return next();
    }

    if (hasAdminCredentials(context.request.headers.get("authorization"), ADMIN_PASSWORD)) {
        const response = await next();

        // No other site can show the panel in a frame and trick the admin into a click.
        response.headers.set("Content-Security-Policy", "frame-ancestors 'none'");
        response.headers.set("Cache-Control", "no-store");

        return response;
    }

    return new Response("Auth required", {
        status: 401,
        headers: {
            "WWW-authenticate": 'Basic realm="Secure Area"',
        },
    });
});
