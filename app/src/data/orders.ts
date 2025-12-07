import { GardenLayout } from "../../types";

export interface SavedGarden {
  id: string;
  name: string;
  plantCount: number;
  lastModified: string;
  thumbnail: string;
  sustainabilityScore: number;
}

export const mockSavedGardens: SavedGarden[] = [
  {
    id: "1",
    name: "Vegetable Patch",
    plantCount: 8,
    lastModified: "2 hours ago",
    thumbnail: "🥕",
    sustainabilityScore: 85,
  },
  {
    id: "2",
    name: "Herb Garden",
    plantCount: 5,
    lastModified: "Yesterday",
    thumbnail: "🌿",
    sustainabilityScore: 72,
  },
  {
    id: "3",
    name: "Pollinator Paradise",
    plantCount: 12,
    lastModified: "3 days ago",
    thumbnail: "🌻",
    sustainabilityScore: 95,
  },
  {
    id: "4",
    name: "Shade Garden",
    plantCount: 6,
    lastModified: "1 week ago",
    thumbnail: "🍃",
    sustainabilityScore: 68,
  },
];

export const mockGardenLayouts: GardenLayout[] = [
  {
    id: "1",
    name: "Vegetable Patch",
    createdAt: new Date("2025-11-20"),
    updatedAt: new Date("2025-12-03"),
    areaSquareMeters: 12,
    sunlightConditions: "full-sun",
    soilType: "loamy",
    hardinessZone: 7,
    plants: [
      {
        id: "p1",
        plantId: "1",
        position: { x: 0, y: 0, z: 0 },
        rotation: 0,
        plantingDate: new Date("2025-11-20"),
      },
      {
        id: "p2",
        plantId: "2",
        position: { x: 0.5, y: 0, z: 0 },
        rotation: 0,
        plantingDate: new Date("2025-11-20"),
      },
      {
        id: "p3",
        plantId: "6",
        position: { x: 1, y: 0, z: 0 },
        rotation: 0,
        plantingDate: new Date("2025-11-25"),
      },
    ],
  },
];
