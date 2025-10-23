import {
  users,
  savedAnalyses,
  type User,
  type UpsertUser,
  type SavedAnalysis,
  type InsertSavedAnalysis,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Saved analyses operations
  saveAnalysis(userId: string, analysis: InsertSavedAnalysis): Promise<SavedAnalysis>;
  getUserAnalyses(userId: string): Promise<SavedAnalysis[]>;
  getAnalysisById(id: number): Promise<SavedAnalysis | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Saved analyses operations
  async saveAnalysis(userId: string, analysis: InsertSavedAnalysis): Promise<SavedAnalysis> {
    const [saved] = await db
      .insert(savedAnalyses)
      .values({ ...analysis, userId })
      .returning();
    return saved;
  }

  async getUserAnalyses(userId: string): Promise<SavedAnalysis[]> {
    return await db
      .select()
      .from(savedAnalyses)
      .where(eq(savedAnalyses.userId, userId))
      .orderBy(desc(savedAnalyses.createdAt));
  }

  async getAnalysisById(id: number): Promise<SavedAnalysis | undefined> {
    const [analysis] = await db
      .select()
      .from(savedAnalyses)
      .where(eq(savedAnalyses.id, id));
    return analysis;
  }
}

export const storage = new DatabaseStorage();
