// screens/ProfileScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import Screen from "../components/Screen";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused } from "@react-navigation/native";

const PROFILE_KEY = "user_profile";
const LOGGED_IN_KEY = "LOGGED_IN";

const ProfileScreen = ({ navigation }) => {
  const { favorites, cartItems } = useCart();
  const isFocused = useIsFocused();

  const ordersCount = 3;

  const [profile, setProfile] = useState({
    name: "Alba Idrizi",
    email: "alba@example.com",
    phone: "+389 xx xxx xxx",
  });

  const loadProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem(PROFILE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setProfile((prev) => ({
          ...prev,
          ...parsed,
        }));
      }
    } catch (e) {
      console.log("Error loading profile:", e);
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadProfile();
    }
  }, [isFocused]);

  const handleLogout = () => {
    Alert.alert(
      "Log out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log out",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem(LOGGED_IN_KEY);
            navigation.reset({
              index: 0,
              routes: [{ name: "Onboarding" }],
            });
          },
        },
      ],
      { cancelable: true }
    );
  };

  const goToSettings = () => {
    const parent = navigation.getParent?.();
    if (parent) parent.navigate("Settings");
    else navigation.navigate("Settings");
  };

  return (
    <Screen>
      <LinearGradient
        colors={["#020617", "#020617", "#064e3b"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* HEADER */}
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.appName}>Sneaker Store Pro</Text>
              <Text style={styles.title}>Your profile</Text>
            </View>

            <TouchableOpacity
              style={styles.iconCircle}
              onPress={goToSettings}
              activeOpacity={0.85}
            >
              <Ionicons name="settings-outline" size={18} color="#bbf7d0" />
            </TouchableOpacity>
          </View>

          {/* PROFILE CARD */}
          <View style={styles.profileWrapper}>
            <View style={styles.profileCard}>
              <View style={styles.avatarWrapper}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/200?img=32" }}
                  style={styles.avatar}
                />
                <View style={styles.onlineDot} />
              </View>

              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.email}>{profile.email}</Text>
              <Text style={styles.phone}>{profile.phone}</Text>

              <View style={styles.badgesRow}>
                <View style={styles.memberBadge}>
                  <Ionicons
                    name="checkmark-circle"
                    size={14}
                    color="#bbf7d0"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.memberText}>Member since 2025</Text>
                </View>

                <View style={styles.tierBadge}>
                  <Ionicons
                    name="star"
                    size={12}
                    color="#facc15"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.tierText}>Sneaker Lover</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.editBtn}
                activeOpacity={0.9}
                onPress={() => navigation.navigate("PersonalInfo")}
              >
                <Ionicons
                  name="create-outline"
                  size={16}
                  color="#022c22"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.editBtnText}>Edit profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* STATS */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={styles.statIconRow}>
                <Ionicons
                  name="bag-handle-outline"
                  size={18}
                  color="#22c55e"
                />
              </View>
              <Text style={styles.statNumber}>{ordersCount}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statIconRow}>
                <Ionicons name="heart-outline" size={18} color="#fb7185" />
              </View>
              <Text style={styles.statNumber}>{favorites.length}</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statIconRow}>
                <Ionicons name="cart-outline" size={18} color="#22c55e" />
              </View>
              <Text style={styles.statNumber}>{cartItems.length}</Text>
              <Text style={styles.statLabel}>In cart</Text>
            </View>
          </View>

          {/* QUICK ACTIONS */}
          <Text style={styles.sectionTitle}>Quick actions</Text>
          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickBtn}
              onPress={() => navigation.navigate("Cart")}
              activeOpacity={0.9}
            >
              <View style={styles.quickIconCircle}>
                <Ionicons name="cart-outline" size={18} color="#bbf7d0" />
              </View>
              <View>
                <Text style={styles.quickTitle}>Go to cart</Text>
                <Text style={styles.quickSub}>
                  {cartItems.length} item
                  {cartItems.length === 1 ? "" : "s"} in bag
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickBtn}
              onPress={() => navigation.navigate("Favorites")}
              activeOpacity={0.9}
            >
              <View style={[styles.quickIconCircle, styles.quickIconHeart]}>
                <Ionicons name="heart-outline" size={18} color="#fecaca" />
              </View>
              <View>
                <Text style={styles.quickTitle}>View favorites</Text>
                <Text style={styles.quickSub}>
                  {favorites.length} saved pair
                  {favorites.length === 1 ? "" : "s"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* ACCOUNT / SETTINGS LIST */}
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.listCard}>
            <TouchableOpacity
              style={styles.listItem}
              activeOpacity={0.85}
              onPress={() => navigation.navigate("PersonalInfo")}
            >
              <View style={styles.listLeft}>
                <View style={styles.listIconCircle}>
                  <Ionicons
                    name="person-outline"
                    size={18}
                    color="#22c55e"
                  />
                </View>
                <View>
                  <Text style={styles.listText}>Personal info</Text>
                  <Text style={styles.listSub}>Name, email, phone</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#6b7280" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.listItem}
              activeOpacity={0.85}
              onPress={() => navigation.navigate("Checkout")}
            >
              <View style={styles.listLeft}>
                <View style={styles.listIconCircle}>
                  <Ionicons
                    name="location-outline"
                    size={18}
                    color="#22c55e"
                  />
                </View>
                <View>
                  <Text style={styles.listText}>Shipping addresses</Text>
                  <Text style={styles.listSub}>Edit delivery information</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#6b7280" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.listItem, styles.listItemLast]}
              activeOpacity={0.85}
              onPress={goToSettings}
            >
              <View style={styles.listLeft}>
                <View style={styles.listIconCircle}>
                  <Ionicons
                    name="settings-outline"
                    size={18}
                    color="#22c55e"
                  />
                </View>
                <View>
                  <Text style={styles.listText}>Settings</Text>
                  <Text style={styles.listSub}>Theme & notifications</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* LOG OUT */}
          <TouchableOpacity
            style={styles.logoutBtn}
            activeOpacity={0.85}
            onPress={handleLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={18}
              color="#fca5a5"
              style={{ marginRight: 6 }}
            />
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingTop: 18,
    paddingBottom: 36,
  },

  // HEADER
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  appName: {
    fontSize: 11,
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 1.6,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#f9fafb",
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

  // PROFILE
  profileWrapper: {
    marginBottom: 16,
  },
  profileCard: {
    borderRadius: 24,
    paddingVertical: 18,
    paddingHorizontal: 16,
    backgroundColor: "rgba(15,23,42,0.98)",
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 10,
  },
  avatarWrapper: {
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 24,
  },
  onlineDot: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 14,
    height: 14,
    borderRadius: 999,
    backgroundColor: "#22c55e",
    borderWidth: 2,
    borderColor: "#020617",
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: "#f9fafb",
  },
  email: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 2,
  },
  phone: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(34,197,94,0.15)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  memberText: {
    color: "#bbf7d0",
    fontSize: 11,
    fontWeight: "600",
  },
  tierBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(250, 204, 21, 0.12)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tierText: {
    color: "#facc15",
    fontSize: 11,
    fontWeight: "600",
  },
  editBtn: {
    marginTop: 12,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: "#22c55e",
    flexDirection: "row",
    alignItems: "center",
  },
  editBtnText: {
    color: "#022c22",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },

  // STATS
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: "rgba(15,23,42,0.96)",
    borderWidth: 1,
    borderColor: "#16a34a33",
    alignItems: "center",
  },
  statIconRow: {
    marginBottom: 4,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "800",
    color: "#f9fafb",
  },
  statLabel: {
    marginTop: 2,
    fontSize: 11,
    color: "#9ca3af",
  },

  // SECTIONS
  sectionTitle: {
    marginTop: 8,
    marginBottom: 6,
    fontSize: 14,
    fontWeight: "700",
    color: "#e5e7eb",
  },

  // QUICK ACTIONS
  quickRow: {
    flexDirection: "row",
    marginBottom: 10,
  },
  quickBtn: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "rgba(15,23,42,0.96)",
    borderWidth: 1,
    borderColor: "#16a34a33",
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 4,
  },
  quickIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: "rgba(6,95,70,0.55)",
  },
  quickIconHeart: {
    backgroundColor: "rgba(127,29,29,0.55)",
    borderColor: "#fecaca66",
  },
  quickTitle: {
    color: "#f9fafb",
    fontSize: 13,
    fontWeight: "600",
  },
  quickSub: {
    color: "#9ca3af",
    fontSize: 11,
    marginTop: 1,
  },

  // ACCOUNT LIST
  listCard: {
    marginTop: 2,
    borderRadius: 20,
    backgroundColor: "rgba(15,23,42,0.97)",
    borderWidth: 1,
    borderColor: "#020617",
    overflow: "hidden",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#020617",
  },
  listItemLast: {
    borderBottomWidth: 0,
  },
  listLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  listIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 999,
    backgroundColor: "rgba(15,118,110,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  listText: {
    color: "#f9fafb",
    fontSize: 14,
    fontWeight: "500",
  },
  listSub: {
    color: "#9ca3af",
    fontSize: 11,
    marginTop: 1,
  },

  // LOG OUT
  logoutBtn: {
    marginTop: 22,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#b91c1c66",
    backgroundColor: "rgba(127,29,29,0.3)",
  },
  logoutText: {
    color: "#fecaca",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
});

export default ProfileScreen;
