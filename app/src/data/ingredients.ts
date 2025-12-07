export interface Ingredient {
  id: string;
  name: string;
  calories: number;
  price: number;
  category: "Base" | "Protein" | "Supplement" | "Flavor";
}

export const mockIngredients = {
  base: [
    {
      id: "water",
      name: "Water",
      calories: 0,
      price: 0,
      category: "Base" as const,
    },
    {
      id: "coconut-water",
      name: "Coconut Water",
      calories: 45,
      price: 0.5,
      category: "Base" as const,
    },
    {
      id: "almond-milk",
      name: "Almond Milk",
      calories: 30,
      price: 0.5,
      category: "Base" as const,
    },
  ],
  protein: [
    {
      id: "whey",
      name: "Whey Protein",
      calories: 120,
      price: 1.5,
      category: "Protein" as const,
    },
    {
      id: "plant",
      name: "Plant Protein",
      calories: 110,
      price: 1.5,
      category: "Protein" as const,
    },
    {
      id: "collagen",
      name: "Collagen",
      calories: 70,
      price: 2.0,
      category: "Protein" as const,
    },
  ],
  supplements: [
    {
      id: "creatine",
      name: "Creatine",
      calories: 0,
      price: 1.0,
      category: "Supplement" as const,
    },
    {
      id: "bcaa",
      name: "BCAAs",
      calories: 10,
      price: 1.2,
      category: "Supplement" as const,
    },
    {
      id: "caffeine",
      name: "Caffeine",
      calories: 5,
      price: 0.8,
      category: "Supplement" as const,
    },
    {
      id: "electrolytes",
      name: "Electrolytes",
      calories: 5,
      price: 0.7,
      category: "Supplement" as const,
    },
  ],
  flavors: [
    {
      id: "berry",
      name: "Berry Blast",
      calories: 10,
      price: 0.3,
      category: "Flavor" as const,
    },
    {
      id: "citrus",
      name: "Citrus Punch",
      calories: 10,
      price: 0.3,
      category: "Flavor" as const,
    },
    {
      id: "tropical",
      name: "Tropical Mix",
      calories: 15,
      price: 0.3,
      category: "Flavor" as const,
    },
    {
      id: "vanilla",
      name: "Vanilla",
      calories: 20,
      price: 0.4,
      category: "Flavor" as const,
    },
  ],
};

export const allIngredients: Ingredient[] = [
  ...mockIngredients.base,
  ...mockIngredients.protein,
  ...mockIngredients.supplements,
  ...mockIngredients.flavors,
];
