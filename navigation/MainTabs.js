// navigation/MainTabs.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ProductsScreen from "../screens/ProductsScreen";
import CartScreen from "../screens/CartScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { useCart } from "../context/CartContext";

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  const { cartItems } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: "#22c55e",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarIcon: ({ color, focused }) => {
          let iconName;
          let label;

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              label = "Home";
              break;
            case "Shop":
              iconName = focused ? "grid" : "grid-outline";
              label = "Shop";
              break;
            case "Cart":
              iconName = focused ? "cart" : "cart-outline";
              label = "Cart";
              break;
            case "Favorites":
              iconName = focused ? "heart" : "heart-outline";
              label = "Favorites";
              break;
            case "Profile":
              iconName = focused ? "person" : "person-outline";
              label = "Profile";
              break;
            default:
              iconName = "ellipse";
              label = route.name;
          }

          return (
            <View style={styles.iconWrapper}>
              <Ionicons name={iconName} size={22} color={color} />

              <Text
                style={[styles.iconLabel, { color }]}
                numberOfLines={1}
                ellipsizeMode="clip"
              >
                {label}
              </Text>

              {route.name === "Cart" && cartItems.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {cartItems.length > 9 ? "9+" : cartItems.length}
                  </Text>
                </View>
              )}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Shop" component={ProductsScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#020617",
    borderTopColor: "#16a34a66",
    height: 76,
    paddingBottom: 10,
    paddingTop: 8,
  },
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 60, // 👉 mjaftueshëm që të mos thyhet teksti
    position: "relative",
  },
  iconLabel: {
    fontSize: 9,
    marginTop: 2,
    fontWeight: "600",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: 6,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 999,
    backgroundColor: "#ef4444",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#f9fafb",
    fontSize: 9,
    fontWeight: "800",
  },
});

export default MainTabs;
