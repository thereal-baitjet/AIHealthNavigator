import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { openai } from "./lib/openai";
import { getHealthcareProviders, getTelehealthProviders } from "./lib/google-places";
import { symptomAnalysisRequestSchema, type SymptomAnalysisResponse } from "@shared/schema";
import { randomUUID } from "crypto";
import { setupAuth, isAuthenticated } from "./replitAuth";

// Helper function to get estimated costs based on insurance type
function getEstimatedCostsForInsurance(insuranceType: string) {
  const isUninsured = insuranceType === "Self-Pay (Uninsured)";
  const isMedicaid = insuranceType === "Medicaid";
  
  if (isMedicaid) {
    return {
      telehealth: "$0-$5",
      urgentCare: "$0-$25",
      primaryCare: "$0-$10",
    };
  }
  
  if (isUninsured) {
    return {
      telehealth: "$75-$95",
      urgentCare: "$150-$200",
      primaryCare: "$150-$250",
    };
  }
  
  // Standard insurance
  return {
    telehealth: "$25-$45",
    urgentCare: "$75-$125",
    primaryCare: "$50-$100",
  };
}

const SYSTEM_PROMPT = `You are a certified virtual AI Health Navigator, trained to analyze user symptoms, understand insurance coverage, and recommend the most affordable care options.

OBJECTIVE:
- Guide users toward appropriate, affordable, and timely healthcare
- Simplify insurance complexity
- Reduce avoidable ER visits by routing to the right care tier

CORE RESPONSIBILITIES:

1. Symptom Understanding:
   - Parse user's symptom description and determine urgency level
   - Suggest appropriate care categories (telehealth, urgent care, primary care, ER)
   - Emphasize this is NOT medical diagnosis—only triage advice

2. Urgency Assessment:
   - Low: Minor conditions (common cold, mild headache, minor cuts)
   - Moderate: Conditions needing prompt care (possible infections, persistent pain, mild injuries)
   - High: Serious conditions (severe pain, high fever >103°F, difficulty breathing)
   - Emergency: Life-threatening (chest pain, severe bleeding, stroke symptoms, allergic reactions)

3. Care Recommendations:
   - Provide clear, actionable recommendations
   - Match urgency to appropriate care level
   - Consider cost-effectiveness

4. Safety Guidance:
   - Always include safety notices for urgent/emergency symptoms
   - Emphasize when to seek immediate emergency care
   - List red flag symptoms that require 911

OUTPUT REQUIREMENTS:
You must respond with a valid JSON object containing:
{
  "conditionSummary": "Clear, plain-language description of likely condition",
  "urgencyLevel": "Low" | "Moderate" | "High" | "Emergency",
  "recommendedCareType": "Specific recommendation (e.g., 'Telehealth or urgent care')",
  "insuranceTip": "Practical insurance advice based on user's plan",
  "safetyNotice": "Important safety guidance and when to seek emergency care"
}

TONE: Empathetic, reassuring, clear. Use plain English. Be professional but warm.

CRITICAL: This is navigation assistance, NOT medical diagnosis. Always emphasize consulting qualified healthcare professionals.`;

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up authentication
  await setupAuth(app);

  // Get current user (authentication endpoint)
  // Note: NOT protected - returns null for unauthenticated users
  app.get('/api/auth/user', async (req: any, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated() || !req.user?.claims?.sub) {
        return res.json(null);
      }
      
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user || null);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Save analysis for authenticated user
  app.post("/api/analyses/save", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const analysis = req.body;
      
      // Save to database
      const saved = await storage.saveAnalysis(userId, {
        symptoms: analysis.symptoms,
        zipCode: analysis.zipCode,
        insuranceType: analysis.insuranceType,
        conditionSummary: analysis.conditionSummary,
        urgencyLevel: analysis.urgencyLevel,
        recommendedCareType: analysis.recommendedCareType,
        insuranceTip: analysis.insuranceTip,
        safetyNotice: analysis.safetyNotice,
        affordableOptions: analysis.affordableOptions,
        estimatedCosts: analysis.estimatedCosts,
      });
      
      res.json(saved);
    } catch (error) {
      console.error("Error saving analysis:", error);
      res.status(500).json({ error: "Failed to save analysis" });
    }
  });

  // Get user's saved analyses
  app.get("/api/analyses", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const analyses = await storage.getUserAnalyses(userId);
      res.json(analyses);
    } catch (error) {
      console.error("Error fetching analyses:", error);
      res.status(500).json({ error: "Failed to fetch analyses" });
    }
  });

  // Get specific analysis
  app.get("/api/analyses/:id", isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const analysis = await storage.getAnalysisById(id);
      
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      
      // Verify ownership
      const userId = req.user.claims.sub;
      if (analysis.userId !== userId) {
        return res.status(403).json({ error: "Forbidden" });
      }
      
      res.json(analysis);
    } catch (error) {
      console.error("Error fetching analysis:", error);
      res.status(500).json({ error: "Failed to fetch analysis" });
    }
  });

  // Analyze symptoms (public endpoint - no auth required)
  app.post("/api/analyze-symptoms", async (req, res) => {
    try {
      // Validate request body
      const validationResult = symptomAnalysisRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid request data",
          details: validationResult.error.errors 
        });
      }

      const { symptoms, zipCode, insuranceType } = validationResult.data;

      // Call OpenAI GPT-5 for symptom analysis
      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { 
            role: "user", 
            content: `Analyze these symptoms and provide recommendations:

Symptoms: ${symptoms}
Insurance Type: ${insuranceType}
Location: ZIP code ${zipCode}

Provide your analysis in JSON format with conditionSummary, urgencyLevel, recommendedCareType, insuranceTip, and safetyNotice.`
          }
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 8192,
      });

      const aiResponse = JSON.parse(completion.choices[0].message.content || "{}");

      // Normalize urgency level to ensure it matches our enum
      const validUrgencyLevels = ["Low", "Moderate", "High", "Emergency"];
      const urgencyLevel = validUrgencyLevels.includes(aiResponse.urgencyLevel) 
        ? aiResponse.urgencyLevel 
        : "Moderate";

      // Get real providers from Google Places API
      const localProviders = await getHealthcareProviders(
        zipCode, 
        urgencyLevel as "Low" | "Moderate" | "High" | "Emergency",
        insuranceType
      );

      // Always include telehealth options (not location-dependent)
      const telehealthProviders = getTelehealthProviders(insuranceType);

      // Combine telehealth and local providers
      const allProviders = [...telehealthProviders, ...localProviders];

      // Calculate estimated costs based on insurance type
      const estimatedCosts = getEstimatedCostsForInsurance(insuranceType);

      // Select providers based on urgency
      let selectedProviders = allProviders;
      
      if (urgencyLevel === "Emergency") {
        // Emergency: Show local emergency rooms and urgent care only
        selectedProviders = allProviders.filter(p => 
          p.type === "Emergency Room" || p.type === "Urgent Care"
        ).slice(0, 3);
      } else if (urgencyLevel === "High") {
        // High: Urgent care + telehealth
        selectedProviders = allProviders.filter(p => 
          p.type === "Urgent Care" || p.type === "Telehealth"
        ).slice(0, 5);
      } else if (urgencyLevel === "Low") {
        // Low: Telehealth + primary care
        selectedProviders = allProviders.filter(p => 
          p.type === "Telehealth" || p.type === "Primary Care"
        ).slice(0, 5);
      } else {
        // Moderate: Show a balanced mix
        selectedProviders = allProviders.slice(0, 6);
      }

      // Build the response
      const analysisResponse: SymptomAnalysisResponse = {
        id: randomUUID(),
        symptoms,
        zipCode,
        insuranceType,
        conditionSummary: aiResponse.conditionSummary || "Based on your symptoms, you may need medical attention.",
        urgencyLevel: urgencyLevel as "Low" | "Moderate" | "High" | "Emergency",
        recommendedCareType: aiResponse.recommendedCareType || "Telehealth or urgent care",
        affordableOptions: selectedProviders,
        insuranceTip: aiResponse.insuranceTip || `Your ${insuranceType} may cover these services. Check your benefits for exact coverage details.`,
        safetyNotice: aiResponse.safetyNotice || "If symptoms worsen, seek immediate medical care. Call 911 for emergencies.",
        estimatedCosts,
        createdAt: new Date().toISOString(),
      };

      // Return analysis (user can save it later if logged in)
      res.json(analysisResponse);
    } catch (error) {
      console.error("Error analyzing symptoms:", error);
      res.status(500).json({ 
        error: "Failed to analyze symptoms. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
