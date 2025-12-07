import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors, Shadows } from "@/constants/theme";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  quantity?: number;
  onAdd: () => void;
  onRemove?: () => void;
}

export function ProductCard({
  name,
  price,
  stock,
  image,
  quantity = 0,
  onAdd,
  onRemove,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Text style={styles.emoji}>{image}</Text>
        {stock < 5 && (
          <View style={styles.lowStockBadge}>
            <Text style={styles.lowStockText}>Low</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {name}
        </Text>
        <Text style={styles.stock}>{stock} left</Text>
        <Text style={styles.price}>${price.toFixed(2)}</Text>
      </View>

      {quantity === 0 ? (
        <TouchableOpacity style={styles.addButton} onPress={onAdd}>
          <Ionicons name="add" size={20} color={Colors.white} />
        </TouchableOpacity>
      ) : (
        <View style={styles.quantityControls}>
          <TouchableOpacity style={styles.quantityButton} onPress={onRemove}>
            <Ionicons name="remove" size={16} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity style={styles.quantityButton} onPress={onAdd}>
            <Ionicons name="add" size={16} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 12,
    ...Shadows.md,
  },
  imageContainer: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: Colors.gray50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    position: "relative",
  },
  emoji: {
    fontSize: 48,
  },
  lowStockBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: Colors.maintenance,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  lowStockText: {
    fontSize: 10,
    fontWeight: "600",
    color: Colors.maintenanceText,
  },
  info: {
    marginBottom: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.gray800,
    marginBottom: 4,
  },
  stock: {
    fontSize: 11,
    color: Colors.gray500,
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.primary,
  },
  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.primaryLight + "30",
    borderRadius: 8,
    padding: 4,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.primary,
    minWidth: 20,
    textAlign: "center",
  },
});
