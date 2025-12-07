import { useColorScheme } from "react-native";

export interface Theme {
  colors: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    accent: string;
    accentForeground: string;
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    border: string;
    muted: string;
    mutedForeground: string;
    destructive: string;
    destructiveForeground: string;
    success: string;
    warning: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    full: number;
  };
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
  };
}

const lightTheme: Theme = {
  colors: {
    primary: "#16A34A",
    primaryForeground: "#FFFFFF",
    secondary: "#DCFCE7",
    secondaryForeground: "#15803D",
    accent: "#F0FDF4",
    accentForeground: "#18181B",
    background: "#FFFFFF",
    foreground: "#18181B",
    card: "#FFFFFF",
    cardForeground: "#18181B",
    border: "#E4E4E7",
    muted: "#F4F4F5",
    mutedForeground: "#71717A",
    destructive: "#EF4444",
    destructiveForeground: "#FFFFFF",
    success: "#10B981",
    warning: "#F59E0B",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 6,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
};

const darkTheme: Theme = {
  ...lightTheme,
  colors: {
    primary: "#16A34A",
    primaryForeground: "#FFFFFF",
    secondary: "#27272A",
    secondaryForeground: "#FAFAFA",
    accent: "#18181B",
    accentForeground: "#FAFAFA",
    background: "#09090B",
    foreground: "#FAFAFA",
    card: "#18181B",
    cardForeground: "#FAFAFA",
    border: "#27272A",
    muted: "#27272A",
    mutedForeground: "#A1A1AA",
    destructive: "#EF4444",
    destructiveForeground: "#FFFFFF",
    success: "#10B981",
    warning: "#F59E0B",
  },
};

export function useTheme(): { theme: Theme; isDark: boolean } {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = isDark ? darkTheme : lightTheme;

  return { theme, isDark };
}

export { lightTheme, darkTheme };
