import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useTheme } from "../../src/theme/theme";
import { mockDrinks } from "../../src/features/drinks/data/drinks";
import DrinkCard from "../../src/features/drinks/components/DrinkCard";
import PaymentModal from "../../src/features/cart/components/PaymentModal";
import { useToast } from "../../src/hooks/useToast";

export default function MachineMenu() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selectedDrinkId, setSelectedDrinkId] = useState<string | null>(null);
  const { theme } = useTheme();
  const { toast } = useToast();
  const router = useRouter();

  const machineNames: Record<string, string> = {
    "1": "Lobby Vending Machine",
    "2": "Cafeteria Vending Machine",
    "3": "Gym Vending Machine",
  };

  const machineName = machineNames[id] || `Machine ${id}`;
  const selectedDrink = mockDrinks.find((d) => d.id === selectedDrinkId);

  const handleSelectDrink = (drinkId: string) => {
    setSelectedDrinkId(drinkId);
  };

  const handlePayment = () => {
    toast({
      title: "Payment Successful!",
      description: `Your ${selectedDrink?.name} is being prepared at the ${machineName}.`,
    });
    setSelectedDrinkId(null);

    setTimeout(() => {
      router.push("/(tabs)/home");
    }, 1500);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={theme.colors.foreground}
            />
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={[styles.title, { color: theme.colors.foreground }]}>
              {machineName}
            </Text>
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: theme.colors.success },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: theme.colors.mutedForeground },
                ]}
              >
                Connected
              </Text>
            </View>
          </View>
        </View>

        {/* Machine Info */}
        <View
          style={[styles.infoCard, { backgroundColor: theme.colors.muted }]}
        >
          <Ionicons
            name="information-circle"
            size={20}
            color={theme.colors.primary}
          />
          <Text style={[styles.infoText, { color: theme.colors.foreground }]}>
            Browse available drinks and select one to order
          </Text>
        </View>

        {/* Available Drinks */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.foreground }]}
          >
            Available Drinks
          </Text>
          <View style={styles.drinksGrid}>
            {mockDrinks.map((drink) => (
              <DrinkCard
                key={drink.id}
                drink={drink}
                onSelect={handleSelectDrink}
                style={styles.gridCard}
              />
            ))}
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Payment Modal */}
      {selectedDrink && (
        <PaymentModal
          visible={!!selectedDrink}
          onClose={() => setSelectedDrinkId(null)}
          drinkName={selectedDrink.name}
          price={selectedDrink.price}
          image={selectedDrink.image}
          onPay={handlePayment}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 20 : 40,
    paddingHorizontal: 4,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "500",
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    gap: 12,
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  drinksGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridCard: {
    width: "48%",
  },
  bottomPadding: {
    height: Platform.OS === "ios" ? 40 : 20,
  },
});
