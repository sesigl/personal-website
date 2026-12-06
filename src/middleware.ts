import { defineMiddleware } from "astro/middleware";
import { ADMIN_PASSWORD } from "astro:env/server";
import { hasAdminCredentials, isAdminPath } from "./lib/infrastructure/http/adminAccess";

/** The admin panel and the admin actions ask for a password; every other route is public. */
export const onRequest = defineMiddleware((context, next) => {
    if (!isAdminPath(context.url.pathname)) {
        return next();
    }

    if (hasAdminCredentials(context.request.headers.get("authorization"), ADMIN_PASSWORD)) {
        return next();
    }

    return new Response("Auth required", {
        status: 401,
        headers: {
            "WWW-authenticate": 'Basic realm="Secure Area"',
        },
    });
});
