import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Image,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { plants } from "../data/drinks";
import { Plant } from "../types";

interface PlantSelectorProps {
  visible: boolean;
  onClose: () => void;
  onSelectPlant: (plant: Plant) => void;
}

type FilterType = "all" | "low-water" | "pollinator" | "full-sun";

export const PlantSelector = ({
  visible,
  onClose,
  onSelectPlant,
}: PlantSelectorProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      switch (activeFilter) {
        case "low-water":
          return (
            plant.waterRequirement === "low" ||
            plant.waterRequirement === "moderate"
          );
        case "pollinator":
          return plant.environmentalImpact.pollinatorFriendly;
        case "full-sun":
          return plant.sunlightRequirement === "full-sun";
        default:
          return true;
      }
    });
  }, [activeFilter]);

  const getFilterIcon = (filter: FilterType) => {
    switch (filter) {
      case "low-water":
        return "water-outline";
      case "pollinator":
        return "flower-outline";
      case "full-sun":
        return "sunny-outline";
      default:
        return "grid-outline";
    }
  };

  const getFilterLabel = (filter: FilterType) => {
    switch (filter) {
      case "low-water":
        return "Water Smart";
      case "pollinator":
        return "Pollinator";
      case "full-sun":
        return "Sun Loving";
      default:
        return "All Plants";
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Select a Plant</Text>
              <Text style={styles.subtitle}>
                Choose sustainable options for your garden
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#1F2937" />
            </TouchableOpacity>
          </View>

          {/* Filters - UR4 */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContainer}
          >
            {(["all", "low-water", "pollinator", "full-sun"] as FilterType[]).map(
              (filter) => (
                <TouchableOpacity
                  key={filter}
                  style={[
                    styles.filterButton,
                    activeFilter === filter && styles.filterButtonActive,
                  ]}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Ionicons
                    name={getFilterIcon(filter) as any}
                    size={16}
                    color={activeFilter === filter ? "#FFF" : "#4B5563"}
                  />
                  <Text
                    style={[
                      styles.filterText,
                      activeFilter === filter && styles.filterTextActive,
                    ]}
                  >
                    {getFilterLabel(filter)}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </ScrollView>

          {/* Plant List */}
          <ScrollView
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.grid}>
              {filteredPlants.map((plant) => (
                <TouchableOpacity
                  key={plant.id}
                  style={styles.plantCard}
                  onPress={() => {
                    onSelectPlant(plant);
                    onClose();
                  }}
                >
                  <View style={styles.plantEmojiContainer}>
                    <Text style={styles.plantEmoji}>{plant.image}</Text>
                  </View>
                  <View style={styles.plantInfo}>
                    <Text style={styles.plantName}>{plant.name}</Text>
                    <View style={styles.tags}>
                      {plant.waterRequirement === "low" && (
                        <View style={[styles.tag, styles.tagWater]}>
                          <Ionicons name="water" size={10} color="#3B82F6" />
                          <Text style={styles.tagText}>Low Water</Text>
                        </View>
                      )}
                      {plant.environmentalImpact.pollinatorFriendly && (
                        <View style={[styles.tag, styles.tagPollinator]}>
                          <Ionicons name="flower" size={10} color="#F59E0B" />
                          <Text style={styles.tagText}>Pollinator</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#F9FAFB",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "80%",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  closeButton: {
    padding: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 20,
  },
  filtersContainer: {
    gap: 8,
    paddingBottom: 16,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    gap: 6,
  },
  filterButtonActive: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  filterText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4B5563",
  },
  filterTextActive: {
    color: "#FFF",
  },
  listContainer: {
    paddingBottom: 40,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  plantCard: {
    width: "48%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  plantEmojiContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 12,
  },
  plantEmoji: {
    fontSize: 32,
  },
  plantInfo: {
    gap: 4,
  },
  plantName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 4,
    marginTop: 4,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  tagWater: {
    backgroundColor: "#EFF6FF",
  },
  tagPollinator: {
    backgroundColor: "#FFFBEB",
  },
  tagText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#4B5563",
  },
});
