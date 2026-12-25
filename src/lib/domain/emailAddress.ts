export const EMAIL_MAX_LENGTH = 320;

// One plain ASCII address with a dot in the domain. This is stricter than the
// RFC on purpose: the address is handed to AWS SES, and a list of addresses or
// an exotic form would make that email, or a whole batch of emails, fail.
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/;

/** The address in lower case and without surrounding spaces, or null when it is not one valid address. */
export function parseEmailAddress(input: string): string | null {
  const email = input.trim().toLowerCase();

  return email.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(email) ? email : null;
}
