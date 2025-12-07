import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";

interface IngredientRecommendationCardProps {
  ingredient: string;
  reason: string;
  benefit: string;
  source: "whoop" | "garmin" | "samsung";
  onAdd: () => void;
  onDismiss: () => void;
}

const sourceIcons = {
  whoop: "⌚",
  garmin: "⌚",
  samsung: "💍",
};

export default function IngredientRecommendationCard({
  ingredient,
  reason,
  benefit,
  source,
  onAdd,
  onDismiss,
}: IngredientRecommendationCardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.success,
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

      <View style={styles.header}>
        <Text style={styles.sourceIcon}>{sourceIcons[source]}</Text>
        <View style={styles.headerText}>
          <View style={styles.labelContainer}>
            <Ionicons name="flask" size={14} color={theme.colors.success} />
            <Text style={[styles.label, { color: theme.colors.success }]}>
              Ingredient Suggestion
            </Text>
          </View>
          <Text style={[styles.ingredient, { color: theme.colors.foreground }]}>
            {ingredient}
          </Text>
        </View>
      </View>

      <Text style={[styles.reason, { color: theme.colors.mutedForeground }]}>
        {reason}
      </Text>
      <View
        style={[
          styles.benefit,
          {
            backgroundColor: theme.colors.accent,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Ionicons
          name="checkmark-circle"
          size={16}
          color={theme.colors.success}
        />
        <Text
          style={[styles.benefitText, { color: theme.colors.accentForeground }]}
        >
          {benefit}
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.colors.success }]}
          onPress={onAdd}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.buttonText}>Add to Drink</Text>
        </TouchableOpacity>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  sourceIcon: {
    fontSize: 28,
  },
  headerText: {
    flex: 1,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  ingredient: {
    fontSize: 16,
    fontWeight: "700",
  },
  reason: {
    fontSize: 12,
    marginBottom: 10,
    lineHeight: 16,
  },
  benefit: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
  },
  buttons: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
});
