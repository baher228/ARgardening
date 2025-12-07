import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useTheme } from "../../src/theme/theme";
import { useToast } from "../../src/hooks/useToast";
import { useGardenStore } from "../../src/store/useCartStore";

type PlantCategory = "vegetables" | "herbs" | "flowers" | "fruits";

interface Plant {
  id: string;
  name: string;
  category: PlantCategory;
  icon: string;
  growthTime: string;
  difficulty: "easy" | "medium" | "hard";
  waterNeeds: "low" | "medium" | "high";
  sunlight: "full" | "partial" | "shade";
  description: string;
}

const mockPlants: Record<PlantCategory, Plant[]> = {
  vegetables: [
    {
      id: "tomato",
      name: "Tomato",
      category: "vegetables",
      icon: "🍅",
      growthTime: "60-80 days",
      difficulty: "easy",
      waterNeeds: "medium",
      sunlight: "full",
      description: "Versatile and easy to grow",
    },
    {
      id: "lettuce",
      name: "Lettuce",
      category: "vegetables",
      icon: "🥬",
      growthTime: "30-45 days",
      difficulty: "easy",
      waterNeeds: "medium",
      sunlight: "partial",
      description: "Quick growing salad green",
    },
    {
      id: "carrot",
      name: "Carrot",
      category: "vegetables",
      icon: "🥕",
      growthTime: "70-80 days",
      difficulty: "medium",
      waterNeeds: "medium",
      sunlight: "full",
      description: "Root vegetable rich in vitamins",
    },
  ],
  herbs: [
    {
      id: "basil",
      name: "Basil",
      category: "herbs",
      icon: "🌿",
      growthTime: "20-25 days",
      difficulty: "easy",
      waterNeeds: "medium",
      sunlight: "full",
      description: "Aromatic herb for cooking",
    },
    {
      id: "mint",
      name: "Mint",
      category: "herbs",
      icon: "🌱",
      growthTime: "15-20 days",
      difficulty: "easy",
      waterNeeds: "high",
      sunlight: "partial",
      description: "Refreshing and fast growing",
    },
    {
      id: "rosemary",
      name: "Rosemary",
      category: "herbs",
      icon: "🌿",
      growthTime: "30-40 days",
      difficulty: "medium",
      waterNeeds: "low",
      sunlight: "full",
      description: "Fragrant Mediterranean herb",
    },
  ],
  flowers: [
    {
      id: "sunflower",
      name: "Sunflower",
      category: "flowers",
      icon: "🌻",
      growthTime: "70-100 days",
      difficulty: "easy",
      waterNeeds: "medium",
      sunlight: "full",
      description: "Bright and cheerful blooms",
    },
    {
      id: "marigold",
      name: "Marigold",
      category: "flowers",
      icon: "🌼",
      growthTime: "45-50 days",
      difficulty: "easy",
      waterNeeds: "low",
      sunlight: "full",
      description: "Pest-repelling companion plant",
    },
  ],
  fruits: [
    {
      id: "strawberry",
      name: "Strawberry",
      category: "fruits",
      icon: "🍓",
      growthTime: "60-90 days",
      difficulty: "medium",
      waterNeeds: "medium",
      sunlight: "full",
      description: "Sweet and juicy berries",
    },
    {
      id: "pepper",
      name: "Bell Pepper",
      category: "fruits",
      icon: "🫑",
      growthTime: "60-90 days",
      difficulty: "medium",
      waterNeeds: "medium",
      sunlight: "full",
      description: "Colorful and crunchy",
    },
  ],
};

