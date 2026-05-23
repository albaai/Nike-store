// components/ProductCard.js
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product, onPress }) => {
  const { theme } = useTheme();
  const { isFavorite, toggleFavorite } = useCart();

  const minPrice = Math.min(
    ...product.variants.map((v) => v.price ?? product.basePrice)
  );

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.card }]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.image }} style={styles.image} />
        {product.isNew && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.heart}
          onPress={() => toggleFavorite(product)}
        >
          <Ionicons
            name={isFavorite(product.id) ? "heart" : "heart-outline"}
            size={20}
            color={isFavorite(product.id) ? "#ef4444" : "#f3f4f6"}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.info}>
        <Text numberOfLines={1} style={[styles.brand, { color: theme.textMuted }]}>
          {product.brand}
        </Text>
        <Text numberOfLines={1} style={[styles.name, { color: theme.text }]}>
          {product.name}
        </Text>
        <Text style={[styles.price, { color: theme.text }]}>€{minPrice}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 16,
  },
  imageWrapper: {
    position: "relative",
    height: 180,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#22c55e",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: "#f9fafb",
    fontSize: 11,
    fontWeight: "600",
  },
  heart: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 6,
    borderRadius: 999,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  info: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  brand: { fontSize: 12 },
  name: { fontSize: 15, fontWeight: "600", marginTop: 2 },
  price: { fontSize: 15, fontWeight: "700", marginTop: 6 },
});

export default ProductCard;
