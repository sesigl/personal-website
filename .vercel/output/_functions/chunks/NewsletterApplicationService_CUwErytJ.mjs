import { pgTable, varchar, date, uuid, text, integer, timestamp, index } from 'drizzle-orm/pg-core';
import { eq, and, inArray } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/neon-http';
import { D as DATABASE_URL, a as AWS_REGION, b as AWS_ACCESS_KEY_ID, c as AWS_SECRET_ACCESS_KEY } from './server_BKS9XN8k.mjs';
import { SESClient, CreateTemplateCommand, DeleteTemplateCommand, SendBulkTemplatedEmailCommand } from '@aws-sdk/client-ses';

var usersTable = pgTable("users", {
  email: varchar().primaryKey(),
  creationDate: date().defaultNow().notNull(),
  unsubscribeKey: uuid().defaultRandom().unique().notNull()
});
var newsletterCampaignsTable = pgTable("newsletter_campaigns", {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar().unique().notNull(),
  subject: varchar().notNull(),
  htmlContent: text("html_content").notNull(),
  previewText: varchar("preview_text"),
  status: varchar().notNull().default("pending"),
  totalRecipients: integer("total_recipients").notNull(),
  processedCount: integer("processed_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at")
});
var emailDeliveriesTable = pgTable("email_deliveries", {
  id: uuid().primaryKey().defaultRandom(),
  campaignId: uuid("campaign_id").references(() => newsletterCampaignsTable.id).notNull(),
  recipientEmail: varchar("recipient_email").notNull(),
  status: varchar().notNull().default("pending"),
  sentAt: timestamp("sent_at"),
  errorMessage: text("error_message")
});
var trainingInquiriesTable = pgTable("training_inquiries", {
  id: uuid().primaryKey(),
  name: varchar().notNull(),
  email: varchar().notNull(),
  organization: varchar(),
  audience: varchar().notNull(),
  format: varchar().notNull(),
  message: text().notNull(),
  locale: varchar().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  notifiedAt: timestamp("notified_at")
}, (table) => [
  index("training_inquiries_created_at_idx").on(table.createdAt)
]);

let db;
function getDb() {
  if (!db) {
    db = drizzle(DATABASE_URL);
  }
  return db;
}

class Contact {
  constructor(email, unsubscribeKey) {
    this.email = email;
    this.unsubscribeKey = unsubscribeKey;
  }
}

class PostgresContactsRepository {
  constructor(db = getDb()) {
    this.db = db;
  }
  async findAllContacts() {
    const contacts = await this.db.select().from(usersTable).execute();
    return contacts.map((contact) => new Contact(contact.email, contact.unsubscribeKey));
  }
  async deleteEmailFromNewsletter(unsubscribeKey) {
    const result = await this.db.delete(usersTable).where(eq(usersTable.unsubscribeKey, unsubscribeKey)).execute();
    if (result.rowCount === 0) {
      throw new Error(`No user found with unsubscribeKey ${unsubscribeKey}`);
    }
  }
  async createContact(email) {
    const createdContacts = await this.db.insert(usersTable).values([{ email }]).returning();
    return new Contact(createdContacts[0].email, createdContacts[0].unsubscribeKey);
  }
}

