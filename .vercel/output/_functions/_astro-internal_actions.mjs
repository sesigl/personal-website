import { g as getActionQueryString, a as astroCalledServerError, A as ActionError, d as deserializeActionResult, b as ACTION_QUERY_PARAMS, c as appendForwardSlash } from './chunks/astro-designed-error-pages_BmQw7qSD.mjs';
import 'es-module-lexer';
import 'kleur/colors';
import './chunks/astro/server_6_o1h4tw.mjs';
import 'clsx';
import 'cookie';
import * as z from 'zod';
import { N as NewsletterApplicationService, g as getDb, t as trainingInquiriesTable } from './chunks/NewsletterApplicationService_CUwErytJ.mjs';
import { T as TrainingInquiry, c as TooManyInquiriesError, d as InquiryNotDeliveredError, b as INQUIRY_LIMITS, e as InvalidTrainingInquiryError } from './chunks/TrainingInquiry_Da9CO9gT.mjs';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { a as AWS_REGION, b as AWS_ACCESS_KEY_ID, c as AWS_SECRET_ACCESS_KEY, A as ADMIN_PASSWORD } from './chunks/server_BKS9XN8k.mjs';
import { inArray, isNull, asc, count, gte, or, lt, and, eq, lte } from 'drizzle-orm';
import { h as hasAdminCredentials } from './chunks/adminAccess_BJDpL6YD.mjs';
import { a as defineAction } from './chunks/index_CGpmy1U0.mjs';

const apiContextRoutesSymbol = Symbol.for("context.routes");
const ENCODED_DOT = "%2E";
function toActionProxy(actionCallback = {}, aggregatedPath = "") {
  return new Proxy(actionCallback, {
    get(target, objKey) {
      if (objKey in target || typeof objKey === "symbol") {
        return target[objKey];
      }
      const path = aggregatedPath + encodeURIComponent(objKey.toString()).replaceAll(".", ENCODED_DOT);
      function action(param) {
        return handleAction(param, path, this);
      }
      Object.assign(action, {
        queryString: getActionQueryString(path),
        toString: () => action.queryString,
        // Progressive enhancement info for React.
        $$FORM_ACTION: function() {
          const searchParams = new URLSearchParams(action.toString());
          return {
            method: "POST",
            // `name` creates a hidden input.
            // It's unused by Astro, but we can't turn this off.
            // At least use a name that won't conflict with a user's formData.
            name: "_astroAction",
            action: "?" + searchParams.toString()
          };
        },
        // Note: `orThrow` does not have progressive enhancement info.
        // If you want to throw exceptions,
        //  you must handle those exceptions with client JS.
        async orThrow(param) {
          const { data, error } = await handleAction(param, path, this);
          if (error) throw error;
          return data;
        }
      });
      return toActionProxy(action, path + ".");
    }
  });
}
function getActionPath(action) {
  let path = `${"/".replace(/\/$/, "")}/_actions/${new URLSearchParams(action.toString()).get(ACTION_QUERY_PARAMS.actionName)}`;
  {
    path = appendForwardSlash(path);
  }
  return path;
}
async function handleAction(param, path, context) {
  if (context) {
    const pipeline = Reflect.get(context, apiContextRoutesSymbol);
    if (!pipeline) {
      throw astroCalledServerError();
    }
    const action = await pipeline.getAction(path);
    if (!action) throw new Error(`Action not found: ${path}`);
    return action.bind(context)(param);
  }
  const headers = new Headers();
  headers.set("Accept", "application/json");
  let body = param;
  if (!(body instanceof FormData)) {
    try {
      body = JSON.stringify(param);
    } catch (e) {
      throw new ActionError({
        code: "BAD_REQUEST",
        message: `Failed to serialize request body to JSON. Full error: ${e.message}`
      });
    }
    if (body) {
      headers.set("Content-Type", "application/json");
    } else {
      headers.set("Content-Length", "0");
    }
  }
  const rawResult = await fetch(
    getActionPath({
      toString() {
        return getActionQueryString(path);
      }
    }),
    {
      method: "POST",
      body,
      headers
    }
  );
  if (rawResult.status === 204) {
    return deserializeActionResult({ type: "empty", status: 204 });
  }
  return deserializeActionResult({
    type: rawResult.ok ? "data" : "error",
    body: await rawResult.text()
  });
}
toActionProxy();

