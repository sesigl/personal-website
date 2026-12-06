import { randomUUID } from "node:crypto";

export const INQUIRY_AUDIENCES = ["individual", "company"] as const;
export type InquiryAudience = (typeof INQUIRY_AUDIENCES)[number];

export const INQUIRY_FORMATS = [
  "individual-coaching",
  "team-workshop",
  "team-program",
  "adoption-coaching",
  "talk",
  "not-sure",
] as const;
export type InquiryFormat = (typeof INQUIRY_FORMATS)[number];

export const INQUIRY_LOCALES = ["en", "de"] as const;
export type InquiryLocale = (typeof INQUIRY_LOCALES)[number];

export const INQUIRY_LIMITS = {
  nameMaxLength: 200,
  emailMaxLength: 320,
  organizationMaxLength: 200,
  messageMinLength: 10,
  messageMaxLength: 5000,
} as const;

export class InvalidTrainingInquiryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidTrainingInquiryError";
  }
}

export class TooManyInquiriesError extends Error {
  constructor() {
    super("Too many inquiries in the last hour");
    this.name = "TooManyInquiriesError";
  }
}

export interface TrainingInquiryDraft {
  name: string;
  email: string;
  organization?: string | null;
  audience: string;
  format: string;
  message: string;
  locale: string;
}

export interface TrainingInquiryState {
  id: string;
  name: string;
  email: string;
  organization: string | null;
  audience: InquiryAudience;
  format: InquiryFormat;
  message: string;
  locale: InquiryLocale;
  createdAt: Date;
  notifiedAt: Date | null;
}

// One "@", no whitespace or control characters, a dot in the domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * A request for training or coaching, sent through the inquiry form.
 * The aggregate validates its own input, so an invalid inquiry never
 * reaches the database or the notification email.
 */
export default class TrainingInquiry {
  private constructor(private readonly state: TrainingInquiryState) {}

  static submit(draft: TrainingInquiryDraft, now: Date = new Date()): TrainingInquiry {
    const name = draft.name.trim();
    const email = draft.email.trim().toLowerCase();
    const organization = draft.organization?.trim() || null;
    const message = draft.message.trim();

    if (name.length === 0 || name.length > INQUIRY_LIMITS.nameMaxLength) {
      throw new InvalidTrainingInquiryError("Name is missing or too long");
    }

    if (email.length > INQUIRY_LIMITS.emailMaxLength || !EMAIL_PATTERN.test(email)) {
      throw new InvalidTrainingInquiryError("Email address is not valid");
    }

    if (organization && organization.length > INQUIRY_LIMITS.organizationMaxLength) {
      throw new InvalidTrainingInquiryError("Organization is too long");
    }

    if (
      message.length < INQUIRY_LIMITS.messageMinLength ||
      message.length > INQUIRY_LIMITS.messageMaxLength
    ) {
      throw new InvalidTrainingInquiryError("Message is too short or too long");
    }

    if (!isOneOf(INQUIRY_AUDIENCES, draft.audience)) {
      throw new InvalidTrainingInquiryError(`Unknown audience: ${draft.audience}`);
    }

    if (!isOneOf(INQUIRY_FORMATS, draft.format)) {
      throw new InvalidTrainingInquiryError(`Unknown format: ${draft.format}`);
    }

    if (!isOneOf(INQUIRY_LOCALES, draft.locale)) {
      throw new InvalidTrainingInquiryError(`Unknown locale: ${draft.locale}`);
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
      notifiedAt: null,
    });
  }

  static fromState(state: TrainingInquiryState): TrainingInquiry {
    return new TrainingInquiry({ ...state });
  }

  markNotified(now: Date = new Date()): void {
    this.state.notifiedAt = now;
  }

  isNotified(): boolean {
    return this.state.notifiedAt !== null;
  }

  get id(): string {
    return this.state.id;
  }

  get name(): string {
    return this.state.name;
  }

  get email(): string {
    return this.state.email;
  }

  get organization(): string | null {
    return this.state.organization;
  }

  get audience(): InquiryAudience {
    return this.state.audience;
  }

  get format(): InquiryFormat {
    return this.state.format;
  }

  get message(): string {
    return this.state.message;
  }

  get locale(): InquiryLocale {
    return this.state.locale;
  }

  get createdAt(): Date {
    return this.state.createdAt;
  }

  get notifiedAt(): Date | null {
    return this.state.notifiedAt;
  }
}

function isOneOf<T extends string>(values: readonly T[], value: string): value is T {
  return (values as readonly string[]).includes(value);
}
