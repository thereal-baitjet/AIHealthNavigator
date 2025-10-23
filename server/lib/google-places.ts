import type { Provider } from "@shared/schema";
import { getProvidersForZipCode } from "./mock-data";

const GOOGLE_API_KEY = process.env.GOOGLE_PLACES_API_KEY;

interface Coordinates {
  lat: number;
  lng: number;
}

interface GooglePlace {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  location?: { latitude: number; longitude: number };
  rating?: number;
  types?: string[];
  nationalPhoneNumber?: string;
  websiteUri?: string;
  regularOpeningHours?: {
    openNow?: boolean;
    weekdayDescriptions?: string[];
  };
}

interface GooglePlacesResponse {
  places?: GooglePlace[];
}

/**
 * Convert ZIP code to geographic coordinates using Google Geocoding API
 */
export async function geocodeZipCode(zipCode: string): Promise<Coordinates | null> {
  if (!GOOGLE_API_KEY) {
    console.error("GOOGLE_PLACES_API_KEY not found");
    return null;
  }

  try {
    // Add ", USA" to improve geocoding accuracy for US ZIP codes
    const address = `${zipCode}, USA`;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.status === "OK" && data.results.length > 0) {
      const { lat, lng } = data.results[0].geometry.location;
      console.log(`Geocoded ZIP ${zipCode} to lat:${lat}, lng:${lng}`);
      return { lat, lng };
    }

    console.warn(`Geocoding failed for ZIP ${zipCode}: ${data.status}`);
    return null;
  } catch (error) {
    console.error("Error geocoding ZIP code:", error);
    return null;
  }
}

/**
 * Calculate distance between two coordinates in miles
 */
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Earth's radius in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Search for nearby healthcare providers using Google Places API (New)
 */
export async function searchNearbyProviders(
  coordinates: Coordinates,
  types: string[],
  radiusMeters: number = 8000 // ~5 miles
): Promise<GooglePlace[]> {
  if (!GOOGLE_API_KEY) {
    console.error("GOOGLE_PLACES_API_KEY not found");
    return [];
  }

  try {
    const url = "https://places.googleapis.com/v1/places:searchNearby";
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": GOOGLE_API_KEY,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.types,places.nationalPhoneNumber,places.websiteUri,places.regularOpeningHours",
      },
      body: JSON.stringify({
        includedTypes: types,
        maxResultCount: 20,
        locationRestriction: {
          circle: {
            center: {
              latitude: coordinates.lat,
              longitude: coordinates.lng,
            },
            radius: radiusMeters,
          },
        },
      }),
    });

    const data: GooglePlacesResponse = await response.json();
    return data.places || [];
  } catch (error) {
    console.error("Error searching nearby providers:", error);
    return [];
  }
}

/**
 * Convert Google Place to Provider schema
 */
function convertToProvider(
  place: GooglePlace,
  type: Provider["type"],
  userCoordinates: Coordinates,
  estimatedCost: string
): Provider {
  const distance = place.location
    ? calculateDistance(
        userCoordinates.lat,
        userCoordinates.lng,
        place.location.latitude,
        place.location.longitude
      )
    : null;

  return {
    id: place.id,
    provider: place.displayName?.text || "Healthcare Provider",
    type,
    estimatedCost,
    location: place.formattedAddress || "Address not available",
    distance: distance ? `${distance.toFixed(1)} miles` : undefined,
    link: place.websiteUri,
    acceptsInsurance: true, // Default to true; would need additional API for verification
  };
}

/**
 * Get healthcare providers for a ZIP code based on urgency level
 */
