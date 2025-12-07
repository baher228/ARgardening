import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Platform,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { mockPlants } from "../../src/data/drinks";
import { mockEnvironmentalStats } from "../../src/data/health";
import { useGardenStore } from "../../src/store/useCartStore";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const currentLayout = useGardenStore((state) => state.currentLayout);

  const handleStartPlanning = () => {
    router.push("/(tabs)/builder");
  };

  const handleViewAR = () => {
    router.push("/(tabs)/scan");
  };

  const featuredPlants = mockPlants
    .filter((p) => ["beginner", "beginner"].includes(p.careLevel))
    .slice(0, 3);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to GardenScape</Text>
          <Text style={styles.subtitle}>
            Plan your sustainable garden with AR
          </Text>
        </View>

        {/* Current Garden Status */}
        {currentLayout && currentLayout.plants.length > 0 ? (
          <TouchableOpacity
            style={styles.gardenStatusCard}
            onPress={handleViewAR}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={["#16A34A", "#15803D"]}
              style={styles.gardenGradient}
            >
              <View style={styles.gardenStatusContent}>
                <View>
                  <Text style={styles.gardenStatusTitle}>
                    {currentLayout.name}
                  </Text>
                  <Text style={styles.gardenStatusSubtitle}>
                    {currentLayout.plants.length} plants ·{" "}
                    {currentLayout.areaSquareMeters}m²
                  </Text>
                </View>
                <Ionicons name="arrow-forward" size={24} color="#FFF" />
              </View>
              <View style={styles.gardenStatsRow}>
                <View style={styles.gardenStat}>
                  <Ionicons name="leaf-outline" size={16} color="#DCFCE7" />
                  <Text style={styles.gardenStatText}>Growing</Text>
                </View>
                <View style={styles.gardenStat}>
                  <Ionicons name="water-outline" size={16} color="#DCFCE7" />
                  <Text style={styles.gardenStatText}>Good health</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <View style={styles.emptyGardenCard}>
            <View style={styles.emptyGardenIcon}>
              <Ionicons name="leaf-outline" size={48} color="#16A34A" />
            </View>
            <Text style={styles.emptyGardenTitle}>Start Your Garden</Text>
            <Text style={styles.emptyGardenText}>
              Use AR to visualize and plan your perfect sustainable garden
            </Text>
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartPlanning}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#16A34A", "#15803D"]}
                style={styles.startButtonGradient}
              >
                <Ionicons name="add-circle-outline" size={20} color="#FFF" />
                <Text style={styles.startButtonText}>Start Planning</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={handleViewAR}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIcon, { backgroundColor: "#DCFCE7" }]}>
                <Ionicons name="camera" size={24} color="#16A34A" />
              </View>
              <Text style={styles.actionTitle}>AR View</Text>
              <Text style={styles.actionSubtitle}>
                See plants in your space
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push("/(tabs)/builder")}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIcon, { backgroundColor: "#FEF3C7" }]}>
                <Ionicons name="leaf" size={24} color="#CA8A04" />
              </View>
              <Text style={styles.actionTitle}>Plant Library</Text>
              <Text style={styles.actionSubtitle}>Browse 100+ species</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Environmental Impact */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Impact</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/health")}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.impactGrid}>
            {mockEnvironmentalStats.slice(0, 4).map((stat, index) => (
              <View key={index} style={styles.impactCard}>
                <Text style={styles.impactIcon}>{stat.icon}</Text>
                <Text style={styles.impactValue}>{stat.value}</Text>
                <Text style={styles.impactLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Featured Plants */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Perfect for Beginners</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.plantScroll}
          >
            {featuredPlants.map((plant) => (
              <TouchableOpacity
                key={plant.id}
                style={styles.plantCard}
                onPress={() => router.push("/(tabs)/builder")}
                activeOpacity={0.8}
              >
                <View style={styles.plantCardHeader}>
                  <Text style={styles.plantEmoji}>{plant.image}</Text>
                  <View style={styles.plantBadge}>
                    <Ionicons name="leaf" size={12} color="#16A34A" />
                  </View>
                </View>
                <Text style={styles.plantName}>{plant.name}</Text>
                <Text style={styles.plantScientific}>
                  {plant.scientificName}
                </Text>
                <View style={styles.plantMeta}>
                  <View style={styles.plantMetaItem}>
                    <Ionicons name="sunny-outline" size={14} color="#71717A" />
                    <Text style={styles.plantMetaText}>
                      {plant.sunlightRequirement === "full-sun"
                        ? "Full sun"
                        : plant.sunlightRequirement === "partial-shade"
                        ? "Partial"
                        : "Shade"}
                    </Text>
                  </View>
                  <View style={styles.plantMetaItem}>
                    <Ionicons name="water-outline" size={14} color="#71717A" />
                    <Text style={styles.plantMetaText}>
                      {plant.waterRequirement}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tips Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Garden Tips</Text>
          <View style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Ionicons name="bulb-outline" size={24} color="#EAB308" />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Companion Planting</Text>
              <Text style={styles.tipText}>
                Plant tomatoes with basil to improve growth and deter pests
                naturally
              </Text>
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 20 : 40,
    paddingHorizontal: 4,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#18181B",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#71717A",
  },
  gardenStatusCard: {
    marginBottom: 24,
    borderRadius: 20,
    overflow: "hidden",
  },
  gardenGradient: {
    padding: 20,
  },
  gardenStatusContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  gardenStatusTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  gardenStatusSubtitle: {
    fontSize: 14,
    color: "#DCFCE7",
  },
  gardenStatsRow: {
    flexDirection: "row",
    gap: 16,
  },
  gardenStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  gardenStatText: {
    fontSize: 13,
    color: "#DCFCE7",
    fontWeight: "600",
  },
  emptyGardenCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 32,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  emptyGardenIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyGardenTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 8,
  },
  emptyGardenText: {
    fontSize: 15,
    color: "#71717A",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  startButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  startButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#16A34A",
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 13,
    color: "#71717A",
  },
  impactGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  impactCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  impactIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  impactValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 4,
  },
  impactLabel: {
    fontSize: 12,
    color: "#71717A",
    textAlign: "center",
  },
  plantScroll: {
    paddingRight: 16,
  },
  plantCard: {
    width: 160,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  plantCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  plantEmoji: {
    fontSize: 48,
  },
  plantBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
  },
  plantName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 4,
  },
  plantScientific: {
    fontSize: 12,
    color: "#71717A",
    fontStyle: "italic",
    marginBottom: 12,
  },
  plantMeta: {
    gap: 6,
  },
  plantMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  plantMetaText: {
    fontSize: 12,
    color: "#71717A",
    textTransform: "capitalize",
  },
  tipCard: {
    backgroundColor: "#FEF9C3",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    gap: 12,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: "#71717A",
    lineHeight: 18,
  },
});
