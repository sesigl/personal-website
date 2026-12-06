import { randomUUID } from 'node:crypto';

const INQUIRY_AUDIENCES = ["individual", "company"];
const INQUIRY_FORMATS = [
  "individual-coaching",
  "team-workshop",
  "team-program",
  "adoption-coaching",
  "talk",
  "not-sure"
];
const INQUIRY_LOCALES = ["en", "de"];
const INQUIRY_LIMITS = {
  nameMaxLength: 200,
  emailMaxLength: 320,
  organizationMaxLength: 200,
  messageMinLength: 10,
  messageMaxLength: 5e3
};
class InvalidTrainingInquiryError extends Error {
  /** @param field the field that is wrong, so the form can point the visitor to it */
  constructor(field, message) {
    super(message);
    this.field = field;
    this.name = "InvalidTrainingInquiryError";
  }
}
class TooManyInquiriesError extends Error {
  constructor(message = "Too many inquiries in the last hour") {
    super(message);
    this.name = "TooManyInquiriesError";
  }
}
class InquiryNotDeliveredError extends Error {
  constructor(inquiryId, cause) {
    super(`Inquiry ${inquiryId} is stored, but the notification email failed`, { cause });
    this.name = "InquiryNotDeliveredError";
  }
}
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/;
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;
const CONTROL_CHARACTERS_EXCEPT_WHITESPACE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
class TrainingInquiry {
  constructor(state) {
    this.state = state;
  }
  static submit(draft, now) {
    const name = draft.name.trim();
    const email = draft.email.trim().toLowerCase();
    const organization = draft.organization?.trim() || null;
    const message = draft.message.trim();
    if (name.length === 0 || name.length > INQUIRY_LIMITS.nameMaxLength || CONTROL_CHARACTERS.test(name)) {
      throw new InvalidTrainingInquiryError("name", "Name is missing, too long or contains control characters");
    }
    if (email.length > INQUIRY_LIMITS.emailMaxLength || !EMAIL_PATTERN.test(email)) {
      throw new InvalidTrainingInquiryError("email", "Email address is not valid");
    }
    if (organization && (organization.length > INQUIRY_LIMITS.organizationMaxLength || CONTROL_CHARACTERS.test(organization))) {
      throw new InvalidTrainingInquiryError("organization", "Organization is too long or contains control characters");
    }
    if (message.length < INQUIRY_LIMITS.messageMinLength || message.length > INQUIRY_LIMITS.messageMaxLength || CONTROL_CHARACTERS_EXCEPT_WHITESPACE.test(message)) {
      throw new InvalidTrainingInquiryError("message", "Message is too short, too long or contains control characters");
    }
    if (!isOneOf(INQUIRY_AUDIENCES, draft.audience)) {
      throw new InvalidTrainingInquiryError("audience", `Unknown audience: ${draft.audience}`);
    }
    if (!isOneOf(INQUIRY_FORMATS, draft.format)) {
      throw new InvalidTrainingInquiryError("format", `Unknown format: ${draft.format}`);
    }
    if (!isOneOf(INQUIRY_LOCALES, draft.locale)) {
      throw new InvalidTrainingInquiryError("locale", `Unknown locale: ${draft.locale}`);
    }
    return new TrainingInquiry({
      id: randomUUID(),
      name,
      email,
      organization,
      audience: draft.audience,
      format: draft.format,
      message,
      locale: draft.locale,
      createdAt: now,
      notifiedAt: null
    });
  }
  static fromState(state) {
    return new TrainingInquiry({ ...state });
  }
  get id() {
    return this.state.id;
  }
  get name() {
    return this.state.name;
  }
  get email() {
    return this.state.email;
  }
  get organization() {
    return this.state.organization;
  }
  get audience() {
    return this.state.audience;
  }
  get format() {
    return this.state.format;
  }
  get message() {
    return this.state.message;
  }
  get locale() {
    return this.state.locale;
  }
  get createdAt() {
    return this.state.createdAt;
  }
  get notifiedAt() {
    return this.state.notifiedAt;
  }
}
function isOneOf(values, value) {
  return values.includes(value);
}

export { INQUIRY_AUDIENCES as I, TrainingInquiry as T, INQUIRY_FORMATS as a, INQUIRY_LIMITS as b, TooManyInquiriesError as c, InquiryNotDeliveredError as d, InvalidTrainingInquiryError as e };
