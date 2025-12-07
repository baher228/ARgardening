import React, { useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "../app/src/components/ui/Text";
import { Input } from "../app/src/components/ui/Input";
import { ProductCard } from "../app/src/components/ProductCard";
import { EmptyState } from "../app/src/components/ui/EmptyState";
import { useProducts } from "../app/src/features/catalog/useProducts";
import { useCartStore } from "../app/src/store/useCartStore";
import { tokens } from "../app/src/theme";

export default function Catalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { products, loading } = useProducts();
  const { items, addItem, updateQuantity } = useCartStore();

  const categories = ["Smoothies", "Shakes", "Protein"];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesCategory = selectedCategory
      ? product.description
          ?.toLowerCase()
          .includes(selectedCategory.toLowerCase())
      : true;

    return matchesSearch && matchesCategory;
  });

  const getQuantity = (productId: string) => {
    return items.find((item) => item.id === productId)?.quantity || 0;
  };

  const handleAddProduct = (product: any, customization?: any) => {
    if (customization) {
      // Add with customization - for now just add to cart
      // In a real app, you'd want to track customization per cart item
      addItem(product);
    } else {
      addItem(product);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={tokens.colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Clean header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menu</Text>
        <Text style={styles.headerSubtitle}>Fresh smoothies & shakes</Text>
      </View>

      <View style={styles.content}>
        {/* Search */}
        <View style={styles.searchWrapper}>
          <Input
            placeholder="Search smoothies & shakes..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon="search"
            style={styles.searchInput}
          />
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <TouchableOpacity
            style={[
              styles.categoryChip,
              !selectedCategory && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text
              style={[
                styles.categoryText,
                !selectedCategory && styles.categoryTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() =>
                setSelectedCategory(
                  category === selectedCategory ? null : category
                )
              }
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No products found"
            description={
              searchQuery
                ? `No results for "${searchQuery}"`
                : "Try adjusting your filters"
            }
          />
        ) : (
          <FlatList
            data={filteredProducts}
            numColumns={2}
            columnWrapperStyle={styles.row}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                quantity={getQuantity(item.id)}
                onAdd={(customization) => handleAddProduct(item, customization)}
                onRemove={() =>
                  updateQuantity(item.id, getQuantity(item.id) - 1)
                }
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: tokens.colors.background,
  },
  header: {
    paddingTop: Platform.OS === "ios" ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchWrapper: {
    marginTop: 16,
    marginBottom: 16,
  },
  searchInput: {
    marginTop: 0,
    marginBottom: 0,
  },
  categoriesContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 8,
    flexWrap: "wrap",
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: tokens.borderRadius.full,
    backgroundColor: "#F3F4F6",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  categoryChipActive: {
    backgroundColor: "#0EA5E9",
    borderColor: "#0EA5E9",
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6B7280",
  },
  categoryTextActive: {
    color: "#FFFFFF",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: Platform.OS === "ios" ? 100 : 80,
  },
});