const UNSUBSCRIBE_KEY_PLACEHOLDER = "unsubscribeKey";
class Newsletter {
  subject;
  previewText;
  htmlTemplate;
  recipients;
  // Campaign tracking properties
  title;
  status = "pending";
  createdAt;
  startedAt;
  completedAt;
  emailDeliveries = [];
  constructor(subject, previewText, htmlTemplate, recipients, title) {
    this.subject = subject;
    this.previewText = previewText;
    this.htmlTemplate = this.injectPreviewText(htmlTemplate);
    this.recipients = recipients;
    this.title = title;
    this.createdAt = /* @__PURE__ */ new Date();
    this.validate();
    this.initializeEmailDeliveries();
  }
  static create(title, subject, previewText, htmlTemplate, contacts, unsubscribeKeyPlaceholder, testMode = false, testEmail = "test@example.com") {
    if (!title || title.trim() === "") {
      throw new Error("Campaign title cannot be empty");
    }
    if (!subject || subject.trim() === "") {
      throw new Error("Campaign subject cannot be empty");
    }
    if (!htmlTemplate || htmlTemplate.trim() === "") {
      throw new Error("Campaign HTML template cannot be empty");
    }
    let filteredContacts = contacts;
    if (testMode) {
      filteredContacts = contacts.filter((contact) => contact.email === testEmail);
    }
    const recipients = filteredContacts.map((contact) => ({
      email: contact.email,
      placeholders: {
        [unsubscribeKeyPlaceholder]: contact.unsubscribeKey
      }
    }));
    return new Newsletter(subject, previewText, htmlTemplate, recipients, title);
  }
  initializeEmailDeliveries() {
    if (this.title) {
      this.emailDeliveries = this.recipients.map((recipient) => ({
        recipientEmail: recipient.email,
        status: "pending"
      }));
    }
  }
  validate() {
    const pattern = /{{\s*([\w-]+)\s*}}/g;
    const requiredPlaceholders = /* @__PURE__ */ new Set();
    let match;
    while ((match = pattern.exec(this.htmlTemplate)) !== null) {
      requiredPlaceholders.add(match[1]);
    }
    for (const r of this.recipients) {
      for (const placeholder of requiredPlaceholders) {
        if (!r.placeholders[placeholder]) {
          throw new Error(`Missing placeholder "${placeholder}" for recipient "${r.email}".`);
        }
      }
    }
  }
  injectPreviewText(html) {
    const padding = [
      " ".repeat(100),
      // Non-breaking spaces
      "&#8203;".repeat(50),
      // Zero-width space HTML entity
      "‌".repeat(50),
      // Zero-width non-joiner
      "&zwnj;".repeat(50),
      // Zero-width non-joiner HTML entity
      "<!---->".repeat(10)
      // Empty HTML comments
    ].join("");
    const previewTextDiv = `
      <!--[if !mso]><!-->
      <div style="display:none;width:0;height:0;max-height:0;max-width:0;overflow:hidden;font-size:1px;line-height:1px;color:#fff;opacity:0;">
        ${this.previewText}${padding}
      </div>
      <!-- <![endif]-->
      <!-- Preheader spacing -->
      <div style="display: none; max-height: 0px; overflow: hidden;">
        &nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌&nbsp;‌
      </div>`;
    return `${previewTextDiv}${html}`;
  }
  getSubject() {
    return this.subject;
  }
  getHtmlTemplate() {
    return this.htmlTemplate;
  }
  getRecipients() {
    return this.recipients.map((r) => ({
      email: r.email,
      templateData: r.placeholders
    }));
  }
  getPreviewText() {
    return this.previewText;
  }
  // Campaign tracking methods
  getTitle() {
    return this.title;
  }
  getStatus() {
    return this.status;
  }
  getTotalRecipients() {
    return this.recipients.length;
  }
  getProgressPercentage() {
    if (this.recipients.length === 0) return 100;
    const successfulDeliveries = this.emailDeliveries.filter((d) => d.status === "sent").length;
    return Math.round(successfulDeliveries / this.recipients.length * 100);
  }
  getCreatedAt() {
    return this.createdAt;
  }
  getStartedAt() {
    return this.startedAt;
  }
  getCompletedAt() {
    return this.completedAt;
  }
  getEmailDeliveries() {
    return [...this.emailDeliveries];
  }
  getNextBatch(batchSize) {
    const pendingDeliveries = this.emailDeliveries.filter((d) => d.status === "pending");
    return pendingDeliveries.slice(0, batchSize).map((delivery) => {
      const recipient = this.recipients.find((r) => r.email === delivery.recipientEmail);
      return {
        email: delivery.recipientEmail,
        templateData: recipient?.placeholders || {}
      };
    });
  }
  processBatch(results) {
    if (!this.startedAt) {
      this.startedAt = /* @__PURE__ */ new Date();
      this.status = "in_progress";
    }
    for (const result of results) {
      const delivery = this.emailDeliveries.find((d) => d.recipientEmail === result.email);
      if (delivery) {
        if (result.success) {
          delivery.status = "sent";
          delivery.sentAt = /* @__PURE__ */ new Date();
          delivery.errorMessage = undefined;
        } else {
          delivery.status = "failed";
          delivery.errorMessage = result.error;
          delivery.sentAt = undefined;
        }
      }
    }
    const hasPendingDeliveries = this.emailDeliveries.some((d) => d.status === "pending");
    if (!hasPendingDeliveries) {
      this.status = "completed";
      this.completedAt = /* @__PURE__ */ new Date();
    }
  }
  resetFailedToPending() {
    this.emailDeliveries.forEach((delivery) => {
      if (delivery.status === "failed") {
        delivery.status = "pending";
        delivery.errorMessage = undefined;
        delivery.sentAt = undefined;
      }
    });
  }
  isEmpty() {
    return this.recipients.length === 0;
  }
  prepareForResume() {
    const hasFailedDeliveries = this.emailDeliveries.some((d) => d.status === "failed");
    if (hasFailedDeliveries) {
      this.resetFailedToPending();
      this.status = "pending";
      this.completedAt = undefined;
    }
  }
  hasPendingDeliveries() {
    return this.emailDeliveries.some((d) => d.status === "pending");
  }
  shouldStopProcessing() {
    return this.status === "completed";
  }
  getSuccessfulDeliveryCount() {
    return this.emailDeliveries.filter((d) => d.status === "sent").length;
  }
}

