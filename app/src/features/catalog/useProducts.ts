import { useState, useEffect } from "react";
import { Product } from "../../store/useCartStore";
import { mockProducts } from "./products.mock";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        setProducts(mockProducts);
        setError(null);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getProductById = (id: string) => {
    return products.find((product) => product.id === id);
  };

  const searchProducts = (query: string) => {
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description?.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    products,
    loading,
    error,
    getProductById,
    searchProducts,
  };
}
