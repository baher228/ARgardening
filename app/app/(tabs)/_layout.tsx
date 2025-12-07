import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform, View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#16A34A",
        tabBarInactiveTintColor: "#A1A1AA",
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0,
          height: Platform.OS === "ios" ? 90 : 70,
          paddingBottom: Platform.OS === "ios" ? 40 : 10,
          paddingTop: 15, // less top padding so icons can sit lower
          paddingHorizontal: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.15,
          shadowRadius: 20,
          elevation: 20,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 6, // compact spacing under icon
        },
        tabBarItemStyle: {
          paddingTop: 0, // don’t push icons up
          paddingBottom: 0,
        },
        tabBarShowLabel: true,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[styles.tabIconContainer, focused && styles.tabIconActive]}
            >
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={24}
                color={color}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="builder"
        options={{
          title: "Plants",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[styles.tabIconContainer, focused && styles.tabIconActive]}
            >
              <Ionicons
                name={focused ? "leaf" : "leaf-outline"}
                size={24}
                color={color}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="scan"
        options={{
          title: "",
          tabBarIcon: () => (
            <View style={styles.centerButtonContainer}>
              <LinearGradient
                colors={["#16A34A", "#15803D"]}
                style={styles.centerButton}
              >
                <Ionicons name="camera" size={32} color="#fff" />
              </LinearGradient>
              <Text style={styles.centerButtonLabel}>AR View</Text>
            </View>
          ),
          tabBarLabel: () => null,
        }}
      />

      <Tabs.Screen
        name="health"
        options={{
          title: "Impact",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[styles.tabIconContainer, focused && styles.tabIconActive]}
            >
              <Ionicons
                name={focused ? "planet" : "planet-outline"}
                size={24}
                color={color}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Gardens",
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[styles.tabIconContainer, focused && styles.tabIconActive]}
            >
              <Ionicons
                name={focused ? "grid" : "grid-outline"}
                size={24}
                color={color}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
    marginTop: 14,
    position: "relative",
  },
  tabIconActive: {
    backgroundColor: "#DCFCE7",
  },
  centerButtonContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: -30,
  },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#16A34A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },
  centerButtonLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#16A34A",
    marginTop: 6,
  },
});
