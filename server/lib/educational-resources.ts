import type { EducationalResource } from "@shared/schema";
import { randomUUID } from "crypto";

// Curated educational resources from credible medical sources
const RESOURCE_LIBRARY: Record<string, EducationalResource[]> = {
  fever: [
    {
      id: randomUUID(),
      title: "Fever: First Aid",
      description: "Learn when a fever is serious and when you can treat it at home",
      url: "https://www.mayoclinic.org/first-aid/first-aid-fever/basics/art-20056685",
      source: "Mayo Clinic",
      topic: "fever",
    },
    {
      id: randomUUID(),
      title: "Fever in Adults",
      description: "Comprehensive guide on causes, symptoms, and when to seek care",
      url: "https://medlineplus.gov/fever.html",
      source: "MedlinePlus (NIH)",
      topic: "fever",
    },
  ],
  headache: [
    {
      id: randomUUID(),
      title: "Headache: When to Worry, What to Do",
      description: "Understanding different types of headaches and treatment options",
      url: "https://www.health.harvard.edu/pain/headache-when-to-worry-what-to-do",
      source: "Harvard Health",
      topic: "headache",
    },
    {
      id: randomUUID(),
      title: "Headaches and Migraines",
      description: "Evidence-based information on headache causes and management",
      url: "https://medlineplus.gov/headache.html",
      source: "MedlinePlus (NIH)",
      topic: "headache",
    },
  ],
  "chest pain": [
    {
      id: randomUUID(),
      title: "Chest Pain: A Heart Attack or Something Else?",
      description: "Learn to recognize serious chest pain and when to call 911",
      url: "https://www.health.harvard.edu/heart-health/chest-pain-a-heart-attack-or-something-else",
      source: "Harvard Health",
      topic: "chest pain",
    },
  ],
  "breathing difficulty": [
    {
      id: randomUUID(),
      title: "Shortness of Breath",
      description: "Common causes of breathing problems and when to seek emergency care",
      url: "https://www.mayoclinic.org/symptoms/shortness-of-breath/basics/definition/sym-20050890",
      source: "Mayo Clinic",
      topic: "breathing difficulty",
    },
    {
      id: randomUUID(),
      title: "Breathing Problems",
      description: "Trusted health information on respiratory symptoms",
      url: "https://medlineplus.gov/breathingproblems.html",
      source: "MedlinePlus (NIH)",
      topic: "breathing difficulty",
    },
  ],
  dehydration: [
    {
      id: randomUUID(),
      title: "Dehydration",
      description: "Signs, symptoms, and treatment of dehydration",
      url: "https://www.mayoclinic.org/diseases-conditions/dehydration/symptoms-causes/syc-20354086",
      source: "Mayo Clinic",
      topic: "dehydration",
    },
  ],
  infection: [
    {
      id: randomUUID(),
      title: "Infections and Infectious Diseases",
      description: "Understanding bacterial, viral, and other infections",
      url: "https://medlineplus.gov/infectionsandinfectiousdiseases.html",
      source: "MedlinePlus (NIH)",
      topic: "infection",
    },
  ],
  injury: [
    {
      id: randomUUID(),
      title: "First Aid Guide",
      description: "How to treat common injuries and when to seek medical care",
      url: "https://www.mayoclinic.org/first-aid",
      source: "Mayo Clinic",
      topic: "injury",
    },
  ],
  "mental health": [
    {
      id: randomUUID(),
      title: "Mental Health Information",
      description: "Resources for understanding and managing mental health concerns",
      url: "https://www.nimh.nih.gov/health",
      source: "NIMH (NIH)",
      topic: "mental health",
    },
  ],
  covid: [
    {
      id: randomUUID(),
      title: "COVID-19",
      description: "Latest guidance on COVID-19 symptoms, testing, and treatment",
      url: "https://www.cdc.gov/covid/index.html",
      source: "CDC",
      topic: "covid",
    },
  ],
  flu: [
    {
      id: randomUUID(),
      title: "Influenza (Flu)",
      description: "Information on flu symptoms, prevention, and treatment",
      url: "https://www.cdc.gov/flu/index.htm",
      source: "CDC",
      topic: "flu",
    },
  ],
  allergy: [
    {
      id: randomUUID(),
      title: "Allergies",
      description: "Understanding allergic reactions and when to seek emergency care",
      url: "https://medlineplus.gov/allergy.html",
      source: "MedlinePlus (NIH)",
      topic: "allergy",
    },
  ],
  "stomach pain": [
    {
      id: randomUUID(),
      title: "Abdominal Pain",
      description: "Common causes of stomach pain and when to see a doctor",
      url: "https://www.mayoclinic.org/symptoms/abdominal-pain/basics/definition/sym-20050728",
      source: "Mayo Clinic",
      topic: "stomach pain",
    },
  ],
  general: [
    {
      id: randomUUID(),
      title: "Symptom Checker",
      description: "Interactive tool to learn about your symptoms",
      url: "https://www.mayoclinic.org/symptom-checker",
      source: "Mayo Clinic",
      topic: "general",
    },
    {
      id: randomUUID(),
      title: "When to Go to the ER",
      description: "Guide to understanding emergency vs. non-emergency care",
      url: "https://medlineplus.gov/ency/article/001927.htm",
      source: "MedlinePlus (NIH)",
      topic: "general",
    },
  ],
};

/**
 * Get relevant educational resources based on identified medical topics
 * @param topics - Array of medical topics identified from the AI analysis
 * @returns Array of educational resources
 */
export function getEducationalResources(topics: string[] | unknown): EducationalResource[] {
  const resources: EducationalResource[] = [];
  const addedUrls = new Set<string>();

  // Runtime guard: ensure topics is an array
  if (!Array.isArray(topics)) {
    console.warn("Educational topics is not an array, falling back to general resources");
    return RESOURCE_LIBRARY.general?.slice(0, 2) || [];
  }

  // Add resources for each topic
  for (const topic of topics) {
    // Ensure topic is a string
    if (typeof topic !== 'string') {
      continue;
    }
    const topicLower = topic.toLowerCase();
    
    // Find matching resources
    for (const [key, resourceList] of Object.entries(RESOURCE_LIBRARY)) {
      if (topicLower.includes(key) || key.includes(topicLower)) {
        for (const resource of resourceList) {
          // Avoid duplicates
          if (!addedUrls.has(resource.url)) {
            resources.push(resource);
            addedUrls.add(resource.url);
          }
        }
      }
    }
  }

  // If no specific topics matched, add general resources
  if (resources.length === 0 && RESOURCE_LIBRARY.general) {
    resources.push(...RESOURCE_LIBRARY.general.slice(0, 2));
  }

  // Limit to top 4 resources to avoid overwhelming the user
  return resources.slice(0, 4);
}
