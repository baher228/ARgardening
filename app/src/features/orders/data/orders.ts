export interface Order {
  id: string;
  drinkName: string;
  price: number;
  status: "ready" | "pending" | "completed";
  timestamp: string;
  image: string;
}

export const mockOrders: Order[] = [
  {
    id: "1",
    drinkName: "Energy Blast",
    price: 4.99,
    status: "ready",
    timestamp: "2 min ago",
    image: "⚡",
  },
  {
    id: "2",
    drinkName: "Custom Recovery Mix",
    price: 6.5,
    status: "pending",
    timestamp: "Just now",
    image: "💪",
  },
  {
    id: "3",
    drinkName: "Protein Shake",
    price: 6.49,
    status: "completed",
    timestamp: "1 hour ago",
    image: "🥤",
  },
  {
    id: "4",
    drinkName: "Hydration Plus",
    price: 3.99,
    status: "completed",
    timestamp: "Yesterday",
    image: "💧",
  },
];
