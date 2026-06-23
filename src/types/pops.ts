// Data model for the POPS Field Guide.
// Designed to expand later into a broader "places to sit" map: the `spaceType`
// field and tag-based structure (rather than POPS-only fields) keep the model
// open to parks, libraries, waterfront seating, etc.

export type SpaceCategory = "pops"; // future: "park" | "library" | "waterfront" | ...

export type PopsType =
  | "Plaza"
  | "Arcade"
  | "Atrium"
  | "Through-Block Connection"
  | "Urban Plaza"
  | "Residential Plaza"
  | "Sidewalk Widening"
  | "Open Air Concourse";

export type Borough =
  | "Manhattan"
  | "Brooklyn"
  | "Queens"
  | "Bronx"
  | "Staten Island";

export type GoodForTag =
  | "Lunch"
  | "Reading"
  | "Remote Work"
  | "Rain"
  | "Architecture"
  | "Quiet"
  | "Meeting Friends"
  | "People Watching"
  | "Sunlight";

export type AmenityKey =
  | "seating"
  | "tables"
  | "shade"
  | "indoor"
  | "ada"
  | "plants"
  | "publicArt"
  | "restrooms"
  | "outlets"
  | "foodNearby"
  | "waterFeature"
  | "lighting";

export type StatusLabel =
  | "Verified Open"
  | "Needs Check"
  | "Reported Issue"
  | "Unknown";

export type ProfileRating = "Strong" | "Mixed" | "Limited" | "Unknown";

export type DesignProfileKey =
  | "comfort"
  | "visibility"
  | "access"
  | "seating"
  | "weatherProtection"
  | "publicness"
  | "maintenance"
  | "activity";

export type DesignProfile = Record<
  DesignProfileKey,
  { rating: ProfileRating; note: string }
>;

export interface NearbyPlace {
  name: string;
  type: "subway" | "cafe" | "library" | "park" | "restroom" | "pops";
  note?: string;
}

export interface ResponsibleParty {
  buildingOwner?: string;
  managingEntity?: string;
  dcpLink?: string;
  link311?: string;
  apopsLink?: string;
  reportingNotes?: string;
}

export interface PopsRecord {
  slug: string;
  category: SpaceCategory;
  name: string;
  address: string;
  neighborhood: string;
  borough: Borough;
  latitude: number;
  longitude: number;
  popsType: PopsType;
  image: string;
  imageAlt: string;
  shortDescription: string; // one-liner for cards
  feelsLike: string; // plain-language "what it feels like"
  bestThingsToDo: { tag: GoodForTag; note: string }[];
  goodFor: GoodForTag[];
  amenities: AmenityKey[];
  entranceNotes: {
    description: string;
    streetCues: string;
    lobbyNotes: string;
    looksPrivate: boolean;
    lookForPhotoCaption: string;
  };
  designProfile: DesignProfile;
  status: StatusLabel;
  lastChecked: string; // ISO date
  requiredHours?: string;
  knownIssues?: string;
  maintenanceNotes?: string;
  accessibilityNotes?: string;
  nearby: NearbyPlace[];
  responsibleParty: ResponsibleParty;
  sourceLinks: { label: string; url: string }[];
}

export const AMENITY_LABELS: Record<AmenityKey, string> = {
  seating: "Seating",
  tables: "Tables",
  shade: "Shade",
  indoor: "Indoor",
  ada: "ADA Access",
  plants: "Plants",
  publicArt: "Public Art",
  restrooms: "Restrooms",
  outlets: "Outlets",
  foodNearby: "Food Nearby",
  waterFeature: "Water Feature",
  lighting: "Lighting",
};

export const DESIGN_PROFILE_LABELS: Record<DesignProfileKey, string> = {
  comfort: "Comfort",
  visibility: "Visibility",
  access: "Access",
  seating: "Seating",
  weatherProtection: "Weather Protection",
  publicness: "Publicness",
  maintenance: "Maintenance",
  activity: "Activity",
};
