import { pgTable, text, timestamp, boolean, integer, json, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const weddings = pgTable("weddings", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: varchar("slug", { length: 100 }).unique().notNull(),
  userId: text("user_id").notNull(),
  groomName: varchar("groom_name", { length: 100 }).notNull(),
  brideName: varchar("bride_name", { length: 100 }).notNull(),
  groomParents: varchar("groom_parents", { length: 200 }),
  brideParents: varchar("bride_parents", { length: 200 }),
  weddingDate: timestamp("wedding_date", { withTimezone: true }).notNull(),
  venueName: varchar("venue_name", { length: 200 }).notNull(),
  venueAddress: varchar("venue_address", { length: 500 }).notNull(),
  venueHall: varchar("venue_hall", { length: 100 }),
  greetingText: text("greeting_text"),
  coverImageUrl: varchar("cover_image_url", { length: 500 }),
  lat: varchar("lat", { length: 50 }),
  lng: varchar("lng", { length: 50 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const accounts = pgTable("accounts", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  weddingId: text("wedding_id").notNull().references(() => weddings.id, { onDelete: "cascade" }),
  side: varchar("side", { length: 10 }).notNull(), // "groom" | "bride"
  bankName: varchar("bank_name", { length: 50 }).notNull(),
  accountNumber: varchar("account_number", { length: 50 }).notNull(),
  accountHolder: varchar("account_holder", { length: 100 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const rsvps = pgTable("rsvps", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  weddingId: text("wedding_id").notNull().references(() => weddings.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 100 }).notNull(),
  side: varchar("side", { length: 10 }), // "groom" | "bride"
  attending: boolean("attending").notNull(),
  attendeeCount: integer("attendee_count").default(1),
  mealPreference: varchar("meal_preference", { length: 50 }),
  message: text("message"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const photos = pgTable("photos", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  weddingId: text("wedding_id").notNull().references(() => weddings.id, { onDelete: "cascade" }),
  imageUrl: varchar("image_url", { length: 500 }).notNull(),
  order: integer("order").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Relations
export const weddingsRelations = relations(weddings, ({ many }) => ({
  accounts: many(accounts),
  rsvps: many(rsvps),
  photos: many(photos),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  wedding: one(weddings, { fields: [accounts.weddingId], references: [weddings.id] }),
}));

export const rsvpsRelations = relations(rsvps, ({ one }) => ({
  wedding: one(weddings, { fields: [rsvps.weddingId], references: [weddings.id] }),
}));

export const photosRelations = relations(photos, ({ one }) => ({
  wedding: one(weddings, { fields: [photos.weddingId], references: [weddings.id] }),
}));
