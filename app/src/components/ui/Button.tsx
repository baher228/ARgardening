import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
  ActivityIndicator,
} from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "small" | "medium" | "large";
  loading?: boolean;
}

export function Button({
  title,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[variant],
        styles[size],
        (disabled || loading) && styles.disabled,
        style,
      ]}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "outline" ? "#6366f1" : "#fff"} />
      ) : (
        <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  primary: {
    backgroundColor: "#0EA5E9",
  },
  secondary: {
    backgroundColor: "#F97316",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#0EA5E9",
    shadowOpacity: 0,
    elevation: 0,
  },
  small: {
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  medium: {
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  large: {
    paddingHorizontal: 32,
    paddingVertical: 18,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  primaryText: {
    color: "#fff",
    fontSize: 15,
  },
  secondaryText: {
    color: "#fff",
    fontSize: 15,
  },
  outlineText: {
    color: "#0EA5E9",
    fontSize: 15,
    fontWeight: "700",
  },
});
