import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { AWS_ACCESS_KEY_ID, AWS_REGION, AWS_SECRET_ACCESS_KEY } from "astro:env/server";
import type InquiryNotifier from "../../domain/inquiry/InquiryNotifier";
import type TrainingInquiry from "../../domain/inquiry/TrainingInquiry";

interface InquiryNotifierConfig {
  /** A sender address that is verified in AWS SES. */
  sourceEmail: string;
  /** The inbox that receives new inquiries. */
  recipientEmail: string;
}

const FORMAT_LABELS: Record<TrainingInquiry["format"], string> = {
  "individual-coaching": "1:1 coaching",
  "team-workshop": "Team workshop",
  "team-program": "Multi-week team program",
  "adoption-coaching": "AI adoption coaching for leadership",
  talk: "Talk or keynote",
  "not-sure": "Not sure yet",
};

const AUDIENCE_LABELS: Record<TrainingInquiry["audience"], string> = {
  individual: "Individual",
  company: "Company",
};

type Field = [label: string, value: string];

export default class AwsSesInquiryNotifier implements InquiryNotifier {
  private readonly sesClient: SESClient;

  constructor(private readonly config: InquiryNotifierConfig) {
    this.sesClient = new SESClient({
      region: AWS_REGION,
      credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY,
      },
    });
  }

  async notify(inquiry: TrainingInquiry, earlierInquiries: TrainingInquiry[]): Promise<void> {
    const inquiries = [inquiry, ...earlierInquiries];
    const earlierNote = earlierInquiries.length > 0 ? ` (+${earlierInquiries.length} earlier)` : "";

    const email = {
      Source: this.config.sourceEmail,
      Destination: { ToAddresses: [this.config.recipientEmail] },
      Message: {
        Subject: {
          Charset: "UTF-8",
          Data: `New training inquiry from ${toSingleLine(inquiry.name)}${earlierNote}`,
        },
        Body: {
          Text: { Charset: "UTF-8", Data: this.renderText(inquiries) },
          Html: { Charset: "UTF-8", Data: this.renderHtml(inquiries) },
        },
      },
    };

    try {
      // "Reply" in the mail client answers the person who sent the inquiry.
      await this.sesClient.send(new SendEmailCommand({ ...email, ReplyToAddresses: [inquiry.email] }));
    } catch (error) {
      // SES can refuse a reply-to address it does not like. The address is also in
      // the body, so the notification is worth sending without the header.
      console.warn(`Notification for inquiry ${inquiry.id} failed, retrying without reply-to:`, error);
      await this.sesClient.send(new SendEmailCommand(email));
    }
  }

  private describe(inquiry: TrainingInquiry): Field[] {
    return [
      ["Name", inquiry.name],
      ["Email", inquiry.email],
      ["Organization", inquiry.organization ?? "-"],
      ["Writing as", AUDIENCE_LABELS[inquiry.audience]],
      ["Interested in", FORMAT_LABELS[inquiry.format]],
      ["Page language", inquiry.locale],
      ["Received", inquiry.createdAt.toISOString()],
      ["Inquiry ID", inquiry.id],
    ];
  }

  private renderText(inquiries: TrainingInquiry[]): string {
    return inquiries
      .map((inquiry, index) => {
        const heading = index === 0 ? "" : `--- Earlier inquiry without a notification ---\n`;
        const fields = this.describe(inquiry).map(([label, value]) => `${label}: ${toSingleLine(value)}`);

        return `${heading}${fields.join("\n")}\n\nMessage:\n${inquiry.message}\n`;
      })
      .join("\n");
  }

  private renderHtml(inquiries: TrainingInquiry[]): string {
    const sections = inquiries.map((inquiry, index) => {
      const heading =
        index === 0
          ? ""
          : `<p style="margin:24px 0 8px;padding-top:16px;border-top:1px solid #dddcd5;font-weight:600">Earlier inquiry without a notification</p>`;
      const rows = this.describe(inquiry)
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 16px 4px 0;color:#6b6a63">${escapeHtml(label)}</td><td style="padding:4px 0">${escapeHtml(toSingleLine(value))}</td></tr>`
        )
        .join("");

      return `${heading}<table style="border-collapse:collapse">${rows}</table><p style="margin:16px 0 4px;color:#6b6a63">Message</p><p style="margin:0;white-space:pre-wrap">${escapeHtml(inquiry.message)}</p>`;
    });

    return `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#26251f">${sections.join("")}</div>`;
  }
}

function toSingleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
