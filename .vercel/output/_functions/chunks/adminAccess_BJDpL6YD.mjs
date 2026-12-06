const MAX_DECODE_ROUNDS = 3;
function isAdminPath(pathname) {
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
function hasAdminCredentials(authorizationHeader, adminPassword) {
  if (!authorizationHeader || !adminPassword) {
    return false;
  }
  const [scheme, value] = authorizationHeader.split(" ");
  if (scheme !== "Basic" || !value) {
    return false;
  }
  let credentials;
  try {
    credentials = atob(value);
  } catch {
    return false;
  }
  const separator = credentials.indexOf(":");
  if (separator === -1) {
    return false;
  }
  return credentials.slice(0, separator) === "admin" && credentials.slice(separator + 1) === adminPassword;
}

export { hasAdminCredentials as h, isAdminPath as i };
