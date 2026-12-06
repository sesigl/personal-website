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

  async notify(inquiry: TrainingInquiry): Promise<void> {
    const fields = this.describe(inquiry);

    await this.sesClient.send(
      new SendEmailCommand({
        Source: this.config.sourceEmail,
        Destination: { ToAddresses: [this.config.recipientEmail] },
        // "Reply" in the mail client answers the person who sent the inquiry.
        ReplyToAddresses: [inquiry.email],
        Message: {
          Subject: {
            Charset: "UTF-8",
            Data: `New training inquiry from ${toSingleLine(inquiry.name)}`,
          },
          Body: {
            Text: { Charset: "UTF-8", Data: this.renderText(fields, inquiry.message) },
            Html: { Charset: "UTF-8", Data: this.renderHtml(fields, inquiry.message) },
          },
        },
      })
    );
  }

  private describe(inquiry: TrainingInquiry): [string, string][] {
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

  private renderText(fields: [string, string][], message: string): string {
    const lines = fields.map(([label, value]) => `${label}: ${toSingleLine(value)}`);
    return `${lines.join("\n")}\n\nMessage:\n${message}\n`;
  }

  private renderHtml(fields: [string, string][], message: string): string {
    const rows = fields
      .map(
        ([label, value]) =>
          `<tr><td style="padding:4px 16px 4px 0;color:#6b6a63">${escapeHtml(label)}</td><td style="padding:4px 0">${escapeHtml(toSingleLine(value))}</td></tr>`
      )
      .join("");

    return `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#26251f"><table style="border-collapse:collapse">${rows}</table><p style="margin:16px 0 4px;color:#6b6a63">Message</p><p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p></div>`;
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
