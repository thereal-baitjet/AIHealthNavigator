import type { SymptomAnalysisResponse } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  saveAnalysis(analysis: SymptomAnalysisResponse): Promise<SymptomAnalysisResponse>;
  getAnalysis(id: string): Promise<SymptomAnalysisResponse | undefined>;
  getAllAnalyses(): Promise<SymptomAnalysisResponse[]>;
}

export class MemStorage implements IStorage {
  private analyses: Map<string, SymptomAnalysisResponse>;

  constructor() {
    this.analyses = new Map();
  }

  async saveAnalysis(analysis: SymptomAnalysisResponse): Promise<SymptomAnalysisResponse> {
    const id = analysis.id || randomUUID();
    const savedAnalysis = { ...analysis, id };
    this.analyses.set(id, savedAnalysis);
    return savedAnalysis;
  }

  async getAnalysis(id: string): Promise<SymptomAnalysisResponse | undefined> {
    return this.analyses.get(id);
  }

  async getAllAnalyses(): Promise<SymptomAnalysisResponse[]> {
    return Array.from(this.analyses.values());
  }
}

export const storage = new MemStorage();