export default function Builder() {
  const [selectedPlants, setSelectedPlants] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] =
    useState<PlantCategory>("vegetables");
  const { theme } = useTheme();
  const { toast } = useToast();
  const router = useRouter();

  const togglePlant = (id: string) => {
    setSelectedPlants((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleAddToGarden = () => {
    if (selectedPlants.length === 0) {
      toast({
        title: "No plants selected",
        description: "Please select at least one plant to add to your garden.",
      });
      return;
    }

    toast({
      title: "Plants Added!",
      description: `${selectedPlants.length} plant(s) ready to place. Use AR View to position them in your garden.`,
    });

    setSelectedPlants([]);
    router.push("/(tabs)/scan");
  };

  const getCategoryPlants = () => {
    return mockPlants[activeCategory] || [];
  };

  const categories: PlantCategory[] = [
    "vegetables",
    "herbs",
    "flowers",
    "fruits",
  ];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.foreground }]}>
            Choose Your Plants
          </Text>
          <Text
            style={[styles.subtitle, { color: theme.colors.mutedForeground }]}
          >
            Select plants to add to your garden
          </Text>
        </View>

        {selectedPlants.length > 0 && (
          <View
            style={[
              styles.selectionSummary,
              { backgroundColor: theme.colors.primary + "15" },
            ]}
          >
            <Ionicons name="leaf" size={24} color={theme.colors.primary} />
            <Text
              style={[styles.selectionText, { color: theme.colors.primary }]}
            >
              {selectedPlants.length} plant
              {selectedPlants.length !== 1 ? "s" : ""} selected
            </Text>
          </View>
        )}

        <View style={styles.content}>
          {/* Category Tabs */}
          <View style={styles.tabsContainer}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.tab,
                  {
                    backgroundColor:
                      activeCategory === category
                        ? theme.colors.primary
                        : theme.colors.secondary,
                  },
                ]}
                onPress={() => setActiveCategory(category)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.tabText,
                    {
                      color:
                        activeCategory === category
                          ? theme.colors.primaryForeground
                          : theme.colors.secondaryForeground,
                    },
                  ]}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Plants List */}
          <View style={styles.plantsContainer}>
            {getCategoryPlants().map((plant) => (
              <TouchableOpacity
                key={plant.id}
                style={[
                  styles.plantCard,
                  {
                    backgroundColor: theme.colors.card,
                    borderColor: selectedPlants.includes(plant.id)
                      ? theme.colors.primary
                      : "transparent",
                    borderWidth: 2,
                  },
                ]}
                onPress={() => togglePlant(plant.id)}
                activeOpacity={0.7}
              >
                <View style={styles.plantHeader}>
                  <Text style={styles.plantIcon}>{plant.icon}</Text>
                  {selectedPlants.includes(plant.id) && (
                    <View
                      style={[
                        styles.checkmark,
                        { backgroundColor: theme.colors.primary },
                      ]}
                    >
                      <Ionicons name="checkmark" size={16} color="#fff" />
                    </View>
                  )}
                </View>
                <Text
                  style={[styles.plantName, { color: theme.colors.foreground }]}
                >
                  {plant.name}
                </Text>
                <Text
                  style={[
                    styles.plantDescription,
                    { color: theme.colors.mutedForeground },
                  ]}
                >
                  {plant.description}
                </Text>
                <View style={styles.plantDetails}>
                  <View style={styles.detailRow}>
                    <Ionicons
                      name="time-outline"
                      size={14}
                      color={theme.colors.mutedForeground}
                    />
                    <Text
                      style={[
                        styles.detailText,
                        { color: theme.colors.mutedForeground },
                      ]}
                    >
                      {plant.growthTime}
                    </Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Ionicons
                      name={
                        plant.difficulty === "easy"
                          ? "flower-outline"
                          : plant.difficulty === "medium"
                          ? "leaf-outline"
                          : "warning-outline"
                      }
                      size={14}
                      color={
                        plant.difficulty === "easy"
                          ? "#22C55E"
                          : plant.difficulty === "medium"
                          ? "#F59E0B"
                          : "#EF4444"
                      }
                    />
                    <Text
                      style={[
                        styles.detailText,
                        { color: theme.colors.mutedForeground },
                      ]}
                    >
                      {plant.difficulty}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Add to Garden Button */}
          <TouchableOpacity
            style={[
              styles.addButton,
              {
                backgroundColor:
                  selectedPlants.length > 0
                    ? theme.colors.primary
                    : theme.colors.muted,
                opacity: selectedPlants.length > 0 ? 1 : 0.5,
              },
            ]}
            onPress={handleAddToGarden}
            activeOpacity={0.8}
            disabled={selectedPlants.length === 0}
          >
            <Ionicons name="add-circle-outline" size={24} color="#fff" />
            <Text style={[styles.addButtonText, { color: "#fff" }]}>
              Add to Garden
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 20 : 40,
    paddingHorizontal: 4,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  selectionSummary: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  selectionText: {
    fontSize: 16,
    fontWeight: "700",
  },
  content: {
    flex: 1,
  },
  tabsContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 2,
    borderRadius: 12,
    alignItems: "center",
  },
  tabText: {
    fontSize: 11,
    fontWeight: "700",
  },
  plantsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  plantCard: {
    width: "48%",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  plantHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  plantIcon: {
    fontSize: 48,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  plantName: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  plantDescription: {
    fontSize: 13,
    marginBottom: 12,
    lineHeight: 18,
  },
  plantDetails: {
    gap: 6,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  detailText: {
    fontSize: 12,
    textTransform: "capitalize",
  },
  addButton: {
    flexDirection: "row",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  addButtonText: {
    fontSize: 17,
    fontWeight: "700",
  },
  bottomPadding: {
    height: Platform.OS === "ios" ? 100 : 80,
  },
});
