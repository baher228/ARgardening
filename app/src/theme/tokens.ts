export const tokens = {
  colors: {
    // Fresh modern color palette
    primary: "#0EA5E9", // Sky blue
    primaryDark: "#0284C7",
    primaryLight: "#38BDF8",
    secondary: "#F97316", // Orange
    accent: "#8B5CF6", // Purple
    success: "#22C55E",
    warning: "#EAB308",
    error: "#EF4444",
    info: "#06B6D4",

    // Clean neutral palette
    background: "#F9FAFB",
    backgroundDark: "#F3F4F6",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    surfaceHover: "#F9FAFB",

    text: {
      primary: "#111827", // Gray-900
      secondary: "#6B7280", // Gray-500
      tertiary: "#9CA3AF", // Gray-400
      disabled: "#D1D5DB",
      inverse: "#FFFFFF",
    },

    border: {
      light: "#F3F4F6",
      medium: "#E5E7EB",
      dark: "#D1D5DB",
    },

    gradient: {
      primary: ["#0EA5E9", "#06B6D4"] as const, // Sky to cyan
      secondary: ["#F97316", "#FB923C"] as const, // Orange gradient
      success: ["#22C55E", "#16A34A"] as const,
      premium: ["#0EA5E9", "#8B5CF6", "#F97316"] as const, // Triple gradient
      sunset: ["#F59E0B", "#F97316", "#EF4444"] as const,
      purple: ["#7C3AED", "#EC4899"] as const,
    },

    overlay: "rgba(0, 0, 0, 0.6)",
    overlayLight: "rgba(0, 0, 0, 0.3)",
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 48,
  },

  borderRadius: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 28,
    full: 999,
  },

  typography: {
    fontSizes: {
      xs: 11,
      sm: 13,
      md: 15,
      lg: 18,
      xl: 24,
      xxl: 32,
      xxxl: 40,
    },
    fontWeights: {
      regular: "400" as const,
      medium: "500" as const,
      semibold: "600" as const,
      bold: "700" as const,
      extrabold: "800" as const,
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  shadows: {
    sm: {
      shadowColor: "#0EA5E9",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    md: {
      shadowColor: "#0EA5E9",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 6,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 24,
      elevation: 12,
    },
    colored: {
      pink: {
        shadowColor: "#EC4899",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
      },
      purple: {
        shadowColor: "#8B5CF6",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
      },
      blue: {
        shadowColor: "#0EA5E9",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
      },
    },
  },

  animations: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 400,
    },
  },
};

export type Theme = typeof tokens;
