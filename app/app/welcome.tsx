import React from "react";
import { View, StyleSheet, Image, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text } from "../src/components/common/ui/Text";
import { Button } from "../src/components/common/ui/Button";
import { tokens } from "../src/theme";

export default function Welcome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={["#6366f1", "#8b5cf6"]} style={styles.gradient}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="cube" size={120} color="#fff" />
          </View>

          <Text variant="h1" color="#fff" style={styles.title}>
            Welcome to MyOways
          </Text>
          <Text variant="body" color="#e0e7ff" style={styles.subtitle}>
            Your smart vending solution
          </Text>

          <View style={styles.features}>
            <View style={styles.feature}>
              <Ionicons name="location" size={32} color="#fff" />
              <Text variant="body" color="#fff" style={styles.featureText}>
                Find nearby machines
              </Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="cart" size={32} color="#fff" />
              <Text variant="body" color="#fff" style={styles.featureText}>
                Easy ordering
              </Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="card" size={32} color="#fff" />
              <Text variant="body" color="#fff" style={styles.featureText}>
                Secure payments
              </Text>
            </View>
          </View>

          <View style={styles.buttons}>
            <Button
              title="Get Started"
              size="large"
              onPress={() => router.replace("/(tabs)")}
              style={styles.button}
              variant="secondary"
            />
            <Button
              title="Learn More"
              size="large"
              variant="outline"
              onPress={() => {}}
              style={styles.outlineButton}
            />
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 40,
    justifyContent: "space-between",
  },
  iconContainer: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    textAlign: "center",
    fontSize: 18,
  },
  features: {
    gap: 24,
    marginVertical: 40,
  },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    padding: 20,
    borderRadius: 16,
  },
  featureText: {
    fontSize: 16,
    fontWeight: "600",
  },
  buttons: {
    gap: 16,
  },
  button: {
    backgroundColor: "#fff",
  },
  outlineButton: {
    borderColor: "#fff",
  },
});
