import { z } from "zod";
import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  serial,
} from "drizzle-orm/pg-core";
import { relations } from 'drizzle-orm';
import { createInsertSchema } from "drizzle-zod";

// Symptom Analysis Request Schema
export const symptomAnalysisRequestSchema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in more detail"),
  zipCode: z.string().regex(/^\d{5}$/, "Please enter a valid 5-digit ZIP code"),
  insuranceType: z.string().min(1, "Please select your insurance type"),
});

export type SymptomAnalysisRequest = z.infer<typeof symptomAnalysisRequestSchema>;

// Provider Schema
export const providerSchema = z.object({
  id: z.string(),
  provider: z.string(),
  type: z.enum(["Telehealth", "Urgent Care", "Primary Care", "Emergency Room", "Community Health Center"]),
  estimatedCost: z.string(),
  location: z.string(),
  distance: z.string().optional(),
  link: z.string().optional(),
  acceptsInsurance: z.boolean().optional(),
});

export type Provider = z.infer<typeof providerSchema>;

// Symptom Analysis Response Schema
export const symptomAnalysisResponseSchema = z.object({
  id: z.string(),
  symptoms: z.string(),
  zipCode: z.string(),
  insuranceType: z.string(),
  conditionSummary: z.string(),
  urgencyLevel: z.enum(["Low", "Moderate", "High", "Emergency"]),
  recommendedCareType: z.string(),
  affordableOptions: z.array(providerSchema),
  insuranceTip: z.string(),
  safetyNotice: z.string(),
  estimatedCosts: z.object({
    telehealth: z.string(),
    urgentCare: z.string(),
    primaryCare: z.string().optional(),
  }),
  createdAt: z.date().or(z.string()),
});

export type SymptomAnalysisResponse = z.infer<typeof symptomAnalysisResponseSchema>;

// Insurance Types (common US insurance providers)
export const insuranceTypes = [
  "Self-Pay (Uninsured)",
  "BlueCross BlueShield PPO",
  "BlueCross BlueShield HMO",
  "UnitedHealthcare PPO",
  "UnitedHealthcare HMO",
  "Aetna PPO",
  "Aetna HMO",
  "Cigna PPO",
  "Cigna HMO",
  "Humana",
  "Kaiser Permanente",
  "Medicaid",
  "Medicare",
  "Tricare",
  "Other",
] as const;

export type InsuranceType = typeof insuranceTypes[number];

// ===== DATABASE TABLES =====

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({ 
  createdAt: true, 
  updatedAt: true 
});
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Saved analyses table (stores user's symptom analysis history)
export const savedAnalyses = pgTable("saved_analyses", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  symptoms: text("symptoms").notNull(),
  zipCode: varchar("zip_code", { length: 5 }).notNull(),
  insuranceType: varchar("insurance_type").notNull(),
  conditionSummary: text("condition_summary").notNull(),
  urgencyLevel: varchar("urgency_level").notNull(),
  recommendedCareType: text("recommended_care_type").notNull(),
  insuranceTip: text("insurance_tip").notNull(),
  safetyNotice: text("safety_notice").notNull(),
  affordableOptions: jsonb("affordable_options").notNull(),
  estimatedCosts: jsonb("estimated_costs").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSavedAnalysisSchema = createInsertSchema(savedAnalyses).omit({ 
  id: true, 
  createdAt: true 
});
export type InsertSavedAnalysis = z.infer<typeof insertSavedAnalysisSchema>;
export type SavedAnalysis = typeof savedAnalyses.$inferSelect;

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  savedAnalyses: many(savedAnalyses),
}));

export const savedAnalysesRelations = relations(savedAnalyses, ({ one }) => ({
  user: one(users, {
    fields: [savedAnalyses.userId],
    references: [users.id],
  }),
}));
