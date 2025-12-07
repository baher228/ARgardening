import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";
import { Ingredient } from "../data/ingredients";
import { formatPrice } from "../../../utils/currency";

interface IngredientSelectorProps {
  ingredient: Ingredient;
  selected: boolean;
  onToggle: (id: string) => void;
}

export default function IngredientSelector({
  ingredient,
  selected,
  onToggle,
}: IngredientSelectorProps) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: selected
            ? `${theme.colors.primary}15`
            : theme.colors.card,
          borderColor: selected ? theme.colors.primary : theme.colors.border,
        },
      ]}
      onPress={() => onToggle(ingredient.id)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: selected ? theme.colors.primary : "transparent",
              borderColor: selected
                ? theme.colors.primary
                : theme.colors.border,
            },
          ]}
        >
          {selected && (
            <Ionicons
              name="checkmark"
              size={18}
              color={theme.colors.primaryForeground}
            />
          )}
        </View>

        <View style={styles.details}>
          <Text style={[styles.name, { color: theme.colors.foreground }]}>
            {ingredient.name}
          </Text>
          <View style={styles.meta}>
            <Text
              style={[styles.calories, { color: theme.colors.mutedForeground }]}
            >
              {ingredient.calories} cal
            </Text>
            {ingredient.price > 0 && (
              <>
                <Text
                  style={[
                    styles.separator,
                    { color: theme.colors.mutedForeground },
                  ]}
                >
                  •
                </Text>
                <Text style={[styles.price, { color: theme.colors.primary }]}>
                  +{formatPrice(ingredient.price)}
                </Text>
              </>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 2,
    padding: 14,
    marginBottom: 8,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  calories: {
    fontSize: 13,
  },
  separator: {
    fontSize: 13,
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
  },
});
