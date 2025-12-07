import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";

interface RecommendationCardProps {
  drinkName: string;
  reason: string;
  image: string;
  onSelect: () => void;
  onDismiss: () => void;
}

export default function RecommendationCard({
  drinkName,
  reason,
  image,
  onSelect,
  onDismiss,
}: RecommendationCardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.primary,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.closeButton}
        onPress={onDismiss}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="close" size={20} color={theme.colors.mutedForeground} />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.emoji}>{image}</Text>
        <View style={styles.textContent}>
          <View style={styles.header}>
            <Ionicons name="star" size={16} color={theme.colors.primary} />
            <Text style={[styles.label, { color: theme.colors.primary }]}>
              Recommended for you
            </Text>
          </View>
          <Text style={[styles.drinkName, { color: theme.colors.foreground }]}>
            {drinkName}
          </Text>
          <Text
            style={[styles.reason, { color: theme.colors.mutedForeground }]}
          >
            {reason}
          </Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.colors.primary }]}
            onPress={onSelect}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.buttonText,
                { color: theme.colors.primaryForeground },
              ]}
            >
              Order Now
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 2,
    padding: 12,
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 1,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  emoji: {
    fontSize: 40,
  },
  textContent: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 3,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  drinkName: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 3,
  },
  reason: {
    fontSize: 12,
    marginBottom: 10,
    lineHeight: 16,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  buttonText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
