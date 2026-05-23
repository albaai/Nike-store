// App.js
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StatusBar } from "react-native";
import "react-native-gesture-handler";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Context providers
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";

// Navigation + screens
import MainTabs from "./navigation/MainTabs";
import OnboardingScreen from "./screens/OnboardingScreen";
import LoginScreen from "./screens/LoginScreen";
import ProductDetailsScreen from "./screens/ProductDetailsScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import SettingsScreen from "./screens/SettingsScreen";
import PersonalInfoScreen from "./screens/PersonalInfoScreen";

const Stack = createNativeStackNavigator();
const LOGGED_IN_KEY = "LOGGED_IN";

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const value = await AsyncStorage.getItem(LOGGED_IN_KEY);
        setIsLoggedIn(value === "true");
      } catch (e) {
        console.log("Error reading LOGGED_IN:", e);
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#000",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  // Nëse nuk jemi loguar → Onboarding
  // Nëse jemi loguar → direkt MainTabs
  const initialRouteName = isLoggedIn ? "MainTabs" : "Onboarding";

  return (
    <ThemeProvider>
      <CartProvider>
        <ToastProvider>
          <StatusBar barStyle="light-content" />
          <NavigationContainer>
            <Stack.Navigator
              screenOptions={{ headerShown: false }}
              initialRouteName={initialRouteName}
            >
              {/* 1. Onboarding – gjithmonë para login kur s’jemi loguar */}
              <Stack.Screen name="Onboarding" component={OnboardingScreen} />

              {/* 2. Login screen */}
              <Stack.Screen name="Login" component={LoginScreen} />

              {/* 3. Tab navigator me Home, Shop, Cart, Favorites, Profile */}
              <Stack.Screen name="MainTabs" component={MainTabs} />

              {/* 4. Screens sipër tabs */}
              <Stack.Screen
                name="ProductDetails"
                component={ProductDetailsScreen}
              />
              <Stack.Screen name="Checkout" component={CheckoutScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
              <Stack.Screen
                name="PersonalInfo"
                component={PersonalInfoScreen}
                options={{ headerShown: false }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </ToastProvider>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
