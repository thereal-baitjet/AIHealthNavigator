import type { Provider } from "@shared/schema";

// Mock provider data for different locations and care types
export const mockProviders: Record<string, Provider[]> = {
  // Generic providers that work for any ZIP code
  default: [
    {
      id: "telehealth-1",
      provider: "Teladoc Health",
      type: "Telehealth",
      estimatedCost: "$39",
      location: "Virtual Visit",
      link: "https://www.teladoc.com",
      acceptsInsurance: true,
    },
    {
      id: "telehealth-2",
      provider: "MDLive",
      type: "Telehealth",
      estimatedCost: "$45",
      location: "Virtual Visit",
      link: "https://www.mdlive.com",
      acceptsInsurance: true,
    },
    {
      id: "telehealth-3",
      provider: "Doctor On Demand",
      type: "Telehealth",
      estimatedCost: "$75",
      location: "Virtual Visit",
      link: "https://www.doctorondemand.com",
      acceptsInsurance: true,
    },
  ],
};

// Generate location-specific providers based on ZIP code
export function getProvidersForZipCode(zipCode: string): Provider[] {
  const city = getCityFromZip(zipCode);
  const state = getStateFromZip(zipCode);
  
  const localProviders: Provider[] = [
    {
      id: `urgent-care-1`,
      provider: `${city} Urgent Care`,
      type: "Urgent Care",
      estimatedCost: "$125",
      location: `${city}, ${state}`,
      distance: "1.2 miles",
      acceptsInsurance: true,
    },
    {
      id: `urgent-care-2`,
      provider: "MinuteClinic at CVS",
      type: "Urgent Care",
      estimatedCost: "$109",
      location: `${city}, ${state}`,
      distance: "2.5 miles",
      acceptsInsurance: true,
    },
    {
      id: `community-health`,
      provider: `${city} Community Health Center`,
      type: "Community Health Center",
      estimatedCost: "$50-$100",
      location: `${city}, ${state}`,
      distance: "3.1 miles",
      acceptsInsurance: true,
    },
    {
      id: `primary-care-1`,
      provider: `${city} Family Medical Group`,
      type: "Primary Care",
      estimatedCost: "$150",
      location: `${city}, ${state}`,
      distance: "1.8 miles",
      acceptsInsurance: true,
    },
  ];

  // Combine telehealth and local providers
  return [...mockProviders.default, ...localProviders];
}

// Helper to get city name from ZIP code (simplified mock)
function getCityFromZip(zipCode: string): string {
  const firstDigit = zipCode.charAt(0);
  const cityMap: Record<string, string> = {
    "0": "Boston",
    "1": "New York",
    "2": "Washington",
    "3": "Atlanta",
    "4": "Louisville",
    "5": "Minneapolis",
    "6": "Chicago",
    "7": "Dallas",
    "8": "Denver",
    "9": "Los Angeles",
  };
  return cityMap[firstDigit] || "Your Area";
}

// Helper to get state from ZIP code (simplified mock)
function getStateFromZip(zipCode: string): string {
  const firstDigit = zipCode.charAt(0);
  const stateMap: Record<string, string> = {
    "0": "MA",
    "1": "NY",
    "2": "DC",
    "3": "GA",
    "4": "KY",
    "5": "MN",
    "6": "IL",
    "7": "TX",
    "8": "CO",
    "9": "CA",
  };
  return stateMap[firstDigit] || "US";
}

// Get estimated costs based on insurance type and urgency
export function getEstimatedCosts(insuranceType: string, urgencyLevel: string) {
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
