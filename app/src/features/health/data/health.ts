export interface HealthStat {
  label: string;
  value: string;
  source: "garmin" | "whoop" | "samsung";
  trend?: "up" | "down";
}

export interface Device {
  name: string;
  icon: string;
  connected: boolean;
  lastSync?: string;
}

export const mockHealthStats: HealthStat[] = [
  {
    label: "Heart Rate",
    value: "72 bpm",
    source: "garmin",
    trend: "down",
  },
  {
    label: "Recovery",
    value: "85%",
    source: "whoop",
    trend: "up",
  },
  {
    label: "Strain",
    value: "12.3",
    source: "whoop",
  },
  {
    label: "Sleep",
    value: "7.5h",
    source: "garmin",
    trend: "up",
  },
];

export const mockDevices: Device[] = [
  { name: "Garmin", icon: "⌚", connected: true, lastSync: "5 min ago" },
  { name: "Whoop", icon: "⌚", connected: true, lastSync: "10 min ago" },
  { name: "Samsung Ring", icon: "💍", connected: false },
];
