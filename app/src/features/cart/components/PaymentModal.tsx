import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";
import { formatPrice } from "../../../utils/currency";

const { width } = Dimensions.get("window");

interface PaymentModalProps {
  visible: boolean;
  onClose: () => void;
  drinkName: string;
  price: number;
  image: string;
  onPay: () => void;
}

export default function PaymentModal({
  visible,
  onClose,
  drinkName,
  price,
  image,
  onPay,
}: PaymentModalProps) {
  const { theme } = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View
          style={[styles.modal, { backgroundColor: theme.colors.background }]}
        >
          <View style={styles.header}>
            <View>
              <Text style={[styles.title, { color: theme.colors.foreground }]}>
                Complete Payment
              </Text>
              <Text
                style={[
                  styles.subtitle,
                  { color: theme.colors.mutedForeground },
                ]}
              >
                Your drink will be dispensed after payment
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons
                name="close"
                size={24}
                color={theme.colors.foreground}
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={[
                styles.drinkCard,
                { backgroundColor: theme.colors.muted },
              ]}
            >
              <Text style={styles.drinkEmoji}>{image}</Text>
              <View style={styles.drinkInfo}>
                <Text
                  style={[styles.drinkName, { color: theme.colors.foreground }]}
                  numberOfLines={1}
                >
                  {drinkName}
                </Text>
                <Text
                  style={[styles.drinkPrice, { color: theme.colors.primary }]}
                >
                  {formatPrice(price)}
                </Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.colors.foreground },
                ]}
              >
                Payment Method
              </Text>
              <TouchableOpacity
                style={[styles.payButton, { backgroundColor: "#000" }]}
                onPress={onPay}
                activeOpacity={0.8}
              >
                <Ionicons name="logo-apple" size={24} color="#fff" />
                <Text style={styles.payButtonText}>Pay with Apple Pay</Text>
              </TouchableOpacity>
            </View>

            <Text
              style={[styles.footer, { color: theme.colors.mutedForeground }]}
            >
              Your drink will be dispensed immediately after payment
            </Text>
          </ScrollView>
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
  modal: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingBottom: 34,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.05)",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  closeButton: {
    padding: 4,
  },
  content: {
    padding: 20,
  },
  drinkCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  drinkEmoji: {
    fontSize: 48,
    marginRight: 16,
  },
  drinkInfo: {
    flex: 1,
  },
  drinkName: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  drinkPrice: {
    fontSize: 28,
    fontWeight: "900",
    fontFamily: "monospace",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  qrContainer: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 8,
  },
  qrCode: {
    width: 160,
    height: 160,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  instruction: {
    fontSize: 13,
    textAlign: "center",
  },
  payButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
  },
  payButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  footer: {
    fontSize: 11,
    textAlign: "center",
    marginTop: 8,
  },
});
