import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  cycle: integer("cycle").notNull(), // 1 to 10
  credits: integer("credits").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // e.g., "Obligatorio", "Electivo"
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
});

// === SCHEMAS ===
export const insertCourseSchema = createInsertSchema(courses).omit({ id: true });
export const insertMessageSchema = createInsertSchema(messages).omit({ id: true });

// === TYPES ===
export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