export async function getHealthcareProviders(
  zipCode: string,
  urgencyLevel: "Low" | "Moderate" | "High" | "Emergency",
  insuranceType: string
): Promise<Provider[]> {
  // Get coordinates from ZIP code
  const coordinates = await geocodeZipCode(zipCode);
  
  // If geocoding fails, fall back to mock data
  if (!coordinates) {
    console.warn(`Failed to geocode ZIP ${zipCode}, using mock provider data`);
    const mockProviders = getProvidersForZipCode(zipCode);
    
    // Filter mock providers based on urgency level
    if (urgencyLevel === "Emergency") {
      return mockProviders.filter(p => 
        p.type === "Emergency Room" || p.type === "Urgent Care"
      ).slice(0, 3);
    } else if (urgencyLevel === "High") {
      return mockProviders.filter(p => 
        p.type === "Urgent Care" || p.type === "Telehealth"
      ).slice(0, 4);
    } else if (urgencyLevel === "Low") {
      return mockProviders.filter(p => 
        p.type === "Telehealth" || p.type === "Primary Care"
      ).slice(0, 4);
    } else {
      return mockProviders.slice(0, 5);
    }
  }

  const providers: Provider[] = [];

  // Determine search strategy based on urgency
  if (urgencyLevel === "Emergency") {
    // Emergency: Search for hospitals and emergency rooms
    const hospitals = await searchNearbyProviders(coordinates, ["hospital"], 16000); // 10 miles
    
    for (const place of hospitals.slice(0, 3)) {
      providers.push(
        convertToProvider(place, "Emergency Room", coordinates, getEstimatedCost("Emergency Room", insuranceType))
      );
    }
  } else if (urgencyLevel === "High") {
    // High urgency: Urgent care and hospitals
    const urgentCare = await searchNearbyProviders(coordinates, ["hospital", "doctor"], 8000);
    
    for (const place of urgentCare.slice(0, 4)) {
      // Determine if it's a hospital or urgent care based on types
      const isHospital = place.types?.includes("hospital");
      const providerType = isHospital ? "Urgent Care" : "Urgent Care";
      
      providers.push(
        convertToProvider(place, providerType, coordinates, getEstimatedCost(providerType, insuranceType))
      );
    }
  } else if (urgencyLevel === "Low") {
    // Low urgency: Primary care doctors
    const doctors = await searchNearbyProviders(coordinates, ["doctor"], 8000);
    
    for (const place of doctors.slice(0, 4)) {
      providers.push(
        convertToProvider(place, "Primary Care", coordinates, getEstimatedCost("Primary Care", insuranceType))
      );
    }
  } else {
    // Moderate: Mix of doctors and urgent care
    const mixed = await searchNearbyProviders(coordinates, ["doctor", "hospital"], 8000);
    
    for (const place of mixed.slice(0, 5)) {
      const isHospital = place.types?.includes("hospital");
      const providerType = isHospital ? "Urgent Care" : "Primary Care";
      
      providers.push(
        convertToProvider(place, providerType, coordinates, getEstimatedCost(providerType, insuranceType))
      );
    }
  }

  // If no providers found from Google Places, fall back to mock data
  if (providers.length === 0) {
    console.warn(`No providers found via Google Places for ZIP ${zipCode}, using mock data`);
    const mockProviders = getProvidersForZipCode(zipCode);
    
    // Filter mock providers based on urgency level
    if (urgencyLevel === "Emergency") {
      return mockProviders.filter(p => 
        p.type === "Emergency Room" || p.type === "Urgent Care"
      ).slice(0, 3);
    } else if (urgencyLevel === "High") {
      return mockProviders.filter(p => 
        p.type === "Urgent Care" || p.type === "Telehealth"
      ).slice(0, 4);
    } else if (urgencyLevel === "Low") {
      return mockProviders.filter(p => 
        p.type === "Telehealth" || p.type === "Primary Care"
      ).slice(0, 4);
    } else {
      return mockProviders.slice(0, 5);
    }
  }

  return providers;
}

/**
 * Get estimated cost based on provider type and insurance
 */
function getEstimatedCost(providerType: string, insuranceType: string): string {
  const isUninsured = insuranceType === "Self-Pay (Uninsured)";
  const isMedicaid = insuranceType === "Medicaid";

  if (isMedicaid) {
    switch (providerType) {
      case "Emergency Room":
        return "$0-$50";
      case "Urgent Care":
        return "$0-$25";
      case "Primary Care":
        return "$0-$10";
      default:
        return "$0-$25";
    }
  }

  if (isUninsured) {
    switch (providerType) {
      case "Emergency Room":
        return "$500-$2,000";
      case "Urgent Care":
        return "$150-$200";
      case "Primary Care":
        return "$150-$250";
      default:
        return "$150-$250";
    }
  }

  // Standard insurance
  switch (providerType) {
    case "Emergency Room":
      return "$250-$500";
    case "Urgent Care":
      return "$75-$125";
    case "Primary Care":
      return "$50-$100";
    default:
      return "$75-$125";
  }
}

/**
 * Get telehealth providers (not location-dependent)
 */
export function getTelehealthProviders(insuranceType: string): Provider[] {
  const cost = insuranceType === "Self-Pay (Uninsured)" 
    ? "$75-$95" 
    : insuranceType === "Medicaid" 
    ? "$0-$5" 
    : "$25-$45";

  return [
    {
      id: "telehealth-teladoc",
      provider: "Teladoc Health",
      type: "Telehealth",
      estimatedCost: cost,
      location: "Virtual Visit",
      link: "https://www.teladoc.com",
      acceptsInsurance: true,
    },
    {
      id: "telehealth-mdlive",
      provider: "MDLive",
      type: "Telehealth",
      estimatedCost: cost,
      location: "Virtual Visit",
      link: "https://www.mdlive.com",
      acceptsInsurance: true,
    },
    {
      id: "telehealth-doctorondemand",
      provider: "Doctor On Demand",
      type: "Telehealth",
      estimatedCost: cost,
      location: "Virtual Visit",
      link: "https://www.doctorondemand.com",
      acceptsInsurance: true,
    },
  ];
}
