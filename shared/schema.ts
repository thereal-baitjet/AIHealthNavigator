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

// Educational Resource Schema
export const educationalResourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  source: z.string(),
  topic: z.string(),
});

export type EducationalResource = z.infer<typeof educationalResourceSchema>;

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
  educationalResources: z.array(educationalResourceSchema).optional(),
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
