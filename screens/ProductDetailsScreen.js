// screens/ProductDetailsScreen.js
import Screen from "../components/Screen";
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Animated, // ⬅️ për micro animation
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const ProductDetailsScreen = ({ route }) => {
  const { product, preselectedVariant } = route.params || {};
  const { theme } = useTheme();
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const { showToast } = useToast();

  const [selectedVariant, setSelectedVariant] = useState(
    preselectedVariant || product.variants?.[0] || null
  );

  const price = selectedVariant?.price ?? product.basePrice;

  // 🔹 scale animation për butonin "Add to cart"
  const addBtnScale = useRef(new Animated.Value(1)).current;

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, 1);
    showToast("Added to cart");

    Animated.sequence([
      Animated.timing(addBtnScale, {
        toValue: 1.06,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.timing(addBtnScale, {
        toValue: 1,
        duration: 110,
        useNativeDriver: true,
      }),
    ]).start();
  };

  if (!product) {
    return (
      <Screen>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: "#fff" }}>No product data</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      {/* 🔥 Black + Green gradient background */}
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <View style={styles.container}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 170 }}
          >
            {/* IMAGE SECTION */}
            <View style={styles.imageOuter}>
              <View
                style={[
                  styles.imageCard,
                  {
                    backgroundColor: "rgba(15,23,42,0.95)",
                    borderColor: "#16a34a66",
                  },
                ]}
              >
                <Image source={{ uri: product.image }} style={styles.image} />

                <TouchableOpacity
                  style={styles.favorite}
                  onPress={() => {
                    const wasFavorite = isFavorite(product.id);
                    toggleFavorite(product);
                    showToast(
                      wasFavorite
                        ? "Removed from favorites"
                        : "Added to favorites"
                    );
                  }}
                  activeOpacity={0.85}
                >
                  <Ionicons
                    name={isFavorite(product.id) ? "heart" : "heart-outline"}
                    size={22}
                    color={isFavorite(product.id) ? "#ef4444" : "#ffffff"}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* DETAILS CARD */}
            <View
              style={[
                styles.detailsCard,
                {
                  backgroundColor: "rgba(15,23,42,0.95)",
                  borderColor: "#16a34a66",
                },
              ]}
            >
              {/* BRAND + CATEGORY */}
              <View style={styles.brandRow}>
                <Text style={[styles.brand, { color: "#9ca3af" }]}>
                  {product.brand?.toUpperCase()}
                </Text>

                <View
                  style={[
                    styles.categoryPill,
                    {
                      backgroundColor:
                        product.category === "Men"
                          ? "rgba(96,165,250,0.15)"
                          : product.category === "Women"
                          ? "rgba(244,114,182,0.15)"
                          : "rgba(74,222,128,0.15)",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      {
                        color:
                          product.category === "Men"
                            ? "#60a5fa"
                            : product.category === "Women"
                            ? "#f472b6"
                            : "#4ade80",
                      },
                    ]}
                  >
                    {product.category}
                  </Text>
                </View>
              </View>

              {/* NAME + PRICE */}
              <View style={styles.titleRow}>
                <Text style={[styles.name, { color: "#f9fafb" }]}>
                  {product.name}
                </Text>
                <Text style={[styles.price, { color: "#22c55e" }]}>
                  €{price.toFixed(2)}
                </Text>
              </View>

              {/* DESCRIPTION */}
              <Text style={[styles.sectionTitle, { color: "#f9fafb" }]}>
                Description
              </Text>
              <Text style={[styles.desc, { color: "#9ca3af" }]}>
                {product.description}
              </Text>

              {/* VARIANTS */}
              <Text
                style={[
                  styles.sectionTitle,
                  { color: "#f9fafb", marginTop: 20 },
                ]}
              >
                Select variant
              </Text>

              <View style={styles.variantRow}>
                {product.variants?.map((v) => {
                  const active = selectedVariant?.id === v.id;
                  return (
                    <TouchableOpacity
                      key={v.id}
                      style={[
                        styles.variantPill,
                        {
                          borderColor: active ? "#22c55e" : "#16a34a33",
                          backgroundColor: active
                            ? "rgba(34,197,94,0.15)"
                            : "transparent",
                        },
                      ]}
                      onPress={() => setSelectedVariant(v)}
                      activeOpacity={0.9}
                    >
                      <View
                        style={[
                          styles.colorDot,
                          { backgroundColor: v.colorHex || "#ddd" },
                        ]}
                      />
                      <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                      >
                        <Text
                          style={{ color: "#f9fafb", fontSize: 12 }}
                          numberOfLines={1}
                        >
                          {v.colorName}
                        </Text>
                        <Text
                          style={{
                            color: "#9ca3af",
                            fontSize: 11,
                            marginLeft: 4,
                          }}
                        >
                          · EU {v.size}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          {/* CLEAN BOTTOM SECTION */}
          <View style={styles.bottomWrapper}>
            <View style={styles.totalWrapper}>
              <Text style={[styles.totalLabel, { color: "#9ca3af" }]}>
                Total
              </Text>
              <Text style={[styles.totalValue, { color: "#f9fafb" }]}>
                €{price.toFixed(2)}
              </Text>
            </View>

            {/* 🔹 Animated wrapper rreth butonit */}
            <Animated.View style={{ transform: [{ scale: addBtnScale }] }}>
              <TouchableOpacity
                style={[
                  styles.addBtn,
                  {
                    backgroundColor: "#22c55e",
                    borderColor: "#16a34a66",
                  },
                ]}
                onPress={handleAddToCart}
                activeOpacity={0.9}
              >
                <Text style={styles.addBtnText}>Add to cart</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </View>
      </LinearGradient>
    </Screen>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: { flex: 1 },

  imageOuter: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  imageCard: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    position: "relative",
  },
  image: {
    width: "100%",
    height: 260,
    resizeMode: "cover",
  },
  favorite: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(15,23,42,0.8)",
    padding: 8,
    borderRadius: 999,
  },

  detailsCard: {
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    fontSize: 12,
    letterSpacing: 1,
  },
  categoryPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    flex: 1,
    marginRight: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: "800",
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 18,
  },
  desc: {
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },

  variantRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },
  variantPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    gap: 6,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#0001",
  },

  bottomWrapper: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 20,
  },
  totalWrapper: {
    marginBottom: 10,
  },
  totalLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: "800",
  },
  addBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  addBtnText: {
    color: "#022c22",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
});

export default ProductDetailsScreen;