const newsletterApplicationService$2 = new NewsletterApplicationService();
async function subscribeToNewsletter(email) {
  return await newsletterApplicationService$2.addToNewsletter(email);
}

const newsletterApplicationService$1 = new NewsletterApplicationService();
async function sendNewsletter(campaignTitle, subject, previewHeadline, html, test) {
  return await newsletterApplicationService$1.sendNewsletter(campaignTitle, subject, previewHeadline, html, test);
}

const newsletterApplicationService = new NewsletterApplicationService();
async function getNewsletterProgress(campaignTitle) {
  return await newsletterApplicationService.getNewsletterProgress(campaignTitle);
}

const FORMAT_LABELS = {
  "individual-coaching": "1:1 coaching",
  "team-workshop": "Team workshop",
  "team-program": "Multi-week team program",
  "adoption-coaching": "AI adoption coaching for leadership",
  talk: "Talk or keynote",
  "not-sure": "Not sure yet"
};
const AUDIENCE_LABELS = {
  individual: "Individual",
  company: "Company"
};
class AwsSesInquiryNotifier {
  constructor(config) {
    this.config = config;
    this.sesClient = new SESClient({
      region: AWS_REGION,
      credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY
      }
    });
  }
  sesClient;
  async notify(inquiry, earlierInquiries) {
    const inquiries = [inquiry, ...earlierInquiries];
    const earlierNote = earlierInquiries.length > 0 ? ` (+${earlierInquiries.length} earlier)` : "";
    const email = {
      Source: this.config.sourceEmail,
      Destination: { ToAddresses: [this.config.recipientEmail] },
      Message: {
        Subject: {
          Charset: "UTF-8",
          Data: `New training inquiry from ${toSingleLine(inquiry.name)}${earlierNote}`
        },
        Body: {
          Text: { Charset: "UTF-8", Data: this.renderText(inquiries) },
          Html: { Charset: "UTF-8", Data: this.renderHtml(inquiries) }
        }
      }
    };
    try {
      await this.sesClient.send(new SendEmailCommand({ ...email, ReplyToAddresses: [inquiry.email] }));
    } catch (error) {
      console.warn(`Notification for inquiry ${inquiry.id} failed, retrying without reply-to:`, error);
      await this.sesClient.send(new SendEmailCommand(email));
    }
  }
  describe(inquiry) {
    return [
      ["Name", inquiry.name],
      ["Email", inquiry.email],
      ["Organization", inquiry.organization ?? "-"],
      ["Writing as", AUDIENCE_LABELS[inquiry.audience]],
      ["Interested in", FORMAT_LABELS[inquiry.format]],
      ["Page language", inquiry.locale],
      ["Received", inquiry.createdAt.toISOString()],
      ["Inquiry ID", inquiry.id]
    ];
  }
  renderText(inquiries) {
    return inquiries.map((inquiry, index) => {
      const heading = index === 0 ? "" : `--- Earlier inquiry without a notification ---
`;
      const fields = this.describe(inquiry).map(([label, value]) => `${label}: ${toSingleLine(value)}`);
      return `${heading}${fields.join("\n")}

Message:
${inquiry.message}
`;
    }).join("\n");
  }
  renderHtml(inquiries) {
    const sections = inquiries.map((inquiry, index) => {
      const heading = index === 0 ? "" : `<p style="margin:24px 0 8px;padding-top:16px;border-top:1px solid #dddcd5;font-weight:600">Earlier inquiry without a notification</p>`;
      const rows = this.describe(inquiry).map(
        ([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#6b6a63">${escapeHtml(label)}</td><td style="padding:4px 0">${escapeHtml(toSingleLine(value))}</td></tr>`
      ).join("");
      return `${heading}<table style="border-collapse:collapse">${rows}</table><p style="margin:16px 0 4px;color:#6b6a63">Message</p><p style="margin:0;white-space:pre-wrap">${escapeHtml(inquiry.message)}</p>`;
    });
    return `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#26251f">${sections.join("")}</div>`;
  }
}
function toSingleLine(value) {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

class PostgresTrainingInquiryRepository {
  constructor(db = getDb()) {
    this.db = db;
  }
  async save(inquiry) {
    await this.db.insert(trainingInquiriesTable).values({
      id: inquiry.id,
      name: inquiry.name,
      email: inquiry.email,
      organization: inquiry.organization,
      audience: inquiry.audience,
      format: inquiry.format,
      message: inquiry.message,
      locale: inquiry.locale,
      createdAt: inquiry.createdAt,
      notifiedAt: inquiry.notifiedAt
    });
  }
  async markNotified(inquiries, notifiedAt) {
    if (inquiries.length === 0) {
      return;
    }
    await this.db.update(trainingInquiriesTable).set({ notifiedAt }).where(inArray(trainingInquiriesTable.id, inquiries.map((inquiry) => inquiry.id)));
  }
  async findWithoutNotification(limit) {
    const rows = await this.db.select().from(trainingInquiriesTable).where(isNull(trainingInquiriesTable.notifiedAt)).orderBy(asc(trainingInquiriesTable.createdAt)).limit(limit);
    return rows.map(
      (row) => TrainingInquiry.fromState({
        id: row.id,
        name: row.name,
        email: row.email,
        organization: row.organization,
        audience: row.audience,
        format: row.format,
        message: row.message,
        locale: row.locale,
        createdAt: row.createdAt,
        notifiedAt: row.notifiedAt
      })
    );
  }
  async countCreatedSince(since) {
    const rows = await this.db.select({ value: count() }).from(trainingInquiriesTable).where(gte(trainingInquiriesTable.createdAt, since));
    return rows[0]?.value ?? 0;
  }
  async findPositionSince(inquiry, since) {
    const createdBeforeOrIsInquiry = or(
      lt(trainingInquiriesTable.createdAt, inquiry.createdAt),
      and(eq(trainingInquiriesTable.createdAt, inquiry.createdAt), lte(trainingInquiriesTable.id, inquiry.id))
    );
    const rows = await this.db.select({ value: count() }).from(trainingInquiriesTable).where(and(gte(trainingInquiriesTable.createdAt, since), createdBeforeOrIsInquiry));
    return rows[0]?.value ?? 0;
  }
}

const DEFAULT_LIMITS = {
  maxNotificationsPerHour: 20,
  maxInquiriesPerHour: 200
};
const ONE_HOUR_IN_MS = 60 * 60 * 1e3;
const MAX_EARLIER_INQUIRIES_PER_EMAIL = 10;
class TrainingInquiryApplicationService {
  constructor(inquiryRepository = new PostgresTrainingInquiryRepository(), inquiryNotifier = new AwsSesInquiryNotifier({
    sourceEmail: "Sebastian Sigl <newsletter@sebastiansigl.com>",
    recipientEmail: "support@sebastiansigl.com"
  }), limits = DEFAULT_LIMITS, now = () => /* @__PURE__ */ new Date()) {
    this.inquiryRepository = inquiryRepository;
    this.inquiryNotifier = inquiryNotifier;
    this.limits = limits;
    this.now = now;
  }
  /**
   * Stores the inquiry and tells the site owner about it.
   *
   * The call only succeeds when the owner was told. Otherwise it throws, so the
   * form can ask the visitor to write an email instead:
   * - `TooManyInquiriesError` when an hourly limit is reached,
   * - `InquiryNotDeliveredError` when the notification email failed.
   * In both cases, except above the storage limit, the inquiry is stored and
   * travels with a later notification. A visitor who sends the form again
   * stores a second inquiry, which is the smaller problem.
   *
   * @returns the id of the stored inquiry, or `null` when a bot submission was dropped
   */
  async submitInquiry({ honeypot, ...draft }) {
    if (honeypot) {
      console.warn("Training inquiry dropped: the honeypot field was filled");
      return { id: null };
    }
    const inquiry = TrainingInquiry.submit(draft, this.now());
    const oneHourAgo = new Date(inquiry.createdAt.getTime() - ONE_HOUR_IN_MS);
    if (await this.inquiryRepository.countCreatedSince(oneHourAgo) >= this.limits.maxInquiriesPerHour) {
      throw new TooManyInquiriesError("The hourly storage limit is reached, the inquiry is not stored");
    }
    await this.inquiryRepository.save(inquiry);
    const position = await this.inquiryRepository.findPositionSince(inquiry, oneHourAgo);
    if (position > this.limits.maxNotificationsPerHour) {
      throw new TooManyInquiriesError(
        `Inquiry ${inquiry.id} is stored without a notification: it is number ${position} in the last hour`
      );
    }
    await this.notifyOwner(inquiry);
    return { id: inquiry.id };
  }
  /**
   * Sends one email for the new inquiry. Earlier inquiries without a notification
   * travel with it, so an inquiry whose email failed reaches the owner later.
   */
  async notifyOwner(inquiry) {
    let delivered;
    try {
      const withoutNotification = await this.inquiryRepository.findWithoutNotification(
        MAX_EARLIER_INQUIRIES_PER_EMAIL + 1
      );
      const earlierInquiries = withoutNotification.filter((earlier) => earlier.id !== inquiry.id).slice(0, MAX_EARLIER_INQUIRIES_PER_EMAIL);
      await this.inquiryNotifier.notify(inquiry, earlierInquiries);
      delivered = [inquiry, ...earlierInquiries];
    } catch (error) {
      throw new InquiryNotDeliveredError(inquiry.id, error);
    }
    try {
      await this.inquiryRepository.markNotified(delivered, this.now());
    } catch (error) {
      console.error(
        `The notification for inquiry ${inquiry.id} was sent, but it could not be marked as sent. The inquiry will appear again in a later notification:`,
        error
      );
    }
  }
}

const trainingInquiryApplicationService = new TrainingInquiryApplicationService();
async function submitTrainingInquiry(input) {
  return await trainingInquiryApplicationService.submitInquiry(input);
}

function requireAdmin(request) {
  if (!hasAdminCredentials(request.headers.get("authorization"), ADMIN_PASSWORD)) {
    throw new ActionError({ code: "UNAUTHORIZED", message: "Auth required" });
  }
}
function isDuplicateKeyError(error) {
  let current = error;
  while (current instanceof Error) {
    if (current.code === "23505") {
      return true;
    }
    if (current.message.includes("duplicate key")) {
      return true;
    }
    current = current.cause;
  }
  return false;
}
const server = {
  subscribeToNewsletter: defineAction({
    input: z.object({
      email: z.string()
    }),
    handler: async (input) => {
      try {
        await subscribeToNewsletter(input.email);
        return { success: true };
      } catch (error) {
        console.error(error);
        if (isDuplicateKeyError(error)) {
          throw new ActionError({
            code: "CONFLICT",
            message: "You're already subscribed."
          });
        }
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong. Please try again."
        });
      }
    }
  }),
  submitTrainingInquiry: defineAction({
    // The domain validates the content. The schema only bounds the size of the
    // request; the limits leave room for whitespace that the domain trims.
    input: z.object({
      name: z.string().max(2 * INQUIRY_LIMITS.nameMaxLength),
      email: z.string().max(2 * INQUIRY_LIMITS.emailMaxLength),
      organization: z.string().max(2 * INQUIRY_LIMITS.organizationMaxLength).optional(),
      audience: z.string().max(40),
      format: z.string().max(40),
      message: z.string().max(2 * INQUIRY_LIMITS.messageMaxLength),
      locale: z.string().max(10),
      // Hidden from people, so only bots fill it. A bot gets the same answer as a person.
      honeypot: z.string().max(200).optional()
    }),
    handler: async (input) => {
      try {
        await submitTrainingInquiry(input);
        return { success: true };
      } catch (error) {
        if (error instanceof InvalidTrainingInquiryError) {
          throw new ActionError({ code: "BAD_REQUEST", message: error.field });
        }
        if (error instanceof TooManyInquiriesError) {
          console.warn(`Training inquiry not delivered: ${error.message}`);
          throw new ActionError({
            code: "TOO_MANY_REQUESTS",
            message: "Too many inquiries right now. Please try again later."
          });
        }
        console.error(error);
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Something went wrong. Please try again."
        });
      }
    }
  }),
  admin: {
    sendNewsletter: defineAction({
      input: z.object({
        campaignTitle: z.string(),
        subject: z.string(),
        previewHeadline: z.string(),
        html: z.string(),
        test: z.boolean()
      }),
      handler: async (input, context) => {
        requireAdmin(context.request);
        try {
          console.log("Sending newsletter");
          return await sendNewsletter(input.campaignTitle, input.subject, input.previewHeadline, input.html, input.test);
        } catch (error) {
          console.error(error);
        }
      }
    }),
    getNewsletterProgress: defineAction({
      input: z.object({
        campaignTitle: z.string()
      }),
      handler: async (input, context) => {
        requireAdmin(context.request);
        try {
          return await getNewsletterProgress(input.campaignTitle);
        } catch (error) {
          console.error("Error getting newsletter progress:", error);
          throw new Error("Failed to get newsletter progress");
        }
      }
    })
  }
};

export { server };
