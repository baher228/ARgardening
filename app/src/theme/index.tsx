import { tokens } from "./tokens";

export { tokens };
export type { Theme } from "./tokens";

// Hook for using theme in components
export const useTheme = () => tokens;
