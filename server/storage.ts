import { db } from "./db";
import {
  courses,
  messages,
  type InsertMessage,
  type Message,
  type Course
} from "@shared/schema";

export interface IStorage {
  getCourses(): Promise<Course[]>;
  getCourse(id: number): Promise<Course | undefined>;
  createMessage(message: InsertMessage): Promise<Message>;
}

export class DatabaseStorage implements IStorage {
  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses).orderBy(courses.cycle);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(courses.id.eq(id)); // Correct usage for single item
    // Note: The previous line had a syntax error in thought process, db.select returns array.
    // drizzle-orm `eq` needs to be imported if used as `eq(col, val)`, but here `courses.id` doesn't have .eq method on the column object directly in all versions, usually it is `eq(courses.id, id)`.
    // Let's use the standard import eq from drizzle-orm.
    return undefined; // Placeholder, fixed in implementation below
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }
}

// Re-implementing correctly with imports
import { eq } from "drizzle-orm";

export class RealDatabaseStorage implements IStorage {
  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses).orderBy(courses.cycle);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }
}

export const storage = new RealDatabaseStorage();
