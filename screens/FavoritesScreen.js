// screens/FavoritesScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import Screen from "../components/Screen";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const FavoritesScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { favorites } = useCart();

  return (
    <Screen>
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <View style={styles.container}>
          {/* HEADER */}
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>Favorites</Text>
              <Text style={styles.subtitle}>
                {favorites.length === 0
                  ? "Save your favorite sneakers"
                  : `${favorites.length} saved pair${
                      favorites.length === 1 ? "" : "s"
                    }`}
              </Text>
            </View>
            <View style={styles.iconCircle}>
              <Ionicons name="heart-outline" size={18} color="#fb7185" />
            </View>
          </View>

          {favorites.length === 0 ? (
            <View style={styles.emptyWrapper}>
              <Ionicons
                name="heart-dislike-outline"
                size={40}
                color="rgba(248,113,113,0.9)"
              />
              <Text style={styles.emptyTitle}>No favorites yet</Text>
              <Text style={styles.emptyText}>
                Tap the heart icon on a sneaker to save it for later.
              </Text>
              <TouchableOpacity
                style={styles.shopBtn}
                activeOpacity={0.9}
                onPress={() =>
                  navigation.navigate("Shop", { filterCategory: "All" })
                }
              >
                <Text style={styles.shopBtnText}>Browse sneakers</Text>
              </TouchableOpacity>
            </View>
          ) : (
            favorites.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.item}
                onPress={() =>
                  navigation.navigate("ProductDetails", { product })
                }
                activeOpacity={0.9}
              >
                <Image source={{ uri: product.image }} style={styles.image} />

                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>
                    {product.name}
                  </Text>

                  <Text style={styles.meta}>
                    {product.brand} · {product.category}
                  </Text>

                  <Text style={styles.price}>
                    €{product.basePrice.toFixed(2)}
                  </Text>
                </View>

                <Ionicons name="heart" size={20} color="#fb7185" />
              </TouchableOpacity>
            ))
          )}
        </View>
      </LinearGradient>
    </Screen>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: { flex: 1, padding: 16 },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    marginTop: 4,
  },
  title: { fontSize: 22, fontWeight: "800", color: "#f9fafb" },
  subtitle: { fontSize: 12, marginTop: 2, color: "#9ca3af" },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15,23,42,0.9)",
  },

  emptyWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  emptyTitle: {
    marginTop: 10,
    color: "#e5e7eb",
    fontSize: 18,
    fontWeight: "700",
  },
  emptyText: {
    marginTop: 4,
    color: "#9ca3af",
    fontSize: 13,
    textAlign: "center",
  },
  shopBtn: {
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: "#22c55e",
  },
  shopBtnText: {
    color: "#022c22",
    fontWeight: "700",
    textTransform: "uppercase",
    fontSize: 12,
    letterSpacing: 0.8,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "rgba(15,23,42,0.95)",
    borderColor: "#16a34a33",
  },
  image: { width: 60, height: 60, borderRadius: 12, marginRight: 10 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: "600", color: "#f9fafb" },
  meta: { fontSize: 12, marginTop: 2, color: "#9ca3af" },
  price: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "700",
    color: "#22c55e",
  },
});

export default FavoritesScreen;
