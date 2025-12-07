import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Product, ProductCustomization } from "../store/useCartStore";
import { formatCurrency } from "../../../utils/currency";
import { tokens } from "../../../theme";
import { CustomizationModal } from "../../../components/common/ui/CustomizationModal";

interface ProductCardProps {
  product: Product;
  quantity?: number;
  onAdd: (customization?: ProductCustomization) => void;
  onRemove?: () => void;
}

export function ProductCard({
  product,
  quantity = 0,
  onAdd,
  onRemove,
}: ProductCardProps) {
  const [scaleAnim] = useState(new Animated.Value(1));
  const [showCustomization, setShowCustomization] = useState(false);

  const handleAddPress = () => {
    if (product.customizable) {
      setShowCustomization(true);
    } else {
      animateAndAdd();
    }
  };

  const animateAndAdd = (customization?: ProductCustomization) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onAdd(customization);
  };

  const handleCustomizationConfirm = (customization: ProductCustomization) => {
    setShowCustomization(false);
    animateAndAdd(customization);
  };

  const isSmoothi = product.description?.toLowerCase().includes("smoothie");
  const iconName = isSmoothi ? "nutrition" : "cafe";
  const iconColor = isSmoothi ? "#10B981" : "#8B5CF6";
  const bgColor = isSmoothi ? "#D1FAE5" : "#F3E8FF";

  return (
    <>
      <Animated.View
        style={[styles.card, { transform: [{ scale: scaleAnim }] }]}
      >
        {/* Clean image container */}
        <View style={[styles.imageContainer, { backgroundColor: bgColor }]}>
          <Ionicons name={iconName} size={52} color={iconColor} />
          {quantity > 0 && (
            <View style={styles.quantityBadge}>
              <Text style={styles.quantityBadgeText}>{quantity}</Text>
            </View>
          )}
          {product.customizable && (
            <View style={styles.customizableBadge}>
              <Ionicons name="options" size={12} color="#fff" />
            </View>
          )}
        </View>

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          {product.description && (
            <Text style={styles.description} numberOfLines={1}>
              {product.description}
            </Text>
          )}
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        </View>

        {quantity === 0 ? (
          <TouchableOpacity style={styles.addButton} onPress={handleAddPress}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addButtonText}>
              {product.customizable ? "Customize" : "Add"}
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.quantityControls}>
            <TouchableOpacity style={styles.quantityButton} onPress={onRemove}>
              <Ionicons name="remove" size={18} color="#111827" />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={handleAddPress}
            >
              <Ionicons name="add" size={18} color="#111827" />
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>

      {product.customizable && (
        <CustomizationModal
          visible={showCustomization}
          productName={product.name}
          basePrice={product.price}
          onClose={() => setShowCustomization(false)}
          onConfirm={handleCustomizationConfirm}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#E0F2FE",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    position: "relative",
  },
  quantityBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#F97316",
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 6,
  },
  quantityBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "800",
  },
  customizableBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "#8B5CF6",
    borderRadius: 10,
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  info: {
    marginBottom: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
    lineHeight: 18,
  },
  description: {
    fontSize: 11,
    color: "#9CA3AF",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0EA5E9",
  },
  addButton: {
    backgroundColor: "#0EA5E9",
    borderRadius: 10,
    height: 40,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  quantityButton: {
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
  },
  quantityText: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
    minWidth: 24,
    textAlign: "center",
  },
});
