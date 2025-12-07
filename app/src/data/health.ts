import { SustainabilityMetrics } from "../../types";

export interface EnvironmentalStat {
  label: string;
  value: string;
  unit: string;
  trend?: "up" | "down" | "stable";
  icon: string;
}

export interface WeatherCondition {
  temperature: number;
  humidity: number;
  sunlightHours: number;
  precipitation: number;
  uvIndex: number;
}

export const mockEnvironmentalStats: EnvironmentalStat[] = [
  {
    label: "Carbon Absorbed",
    value: "18.5",
    unit: "kg/year",
    trend: "up",
    icon: "🌍",
  },
  {
    label: "Oxygen Produced",
    value: "13.2",
    unit: "kg/year",
    trend: "up",
    icon: "💨",
  },
  {
    label: "Pollinator Score",
    value: "85",
    unit: "%",
    trend: "stable",
    icon: "🐝",
  },
  {
    label: "Water Efficiency",
    value: "Good",
    unit: "",
    trend: "up",
    icon: "💧",
  },
  {
    label: "Biodiversity",
    value: "7",
    unit: "species",
    trend: "up",
    icon: "🌿",
  },
];

export const mockWeatherData: WeatherCondition = {
  temperature: 22,
  humidity: 65,
  sunlightHours: 8,
  precipitation: 2.5,
  uvIndex: 6,
};

export const calculateSustainabilityMetrics = (
  gardenPlantIds: string[]
): SustainabilityMetrics => {
  // This would normally fetch actual plant data
  return {
    totalCarbonAbsorption: 18.5,
    totalOxygenProduction: 13.2,
    pollinatorFriendlyCount: 6,
    nativePlantCount: 2,
    waterEfficiencyScore: 75,
    biodiversityScore: 85,
  };
};
