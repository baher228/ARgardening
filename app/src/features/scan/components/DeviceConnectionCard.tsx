import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../../theme/theme";

interface DeviceConnectionCardProps {
  name: string;
  icon: string;
  connected: boolean;
  lastSync?: string;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function DeviceConnectionCard({
  name,
  icon,
  connected,
  lastSync,
  onConnect,
  onDisconnect,
}: DeviceConnectionCardProps) {
  const { theme } = useTheme();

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
        <Text style={styles.deviceIcon}>{icon}</Text>
        <View style={styles.details}>
          <Text style={[styles.name, { color: theme.colors.foreground }]}>
            {name}
          </Text>
          {connected && lastSync && (
            <View style={styles.syncInfo}>
              <Ionicons name="sync" size={14} color={theme.colors.success} />
              <Text
                style={[
                  styles.syncText,
                  { color: theme.colors.mutedForeground },
                ]}
              >
                Synced {lastSync}
              </Text>
            </View>
          )}
        </View>

        {connected ? (
          <TouchableOpacity
            style={[
              styles.button,
              styles.disconnectButton,
              { borderColor: theme.colors.border },
            ]}
            onPress={onDisconnect}
            activeOpacity={0.7}
          >
            <Ionicons name="checkmark" size={18} color={theme.colors.success} />
            <Text style={[styles.buttonText, { color: theme.colors.success }]}>
              Connected
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[
              styles.button,
              styles.connectButton,
              { backgroundColor: theme.colors.primary },
            ]}
            onPress={onConnect}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.buttonText,
                { color: theme.colors.primaryForeground },
              ]}
            >
              Connect
            </Text>
          </TouchableOpacity>
        )}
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
    alignItems: "center",
    padding: 16,
    gap: 16,
  },
  deviceIcon: {
    fontSize: 32,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 4,
  },
  syncInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  syncText: {
    fontSize: 13,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  connectButton: {},
  disconnectButton: {
    borderWidth: 1.5,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
