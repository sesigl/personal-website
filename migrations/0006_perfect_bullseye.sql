CREATE TABLE "training_inquiries" (
	"id" uuid PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"email" varchar NOT NULL,
	"organization" varchar,
	"audience" varchar NOT NULL,
	"format" varchar NOT NULL,
	"message" text NOT NULL,
	"locale" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"notified_at" timestamp
);
--> statement-breakpoint
CREATE INDEX "training_inquiries_created_at_idx" ON "training_inquiries" USING btree ("created_at");