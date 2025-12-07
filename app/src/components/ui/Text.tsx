import React from "react";
import { Text as RNText, StyleSheet, TextProps } from "react-native";

interface CustomTextProps extends TextProps {
  variant?: "h1" | "h2" | "h3" | "body" | "caption" | "label";
  color?: string;
  weight?: "400" | "500" | "600" | "700" | "bold";
}

export function Text({
  variant = "body",
  color,
  weight,
  style,
  ...props
}: CustomTextProps) {
  return (
    <RNText
      style={[
        styles[variant],
        color && { color },
        weight && { fontWeight: weight },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1e293b",
  },
  h2: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e293b",
  },
  h3: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1e293b",
  },
  body: {
    fontSize: 16,
    color: "#475569",
  },
  caption: {
    fontSize: 12,
    color: "#64748b",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e293b",
  },
});
