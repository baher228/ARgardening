import { useState } from "react";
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
import { useTheme } from "../../src/theme/theme";
import { LinearGradient } from "expo-linear-gradient";

// Mock data for environmental impact
const impactStats = [
  {
    label: "CO₂ Saved",
    value: "45 kg",
    trend: "up",
    icon: "cloud-outline",
    color: "#22C55E",
    description: "This month",
  },
  {
    label: "Water Conserved",
    value: "180 L",
    trend: "up",
    icon: "water-outline",
    color: "#22C55E",
    description: "This month",
  },
  {
    label: "Compost Created",
    value: "12 kg",
    trend: "up",
    icon: "leaf-outline",
    color: "#84CC16",
    description: "This month",
  },
  {
    label: "Plants Grown",
    value: "24",
    icon: "flower-outline",
    color: "#F59E0B",
    description: "Total active",
  },
];

const achievements = [
  {
    id: 1,
    title: "First Harvest",
    description: "Harvested your first plant",
    icon: "trophy",
    earned: true,
    color: "#F59E0B",
  },
  {
    id: 2,
    title: "Green Thumb",
    description: "Grown 10 plants successfully",
    icon: "star",
    earned: true,
    color: "#22C55E",
  },
  {
    id: 3,
    title: "Water Saver",
    description: "Saved 100L of water",
    icon: "water",
    earned: true,
    color: "#22C55E",
  },
  {
    id: 4,
    title: "Carbon Fighter",
    description: "Offset 50kg of CO₂",
    icon: "shield-checkmark",
    earned: false,
    color: "#9CA3AF",
  },
];

const tips = [
  {
    id: 1,
    title: "Companion Planting",
    description: "Plant marigolds near tomatoes to repel pests naturally",
    icon: "bulb-outline",
  },
  {
    id: 2,
    title: "Water Timing",
    description: "Water early morning to reduce evaporation by 30%",
    icon: "time-outline",
  },
  {
    id: 3,
    title: "Composting Tip",
    description: "Add coffee grounds to compost for nitrogen boost",
    icon: "leaf-outline",
  },
];

export default function Health() {
  const [selectedPeriod, setSelectedPeriod] = useState<
    "week" | "month" | "year"
  >("month");
  const { theme } = useTheme();

  const getTrendIcon = (trend?: string) => {
    if (trend === "up") return "trending-up";
    if (trend === "down") return "trending-down";
    return null;
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.foreground }]}>
            Your Impact
          </Text>
          <Text
            style={[styles.subtitle, { color: theme.colors.mutedForeground }]}
          >
            Track your environmental contribution
          </Text>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {(["week", "month", "year"] as const).map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                {
                  backgroundColor:
                    selectedPeriod === period
                      ? theme.colors.primary
                      : theme.colors.secondary,
                },
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text
                style={[
                  styles.periodText,
                  {
                    color:
                      selectedPeriod === period
                        ? theme.colors.primaryForeground
                        : theme.colors.secondaryForeground,
                  },
                ]}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Impact Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statsGrid}>
            {impactStats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={styles.statHeader}>
                  <View
                    style={[
                      styles.statIcon,
                      { backgroundColor: stat.color + "20" },
                    ]}
                  >
                    <Ionicons
                      name={stat.icon as any}
                      size={24}
                      color={stat.color}
                    />
                  </View>
                  {stat.trend && (
                    <Ionicons
                      name={getTrendIcon(stat.trend) as any}
                      size={18}
                      color={stat.trend === "up" ? "#22C55E" : "#EF4444"}
                    />
                  )}
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statDescription}>{stat.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsList}>
            {achievements.map((achievement) => (
              <View
                key={achievement.id}
                style={[
                  styles.achievementCard,
                  {
                    backgroundColor: achievement.earned
                      ? theme.colors.card
                      : theme.colors.muted + "40",
                  },
                ]}
              >
                <View
                  style={[
                    styles.achievementIcon,
                    {
                      backgroundColor: achievement.color + "20",
                    },
                  ]}
                >
                  <Ionicons
                    name={achievement.icon as any}
                    size={28}
                    color={achievement.color}
                  />
                </View>
                <View style={styles.achievementInfo}>
                  <Text
                    style={[
                      styles.achievementTitle,
                      {
                        color: achievement.earned
                          ? theme.colors.foreground
                          : theme.colors.mutedForeground,
                      },
                    ]}
                  >
                    {achievement.title}
                  </Text>
                  <Text
                    style={[
                      styles.achievementDescription,
                      { color: theme.colors.mutedForeground },
                    ]}
                  >
                    {achievement.description}
                  </Text>
                </View>
                {achievement.earned && (
                  <View style={styles.achievementBadge}>
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color="#22C55E"
                    />
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Eco Tips</Text>
          <View style={styles.tipsList}>
            {tips.map((tip) => (
              <View key={tip.id} style={styles.tipCard}>
                <View style={styles.tipIconContainer}>
                  <LinearGradient
                    colors={["#16A34A", "#15803D"]}
                    style={styles.tipIconGradient}
                  >
                    <Ionicons name={tip.icon as any} size={20} color="#fff" />
                  </LinearGradient>
                </View>
                <View style={styles.tipContent}>
                  <Text
                    style={[
                      styles.tipTitle,
                      { color: theme.colors.foreground },
                    ]}
                  >
                    {tip.title}
                  </Text>
                  <Text
                    style={[
                      styles.tipDescription,
                      { color: theme.colors.mutedForeground },
                    ]}
                  >
                    {tip.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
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
  header: {
    paddingTop: Platform.OS === "ios" ? 20 : 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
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
  periodSelector: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 24,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  periodText: {
    fontSize: 14,
    fontWeight: "600",
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: "47%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 2,
  },
  statDescription: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  achievementsSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  achievementIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  achievementBadge: {
    marginLeft: 12,
  },
  tipsSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  tipsList: {
    gap: 12,
  },
  tipCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipIconContainer: {
    marginRight: 16,
  },
  tipIconGradient: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  bottomPadding: {
    height: Platform.OS === "ios" ? 100 : 80,
  },
});
