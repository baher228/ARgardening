import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../../../theme/theme";
import { formatPrice } from "../../../utils/currency";

interface DrinkPreviewProps {
  ingredients: string[];
  totalCalories: number;
  totalPrice: number;
}

export default function DrinkPreview({
  ingredients,
  totalCalories,
  totalPrice,
}: DrinkPreviewProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <Text style={[styles.title, { color: theme.colors.foreground }]}>
        Your Custom Drink
      </Text>

      <LinearGradient
        colors={[theme.colors.primary + "20", theme.colors.primary + "05"]}
        style={styles.preview}
      >
        <Text style={styles.emoji}>🥤</Text>
      </LinearGradient>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Ionicons name="flame" size={20} color={theme.colors.warning} />
          <Text style={[styles.statValue, { color: theme.colors.foreground }]}>
            {totalCalories}
          </Text>
          <Text
            style={[styles.statLabel, { color: theme.colors.mutedForeground }]}
          >
            calories
          </Text>
        </View>
        <View
          style={[styles.divider, { backgroundColor: theme.colors.border }]}
        />
        <View style={styles.stat}>
          <Ionicons name="flask" size={20} color={theme.colors.primary} />
          <Text style={[styles.statValue, { color: theme.colors.foreground }]}>
            {ingredients.length}
          </Text>
          <Text
            style={[styles.statLabel, { color: theme.colors.mutedForeground }]}
          >
            ingredients
          </Text>
        </View>
      </View>

      <View style={styles.ingredientsList}>
        <Text
          style={[styles.ingredientsTitle, { color: theme.colors.foreground }]}
        >
          Ingredients:
        </Text>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
        >
          {ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={theme.colors.success}
              />
              <Text
                style={[
                  styles.ingredientText,
                  { color: theme.colors.mutedForeground },
                ]}
              >
                {ingredient}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View
        style={[styles.priceContainer, { backgroundColor: theme.colors.muted }]}
      >
        <Text
          style={[styles.priceLabel, { color: theme.colors.mutedForeground }]}
        >
          Total Price
        </Text>
        <Text style={[styles.price, { color: theme.colors.primary }]}>
          {formatPrice(totalPrice)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  preview: {
    aspectRatio: 1,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emoji: {
    fontSize: 60, // Decreased from 80 to 60
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  stat: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "900",
  },
  statLabel: {
    fontSize: 12,
  },
  divider: {
    width: 1,
    height: 40,
  },
  ingredientsList: {
    marginBottom: 16,
    maxHeight: 160,
  },
  ingredientsTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
  },
  scrollView: {
    maxHeight: 120,
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  ingredientText: {
    fontSize: 13,
    flex: 1,
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  price: {
    fontSize: 28,
    fontWeight: "900",
    fontFamily: "monospace",
  },
});
