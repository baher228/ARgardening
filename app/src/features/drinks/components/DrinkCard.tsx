import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";
import { Drink } from "../data/drinks";
import { formatPrice } from "../../../utils/currency";

interface DrinkCardProps {
  drink: Drink;
  onSelect: (id: string) => void;
  style?: ViewStyle;
}

export default function DrinkCard({ drink, onSelect, style }: DrinkCardProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      <View
        style={[styles.imageContainer, { backgroundColor: theme.colors.muted }]}
      >
        <Text style={styles.emoji}>{drink.image}</Text>
        <View
          style={[
            styles.priceBadge,
            { backgroundColor: theme.colors.secondary },
          ]}
        >
          <Text
            style={[
              styles.priceText,
              { color: theme.colors.secondaryForeground },
            ]}
          >
            {formatPrice(drink.price)}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text
          style={[styles.name, { color: theme.colors.foreground }]}
          numberOfLines={1}
        >
          {drink.name}
        </Text>

        <View style={styles.supplements}>
          {drink.supplements.slice(0, 2).map((supplement, index) => (
            <View
              key={index}
              style={[
                styles.supplementBadge,
                {
                  backgroundColor: theme.colors.accent,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.supplementText,
                  { color: theme.colors.accentForeground },
                ]}
                numberOfLines={1}
              >
                {supplement}
              </Text>
            </View>
          ))}
          {drink.supplements.length > 2 && (
            <View
              style={[
                styles.supplementBadge,
                {
                  backgroundColor: theme.colors.accent,
                  borderColor: theme.colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.supplementText,
                  { color: theme.colors.accentForeground },
                ]}
              >
                +{drink.supplements.length - 2}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.stats}>
          <Text
            style={[styles.statText, { color: theme.colors.mutedForeground }]}
          >
            {drink.calories} cal
          </Text>
          <Text
            style={[styles.statText, { color: theme.colors.mutedForeground }]}
          >
            •
          </Text>
          <Text
            style={[styles.statText, { color: theme.colors.mutedForeground }]}
          >
            {drink.protein}g protein
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
          onPress={() => onSelect(drink.id)}
          activeOpacity={0.8}
        >
          <Ionicons
            name="bag-handle"
            size={16}
            color={theme.colors.primaryForeground}
          />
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
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  emoji: {
    fontSize: 48,
  },
  priceBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  priceText: {
    fontSize: 12,
    fontWeight: "700",
  },
  content: {
    padding: 12,
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
    height: 20,
  },
  supplements: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginBottom: 8,
    minHeight: 50,
  },
  supplementBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  supplementText: {
    fontSize: 10,
    fontWeight: "600",
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },
  statText: {
    fontSize: 11,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    gap: 6,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