class AwsSesNewsletterClient {
  sesClient;
  config;
  constructor(config) {
    this.config = {
      ...config
    };
    this.sesClient = new SESClient({
      region: AWS_REGION,
      credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY
      }
    });
  }
  async sendEmails(newsletter) {
    const templateName = this.generateTemplateName("newsletter");
    let templateCreated = false;
    try {
      await this.createNewsletterTemplate(templateName, newsletter);
      templateCreated = true;
      const recipients = newsletter.getRecipients();
      await this.sendBulkEmails(templateName, recipients);
    } finally {
      if (templateCreated) {
        await this.deleteTemplate(templateName);
      }
    }
  }
  async sendBatch(recipients, template) {
    if (this.isEmptyRecipientList(recipients)) {
      return [];
    }
    const isTestMode = recipients.length > 1 && recipients.every((r) => r.email === recipients[0].email);
    if (isTestMode) {
      const isRunningTests = process.env.NODE_ENV === "test" || process.env.VITEST === "true";
      const delay = isRunningTests ? 100 : 2e3;
      console.log(`Test mode detected: Adding delay (${delay}ms) for progress visualization...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    const templateName = this.generateTemplateName("newsletter-batch");
    let templateCreated = false;
    try {
      await this.createBatchTemplate(templateName, template);
      templateCreated = true;
      return await this.processRecipientsInChunks(templateName, recipients);
    } finally {
      if (templateCreated) {
        await this.deleteTemplate(templateName);
      }
    }
  }
  async createTemplate(template) {
    const command = new CreateTemplateCommand({
      Template: {
        TemplateName: template.name,
        SubjectPart: template.subject,
        HtmlPart: template.htmlContent,
        TextPart: template.textContent
      }
    });
    try {
      await this.sesClient.send(command);
      console.log(`Created email template: ${template.name}`);
    } catch (error) {
      throw new Error(`Failed to create email template: ${error.message}`);
    }
  }
  async deleteTemplate(templateName) {
    try {
      await this.sesClient.send(new DeleteTemplateCommand({
        TemplateName: templateName
      }));
      console.log(`Deleted template ${templateName}`);
    } catch (error) {
      console.warn(`Failed to delete template ${templateName}:`, error);
    }
  }
  async sendBulkEmails(templateName, recipients) {
    console.log(`Sending email to ${recipients.length} recipients...`);
    for (let i = 0; i < recipients.length; i += this.config.maxBatchSize) {
      const chunk = recipients.slice(i, i + this.config.maxBatchSize);
      const command = new SendBulkTemplatedEmailCommand({
        Source: this.config.sourceEmail,
        Template: templateName,
        DefaultTemplateData: JSON.stringify({}),
        Destinations: chunk.map((recipient) => ({
          Destination: { ToAddresses: [recipient.email] },
          ReplacementTemplateData: JSON.stringify(recipient.templateData)
        }))
      });
      try {
        await this.sesClient.send(command);
        console.log(`Sent email batch (${i / this.config.maxBatchSize + 1})`);
      } catch (error) {
        console.error("Failed to send email batch:", error);
        throw new Error(`Failed to send email batch (${i / this.config.maxBatchSize + 1}): ${error.message}`);
      }
    }
  }
  async sendBatchChunk(templateName, recipients) {
    const command = this.createBulkEmailCommand(templateName, recipients);
    try {
      const response = await this.sesClient.send(command);
      console.log(`Sent batch of ${recipients.length} emails`);
      return this.processEmailResponse(response, recipients);
    } catch (error) {
      console.error("Failed to send email batch:", error);
      return this.createFailedResults(recipients, error.message);
    }
  }
  generateTemplateName(prefix) {
    return `${prefix}-${Date.now()}`;
  }
  async createNewsletterTemplate(templateName, newsletter) {
    await this.createTemplate({
      name: templateName,
      subject: newsletter.getSubject(),
      htmlContent: newsletter.getHtmlTemplate(),
      textContent: this.stripHtmlTags(newsletter.getHtmlTemplate())
    });
  }
  async createBatchTemplate(templateName, template) {
    await this.createTemplate({
      name: templateName,
      subject: template.subject,
      htmlContent: template.htmlContent,
      textContent: this.stripHtmlTags(template.htmlContent)
    });
  }
  stripHtmlTags(html) {
    return html.replace(/<[^>]*>/g, "");
  }
  isEmptyRecipientList(recipients) {
    return recipients.length === 0;
  }
  async processRecipientsInChunks(templateName, recipients) {
    const results = [];
    for (let i = 0; i < recipients.length; i += this.config.maxBatchSize) {
      const chunk = recipients.slice(i, i + this.config.maxBatchSize);
      const batchResults = await this.sendBatchChunk(templateName, chunk);
      results.push(...batchResults);
    }
    return results;
  }
  createBulkEmailCommand(templateName, recipients) {
    return new SendBulkTemplatedEmailCommand({
      Source: this.config.sourceEmail,
      Template: templateName,
      DefaultTemplateData: JSON.stringify({}),
      Destinations: recipients.map((recipient) => ({
        Destination: { ToAddresses: [recipient.email] },
        ReplacementTemplateData: JSON.stringify(recipient.templateData)
      }))
    });
  }
  processEmailResponse(response, recipients) {
    if (response.Status) {
      return recipients.map((recipient, index) => {
        const status = response.Status[index];
        return {
          email: recipient.email,
          success: status.Status === "Success",
          error: status.Status !== "Success" ? status.Error || "Unknown error" : undefined
        };
      });
    }
    return this.createSuccessfulResults(recipients);
  }
  createSuccessfulResults(recipients) {
    return recipients.map((recipient) => ({
      email: recipient.email,
      success: true
    }));
  }
  createFailedResults(recipients, errorMessage) {
    return recipients.map((recipient) => ({
      email: recipient.email,
      success: false,
      error: errorMessage
    }));
  }
}

class PostgresNewsletterRepository {
  constructor(db = getDb()) {
    this.db = db;
  }
  async findByTitle(title) {
    const campaigns = await this.db.select().from(newsletterCampaignsTable).where(eq(newsletterCampaignsTable.title, title));
    if (campaigns.length === 0) {
      return null;
    }
    const campaign = campaigns[0];
    const deliveries = await this.db.select({
      recipientEmail: emailDeliveriesTable.recipientEmail,
      status: emailDeliveriesTable.status,
      sentAt: emailDeliveriesTable.sentAt,
      errorMessage: emailDeliveriesTable.errorMessage,
      unsubscribeKey: usersTable.unsubscribeKey
    }).from(emailDeliveriesTable).leftJoin(usersTable, eq(emailDeliveriesTable.recipientEmail, usersTable.email)).where(eq(emailDeliveriesTable.campaignId, campaign.id));
    const contacts = deliveries.map(
      (delivery) => new Contact(delivery.recipientEmail, delivery.unsubscribeKey || "missing-key")
    );
    const newsletter = Newsletter.create(
      campaign.title,
      campaign.subject,
      campaign.previewText || "",
      campaign.htmlContent,
      contacts,
      UNSUBSCRIBE_KEY_PLACEHOLDER
    );
    const completedResults = deliveries.filter((d) => d.status !== "pending").map((delivery) => ({
      email: delivery.recipientEmail,
      success: delivery.status === "sent",
      error: delivery.errorMessage || undefined
    }));
    if (completedResults.length > 0) {
      newsletter.processBatch(completedResults);
    }
    return newsletter;
  }
  async save(newsletter) {
    const [campaign] = await this.db.insert(newsletterCampaignsTable).values({
      title: newsletter.getTitle(),
      // Safe because Newsletter.createCampaign validates this
      subject: newsletter.getSubject(),
      htmlContent: newsletter.getHtmlTemplate(),
      previewText: newsletter.getPreviewText(),
      status: newsletter.getStatus(),
      totalRecipients: newsletter.getTotalRecipients(),
      processedCount: this.getSuccessfulDeliveryCount(newsletter),
      createdAt: newsletter.getCreatedAt(),
      startedAt: newsletter.getStartedAt(),
      completedAt: newsletter.getCompletedAt()
    }).returning();
    const deliveries = newsletter.getEmailDeliveries();
    if (deliveries.length > 0) {
      await this.db.insert(emailDeliveriesTable).values(deliveries.map((delivery) => ({
        campaignId: campaign.id,
        recipientEmail: delivery.recipientEmail,
        status: delivery.status,
        sentAt: delivery.sentAt,
        errorMessage: delivery.errorMessage
      })));
    }
  }
  async update(newsletter) {
    await this.db.update(newsletterCampaignsTable).set({
      status: newsletter.getStatus(),
      processedCount: this.getSuccessfulDeliveryCount(newsletter),
      startedAt: newsletter.getStartedAt(),
      completedAt: newsletter.getCompletedAt()
    }).where(eq(newsletterCampaignsTable.title, newsletter.getTitle()));
    const deliveries = newsletter.getEmailDeliveries();
    if (deliveries.length > 0) {
      const campaigns = await this.db.select({ id: newsletterCampaignsTable.id }).from(newsletterCampaignsTable).where(eq(newsletterCampaignsTable.title, newsletter.getTitle()));
      if (campaigns.length > 0) {
        const campaignId = campaigns[0].id;
        const deliveriesByStatus = /* @__PURE__ */ new Map();
        for (const delivery of deliveries) {
          const key = `${delivery.status}-${delivery.sentAt?.toISOString() || "null"}-${delivery.errorMessage || "null"}`;
          if (!deliveriesByStatus.has(key)) {
            deliveriesByStatus.set(key, []);
          }
          deliveriesByStatus.get(key).push(delivery);
        }
        for (const [, groupDeliveries] of deliveriesByStatus) {
          const emails = groupDeliveries.map((d) => d.recipientEmail);
          const firstDelivery = groupDeliveries[0];
          await this.db.update(emailDeliveriesTable).set({
            status: firstDelivery.status,
            sentAt: firstDelivery.sentAt,
            errorMessage: firstDelivery.errorMessage
          }).where(
            and(
              eq(emailDeliveriesTable.campaignId, campaignId),
              inArray(emailDeliveriesTable.recipientEmail, emails)
            )
          );
        }
      }
    }
  }
  getSuccessfulDeliveryCount(newsletter) {
    return newsletter.getEmailDeliveries().filter((d) => d.status === "sent").length;
  }
}

class NewsletterApplicationService {
  constructor(newsletterClient = new PostgresContactsRepository(), newsletterSender = new AwsSesNewsletterClient({
    sourceEmail: "Sebastian Sigl <newsletter@sebastiansigl.com>",
    maxBatchSize: 50
  }), newsletterRepository = new PostgresNewsletterRepository()) {
    this.newsletterClient = newsletterClient;
    this.newsletterSender = newsletterSender;
    this.newsletterRepository = newsletterRepository;
  }
  async addToNewsletter(email) {
    return await this.newsletterClient.createContact(email);
  }
  async removeFromNewsletter(unsubscribeKey) {
    await this.newsletterClient.deleteEmailFromNewsletter(unsubscribeKey);
  }
  async sendNewsletter(campaignTitle, subject, previewText, htmlTemplate, test) {
    console.log(`Starting newsletter campaign: ${campaignTitle}`);
    const { newsletter, isNewCampaign } = await this.getOrCreateCampaign(
      campaignTitle,
      subject,
      previewText,
      htmlTemplate,
      test
    );
    if (newsletter.isEmpty()) {
      return this.createEmptyCampaignResult(isNewCampaign, campaignTitle, test);
    }
    await this.executeCampaign(newsletter, campaignTitle);
    return this.createCampaignResult(newsletter, isNewCampaign, campaignTitle, test);
  }
  async getNewsletterProgress(campaignTitle) {
    const newsletter = await this.newsletterRepository.findByTitle(campaignTitle);
    if (!newsletter) {
      return null;
    }
    const deliveries = newsletter.getEmailDeliveries();
    const isTest = deliveries.length === 1;
    return this.createCampaignResult(newsletter, false, campaignTitle, isTest);
  }
  async getOrCreateCampaign(campaignTitle, subject, previewText, htmlTemplate, test) {
    const existingNewsletter = await this.newsletterRepository.findByTitle(campaignTitle);
    if (existingNewsletter) {
      await this.resumeExistingCampaign(existingNewsletter, campaignTitle);
      return { newsletter: existingNewsletter, isNewCampaign: false };
    }
    const newNewsletter = await this.createNewCampaign(
      campaignTitle,
      subject,
      previewText,
      htmlTemplate,
      test
    );
    return { newsletter: newNewsletter, isNewCampaign: true };
  }
  async resumeExistingCampaign(newsletter, campaignTitle) {
    console.log(`Resuming existing campaign: ${campaignTitle} (Status: ${newsletter.getStatus()})`);
    const originalStatus = newsletter.getStatus();
    newsletter.prepareForResume();
    if (newsletter.getStatus() !== originalStatus) {
      await this.newsletterRepository.update(newsletter);
    }
  }
  async createNewCampaign(campaignTitle, subject, previewText, htmlTemplate, test) {
    console.log(`Creating new campaign: ${campaignTitle}`);
    const contacts = await this.newsletterClient.findAllContacts();
    const newsletter = Newsletter.create(
      campaignTitle,
      subject,
      previewText,
      htmlTemplate,
      contacts,
      UNSUBSCRIBE_KEY_PLACEHOLDER,
      test,
      "akrillo89@gmail.com"
    );
    await this.newsletterRepository.save(newsletter);
    return newsletter;
  }
  createEmptyCampaignResult(isNewCampaign, campaignTitle, isTest) {
    console.log(`Campaign ${campaignTitle} has no recipients - marking as completed`);
    return {
      isNewCampaign,
      status: "completed",
      totalRecipients: 0,
      processedCount: 0,
      progressPercentage: 100,
      hasFailures: false,
      campaignTitle,
      isTest
    };
  }
  async executeCampaign(newsletter, campaignTitle) {
    console.log(`Executing campaign: ${campaignTitle}`);
    const batchSize = 10;
    while (newsletter.hasPendingDeliveries() && !newsletter.shouldStopProcessing()) {
      const nextBatch = newsletter.getNextBatch(batchSize);
      if (nextBatch.length === 0) {
        console.log(`Campaign ${campaignTitle} - no more pending emails to process`);
        break;
      }
      console.log(`Processing batch of ${nextBatch.length} emails for campaign ${campaignTitle}`);
      try {
        const batchResults = await this.newsletterSender.sendBatch(nextBatch, {
          subject: newsletter.getSubject(),
          htmlContent: newsletter.getHtmlTemplate()
        });
        const failedEmails = batchResults.filter((r) => !r.success);
        if (failedEmails.length > 0) {
          console.warn(`Campaign ${campaignTitle} - ${failedEmails.length} emails failed in batch:`);
          failedEmails.forEach((failed) => {
            console.warn(`  ❌ ${failed.email}: ${failed.error}`);
          });
        }
        const successfulEmails = batchResults.filter((r) => r.success);
        if (successfulEmails.length > 0) {
          console.log(`Campaign ${campaignTitle} - ${successfulEmails.length} emails sent successfully in batch`);
        }
        newsletter.processBatch(batchResults);
      } catch (error) {
        const failedResults = nextBatch.map((recipient) => ({
          email: recipient.email,
          success: false,
          error: error.message
        }));
        newsletter.processBatch(failedResults);
        console.error(`Campaign ${campaignTitle} - entire batch failed:`, error);
        console.warn(`Campaign ${campaignTitle} - ${nextBatch.length} emails marked as failed due to batch error`);
      }
      await this.newsletterRepository.update(newsletter);
      console.log(`Batch completed. Progress: ${newsletter.getProgressPercentage()}%`);
      if (newsletter.hasPendingDeliveries()) {
        await new Promise((resolve) => setTimeout(resolve, 750));
      }
    }
  }
  createCampaignResult(newsletter, isNewCampaign, campaignTitle, isTest) {
    const deliveries = newsletter.getEmailDeliveries();
    const hasFailures = deliveries.some((d) => d.status === "failed");
    const successCount = newsletter.getSuccessfulDeliveryCount();
    const failureCount = deliveries.filter((d) => d.status === "failed").length;
    const totalRecipients = newsletter.getTotalRecipients();
    console.log(`Campaign ${campaignTitle} finished with status: ${newsletter.getStatus()}`);
    console.log(`Campaign ${campaignTitle} summary: ${successCount}/${totalRecipients} emails sent successfully`);
    if (hasFailures) {
      console.warn(`Campaign ${campaignTitle} - ${failureCount} emails failed:`);
      deliveries.filter((d) => d.status === "failed").forEach((failed) => {
        console.warn(`  ❌ ${failed.recipientEmail}: ${failed.errorMessage || "Unknown error"}`);
      });
      console.log(`Campaign ${campaignTitle} - You can retry the campaign to resend failed emails`);
    }
    return {
      isNewCampaign,
      status: newsletter.getStatus(),
      totalRecipients,
      processedCount: successCount,
      progressPercentage: newsletter.getProgressPercentage(),
      hasFailures,
      campaignTitle,
      isTest
    };
  }
}

export { NewsletterApplicationService as N, getDb as g, trainingInquiriesTable as t };
