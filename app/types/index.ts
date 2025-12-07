// Type definitions for the GardenScape AR app

export type SunlightRequirement = "full-sun" | "partial-shade" | "full-shade";
export type WaterRequirement = "low" | "moderate" | "high";
export type SoilType = "clay" | "sandy" | "loamy" | "chalky" | "peaty";
export type PlantCategory =
  | "flower"
  | "shrub"
  | "tree"
  | "vegetable"
  | "herb"
  | "succulent";
export type Season = "spring" | "summer" | "fall" | "winter";

export interface GrowthStage {
  stage: number;
  name: string;
  monthsFromPlanting: number;
  heightCm: number;
  widthCm: number;
  description: string;
}

export interface EnvironmentalImpact {
  carbonAbsorptionKgPerYear: number;
  oxygenProductionKgPerYear: number;
  pollinatorFriendly: boolean;
  nativeToRegion: boolean;
  waterRetention: "low" | "medium" | "high";
}

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  category: PlantCategory;
  description: string;
  image: string; // emoji or asset path

  // Growth characteristics
  matureHeightCm: number;
  matureWidthCm: number;
  growthRate: "slow" | "moderate" | "fast";
  growthStages: GrowthStage[];

  // Environmental requirements
  sunlightRequirement: SunlightRequirement;
  waterRequirement: WaterRequirement;
  soilTypes: SoilType[];
  hardinessZones: number[];
  bloomSeasons?: Season[];

  // Sustainability
  environmentalImpact: EnvironmentalImpact;

  // Companion planting
  companionPlants: string[]; // plant IDs
  avoidPlants: string[]; // plant IDs

  // Care info
  careLevel: "beginner" | "intermediate" | "advanced";
  maintenanceNotes: string[];
}

export interface PlacedPlant {
  id: string;
  plantId: string;
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotation: number;
  plantingDate: Date;
  customName?: string;
}

export interface GardenLayout {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  plants: PlacedPlant[];
  areaSquareMeters: number;
  sunlightConditions: SunlightRequirement;
  soilType: SoilType;
  hardinessZone: number;
}

export interface SustainabilityMetrics {
  totalCarbonAbsorption: number;
  totalOxygenProduction: number;
  pollinatorFriendlyCount: number;
  nativePlantCount: number;
  waterEfficiencyScore: number;
  biodiversityScore: number;
}

export interface PlantRecommendation {
  plant: Plant;
  score: number;
  reasons: string[];
  warnings?: string[];
}

export interface CartItem {
  plantId: string;
  quantity: number;
  customization?: {
    size?: "seedling" | "small" | "medium" | "large";
    potIncluded?: boolean;
  };
}

export interface Cart {
  [plantId: string]: CartItem;
}

export type RootStackParamList = {
  index: undefined;
  welcome: undefined;
  "(tabs)": undefined;
};
