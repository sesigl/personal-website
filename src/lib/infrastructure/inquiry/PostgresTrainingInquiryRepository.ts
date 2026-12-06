import { count, eq, gte } from "drizzle-orm";
import TrainingInquiry, {
  type InquiryAudience,
  type InquiryFormat,
  type InquiryLocale,
} from "../../domain/inquiry/TrainingInquiry";
import type TrainingInquiryRepository from "../../domain/inquiry/TrainingInquiryRepository";
import { type Database, getDb } from "../db";
import { trainingInquiriesTable } from "../db/schema";

export default class PostgresTrainingInquiryRepository implements TrainingInquiryRepository {
  constructor(private readonly db: Database = getDb()) {}

  async save(inquiry: TrainingInquiry): Promise<void> {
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
      notifiedAt: inquiry.notifiedAt,
    });
  }

  async updateNotification(inquiry: TrainingInquiry): Promise<void> {
    await this.db
      .update(trainingInquiriesTable)
      .set({ notifiedAt: inquiry.notifiedAt })
      .where(eq(trainingInquiriesTable.id, inquiry.id));
  }

  async findById(id: string): Promise<TrainingInquiry | null> {
    const rows = await this.db
      .select()
      .from(trainingInquiriesTable)
      .where(eq(trainingInquiriesTable.id, id))
      .limit(1);

    if (rows.length === 0) {
      return null;
    }

    const row = rows[0];

    return TrainingInquiry.fromState({
      id: row.id,
      name: row.name,
      email: row.email,
      organization: row.organization,
      audience: row.audience as InquiryAudience,
      format: row.format as InquiryFormat,
      message: row.message,
      locale: row.locale as InquiryLocale,
      createdAt: row.createdAt,
      notifiedAt: row.notifiedAt,
    });
  }

  async countCreatedSince(since: Date): Promise<number> {
    const rows = await this.db
      .select({ value: count() })
      .from(trainingInquiriesTable)
      .where(gte(trainingInquiriesTable.createdAt, since));

    return rows[0]?.value ?? 0;
  }
}
