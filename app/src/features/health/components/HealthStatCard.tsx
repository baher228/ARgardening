import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";

interface HealthStatCardProps {
  label: string;
  value: string;
  source: "garmin" | "whoop" | "samsung";
  trend?: "up" | "down";
  icon?: React.ReactNode;
}

const sourceColors = {
  garmin: "#007ACC",
  whoop: "#000",
  samsung: "#1428A0",
};

export default function HealthStatCard({
  label,
  value,
  source,
  trend,
  icon,
}: HealthStatCardProps) {
  const { theme } = useTheme();
  const sourceColor = sourceColors[source];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        {icon ? (
          <View style={styles.iconContainer}>{icon}</View>
        ) : (
          <Ionicons name="stats-chart" size={20} color={theme.colors.primary} />
        )}
        <View style={[styles.sourceBadge, { backgroundColor: sourceColor }]}>
          <Text style={styles.sourceText}>{source}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={[styles.value, { color: theme.colors.foreground }]}>
          {value}
        </Text>
        {trend && (
          <View style={styles.trendContainer}>
            <Ionicons
              name={trend === "up" ? "trending-up" : "trending-down"}
              size={16}
              color={
                trend === "up" ? theme.colors.success : theme.colors.primary
              }
            />
          </View>
        )}
      </View>

      <Text style={[styles.label, { color: theme.colors.mutedForeground }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  sourceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sourceText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: "900",
  },
  trendContainer: {
    marginTop: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
  },
});
