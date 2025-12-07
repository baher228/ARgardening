import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";
import { Order } from "../data/orders";
import { formatPrice } from "../../../utils/currency";

interface OrderCardProps {
  order: Order;
  onReorder: (id: string) => void;
}

const statusConfig = {
  ready: {
    label: "Ready to Pickup",
    color: "#10B981",
    icon: "checkmark-circle" as const,
  },
  pending: {
    label: "Preparing",
    color: "#F59E0B",
    icon: "time" as const,
  },
  completed: {
    label: "Completed",
    color: "#71717A",
    icon: "checkmark-done" as const,
  },
};

export default function OrderCard({ order, onReorder }: OrderCardProps) {
  const { theme } = useTheme();
  const status = statusConfig[order.status];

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
      <View style={styles.content}>
        <Text style={styles.emoji}>{order.image}</Text>
        <View style={styles.details}>
          <View style={styles.header}>
            <Text
              style={[styles.drinkName, { color: theme.colors.foreground }]}
              numberOfLines={1}
            >
              {order.drinkName}
            </Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: `${status.color}20` },
              ]}
            >
              <Ionicons name={status.icon} size={14} color={status.color} />
              <Text style={[styles.statusText, { color: status.color }]}>
                {status.label}
              </Text>
            </View>
          </View>

          <View style={styles.meta}>
            <Text style={[styles.price, { color: theme.colors.primary }]}>
              {formatPrice(order.price)}
            </Text>
            <Text
              style={[
                styles.timestamp,
                { color: theme.colors.mutedForeground },
              ]}
            >
              {order.timestamp}
            </Text>
          </View>

          {order.status === "completed" && (
            <TouchableOpacity
              style={[
                styles.reorderButton,
                { borderColor: theme.colors.border },
              ]}
              onPress={() => onReorder(order.id)}
              activeOpacity={0.7}
            >
              <Ionicons name="refresh" size={18} color={theme.colors.primary} />
              <Text
                style={[styles.reorderText, { color: theme.colors.primary }]}
              >
                Reorder
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flexDirection: "row",
    padding: 16,
    gap: 16,
  },
  emoji: {
    fontSize: 48,
  },
  details: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 8,
    gap: 12,
  },
  drinkName: {
    fontSize: 17,
    fontWeight: "700",
    flex: 1,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: "900",
    fontFamily: "monospace",
  },
  timestamp: {
    fontSize: 13,
  },
  reorderButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  reorderText: {
    fontSize: 15,
    fontWeight: "700",
  },
});
