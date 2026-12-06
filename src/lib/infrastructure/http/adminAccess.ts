const MAX_DECODE_ROUNDS = 3;

/**
 * True when the path leads to the admin panel or to an admin action.
 *
 * Astro decodes the path before it picks a page or an action, so `/%61dmin`
 * is the admin panel. The check therefore looks at the decoded path. When in
 * doubt it answers true: asking for a password too often does no harm.
 */
export function isAdminPath(pathname: string): boolean {
  let path = pathname;

  try {
    for (let round = 0; round < MAX_DECODE_ROUNDS; round++) {
      const decoded = decodeURIComponent(path);

      if (decoded === path) {
        break;
      }

      path = decoded;
    }
  } catch {
    return true;
  }

  return path.toLowerCase().includes("/admin");
}

/** Checks the HTTP Basic credentials of a request: user `admin` with the configured password. */
export function hasAdminCredentials(authorizationHeader: string | null, adminPassword: string): boolean {
  if (!authorizationHeader || !adminPassword) {
    return false;
  }

  const [scheme, value] = authorizationHeader.split(" ");

  if (scheme !== "Basic" || !value) {
    return false;
  }

  let credentials: string;

  try {
    credentials = atob(value);
  } catch {
    return false;
  }

  // The form is "username:password". A password may contain colons.
  const separator = credentials.indexOf(":");

  if (separator === -1) {
    return false;
  }

  return credentials.slice(0, separator) === "admin" && credentials.slice(separator + 1) === adminPassword;
}
