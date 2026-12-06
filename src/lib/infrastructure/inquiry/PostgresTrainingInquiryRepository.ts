import { and, asc, count, eq, gte, inArray, isNull, lt, lte, or } from "drizzle-orm";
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

  async markNotified(inquiries: TrainingInquiry[], notifiedAt: Date): Promise<void> {
    if (inquiries.length === 0) {
      return;
    }

    await this.db
      .update(trainingInquiriesTable)
      .set({ notifiedAt })
      .where(inArray(trainingInquiriesTable.id, inquiries.map((inquiry) => inquiry.id)));
  }

  async findWithoutNotification(limit: number): Promise<TrainingInquiry[]> {
    const rows = await this.db
      .select()
      .from(trainingInquiriesTable)
      .where(isNull(trainingInquiriesTable.notifiedAt))
      .orderBy(asc(trainingInquiriesTable.createdAt))
      .limit(limit);

    return rows.map((row) =>
      TrainingInquiry.fromState({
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
      })
    );
  }

  async countCreatedSince(since: Date): Promise<number> {
    const rows = await this.db
      .select({ value: count() })
      .from(trainingInquiriesTable)
      .where(gte(trainingInquiriesTable.createdAt, since));

    return rows[0]?.value ?? 0;
  }

  async findPositionSince(inquiry: TrainingInquiry, since: Date): Promise<number> {
    const createdBeforeOrIsInquiry = or(
      lt(trainingInquiriesTable.createdAt, inquiry.createdAt),
      and(eq(trainingInquiriesTable.createdAt, inquiry.createdAt), lte(trainingInquiriesTable.id, inquiry.id))
    );

    const rows = await this.db
      .select({ value: count() })
      .from(trainingInquiriesTable)
      .where(and(gte(trainingInquiriesTable.createdAt, since), createdBeforeOrIsInquiry));

    return rows[0]?.value ?? 0;
  }
}
