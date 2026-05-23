// screens/ProductsScreen.js
import Screen from "../components/Screen";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import productsData from "../data/products.json";

const ProductsScreen = ({ navigation }) => {
  const { theme } = useTheme();

  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const filteredProducts = products.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: "rgba(15,23,42,0.95)",
          borderColor: "#16a34a33",
        },
      ]}
      activeOpacity={0.9}
      onPress={() => navigation.navigate("ProductDetails", { product: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <View style={styles.brandRow}>
          <Text style={[styles.brandLabel, { color: "#9ca3af" }]}>
            {item.brand?.toUpperCase() || "NIKE"}
          </Text>
          <View
            style={[
              styles.catPill,
              {
                backgroundColor:
                  item.category === "Men"
                    ? "rgba(37, 99, 235, 0.18)"
                    : item.category === "Women"
                    ? "rgba(236, 72, 153, 0.18)"
                    : "rgba(34, 197, 94, 0.18)",
              },
            ]}
          >
            <Text
              style={[
                styles.catPillText,
                {
                  color:
                    item.category === "Men"
                      ? "#60a5fa"
                      : item.category === "Women"
                      ? "#f472b6"
                      : "#4ade80",
                },
              ]}
            >
              {item.category?.toUpperCase()}
            </Text>
          </View>
        </View>

        <Text style={[styles.name, { color: "#f9fafb" }]} numberOfLines={2}>
          {item.name}
        </Text>

        <Text style={[styles.price, { color: "#22c55e" }]}>
          €{item.basePrice.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <Screen>
      {/* background linear-gradient black + green */}
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.container}>
          {/* header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.title, { color: "#f9fafb" }]}>
                All Sneakers
              </Text>
              <Text style={[styles.subtitle, { color: "#9ca3af" }]}>
                Browse Nike heat by style
              </Text>
            </View>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>
                {filteredProducts.length}
              </Text>
            </View>
          </View>

          {/* search bar – Nike style */}
          <View style={styles.searchWrapper}>
            <View
              style={[
                styles.searchBox,
                {
                  backgroundColor: "rgba(15,23,42,0.95)",
                  borderColor: "#16a34a66",
                },
              ]}
            >
              <Ionicons
                name="search-outline"
                size={18}
                color="#9ca3af"
                style={{ marginRight: 8 }}
              />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search sneakers, brand, category..."
                placeholderTextColor="#6b7280"
                style={[styles.searchInput, { color: "#f9fafb" }]}
              />
            </View>
          </View>

          <FlatList
            data={filteredProducts}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 20,
              paddingTop: 4,
            }}
          />
        </SafeAreaView>
      </LinearGradient>
    </Screen>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: { flex: 1 },

  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  countBadge: {
    minWidth: 32,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(6,95,70,0.8)",
  },
  countBadgeText: {
    color: "#bbf7d0",
    fontSize: 12,
    fontWeight: "700",
  },

  searchWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 4,
    paddingTop: 4,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 0,
  },

  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 22,
    borderWidth: 1,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 220,
  },
  info: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  brandLabel: {
    fontSize: 11,
    letterSpacing: 1.2,
  },
  catPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  catPillText: {
    fontSize: 10,
    fontWeight: "700",
  },

  name: {
    fontSize: 16,
    fontWeight: "800",
    marginTop: 2,
  },
  price: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: "800",
  },
});

export default ProductsScreen;
