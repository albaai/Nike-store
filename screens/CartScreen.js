// screens/CartScreen.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import Screen from "../components/Screen";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const CartScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { cartItems, removeFromCart, totalPrice } = useCart();

  const renderItem = ({ item }) => {
    const price = item.variant?.price ?? item.product.basePrice;
    const lineTotal = price * item.quantity;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() =>
          navigation.navigate("ProductDetails", {
            product: item.product,
            preselectedVariant: item.variant || null,
          })
        }
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: "rgba(15,23,42,0.95)",
              borderColor: "#16a34a33",
            },
          ]}
        >
          <Image source={{ uri: item.product.image }} style={styles.image} />

          <View style={styles.info}>
            <Text style={[styles.name, { color: "#f9fafb" }]} numberOfLines={1}>
              {item.product.name}
            </Text>

            <Text style={[styles.meta, { color: "#9ca3af" }]}>
              {item.product.brand} · {item.product.category}
            </Text>

            {item.variant && (
              <View style={styles.variantRow}>
                <View
                  style={[
                    styles.colorDot,
                    { backgroundColor: item.variant.colorHex || "#e5e5e5" },
                  ]}
                />
                <Text style={[styles.variantText, { color: "#9ca3af" }]}>
                  {item.variant.colorName} · EU {item.variant.size}
                </Text>
              </View>
            )}

            <View style={styles.lineBottom}>
              <Text style={[styles.qty, { color: "#9ca3af" }]}>
                Qty {item.quantity}
              </Text>
              <Text style={[styles.linePrice, { color: "#22c55e" }]}>
                €{lineTotal.toFixed(2)}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => removeFromCart(item.key)}
          >
            <Ionicons name="trash-outline" size={18} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Screen>
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>Cart</Text>
              <Text style={styles.subtitle}>
                {cartItems.length} item{cartItems.length === 1 ? "" : "s"} in bag
              </Text>
            </View>
            <View style={styles.iconCircle}>
              <Ionicons name="bag-handle-outline" size={18} color="#bbf7d0" />
            </View>
          </View>

          {cartItems.length === 0 ? (
            <View style={styles.emptyWrapper}>
              <Ionicons
                name="cart-outline"
                size={40}
                color="rgba(148,163,184,0.9)"
              />
              <Text style={styles.emptyTitle}>Your cart is empty</Text>
              <Text style={styles.emptyText}>
                Add some pairs and they will show up here.
              </Text>
              <TouchableOpacity
                style={styles.shopBtn}
                activeOpacity={0.9}
                onPress={() =>
                  navigation.navigate("Shop", { filterCategory: "All" })
                }
              >
                <Text style={styles.shopBtnText}>Start shopping</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <FlatList
                data={cartItems}
                keyExtractor={(item) => item.key}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 120 }}
              />

              <View
                style={[
                  styles.summaryBar,
                  {
                    backgroundColor: "rgba(15,23,42,0.98)",
                    borderColor: "#16a34a66",
                  },
                ]}
              >
                <View>
                  <Text style={{ color: "#9ca3af", fontSize: 12 }}>Total</Text>
                  <Text style={styles.total}>
                    €{totalPrice.toFixed(2)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.checkoutBtn}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate("Checkout")}
                >
                  <Text style={styles.checkoutText}>Checkout</Text>
                  <Ionicons name="arrow-forward" size={18} color="#022c22" />
                </TouchableOpacity>
              </View>
            </>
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
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#f9fafb",
  },
  subtitle: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 2,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(6,95,70,0.9)",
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

  card: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 16,
    marginRight: 10,
  },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: "700" },
  meta: { fontSize: 12, marginTop: 2 },
  variantRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    marginRight: 6,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.15)",
  },
  variantText: { fontSize: 12 },
  lineBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    alignItems: "center",
  },
  qty: { fontSize: 12 },
  linePrice: { fontSize: 15, fontWeight: "700" },

  removeBtn: {
    marginLeft: 8,
    padding: 6,
    borderRadius: 999,
  },

  summaryBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  total: {
    fontSize: 20,
    fontWeight: "800",
    color: "#f9fafb",
  },
  checkoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    gap: 6,
    backgroundColor: "#22c55e",
  },
  checkoutText: {
    color: "#022c22",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
    fontSize: 13,
  },
});

export default CartScreen;
