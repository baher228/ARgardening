import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  Dimensions,
  Pressable,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { CameraView, Camera } from "expo-camera";
import * as Haptics from "expo-haptics";
import { useGardenStore } from "../../src/store/useCartStore";
import { mockPlants } from "../../src/data/drinks";
import { PlantMarker } from "../../src/components/PlantMarker";
import { PlantSelector } from "../../src/components/PlantSelector";
import { Plant } from "../../src/types";

const { width, height } = Dimensions.get("window");

export default function ARViewScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [groundDetected, setGroundDetected] = useState(false);
  const [placedPlants, setPlacedPlants] = useState<
    Array<{
      id: string;
      x: number;
      y: number;
      scale: number;
      rotation: number;
      plantId: string;
    }>
  >([]);
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [isSelectorVisible, setIsSelectorVisible] = useState(false);
  const [activePlantToPlace, setActivePlantToPlace] = useState<Plant | null>(
    null
  );

  const router = useRouter();
  const currentLayout = useGardenStore((state) => state.currentLayout);
  const viewMode = useGardenStore((state) => state.viewMode);
  const setViewMode = useGardenStore((state) => state.setViewMode);
  const timelineMonth = useGardenStore((state) => state.timelineMonth);
  const setTimelineMonth = useGardenStore((state) => state.setTimelineMonth);
  const addPlantToGarden = useGardenStore((state) => state.addPlantToGarden);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleCameraTap = (event: any) => {
    // Ignore taps on controls (handled by zIndex, but good safety)
    if (selectedPlantId) {
      setSelectedPlantId(null);
      return;
    }

    if (!groundDetected) {
      // Simulate ground detection after first tap
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setGroundDetected(true);
      Alert.alert(
        "Ground Detected!",
        "Select a plant from the menu to start placing.",
        [{ text: "Got it" }]
      );
      return;
    }

    // UR1: Place specific plant
    if (!activePlantToPlace) {
      Alert.alert(
        "Select a Plant",
        "Please choose a plant to place from the 'Add Plant' menu.",
        [
          {
            text: "Open Menu",
            onPress: () => setIsSelectorVisible(true),
          },
          { text: "Cancel", style: "cancel" },
        ]
      );
      return;
    }

    // Place plant at tap location
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const newPlant = {
      id: Date.now().toString(),
      x: event.nativeEvent.locationX,
      y: event.nativeEvent.locationY,
      scale: 1,
      rotation: 0,
      plantId: activePlantToPlace.id,
    };
    setPlacedPlants([...placedPlants, newPlant]);
  };

  const handleViewPlantGrowth = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setViewMode("timeline");
  };

  // Calculate plant size based on growth timeline (UR2)
  const getPlantSizeForTimeline = (plantId: string) => {
    const plant = mockPlants.find((p) => p.id === plantId);
    if (!plant) return 1;

    // Find the growth stage closest to current timeline month
    const stage = plant.growthStages.reduce((closest, current) => {
      return Math.abs(current.monthsFromPlanting - timelineMonth) <
        Math.abs(closest.monthsFromPlanting - timelineMonth)
        ? current
        : closest;
    });

    // Scale based on height relative to mature height
    return stage.heightCm / plant.matureHeightCm;
  };

  // Handle plant long press for manipulation (UR5)
  const handlePlantSelect = (plantId: string) => {
    setSelectedPlantId(plantId);
  };

  const handleDeletePlant = (plantId: string) => {
    setPlacedPlants(placedPlants.filter((p) => p.id !== plantId));
    setSelectedPlantId(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  // UR5: Dragging Logic
  const handlePlantDrag = (plantId: string, dx: number, dy: number) => {
    setPlacedPlants((prev) =>
      prev.map((p) =>
        p.id === plantId ? { ...p, x: p.x + dx, y: p.y + dy } : p
      )
    );
  };

  // Calculate real-time sustainability metrics (UR3)
  const calculateLiveSustainability = () => {
    let totalCO2 = 0;
    let totalWater = 0;
    let pollinatorCount = 0;

    placedPlants.forEach((placedPlant) => {
      const plant = mockPlants.find((p) => p.id === placedPlant.plantId);
      if (plant) {
        totalCO2 += plant.environmentalImpact.carbonAbsorptionKgPerYear;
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
      co2: totalCO2.toFixed(1),
      water: totalWater.toFixed(0),
      pollinators: pollinatorCount,
    };
  };

  const liveSustainability = calculateLiveSustainability();

  if (hasPermission === null) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.messageText}>
            Requesting camera permission...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (hasPermission === false) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Ionicons name="camera-outline" size={64} color="#71717A" />
          <Text style={styles.messageTitle}>Camera Access Required</Text>
          <Text style={styles.messageText}>
            Please enable camera access in your device settings to use AR
            features
          </Text>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.back()}
          >
            <Text style={styles.primaryButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.camera} onPress={handleCameraTap}>
        <CameraView style={styles.cameraView}>
          {/* Header */}
          <SafeAreaView style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>AR Garden View</Text>
            <TouchableOpacity style={styles.backButton}>
              <Ionicons name="settings-outline" size={24} color="#FFF" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* AR Instructions */}
          {!groundDetected && (
            <View style={styles.instructionsContainer}>
              <View style={styles.instructionsCard}>
                <Ionicons name="scan" size={32} color="#16A34A" />
                <Text style={styles.instructionsTitle}>
                  Scan Your Garden Space
                </Text>
                <Text style={styles.instructionsText}>
                  {Platform.OS === "ios"
                    ? "Move your camera slowly to detect the ground plane, then tap to confirm"
                    : "Tap the screen to detect the ground plane and start placing plants"}
                </Text>
              </View>
            </View>
          )}

          {/* AR Overlay - Plant placement indicator */}
          {groundDetected && !selectedPlantId && (
            <View style={styles.arOverlay}>
              <View style={styles.crosshair}>
                <View
                  style={[styles.crosshairLine, styles.crosshairHorizontal]}
                />
                <View
                  style={[styles.crosshairLine, styles.crosshairVertical]}
                />
                <View style={styles.crosshairCenter} />
                <Text style={styles.crosshairLabel}>
                  {activePlantToPlace
                    ? `Tap to place ${activePlantToPlace.name}`
                    : "Select a plant to place"}
                </Text>
              </View>
            </View>
          )}

          {/* Plant Info Overlay */}
          {placedPlants.length > 0 && (
            <View style={styles.plantInfoOverlay}>
              <View style={styles.plantInfoCard}>
                <Text style={styles.plantInfoTitle}>
                  {`${placedPlants.length} plant${
                    placedPlants.length > 1 ? "s" : ""
                  } placed`}
                </Text>
                <View style={styles.plantInfoRow}>
                  <Ionicons name="leaf" size={16} color="#16A34A" />
                  <Text style={styles.plantInfoText}>
                    {selectedPlantId
                      ? "Drag to move, pinch to resize"
                      : "Tap a plant to edit"}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Real-time Sustainability Metrics - UR3 */}
          {placedPlants.length > 0 && !selectedPlantId && (
            <View style={styles.sustainabilityOverlay}>
              <View style={styles.sustainabilityCard}>
                <Text style={styles.sustainabilityTitle}>Live Impact</Text>
                <View style={styles.sustainabilityMetrics}>
                  <View style={styles.sustainabilityMetric}>
                    <Ionicons name="leaf-outline" size={20} color="#22C55E" />
                    <Text style={styles.sustainabilityValue}>
                      {liveSustainability.co2}
                    </Text>
                    <Text style={styles.sustainabilityLabel}>kg CO₂/yr</Text>
                  </View>
                  <View style={styles.sustainabilityMetric}>
                    <Ionicons name="water-outline" size={20} color="#3B82F6" />
                    <Text style={styles.sustainabilityValue}>
                      {liveSustainability.water}
                    </Text>
                    <Text style={styles.sustainabilityLabel}>L/mo</Text>
                  </View>
                  <View style={styles.sustainabilityMetric}>
                    <Ionicons name="flower-outline" size={20} color="#F59E0B" />
                    <Text style={styles.sustainabilityValue}>
                      {liveSustainability.pollinators}
                    </Text>
                    <Text style={styles.sustainabilityLabel}>pollinators</Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {/* Selected Plant Controls - UR5 */}
          {selectedPlantId && (
            <View style={styles.plantControlsOverlay}>
              <View style={styles.plantControlsCard}>
                <Text style={styles.plantControlsTitle}>Plant Controls</Text>
                <View style={styles.plantControlButtons}>
                  <TouchableOpacity
                    style={styles.plantControlButton}
                    onPress={() => {
                      const plant = placedPlants.find(
                        (p) => p.id === selectedPlantId
                      );
                      if (plant) {
                        setPlacedPlants(
                          placedPlants.map((p) =>
                            p.id === selectedPlantId
                              ? { ...p, scale: Math.min(2, p.scale + 0.1) }
                              : p
                          )
                        );
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }
                    }}
                  >
                    <Ionicons
                      name="add-circle-outline"
                      size={24}
                      color="#16A34A"
                    />
                    <Text style={styles.plantControlButtonText}>Bigger</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.plantControlButton}
                    onPress={() => {
                      const plant = placedPlants.find(
                        (p) => p.id === selectedPlantId
                      );
                      if (plant) {
                        setPlacedPlants(
                          placedPlants.map((p) =>
                            p.id === selectedPlantId
                              ? { ...p, scale: Math.max(0.3, p.scale - 0.1) }
                              : p
                          )
                        );
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }
                    }}
                  >
                    <Ionicons
                      name="remove-circle-outline"
                      size={24}
                      color="#F59E0B"
                    />
                    <Text style={styles.plantControlButtonText}>Smaller</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.plantControlButton}
                    onPress={() => {
                      const plant = placedPlants.find(
                        (p) => p.id === selectedPlantId
                      );
                      if (plant) {
                        setPlacedPlants(
                          placedPlants.map((p) =>
                            p.id === selectedPlantId
                              ? { ...p, rotation: (p.rotation + 45) % 360 }
                              : p
                          )
                        );
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }
                    }}
                  >
                    <Ionicons name="sync-outline" size={24} color="#8B5CF6" />
                    <Text style={styles.plantControlButtonText}>Rotate</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.plantControlButton,
                      styles.plantControlButtonDanger,
                    ]}
                    onPress={() => handleDeletePlant(selectedPlantId)}
                  >
                    <Ionicons name="trash-outline" size={24} color="#EF4444" />
                    <Text
                      style={[
                        styles.plantControlButtonText,
                        styles.plantControlButtonTextDanger,
                      ]}
                    >
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={styles.plantControlsDone}
                  onPress={() => setSelectedPlantId(null)}
                >
                  <Text style={styles.plantControlsDoneText}>Done</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Placed Plants Markers - UR5 */}
          {placedPlants.map((plant) => {
            const plantData = mockPlants.find((p) => p.id === plant.plantId);
            if (!plantData) return null;

            const growthScale =
              viewMode === "timeline"
                ? getPlantSizeForTimeline(plant.plantId)
                : 1;

            return (
              <PlantMarker
                key={plant.id}
                id={plant.id}
                plant={plantData}
                x={plant.x}
                y={plant.y}
                scale={plant.scale}
                rotation={plant.rotation}
                isSelected={selectedPlantId === plant.id}
                onSelect={handlePlantSelect}
                onDrag={handlePlantDrag}
                growthScale={growthScale}
              />
            );
          })}

          {/* Bottom Controls */}
          <View style={styles.bottomControls}>
            {/* View Mode Selector */}
            <View style={styles.viewModeSelector}>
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
                  color={viewMode === "ar" ? "#FFF" : "#71717A"}
                />
                <Text
                  style={[
                    styles.viewModeText,
                    viewMode === "ar" && styles.viewModeTextActive,
                  ]}
                >
                  AR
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
                  color={viewMode === "2d" ? "#FFF" : "#71717A"}
                />
                <Text
                  style={[
                    styles.viewModeText,
                    viewMode === "2d" && styles.viewModeTextActive,
                  ]}
                >
                  2D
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
                  color={viewMode === "timeline" ? "#FFF" : "#71717A"}
                />
                <Text
                  style={[
                    styles.viewModeText,
                    viewMode === "timeline" && styles.viewModeTextActive,
                  ]}
                >
                  Growth
                </Text>
              </TouchableOpacity>
            </View>
            {/* Timeline Slider (shown in timeline mode) */}
            {viewMode === "timeline" && (
              <View style={styles.timelineControls}>
                <View style={styles.timelineInfo}>
                  <Text style={styles.timelineLabel}>
                    {timelineMonth === 0
                      ? "Today"
                      : `+${timelineMonth} month${
                          timelineMonth > 1 ? "s" : ""
                        }`}
                  </Text>
                  <Text style={styles.timelineSubtext}>
                    Watch plants grow over time
                  </Text>
                </View>
                <View style={styles.timelineButtons}>
                  <TouchableOpacity
                    style={[
                      styles.timelineButton,
                      timelineMonth === 0 && styles.timelineButtonDisabled,
                    ]}
                    onPress={() =>
                      setTimelineMonth(Math.max(0, timelineMonth - 1))
                    }
                    disabled={timelineMonth === 0}
                  >
                    <Ionicons name="chevron-back" size={20} color="#FFF" />
                  </TouchableOpacity>
                  <Text style={styles.timelineMonthText}>
                    {`${timelineMonth}m`}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.timelineButton,
                      timelineMonth === 12 && styles.timelineButtonDisabled,
                    ]}
                    onPress={() =>
                      setTimelineMonth(Math.min(12, timelineMonth + 1))
                    }
                    disabled={timelineMonth === 12}
                  >
                    <Ionicons name="chevron-forward" size={20} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </View>
            )}{" "}
            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setIsSelectorVisible(true)}
              >
                <Ionicons name="add-circle" size={24} color="#16A34A" />
                <Text style={styles.secondaryButtonText}>Add Plant</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.primaryActionButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  if (placedPlants.length > 0) {
                    Alert.alert(
                      "Save Garden",
                      `Save ${placedPlants.length} plant${
                        placedPlants.length > 1 ? "s" : ""
                      } to your garden?`,
                      [
                        { text: "Cancel", style: "cancel" },
                        {
                          text: "Save",
                          onPress: () => {
                            router.push("/(tabs)/profile");
                          },
                        },
                      ]
                    );
                  } else {
                    Alert.alert(
                      "No Plants",
                      "Tap on the screen to place plants first"
                    );
                  }
                }}
              >
                <LinearGradient
                  colors={["#16A34A", "#15803D"]}
                  style={styles.primaryActionGradient}
                >
                  <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                  <Text style={styles.primaryActionText}>Save</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleViewPlantGrowth}
              >
                <Ionicons name="analytics" size={24} color="#16A34A" />
                <Text style={styles.secondaryButtonText}>Growth</Text>
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </Pressable>

      {/* Plant Selector Modal - UR4 */}
      <PlantSelector
        visible={isSelectorVisible}
        onClose={() => setIsSelectorVisible(false)}
        onSelectPlant={(plant) => setActivePlantToPlace(plant)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  cameraView: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  messageTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#18181B",
    marginTop: 16,
    marginBottom: 8,
  },
  messageText: {
    fontSize: 15,
    color: "#71717A",
    textAlign: "center",
    lineHeight: 22,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "ios" ? 0 : 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFF",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  instructionsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  instructionsCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    maxWidth: 300,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#18181B",
    marginTop: 12,
    marginBottom: 8,
    textAlign: "center",
  },
  instructionsText: {
    fontSize: 14,
    color: "#71717A",
    textAlign: "center",
    lineHeight: 20,
  },
  arOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: "none",
  },
  crosshair: {
    width: 200,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  crosshairLine: {
    position: "absolute",
    backgroundColor: "#16A34A",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  crosshairHorizontal: {
    width: 60,
    height: 3,
  },
  crosshairVertical: {
    width: 3,
    height: 60,
  },
  crosshairCenter: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#16A34A",
    borderWidth: 2,
    borderColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  crosshairLabel: {
    position: "absolute",
    top: 140,
    fontSize: 13,
    fontWeight: "600",
    color: "#FFF",
    backgroundColor: "rgba(22, 163, 74, 0.9)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: "hidden",
    textAlign: "center",
  },
  plantInfoOverlay: {
    position: "absolute",
    top: 120,
    left: 16,
    right: 16,
  },
  plantInfoCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 16,
    padding: 16,
  },
  plantInfoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 8,
  },
  plantInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  plantInfoText: {
    fontSize: 13,
    color: "#71717A",
  },
  plantControlsOverlay: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 200 : 180,
    left: 16,
    right: 16,
  },
  plantControlsCard: {
    backgroundColor: "rgba(255,255,255,0.98)",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  plantControlsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 12,
    textAlign: "center",
  },
  plantControlButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
  },
  plantControlButton: {
    alignItems: "center",
    padding: 8,
    gap: 4,
  },
  plantControlButtonText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#71717A",
  },
  plantControlButtonDanger: {
    // No additional styles needed
  },
  plantControlButtonTextDanger: {
    color: "#EF4444",
  },
  plantControlsDone: {
    backgroundColor: "#16A34A",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  plantControlsDoneText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFF",
  },
  bottomControls: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === "ios" ? 110 : 90,
    gap: 16,
  },
  viewModeSelector: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  viewModeButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 8,
  },
  viewModeButtonActive: {
    backgroundColor: "#16A34A",
  },
  viewModeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#71717A",
  },
  viewModeTextActive: {
    color: "#FFF",
  },
  timelineControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 12,
    padding: 12,
  },
  timelineLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFF",
  },
  timelineButtons: {
    flexDirection: "row",
    gap: 8,
  },
  timelineButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    gap: 4,
  },
  secondaryButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#16A34A",
  },
  primaryActionButton: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  primaryActionGradient: {
    padding: 14,
    alignItems: "center",
    gap: 4,
  },
  primaryActionText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFF",
  },
  primaryButton: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 24,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
  },
  timelineInfo: {
    flex: 1,
  },
  timelineSubtext: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
  timelineMonthText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
    marginHorizontal: 12,
  },
  timelineButtonDisabled: {
    opacity: 0.3,
  },
  sustainabilityOverlay: {
    position: "absolute",
    top: 120,
    right: 16,
    zIndex: 10,
  },
  sustainabilityCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 16,
    padding: 12,
    minWidth: 140,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  sustainabilityTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
    textAlign: "center",
  },
  sustainabilityMetrics: {
    gap: 8,
  },
  sustainabilityMetric: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sustainabilityValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
    flex: 1,
  },
  sustainabilityLabel: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "500",
  },
});
