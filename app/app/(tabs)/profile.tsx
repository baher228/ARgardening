import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useGardenStore } from "../../src/store/useCartStore";
import { mockPlants } from "../../src/data/drinks";
import { PlantRecommendation } from "../../types";

// Mock saved gardens data
const mockGardens = [
  {
    id: "1",
    name: "Backyard Garden",
    plants: 12,
    area: 15,
    lastUpdated: "2 hours ago",
    status: "active",
    thumbnail: "🌿",
  },
  {
    id: "2",
    name: "Balcony Herbs",
    plants: 6,
    area: 3,
    lastUpdated: "1 day ago",
    status: "active",
    thumbnail: "🌱",
  },
  {
    id: "3",
    name: "Front Yard",
    plants: 8,
    area: 10,
    lastUpdated: "3 days ago",
    status: "planning",
    thumbnail: "🌻",
  },
];

export default function Gardens() {
  const [selectedTab, setSelectedTab] = useState<"active" | "archived">(
    "active"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"ar" | "2d" | "timeline">("ar");
  const [timelineMonth, setTimelineMonth] = useState(0);
  const [showRecommendations, setShowRecommendations] = useState(true);
  const [showTutorial, setShowTutorial] = useState(true);
  const router = useRouter();
  const currentLayout = useGardenStore((state) => state.currentLayout);

  const handleCreateGarden = () => {
    router.push("/(tabs)/builder");
  };

  const handleOpenGarden = (gardenId: string) => {
    router.push("/(tabs)/scan");
  };

  const handleStartAR = () => {
    router.push("/(tabs)/scan");
  };

  const filteredGardens = mockGardens.filter(
    (garden) =>
      garden.status === (selectedTab === "active" ? "active" : "archived") ||
      garden.status === "planning"
  );

  // Calculate sustainability metrics for current garden
  const calculateSustainabilityMetrics = () => {
    if (!currentLayout || currentLayout.plants.length === 0) {
      return {
        totalCO2: 0,
        totalWater: 0,
        totalOxygen: 0,
        pollinatorScore: 0,
      };
    }

    let totalCO2 = 0;
    let totalWater = 0;
    let totalOxygen = 0;
    let pollinatorCount = 0;

    currentLayout.plants.forEach((placedPlant) => {
      const plant = mockPlants.find((p) => p.id === placedPlant.plantId);
      if (plant) {
        totalCO2 += plant.environmentalImpact.carbonAbsorptionKgPerYear;
        totalOxygen += plant.environmentalImpact.oxygenProductionKgPerYear;

        // Calculate water usage based on requirement
        const waterAmount =
          plant.waterRequirement === "high"
            ? 500
            : plant.waterRequirement === "moderate"
            ? 300
            : 150;
        totalWater += waterAmount;

        if (plant.environmentalImpact.pollinatorFriendly) {
          pollinatorCount++;
        }
      }
    });

    return {
      totalCO2: totalCO2.toFixed(1),
      totalWater: totalWater.toFixed(0),
      totalOxygen: totalOxygen.toFixed(1),
      pollinatorScore: Math.round(
        (pollinatorCount / currentLayout.plants.length) * 100
      ),
    };
  };

  // Generate plant recommendations based on current garden conditions
  const getPlantRecommendations = (): PlantRecommendation[] => {
    if (!currentLayout) return [];

    const recommendations: PlantRecommendation[] = [];

    // Filter plants that match garden conditions
    mockPlants.forEach((plant) => {
      const reasons: string[] = [];
      const warnings: string[] = [];
      let score = 0;

      // Check sunlight compatibility
      if (plant.sunlightRequirement === currentLayout.sunlightConditions) {
        reasons.push(
          `Perfect match for ${currentLayout.sunlightConditions} conditions`
        );
        score += 30;
      }

      // Check soil type
      if (plant.soilTypes.includes(currentLayout.soilType)) {
        reasons.push(`Thrives in ${currentLayout.soilType} soil`);
        score += 25;
      }

      // Check hardiness zone
      if (plant.hardinessZones.includes(currentLayout.hardinessZone)) {
        reasons.push(`Suitable for zone ${currentLayout.hardinessZone}`);
        score += 25;
      }

      // Check companion plants
      const existingPlantIds = currentLayout.plants.map((p) => p.plantId);
      const hasCompanions = plant.companionPlants?.some((id) =>
        existingPlantIds.includes(id)
      );
      if (hasCompanions) {
        reasons.push("Great companion to existing plants");
        score += 15;
      }

      // Check avoid plants
      const hasConflicts = plant.avoidPlants?.some((id) =>
        existingPlantIds.includes(id)
      );
      if (hasConflicts) {
        warnings.push("May conflict with existing plants");
        score -= 20;
      }

      // Only recommend plants with decent scores
      if (score > 40 && reasons.length > 0) {
        recommendations.push({
          plant,
          score,
          reasons,
          warnings: warnings.length > 0 ? warnings : undefined,
        });
      }
    });

    // Sort by score and return top 3
    return recommendations.sort((a, b) => b.score - a.score).slice(0, 3);
  };

  const sustainabilityMetrics = calculateSustainabilityMetrics();
  const plantRecommendations = getPlantRecommendations();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Gardens</Text>
          <Text style={styles.subtitle}>
            Plan, visualize, and track your sustainable garden
          </Text>
        </View>

        {/* Quick Start Tutorial - First Time User Guide */}
        {showTutorial && currentLayout && (
          <View style={styles.tutorialContainer}>
            <TouchableOpacity
              style={styles.tutorialClose}
              onPress={() => setShowTutorial(false)}
            >
              <Ionicons name="close-circle" size={24} color="#6B7280" />
            </TouchableOpacity>
            <View style={styles.tutorialCard}>
              <Text style={styles.tutorialTitle}>🎉 Quick Start Guide</Text>
              <View style={styles.tutorialSteps}>
                <View style={styles.tutorialStep}>
                  <View style={styles.tutorialStepNumber}>
                    <Text style={styles.tutorialStepNumberText}>1</Text>
                  </View>
                  <View style={styles.tutorialStepContent}>
                    <Text style={styles.tutorialStepTitle}>Start AR View</Text>
                    <Text style={styles.tutorialStepText}>
                      Tap "Start AR View" to place plants using your camera
                    </Text>
                  </View>
                </View>
                <View style={styles.tutorialStep}>
                  <View style={styles.tutorialStepNumber}>
                    <Text style={styles.tutorialStepNumberText}>2</Text>
                  </View>
                  <View style={styles.tutorialStepContent}>
                    <Text style={styles.tutorialStepTitle}>Place & Move</Text>
                    <Text style={styles.tutorialStepText}>
                      Tap to place plants, long-press to move or delete them
                    </Text>
                  </View>
                </View>
                <View style={styles.tutorialStep}>
                  <View style={styles.tutorialStepNumber}>
                    <Text style={styles.tutorialStepNumberText}>3</Text>
                  </View>
                  <View style={styles.tutorialStepContent}>
                    <Text style={styles.tutorialStepTitle}>Watch Growth</Text>
                    <Text style={styles.tutorialStepText}>
                      Switch to Growth mode to see plants mature over time
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* AR Quick Access - UR1 (High Priority) */}
        {currentLayout && (
          <View style={styles.arQuickAccess}>
            <TouchableOpacity
              style={styles.arButton}
              onPress={handleStartAR}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={["#8B5CF6", "#7C3AED"]}
                style={styles.arButtonGradient}
              >
                <View style={styles.arButtonContent}>
                  <Ionicons name="camera" size={32} color="#FFF" />
                  <View style={styles.arButtonText}>
                    <Text style={styles.arButtonTitle}>Start AR View</Text>
                    <Text style={styles.arButtonSubtitle}>
                      Place plants in your space
                    </Text>
                  </View>
                </View>
                <Ionicons name="arrow-forward" size={24} color="#FFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        {/* View Mode Selector - UR1, UR2, UR5 */}
        {currentLayout && (
          <View style={styles.viewModeContainer}>
            <Text style={styles.viewModeLabel}>View Mode</Text>
            <View style={styles.viewModeButtons}>
              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === "ar" && styles.viewModeButtonActive,
                ]}
                onPress={() => setViewMode("ar")}
              >
                <Ionicons
                  name="camera"
                  size={20}
                  color={viewMode === "ar" ? "#8B5CF6" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.viewModeButtonText,
                    viewMode === "ar" && styles.viewModeButtonTextActive,
                  ]}
                >
                  AR View
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === "2d" && styles.viewModeButtonActive,
                ]}
                onPress={() => setViewMode("2d")}
              >
                <Ionicons
                  name="grid"
                  size={20}
                  color={viewMode === "2d" ? "#8B5CF6" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.viewModeButtonText,
                    viewMode === "2d" && styles.viewModeButtonTextActive,
                  ]}
                >
                  Top View
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.viewModeButton,
                  viewMode === "timeline" && styles.viewModeButtonActive,
                ]}
                onPress={() => setViewMode("timeline")}
              >
                <Ionicons
                  name="time"
                  size={20}
                  color={viewMode === "timeline" ? "#8B5CF6" : "#6B7280"}
                />
                <Text
                  style={[
                    styles.viewModeButtonText,
                    viewMode === "timeline" && styles.viewModeButtonTextActive,
                  ]}
                >
                  Growth
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Growth Timeline Slider - UR2 (High Priority) */}
        {currentLayout && viewMode === "timeline" && (
          <View style={styles.timelineContainer}>
            <View style={styles.timelineHeader}>
              <Text style={styles.timelineTitle}>Growth Simulation</Text>
              <Text style={styles.timelineValue}>
                {timelineMonth === 0
                  ? "Current"
                  : `+${timelineMonth} month${timelineMonth > 1 ? "s" : ""}`}
              </Text>
            </View>
            <View style={styles.timelineSlider}>
              {[0, 1, 3, 6, 12].map((month) => (
                <TouchableOpacity
                  key={month}
                  style={styles.timelineMarker}
                  onPress={() => setTimelineMonth(month)}
                >
                  <View
                    style={[
                      styles.timelineMarkerDot,
                      timelineMonth === month && styles.timelineMarkerDotActive,
                    ]}
                  />
                  <Text
                    style={[
                      styles.timelineMarkerText,
                      timelineMonth === month &&
                        styles.timelineMarkerTextActive,
                    ]}
                  >
                    {month === 0 ? "Now" : `${month}m`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.timelineDescription}>
              See how your garden will look as plants mature
            </Text>
          </View>
        )}

        {/* Sustainability Indicators - UR3 (High Priority) */}
        {currentLayout && currentLayout.plants.length > 0 && (
          <View style={styles.sustainabilitySection}>
            <View style={styles.sustainabilityHeader}>
              <Ionicons name="leaf" size={24} color="#16A34A" />
              <Text style={styles.sustainabilityTitle}>
                Environmental Impact
              </Text>
            </View>
            <View style={styles.sustainabilityGrid}>
              <View style={styles.sustainabilityCard}>
                <LinearGradient
                  colors={["#DCFCE7", "#BBF7D0"]}
                  style={styles.sustainabilityCardGradient}
                >
                  <View style={styles.sustainabilityIcon}>
                    <Text style={styles.sustainabilityEmoji}>🌍</Text>
                  </View>
                  <Text style={styles.sustainabilityValue}>
                    {sustainabilityMetrics.totalCO2} kg
                  </Text>
                  <Text style={styles.sustainabilityLabel}>CO₂ Absorbed</Text>
                  <Text style={styles.sustainabilityPeriod}>per year</Text>
                </LinearGradient>
              </View>
              <View style={styles.sustainabilityCard}>
                <LinearGradient
                  colors={["#DBEAFE", "#BFDBFE"]}
                  style={styles.sustainabilityCardGradient}
                >
                  <View style={styles.sustainabilityIcon}>
                    <Text style={styles.sustainabilityEmoji}>💧</Text>
                  </View>
                  <Text style={styles.sustainabilityValue}>
                    {sustainabilityMetrics.totalWater} L
                  </Text>
                  <Text style={styles.sustainabilityLabel}>Water Usage</Text>
                  <Text style={styles.sustainabilityPeriod}>per year</Text>
                </LinearGradient>
              </View>
              <View style={styles.sustainabilityCard}>
                <LinearGradient
                  colors={["#FEF3C7", "#FDE68A"]}
                  style={styles.sustainabilityCardGradient}
                >
                  <View style={styles.sustainabilityIcon}>
                    <Text style={styles.sustainabilityEmoji}>💨</Text>
                  </View>
                  <Text style={styles.sustainabilityValue}>
                    {sustainabilityMetrics.totalOxygen} kg
                  </Text>
                  <Text style={styles.sustainabilityLabel}>O₂ Produced</Text>
                  <Text style={styles.sustainabilityPeriod}>per year</Text>
                </LinearGradient>
              </View>
              <View style={styles.sustainabilityCard}>
                <LinearGradient
                  colors={["#FCE7F3", "#FBCFE8"]}
                  style={styles.sustainabilityCardGradient}
                >
                  <View style={styles.sustainabilityIcon}>
                    <Text style={styles.sustainabilityEmoji}>🐝</Text>
                  </View>
                  <Text style={styles.sustainabilityValue}>
                    {sustainabilityMetrics.pollinatorScore}%
                  </Text>
                  <Text style={styles.sustainabilityLabel}>Pollinator</Text>
                  <Text style={styles.sustainabilityPeriod}>friendly</Text>
                </LinearGradient>
              </View>
            </View>
          </View>
        )}

        {/* Plant Recommendations - UR4 (Medium Priority) */}
        {currentLayout &&
          showRecommendations &&
          plantRecommendations.length > 0 && (
            <View style={styles.recommendationsSection}>
              <View style={styles.recommendationsHeader}>
                <View style={styles.recommendationsHeaderLeft}>
                  <Ionicons name="bulb" size={24} color="#F59E0B" />
                  <Text style={styles.recommendationsTitle}>
                    Recommended Plants
                  </Text>
                </View>
                <TouchableOpacity onPress={() => setShowRecommendations(false)}>
                  <Ionicons name="close" size={24} color="#6B7280" />
                </TouchableOpacity>
              </View>
              <Text style={styles.recommendationsSubtitle}>
                Based on your sunlight, space, and climate
              </Text>
              <View style={styles.recommendationsList}>
                {plantRecommendations.map((rec) => (
                  <View key={rec.plant.id} style={styles.recommendationCard}>
                    <View style={styles.recommendationHeader}>
                      <Text style={styles.recommendationEmoji}>
                        {rec.plant.image}
                      </Text>
                      <View style={styles.recommendationInfo}>
                        <Text style={styles.recommendationName}>
                          {rec.plant.name}
                        </Text>
                        <Text style={styles.recommendationScientific}>
                          {rec.plant.scientificName}
                        </Text>
                      </View>
                      <View style={styles.recommendationScore}>
                        <Ionicons name="star" size={16} color="#F59E0B" />
                        <Text style={styles.recommendationScoreText}>
                          {rec.score}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.recommendationReasons}>
                      {rec.reasons.map((reason, idx) => (
                        <View key={idx} style={styles.recommendationReason}>
                          <Ionicons
                            name="checkmark-circle"
                            size={14}
                            color="#16A34A"
                          />
                          <Text style={styles.recommendationReasonText}>
                            {reason}
                          </Text>
                        </View>
                      ))}
                      {rec.warnings?.map((warning, idx) => (
                        <View key={idx} style={styles.recommendationWarning}>
                          <Ionicons name="warning" size={14} color="#F59E0B" />
                          <Text style={styles.recommendationWarningText}>
                            {warning}
                          </Text>
                        </View>
                      ))}
                    </View>
                    <TouchableOpacity
                      style={styles.addPlantButton}
                      onPress={() => router.push("/(tabs)/builder")}
                    >
                      <Ionicons name="add-circle" size={18} color="#8B5CF6" />
                      <Text style={styles.addPlantButtonText}>
                        Add to Garden
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}

        {/* AR Controls Guide - UR5 (Low Priority) */}
        {currentLayout && viewMode === "ar" && (
          <View style={styles.arControlsSection}>
            <Text style={styles.arControlsTitle}>AR Controls</Text>
            <View style={styles.arControlsList}>
              <View style={styles.arControlItem}>
                <View style={styles.arControlIcon}>
                  <Ionicons name="move" size={20} color="#8B5CF6" />
                </View>
                <View style={styles.arControlText}>
                  <Text style={styles.arControlName}>Move</Text>
                  <Text style={styles.arControlDescription}>
                    Drag plants to reposition
                  </Text>
                </View>
              </View>
              <View style={styles.arControlItem}>
                <View style={styles.arControlIcon}>
                  <Ionicons name="sync" size={20} color="#8B5CF6" />
                </View>
                <View style={styles.arControlText}>
                  <Text style={styles.arControlName}>Rotate</Text>
                  <Text style={styles.arControlDescription}>
                    Two-finger twist to rotate
                  </Text>
                </View>
              </View>
              <View style={styles.arControlItem}>
                <View style={styles.arControlIcon}>
                  <Ionicons name="resize" size={20} color="#8B5CF6" />
                </View>
                <View style={styles.arControlText}>
                  <Text style={styles.arControlName}>Resize</Text>
                  <Text style={styles.arControlDescription}>
                    Pinch to adjust scale
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search gardens..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreateGarden}
          >
            <LinearGradient
              colors={["#16A34A", "#15803D"]}
              style={styles.createButtonGradient}
            >
              <Ionicons name="add" size={24} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Tab Selector */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === "active" && styles.activeTab]}
            onPress={() => setSelectedTab("active")}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === "active" && styles.activeTabText,
              ]}
            >
              Active
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedTab === "archived" && styles.activeTab]}
            onPress={() => setSelectedTab("archived")}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === "archived" && styles.activeTabText,
              ]}
            >
              Archived
            </Text>
          </TouchableOpacity>
        </View>

        {/* Current Active Garden */}
        {currentLayout && selectedTab === "active" && (
          <View style={styles.currentGardenSection}>
            <Text style={styles.sectionTitle}>Current Garden</Text>
            <TouchableOpacity
              style={styles.currentGardenCard}
              onPress={() => router.push("/(tabs)/scan")}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#16A34A", "#15803D"]}
                style={styles.currentGardenGradient}
              >
                <View style={styles.currentGardenHeader}>
                  <View>
                    <Text style={styles.currentGardenName}>
                      {currentLayout.name}
                    </Text>
                    <View style={styles.currentGardenStats}>
                      <View style={styles.statBadge}>
                        <Ionicons name="leaf" size={14} color="#DCFCE7" />
                        <Text style={styles.statBadgeText}>
                          {currentLayout.plants.length} plants
                        </Text>
                      </View>
                      <View style={styles.statBadge}>
                        <Ionicons name="resize" size={14} color="#DCFCE7" />
                        <Text style={styles.statBadgeText}>
                          {currentLayout.areaSquareMeters}m²
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.currentGardenIcon}>
                    <Ionicons name="arrow-forward" size={24} color="#FFF" />
                  </View>
                </View>
                <View style={styles.currentGardenFooter}>
                  <View style={styles.statusBadge}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Active</Text>
                  </View>
                  <Text style={styles.lastUpdatedText}>Updated recently</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        {/* Gardens List */}
        <View style={styles.gardensSection}>
          <Text style={styles.sectionTitle}>
            {selectedTab === "active" ? "All Gardens" : "Archived Gardens"}
          </Text>
          <View style={styles.gardensList}>
            {filteredGardens.map((garden) => (
              <TouchableOpacity
                key={garden.id}
                style={styles.gardenCard}
                onPress={() => handleOpenGarden(garden.id)}
                activeOpacity={0.7}
              >
                <View style={styles.gardenThumbnail}>
                  <Text style={styles.gardenEmoji}>{garden.thumbnail}</Text>
                </View>
                <View style={styles.gardenInfo}>
                  <Text style={styles.gardenName}>{garden.name}</Text>
                  <View style={styles.gardenMeta}>
                    <View style={styles.metaItem}>
                      <Ionicons name="leaf-outline" size={14} color="#6B7280" />
                      <Text style={styles.metaText}>
                        {garden.plants} plants
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Ionicons
                        name="resize-outline"
                        size={14}
                        color="#6B7280"
                      />
                      <Text style={styles.metaText}>{garden.area}m²</Text>
                    </View>
                  </View>
                  <Text style={styles.lastUpdated}>
                    Updated {garden.lastUpdated}
                  </Text>
                </View>
                <View style={styles.gardenActions}>
                  {garden.status === "active" && (
                    <View style={[styles.statusPill, styles.activePill]}>
                      <Text style={styles.activePillText}>Active</Text>
                    </View>
                  )}
                  {garden.status === "planning" && (
                    <View style={[styles.statusPill, styles.planningPill]}>
                      <Text style={styles.planningPillText}>Planning</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Empty State */}
        {filteredGardens.length === 0 && (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons name="leaf-outline" size={64} color="#D1D5DB" />
            </View>
            <Text style={styles.emptyTitle}>No Gardens Yet</Text>
            <Text style={styles.emptyText}>
              {selectedTab === "active"
                ? "Start creating your first garden layout"
                : "No archived gardens"}
            </Text>
            {selectedTab === "active" && (
              <TouchableOpacity
                style={styles.emptyButton}
                onPress={handleCreateGarden}
              >
                <LinearGradient
                  colors={["#16A34A", "#15803D"]}
                  style={styles.emptyButtonGradient}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#FFF" />
                  <Text style={styles.emptyButtonText}>Create Garden</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 20 : 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: "#6B7280",
  },
  // Quick Start Tutorial
  tutorialContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
    position: "relative",
  },
  tutorialClose: {
    position: "absolute",
    top: 8,
    right: 28,
    zIndex: 10,
  },
  tutorialCard: {
    backgroundColor: "#FFF9E6",
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: "#F59E0B",
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  tutorialTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  tutorialSteps: {
    gap: 16,
  },
  tutorialStep: {
    flexDirection: "row",
    gap: 12,
  },
  tutorialStepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F59E0B",
    justifyContent: "center",
    alignItems: "center",
  },
  tutorialStepNumberText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
  },
  tutorialStepContent: {
    flex: 1,
  },
  tutorialStepTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  tutorialStepText: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  // AR Quick Access - UR1
  arQuickAccess: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  arButton: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#8B5CF6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  arButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  arButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  arButtonText: {
    gap: 4,
  },
  arButtonTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFF",
  },
  arButtonSubtitle: {
    fontSize: 14,
    color: "#E9D5FF",
  },
  // View Mode Selector - UR1, UR2, UR5
  viewModeContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  viewModeLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  viewModeButtons: {
    flexDirection: "row",
    gap: 12,
  },
  viewModeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#FFF",
    borderWidth: 2,
    borderColor: "#E5E7EB",
  },
  viewModeButtonActive: {
    backgroundColor: "#F3E8FF",
    borderColor: "#8B5CF6",
  },
  viewModeButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },
  viewModeButtonTextActive: {
    color: "#8B5CF6",
  },
  // Growth Timeline - UR2
  timelineContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
    backgroundColor: "#FFF",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  timelineValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8B5CF6",
  },
  timelineSlider: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  timelineMarker: {
    alignItems: "center",
    gap: 8,
  },
  timelineMarkerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E5E7EB",
  },
  timelineMarkerDotActive: {
    backgroundColor: "#8B5CF6",
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  timelineMarkerText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6B7280",
  },
  timelineMarkerTextActive: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8B5CF6",
  },
  timelineDescription: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
  },
  // Sustainability Indicators - UR3
  sustainabilitySection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sustainabilityHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  sustainabilityTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  sustainabilityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  sustainabilityCard: {
    width: "48%",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sustainabilityCardGradient: {
    padding: 16,
    alignItems: "center",
  },
  sustainabilityIcon: {
    marginBottom: 8,
  },
  sustainabilityEmoji: {
    fontSize: 32,
  },
  sustainabilityValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  sustainabilityLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  sustainabilityPeriod: {
    fontSize: 11,
    color: "#6B7280",
    marginTop: 2,
  },
  // Plant Recommendations - UR4
  recommendationsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  recommendationsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  recommendationsHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  recommendationsTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  recommendationsSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
  },
  recommendationsList: {
    gap: 12,
  },
  recommendationCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 2,
    borderColor: "#FEF3C7",
  },
  recommendationHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  recommendationEmoji: {
    fontSize: 40,
    marginRight: 12,
  },
  recommendationInfo: {
    flex: 1,
  },
  recommendationName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  recommendationScientific: {
    fontSize: 12,
    color: "#6B7280",
    fontStyle: "italic",
  },
  recommendationScore: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  recommendationScoreText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#F59E0B",
  },
  recommendationReasons: {
    gap: 8,
    marginBottom: 12,
  },
  recommendationReason: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  recommendationReasonText: {
    fontSize: 13,
    color: "#374151",
    flex: 1,
  },
  recommendationWarning: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  recommendationWarningText: {
    fontSize: 13,
    color: "#F59E0B",
    flex: 1,
  },
  addPlantButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#F3E8FF",
    paddingVertical: 12,
    borderRadius: 12,
  },
  addPlantButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#8B5CF6",
  },
  // AR Controls Guide - UR5
  arControlsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  arControlsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  arControlsList: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  arControlItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  arControlIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F3E8FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  arControlText: {
    flex: 1,
  },
  arControlName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  arControlDescription: {
    fontSize: 13,
    color: "#6B7280",
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
  },
  createButton: {
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  createButtonGradient: {
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  activeTab: {
    backgroundColor: "#DCFCE7",
  },
  tabText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6B7280",
  },
  activeTabText: {
    color: "#16A34A",
  },
  currentGardenSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  currentGardenCard: {
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  currentGardenGradient: {
    padding: 20,
  },
  currentGardenHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  currentGardenName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFF",
    marginBottom: 12,
  },
  currentGardenStats: {
    flexDirection: "row",
    gap: 12,
  },
  statBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statBadgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#DCFCE7",
  },
  currentGardenIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  currentGardenFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DCFCE7",
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#DCFCE7",
  },
  lastUpdatedText: {
    fontSize: 13,
    color: "#DCFCE7",
  },
  gardensSection: {
    paddingHorizontal: 20,
  },
  gardensList: {
    gap: 12,
  },
  gardenCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  gardenThumbnail: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  gardenEmoji: {
    fontSize: 32,
  },
  gardenInfo: {
    flex: 1,
  },
  gardenName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  gardenMeta: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 6,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: "#6B7280",
  },
  lastUpdated: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  gardenActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activePill: {
    backgroundColor: "#DCFCE7",
  },
  activePillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#16A34A",
  },
  planningPill: {
    backgroundColor: "#FEF3C7",
  },
  planningPillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#F59E0B",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  emptyButton: {
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  emptyButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  emptyButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
  },
  bottomPadding: {
    height: Platform.OS === "ios" ? 100 : 80,
  },
});
