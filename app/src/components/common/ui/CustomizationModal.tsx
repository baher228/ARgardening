import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "./Text";
import { ProductCustomization } from "../../../features/cart/store/useCartStore";
import { tokens } from "../../../theme";
import { formatPrice } from "../../../utils/currency";

interface CustomizationModalProps {
  visible: boolean;
  productName: string;
  basePrice: number;
  onClose: () => void;
  onConfirm: (customization: ProductCustomization) => void;
}

const EXTRAS = [
  { name: "Protein Powder", price: 1.5 },
  { name: "Chia Seeds", price: 0.75 },
  { name: "Extra Fruit", price: 1.0 },
  { name: "Honey", price: 0.5 },
  { name: "Peanut Butter", price: 1.0 },
  { name: "Granola", price: 0.75 },
];

export function CustomizationModal({
  visible,
  productName,
  basePrice,
  onClose,
  onConfirm,
}: CustomizationModalProps) {
  const [size, setSize] = useState<"Small" | "Medium" | "Large">("Medium");
  const [milkType, setMilkType] = useState<
    "Regular" | "Almond" | "Oat" | "Soy" | "Coconut"
  >("Regular");
  const [sweetness, setSweetness] = useState<"Light" | "Regular" | "Extra">(
    "Regular"
  );
  const [ice, setIce] = useState<"Light" | "Regular" | "Extra">("Regular");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  const toggleExtra = (extraName: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extraName)
        ? prev.filter((e) => e !== extraName)
        : [...prev, extraName]
    );
  };

  const calculateTotalPrice = () => {
    let total = basePrice;

    // Size adjustment
    if (size === "Small") total -= 1.0;
    if (size === "Large") total += 1.5;

    // Milk type adjustment
    if (milkType !== "Regular") total += 0.5;

    // Extras
    selectedExtras.forEach((extraName) => {
      const extra = EXTRAS.find((e) => e.name === extraName);
      if (extra) total += extra.price;
    });

    return total;
  };

  const handleConfirm = () => {
    const customization: ProductCustomization = {
      size,
      milkType,
      sweetness,
      ice,
      extras: selectedExtras,
    };
    onConfirm(customization);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <LinearGradient colors={["#0EA5E9", "#06B6D4"]} style={styles.header}>
            <View style={styles.headerContent}>
              <View>
                <Text variant="caption" color="rgba(255,255,255,0.8)">
                  CUSTOMIZE
                </Text>
                <Text variant="h3" color="#fff" style={styles.productName}>
                  {productName}
                </Text>
              </View>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </LinearGradient>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {/* Size */}
            <View style={styles.section}>
              <Text variant="label" style={styles.sectionTitle}>
                Size
              </Text>
              <View style={styles.optionsRow}>
                {["Small", "Medium", "Large"].map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[styles.option, size === s && styles.optionSelected]}
                    onPress={() => setSize(s as any)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        size === s && styles.optionTextSelected,
                      ]}
                    >
                      {s}
                    </Text>
                    {s !== "Medium" && (
                      <Text
                        variant="caption"
                        color={size === s ? "#0EA5E9" : "#9CA3AF"}
                      >
                        {s === "Small"
                          ? `-${formatPrice(1.0)}`
                          : `+${formatPrice(1.5)}`}
                      </Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Milk Type */}
            <View style={styles.section}>
              <Text variant="label" style={styles.sectionTitle}>
                Milk Base
              </Text>
              <View style={styles.optionsGrid}>
                {["Regular", "Almond", "Oat", "Soy", "Coconut"].map((m) => (
                  <TouchableOpacity
                    key={m}
                    style={[
                      styles.gridOption,
                      milkType === m && styles.optionSelected,
                    ]}
                    onPress={() => setMilkType(m as any)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        milkType === m && styles.optionTextSelected,
                      ]}
                    >
                      {m}
                    </Text>
                    {m !== "Regular" && (
                      <Text
                        variant="caption"
                        color={milkType === m ? "#0EA5E9" : "#9CA3AF"}
                      >
                        +{formatPrice(0.5)}
                      </Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Sweetness */}
            <View style={styles.section}>
              <Text variant="label" style={styles.sectionTitle}>
                Sweetness Level
              </Text>
              <View style={styles.optionsRow}>
                {["Light", "Regular", "Extra"].map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[
                      styles.option,
                      sweetness === s && styles.optionSelected,
                    ]}
                    onPress={() => setSweetness(s as any)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        sweetness === s && styles.optionTextSelected,
                      ]}
                    >
                      {s}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Ice */}
            <View style={styles.section}>
              <Text variant="label" style={styles.sectionTitle}>
                Ice Level
              </Text>
              <View style={styles.optionsRow}>
                {["Light", "Regular", "Extra"].map((i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.option, ice === i && styles.optionSelected]}
                    onPress={() => setIce(i as any)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        ice === i && styles.optionTextSelected,
                      ]}
                    >
                      {i}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Extras */}
            <View style={styles.section}>
              <Text variant="label" style={styles.sectionTitle}>
                Add Extras
              </Text>
              <View style={styles.extrasList}>
                {EXTRAS.map((extra) => (
                  <TouchableOpacity
                    key={extra.name}
                    style={[
                      styles.extraItem,
                      selectedExtras.includes(extra.name) &&
                        styles.extraItemSelected,
                    ]}
                    onPress={() => toggleExtra(extra.name)}
                  >
                    <View style={styles.extraInfo}>
                      <View
                        style={[
                          styles.checkbox,
                          selectedExtras.includes(extra.name) &&
                            styles.checkboxSelected,
                        ]}
                      >
                        {selectedExtras.includes(extra.name) && (
                          <Ionicons name="checkmark" size={16} color="#fff" />
                        )}
                      </View>
                      <Text style={styles.extraName}>{extra.name}</Text>
                    </View>
                    <Text style={styles.extraPrice}>
                      +{formatPrice(extra.price)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.bottomPadding} />
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.priceContainer}>
              <Text variant="caption" color="#6B7280">
                Total Price
              </Text>
              <Text variant="h2" style={styles.totalPrice}>
                {formatPrice(calculateTotalPrice())}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleConfirm}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={["#0EA5E9", "#06B6D4"]}
                style={styles.confirmGradient}
              >
                <Ionicons name="checkmark-circle" size={24} color="#fff" />
                <Text variant="label" color="#fff" style={styles.confirmText}>
                  Add to Cart
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#F9FAFB",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  header: {
    paddingTop: 24,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  productName: {
    marginTop: 4,
    fontWeight: "800",
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  option: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    minHeight: 60,
    justifyContent: "center",
  },
  gridOption: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    minWidth: "30%",
    flexBasis: "30%",
  },
  optionSelected: {
    backgroundColor: "#E0F2FE",
    borderColor: "#0EA5E9",
  },
  optionText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#6B7280",
  },
  optionTextSelected: {
    color: "#0EA5E9",
  },
  extrasList: {
    gap: 10,
  },
  extraItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "#E5E7EB",
  },
  extraItemSelected: {
    backgroundColor: "#E0F2FE",
    borderColor: "#0EA5E9",
  },
  extraInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxSelected: {
    backgroundColor: "#0EA5E9",
    borderColor: "#0EA5E9",
  },
  extraName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  extraPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0EA5E9",
  },
  bottomPadding: {
    height: 20,
  },
  footer: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 5,
  },
  priceContainer: {
    marginBottom: 12,
  },
  totalPrice: {
    color: "#0EA5E9",
    fontWeight: "900",
    marginTop: 2,
  },
  confirmButton: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  confirmGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 10,
  },
  confirmText: {
    fontSize: 17,
    fontWeight: "800",
  },
});
