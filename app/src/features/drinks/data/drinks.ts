export interface Drink {
  id: string;
  name: string;
  price: number;
  image: string;
  supplements: string[];
  calories: number;
  protein: number;
}

export const mockDrinks: Drink[] = [
  {
    id: "1",
    name: "Energy Blast",
    price: 4.99,
    image: "⚡",
    supplements: ["Caffeine", "B-Vitamins", "Taurine"],
    calories: 120,
    protein: 5,
  },
  {
    id: "2",
    name: "Recovery Pro",
    price: 5.49,
    image: "💪",
    supplements: ["BCAAs", "Glutamine", "Electrolytes"],
    calories: 90,
    protein: 15,
  },
  {
    id: "3",
    name: "Hydration Plus",
    price: 3.99,
    image: "💧",
    supplements: ["Electrolytes", "Minerals", "Vitamin C"],
    calories: 45,
    protein: 0,
  },
  {
    id: "4",
    name: "Pre-Workout Max",
    price: 5.99,
    image: "🔥",
    supplements: ["Creatine", "Beta-Alanine", "Caffeine"],
    calories: 150,
    protein: 8,
  },
  {
    id: "5",
    name: "Protein Shake",
    price: 6.49,
    image: "🥤",
    supplements: ["Whey Protein", "Creatine"],
    calories: 200,
    protein: 25,
  },
  {
    id: "6",
    name: "Focus Blend",
    price: 4.49,
    image: "🧠",
    supplements: ["L-Theanine", "Caffeine", "Ginseng"],
    calories: 80,
    protein: 3,
  },
];
