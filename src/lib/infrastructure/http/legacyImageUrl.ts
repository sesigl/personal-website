/**
 * Path of the image behind a legacy "/_vercel/image?url=..." link, or null when
 * the link does not point to a file of this site. The former host wrote the path
 * with or without a leading slash. Only paths on this site are
 * accepted, so the endpoint cannot be used to redirect visitors to other sites.
 */
export function legacyImageTarget(requestUrl: URL): string | null {
  const target = requestUrl.searchParams.get("url");

  if (!target || /[\u0000-\u001f]/.test(target)) {
    return null;
  }

  let resolved: URL;
  try {
    resolved = new URL(target, requestUrl.origin);
  } catch {
    return null;
  }

  if (resolved.origin !== requestUrl.origin || resolved.pathname.startsWith("/_vercel/")) {
    return null;
  }

  // "/.//evil.example" is a path on this site with the pathname "//evil.example".
  // As a Location header, a browser reads that as another host.
  if (resolved.pathname.startsWith("//")) {
    return null;
  }

  return resolved.pathname + resolved.search;
}
