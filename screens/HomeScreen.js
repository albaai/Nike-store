// screens/HomeScreen.js
import Screen from "../components/Screen";
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import productsData from "../data/products.json";

const { width } = Dimensions.get("window");

// slides for the hero
const SLIDES = [
  {
    id: 1,
    tag: "NEW DROPS",
    title: "Sneaker Store Pro",
    subtitle: "Curated Nike heat, just for you.",
    buttonText: "Shop now",
    image: "https://images.pexels.com/photos/1032117/pexels-photo-1032117.jpeg",
  },
  {
    id: 2,
    tag: "AIR JORDAN",
    title: "Legendary styles",
    subtitle: "Retro colorways and fresh collabs.",
    buttonText: "View Jordans",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
  },
  {
    id: 3,
    tag: "RUNNING",
    title: "Run your city",
    subtitle: "Lightweight comfort for every mile.",
    buttonText: "Shop running",
    image: "https://images.pexels.com/photos/1439226/pexels-photo-1439226.jpeg",
  },
];

// fake “Nike” style categories
const CATEGORIES = ["Men", "Women", "Kids", "Sale"];

// mini featured banners
const FEATURED = [
  {
    id: 1,
    title: "Essentials",
    subtitle: "Clean white pairs for every fit.",
    image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg",
  },
  {
    id: 2,
    title: "Street Icons",
    subtitle: "Dunks, Jordans and more heat.",
    image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg",
  },
  {
    id: 3,
    title: "Run Club",
    subtitle: "Lightweight comfort for your daily miles.",
    image: "https://images.pexels.com/photos/235922/pexels-photo-235922.jpeg",
  },
];

const HomeScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [trending, setTrending] = useState([]);
  const sliderRef = useRef(null);

  // load some trending products (first few from products.json)
  useEffect(() => {
    setTrending(productsData.slice(0, 10));
  }, []);

  // 🔁 auto slide hero
  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % SLIDES.length;

        if (sliderRef.current) {
          sliderRef.current.scrollTo({
            x: nextIndex * width,
            animated: true,
          });
        }

        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <Screen>
      {/* 🔥 Black + Green linear gradient background */}
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          {/* TOP HEADER / APP BAR */}
          <View style={styles.topBar}>
            <View>
              <Text style={styles.appName}>Sneaker Store Pro</Text>
              <Text style={[styles.greeting, { color: theme.textMuted }]}>
                Hey Alba, ready to shop?
              </Text>
            </View>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.navigate("Cart")}
              activeOpacity={0.8}
            >
              <Ionicons name="bag-outline" size={18} color="#bbf7d0" />
            </TouchableOpacity>
          </View>

          {/* HERO AUTO SLIDER */}
          <View style={styles.heroWrapper}>
            <ScrollView
              ref={sliderRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              scrollEnabled={false} // auto only
            >
              {SLIDES.map((slide) => (
                <ImageBackground
                  key={slide.id}
                  source={{ uri: slide.image }}
                  resizeMode="cover"
                  style={[styles.hero, { width }]}
                  imageStyle={{ opacity: 0.85 }}
                >
                  {/* dark overlay on the hero */}
                  <View style={styles.overlay} />
                  <View style={styles.heroContent}>
                    <Text style={styles.tag}>{slide.tag}</Text>
                    <Text style={styles.title}>{slide.title}</Text>
                    <Text style={styles.subtitle}>{slide.subtitle}</Text>
                    <TouchableOpacity
                      style={styles.cta}
                      onPress={() =>
                        navigation.navigate("Shop", { filterCategory: "All" })
                      }
                    >
                      <Text style={styles.ctaText}>{slide.buttonText}</Text>
                    </TouchableOpacity>
                  </View>
                </ImageBackground>
              ))}
            </ScrollView>

            {/* dots indicator */}
            <View style={styles.dotsRow}>
              {SLIDES.map((slide, index) => (
                <View
                  key={slide.id}
                  style={[
                    styles.dot,
                    index === activeIndex
                      ? styles.dotActive
                      : styles.dotInactive,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* MAIN CARDS UNDER HERO */}
          <View style={styles.row}>
            {/* All Sneakers → passes "All" explicitly */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: theme.card }]}
              onPress={() =>
                navigation.navigate("Shop", { filterCategory: "All" })
              }
            >
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                All Sneakers
              </Text>
              <Text style={[styles.cardText, { color: theme.textMuted }]}>
                Browse by category, size, and color
              </Text>
            </TouchableOpacity>

            {/* Favorites */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: theme.card }]}
              onPress={() => navigation.navigate("Favorites")}
            >
              <Text style={[styles.cardTitle, { color: theme.text }]}>
                Favorites
              </Text>
              <Text style={[styles.cardText, { color: theme.textMuted }]}>
                Your saved pairs
              </Text>
            </TouchableOpacity>
          </View>

          {/* CATEGORY CHIPS – Men / Women / Kids / Sale */}
          <View style={styles.sectionWrapper}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Shop by
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.chip,
                    {
                      borderColor: "#16a34a",
                      backgroundColor: "rgba(6,78,59,0.4)",
                    },
                  ]}
                  onPress={() =>
                    navigation.navigate("Shop", {
                      filterCategory: cat,
                    })
                  }
                >
                  <Text style={[styles.chipText, { color: "#e5e7eb" }]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* FEATURED CARDS – Nike-style promos */}
          <View style={styles.sectionWrapper}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Featured
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredRow}
            >
              {FEATURED.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.featuredCard,
                    { backgroundColor: "rgba(15,23,42,0.9)" },
                  ]}
                  onPress={() =>
                    navigation.navigate("Shop", { filterCategory: "All" })
                  }
                  activeOpacity={0.9}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.featuredImage}
                  />
                  <View style={styles.featuredTextWrapper}>
                    <Text
                      style={[styles.featuredTitle, { color: "#f9fafb" }]}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        styles.featuredSubtitle,
                        { color: "#9ca3af" },
                      ]}
                      numberOfLines={2}
                    >
                      {item.subtitle}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* TRENDING NOW – MINI PRODUCT CARDS */}
          <View style={styles.sectionWrapper}>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Trending now
              </Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate("Shop", { filterCategory: "All" })
                }
                style={styles.sectionLinkRow}
              >
                <Text style={[styles.sectionLink, { color: theme.textMuted }]}>
                  See all
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={14}
                  color={theme.textMuted}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.trendingRow}
            >
              {trending.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.trendingCard,
                    {
                      backgroundColor: "rgba(15,23,42,0.95)",
                      borderColor: "#16a34a33",
                    },
                  ]}
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation.navigate("ProductDetails", { product: item })
                  }
                >
                  <Image
                    source={{ uri: item.image }}
                    style={styles.trendingImage}
                  />
                  <View style={styles.trendingInfo}>
                    <Text
                      style={[
                        styles.trendingBrand,
                        { color: "#9ca3af" },
                      ]}
                      numberOfLines={1}
                    >
                      {item.brand}
                    </Text>
                    <Text
                      style={[styles.trendingName, { color: "#f9fafb" }]}
                      numberOfLines={2}
                    >
                      {item.name}
                    </Text>
                    <Text
                      style={[styles.trendingPrice, { color: "#22c55e" }]}
                    >
                      €{item.basePrice.toFixed(2)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </ScrollView>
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
  },

  // TOP BAR
  topBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  appName: {
    color: "#f9fafb",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  greeting: {
    fontSize: 12,
    marginTop: 2,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(6,78,59,0.9)",
  },

  heroWrapper: {
    height: 270,
  },
  hero: {
    height: "100%",
    justifyContent: "flex-end",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  heroContent: {
    paddingHorizontal: 20,
    paddingBottom: 26,
  },
  tag: {
    color: "#bbf7d0",
    fontSize: 12,
    letterSpacing: 2,
  },
  title: {
    marginTop: 8,
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 4,
    color: "#e5e7eb",
    fontSize: 14,
  },
  cta: {
    marginTop: 14,
    backgroundColor: "#22c55e",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    alignSelf: "flex-start",
  },
  ctaText: {
    color: "#022c22",
    fontWeight: "600",
  },

  dotsRow: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 999,
  },
  dotInactive: {
    backgroundColor: "rgba(148,163,184,0.6)",
  },
  dotActive: {
    backgroundColor: "#22c55e",
  },

  row: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
  },
  card: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
  },
  cardTitle: { fontSize: 16, fontWeight: "700" },
  cardText: { fontSize: 13, marginTop: 4 },

  sectionWrapper: {
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  sectionLinkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  sectionLink: {
    fontSize: 12,
    fontWeight: "500",
  },

  // chips
  chipsRow: {
    paddingVertical: 4,
    paddingRight: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    marginRight: 8,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
  },

  // featured
  featuredRow: {
    paddingVertical: 6,
  },
  featuredCard: {
    width: 190,
    borderRadius: 18,
    marginRight: 12,
    overflow: "hidden",
  },
  featuredImage: {
    width: "100%",
    height: 110,
  },
  featuredTextWrapper: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  featuredTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  featuredSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },

  // trending
  trendingRow: {
    paddingVertical: 6,
    paddingRight: 4,
  },
  trendingCard: {
    width: 180,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 10,
    overflow: "hidden",
  },
  trendingImage: {
    width: "100%",
    height: 110,
    resizeMode: "cover",
  },
  trendingInfo: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  trendingBrand: {
    fontSize: 11,
    textTransform: "uppercase",
  },
  trendingName: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2,
  },
  trendingPrice: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 6,
  },
});

export default HomeScreen;
