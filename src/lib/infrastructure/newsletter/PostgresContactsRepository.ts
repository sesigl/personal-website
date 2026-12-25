import { usersTable } from "../db/schema";
import { count, eq, sql } from "drizzle-orm";
import type NewsletterClient from "../../domain/newsletter/NewsletterClient";
import { type Database, getDb } from "../db";
import Contact from "../../domain/newsletter/Contact";

export default class PostgresContactsRepository implements NewsletterClient {
  constructor(
    private readonly db: Database = getDb()
  ) {}
  
  async findAllContacts(): Promise<Contact[]> {
    const contacts = await this.db.select().from(usersTable).execute();
    return contacts.map((contact: { email: string; unsubscribeKey: string; }) => new Contact(contact.email, contact.unsubscribeKey));
  }

  async deleteEmailFromNewsletter(unsubscribeKey: string): Promise<void> {
    const result = await this.db
      .delete(usersTable)
      .where(eq(usersTable.unsubscribeKey, unsubscribeKey))
      .execute();

    if (result.rowCount === 0) {
      throw new Error(`No user found with unsubscribeKey ${unsubscribeKey}`);
    }
  }

  async createContact(email: string): Promise<Contact> {
    const createdContacts = await this.db.insert(usersTable).values([{ email }]).returning();
    return new Contact(createdContacts[0].email, createdContacts[0].unsubscribeKey);
  }

  async countContactsCreatedToday(): Promise<number> {
    // The database also sets the creation date, so both sides use the same calendar day.
    const rows = await this.db
      .select({ value: count() })
      .from(usersTable)
      .where(eq(usersTable.creationDate, sql`CURRENT_DATE`));

    return rows[0]?.value ?? 0;
  }
}
