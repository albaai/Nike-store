// screens/OnboardingScreen.js
import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    id: 1,
    title: "Discover heat",
    subtitle: "Curated Nike & Jordan drops for your rotation.",
  },
  {
    id: 2,
    title: "Build your bag",
    subtitle: "Save favorites and prepare your perfect sneaker setup.",
  },
  {
    id: 3,
    title: "Fast checkout",
    subtitle: "Smooth, secure and lightning fast experience.",
  },
];

export default function OnboardingScreen({ navigation }) {
  const [active, setActive] = useState(0);
  const scrollRef = useRef(null);

  const goNext = () => {
    if (active < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({
        x: (active + 1) * width,
        animated: true,
      });
      setActive(active + 1);
    } else {
      navigation.replace("Login");
    }
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
      }}
      style={styles.bg}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.95)"]}
        style={styles.overlay}
      >
        <SafeAreaView style={{ flex: 1 }}>
          {/* TOP BAR */}
          <View style={styles.topBar}>
            <Text style={styles.brand}>Sneaker Store Pro</Text>
            <TouchableOpacity onPress={() => navigation.replace("Login")}>
              <Text style={styles.skip}>Skip</Text>
            </TouchableOpacity>
          </View>

          {/* SLIDES */}
          <View style={styles.center}>
            <ScrollView
              ref={scrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              onScroll={(e) => {
                const index = Math.round(
                  e.nativeEvent.contentOffset.x / width
                );
                setActive(index);
              }}
            >
              {SLIDES.map((slide) => (
                <View key={slide.id} style={[styles.slide, { width }]}>
                  <Text style={styles.title}>{slide.title}</Text>
                  <Text style={styles.subtitle}>{slide.subtitle}</Text>
                </View>
              ))}
            </ScrollView>

            {/* DOTS (pill active) */}
            <View style={styles.dotsRow}>
              {SLIDES.map((s, i) => {
                const isActive = i === active;
                return (
                  <View
                    key={s.id}
                    style={[
                      styles.dot,
                      isActive ? styles.dotActive : styles.dotInactive,
                      isActive ? { width: 22 } : { width: 8 },
                    ]}
                  />
                );
              })}
            </View>
          </View>

          {/* BOTTOM BUTTON */}
          <View style={styles.bottom}>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={goNext}
              activeOpacity={0.9}
            >
              <Text style={styles.primaryText}>
                {active === SLIDES.length - 1 ? "Get started" : "Next"}
              </Text>
              <Ionicons name="arrow-forward" size={18} color="#022c22" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: {
    flex: 1,
    paddingHorizontal: 20,
  },

  /* TOP BAR */
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 2,
  },
  brand: {
    color: "#d1fae5",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1.3,
  },
  skip: {
    color: "#e5e7eb",
    fontSize: 13,
  },

  /* SLIDES MAIN */
  center: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 44, // ✅ dots më lart (larg buttonit)
  },
  slide: {
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 38,
    marginBottom: 10,
  },
  subtitle: {
    color: "#d1d5db",
    fontSize: 16,
    lineHeight: 22,
    maxWidth: "85%",
  },

  /* DOTS */
  dotsRow: {
    flexDirection: "row",
    marginTop: 24,
    marginBottom: 8,
    gap: 6,
    alignSelf: "center",
  },
  dot: {
    height: 8,
    borderRadius: 999,
  },
  dotInactive: {
    backgroundColor: "rgba(148,163,184,0.45)",
  },
  dotActive: {
    backgroundColor: "#22c55e",
  },

  bottom: {
    marginBottom: 20,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: "#22c55e",
    gap: 6,
  },
  primaryText: {
    color: "#022c22",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 1,
  },
});