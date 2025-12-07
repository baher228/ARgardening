export interface User {
  name: string;
  email: string;
  goals: string[];
  restrictions: string[];
  totalOrders: number;
  favoritesDrink: string;
}

export const mockUser: User = {
  name: "Alex Johnson",
  email: "alex@example.com",
  goals: ["Weight Loss", "Muscle Gain", "Energy"],
  restrictions: ["Vegan", "Gluten-Free"],
  totalOrders: 47,
  favoritesDrink: "Recovery Pro",
};
