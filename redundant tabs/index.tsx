import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Platform,
  Animated,
  RefreshControl,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState, useRef, useEffect, useCallback } from "react";
import { useCartStore } from "../app/src/store/useCartStore";

// Mock data for vending machines
const vendingMachines = [
  {
    id: "1",
    name: "Building Pidr - Lobby",
    location: "Main Building, 1st Floor",
    status: "online",
    distance: "50m",
    products: 24,
  },
  {
    id: "2",
    name: "Building B - Cafeteria",
    location: "Building B, Ground Floor",
    status: "online",
    distance: "120m",
    products: 32,
  },
  {
    id: "3",
    name: "Building C - Gym",
    location: "Fitness Center",
    status: "maintenance",
    distance: "200m",
    products: 18,
  },
  {
    id: "4",
    name: "Building D - Library",
    location: "Library, 2nd Floor",
    status: "online",
    distance: "300m",
    products: 20,
  },
  {
    id: "5",
    name: "Parking Lot A",
    location: "North Parking",
    status: "online",
    distance: "450m",
    products: 16,
  },
];

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const { getTotalItems } = useCartStore();
  const scrollY = useRef(new Animated.Value(0)).current;
  const cartItemCount = getTotalItems();

  // Force reload trigger
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const filteredMachines = vendingMachines.filter(
    (machine) =>
      machine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Clean, minimal header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Hello there 👋</Text>
            <Text style={styles.appName}>MyOways</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <LinearGradient
              colors={["#0EA5E9", "#06B6D4"]}
              style={styles.profileGradient}
            >
              <Ionicons name="person" size={24} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Clean search */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#9CA3AF"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search machines..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color="#0EA5E9" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats cards - no overlap */}
      <View style={styles.statsContainer}>
        <TouchableOpacity style={styles.statCard}>
          <LinearGradient
            colors={["#E0F2FE", "#BAE6FD"]}
            style={styles.statIconBox}
          >
            <Ionicons name="location" size={26} color="#0284C7" />
          </LinearGradient>
          <View style={styles.statInfo}>
            <Text style={styles.statNumber}>{vendingMachines.length}</Text>
            <Text style={styles.statLabel}>Nearby</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.statCard}
          onPress={() => router.push("/(tabs)/cart")}
        >
          <LinearGradient
            colors={["#FFEDD5", "#FED7AA"]}
            style={styles.statIconBox}
          >
            <Ionicons name="cart" size={26} color="#EA580C" />
            {cartItemCount > 0 && (
              <View style={styles.miniBadge}>
                <Text style={styles.miniBadgeText}>{cartItemCount}</Text>
              </View>
            )}
          </LinearGradient>
          <View style={styles.statInfo}>
            <Text style={styles.statNumber}>{cartItemCount}</Text>
            <Text style={styles.statLabel}>Cart</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.statCard}>
          <LinearGradient
            colors={["#F3E8FF", "#E9D5FF"]}
            style={styles.statIconBox}
          >
            <Ionicons name="receipt" size={26} color="#7C3AED" />
          </LinearGradient>
          <View style={styles.statInfo}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Machines List */}
      <ScrollView
        style={styles.machinesList}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#0EA5E9"
            colors={["#0EA5E9"]}
          />
        }
      >
        <Text style={styles.sectionTitle}>Available Machines</Text>

        {filteredMachines.map((machine) => (
          <TouchableOpacity
            key={machine.id}
            style={styles.machineCard}
            onPress={() => router.push(`/machine/${machine.id}`)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.machineIconBox,
                machine.status === "online"
                  ? styles.machineIconOnline
                  : styles.machineIconOffline,
              ]}
            >
              <Ionicons
                name="business"
                size={28}
                color={machine.status === "online" ? "#0EA5E9" : "#9CA3AF"}
              />
            </View>

            <View style={styles.machineInfo}>
              <View style={styles.machineHeader}>
                <Text style={styles.machineName}>{machine.name}</Text>
                <View
                  style={[
                    styles.statusDot,
                    machine.status === "online"
                      ? styles.statusDotOnline
                      : styles.statusDotOffline,
                  ]}
                />
              </View>
              <Text style={styles.machineLocation}>{machine.location}</Text>
              <View style={styles.machineDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="walk-outline" size={14} color="#6B7280" />
                  <Text style={styles.detailText}>{machine.distance}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="cube-outline" size={14} color="#6B7280" />
                  <Text style={styles.detailText}>
                    {machine.products} items
                  </Text>
                </View>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
          </TouchableOpacity>
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
    marginBottom: 4,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
  },
  profileButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  profileGradient: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#111827",
    fontWeight: "500",
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#E0F2FE",
    justifyContent: "center",
    alignItems: "center",
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    alignItems: "center",
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  statIconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 10,
  },
  statIconBoxOrange: {
    backgroundColor: "#FFEDD5",
  },
  statIconBoxPurple: {
    backgroundColor: "#F3E8FF",
  },
  miniBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#EF4444",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  miniBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "900",
  },
  statInfo: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  machinesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 16,
  },
  machineCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  machineIconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  machineIconOnline: {
    backgroundColor: "#E0F2FE",
  },
  machineIconOffline: {
    backgroundColor: "#F3F4F6",
  },
  machineInfo: {
    flex: 1,
  },
  machineHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  machineName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusDotOnline: {
    backgroundColor: "#22C55E",
  },
  statusDotOffline: {
    backgroundColor: "#9CA3AF",
  },
  machineLocation: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 8,
  },
  machineDetails: {
    flexDirection: "row",
    gap: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  bottomPadding: {
    height: Platform.OS === "ios" ? 100 : 80,
  },
});
