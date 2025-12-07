import { create } from "zustand";
import { Plant, PlacedPlant, GardenLayout } from "../../types";

export interface ActiveGardenStore {
  currentLayout: GardenLayout | null;
  selectedPlantId: string | null;
  viewMode: "ar" | "2d" | "timeline";
  timelineMonth: number; // 0 = current, 1-12+ for future months

  // Actions
  setCurrentLayout: (layout: GardenLayout | null) => void;
  addPlantToGarden: (
    plant: Plant,
    position: { x: number; y: number; z: number }
  ) => void;
  removePlantFromGarden: (placedPlantId: string) => void;
  updatePlantPosition: (
    placedPlantId: string,
    position: { x: number; y: number; z: number }
  ) => void;
  setSelectedPlant: (plantId: string | null) => void;
  setViewMode: (mode: "ar" | "2d" | "timeline") => void;
  setTimelineMonth: (month: number) => void;
  saveLayout: () => void;
  loadLayout: (layoutId: string) => void;
}

export const useGardenStore = create<ActiveGardenStore>((set, get) => ({
  currentLayout: {
    id: "demo_garden",
    name: "My Demo Garden",
    createdAt: new Date(),
    updatedAt: new Date(),
    areaSquareMeters: 15,
    sunlightConditions: "full-sun",
    soilType: "loamy",
    hardinessZone: 7,
    plants: [
      {
        id: "placed_1",
        plantId: "1", // Tomato
        position: { x: 2, y: 2, z: 0 },
        rotation: 0,
        plantingDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 1 month ago
      },
      {
        id: "placed_2",
        plantId: "2", // Basil
        position: { x: 1, y: 1, z: 0 },
        rotation: 45,
        plantingDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
      },
    ],
  },
  selectedPlantId: null,
  viewMode: "ar",
  timelineMonth: 0,

  setCurrentLayout: (layout) => set({ currentLayout: layout }),

  addPlantToGarden: (plant, position) =>
    set((state) => {
      if (!state.currentLayout) {
        // Create new layout if none exists
        const newLayout: GardenLayout = {
          id: Date.now().toString(),
          name: "My Garden",
          createdAt: new Date(),
          updatedAt: new Date(),
          areaSquareMeters: 10,
          sunlightConditions: "full-sun",
          soilType: "loamy",
          hardinessZone: 7,
          plants: [],
        };

        const placedPlant: PlacedPlant = {
          id: `placed_${Date.now()}`,
          plantId: plant.id,
          position,
          rotation: 0,
          plantingDate: new Date(),
        };

        return {
          currentLayout: {
            ...newLayout,
            plants: [placedPlant],
          },
        };
      }

      const placedPlant: PlacedPlant = {
        id: `placed_${Date.now()}`,
        plantId: plant.id,
        position,
        rotation: 0,
        plantingDate: new Date(),
      };

      return {
        currentLayout: {
          ...state.currentLayout,
          plants: [...state.currentLayout.plants, placedPlant],
          updatedAt: new Date(),
        },
      };
    }),

  removePlantFromGarden: (placedPlantId) =>
    set((state) => {
      if (!state.currentLayout) return state;

      return {
        currentLayout: {
          ...state.currentLayout,
          plants: state.currentLayout.plants.filter(
            (p) => p.id !== placedPlantId
          ),
          updatedAt: new Date(),
        },
      };
    }),

  updatePlantPosition: (placedPlantId, position) =>
    set((state) => {
      if (!state.currentLayout) return state;

      return {
        currentLayout: {
          ...state.currentLayout,
          plants: state.currentLayout.plants.map((p) =>
            p.id === placedPlantId ? { ...p, position } : p
          ),
          updatedAt: new Date(),
        },
      };
    }),

  setSelectedPlant: (plantId) => set({ selectedPlantId: plantId }),

  setViewMode: (mode) => set({ viewMode: mode }),

  setTimelineMonth: (month) => set({ timelineMonth: month }),

  saveLayout: () => {
    const { currentLayout } = get();
    if (currentLayout) {
      // In a real app, this would save to AsyncStorage or a backend
      console.log("Saving layout:", currentLayout);
    }
  },

  loadLayout: (layoutId) => {
    // In a real app, this would load from AsyncStorage or a backend
    console.log("Loading layout:", layoutId);
  },
}));

// Keep the old cart store for backwards compatibility during transition
export const useCartStore = useGardenStore;
