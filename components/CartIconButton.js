// components/CartIconButton.js
import React, { useRef, useEffect } from "react";
import { TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";

const CartIconButton = () => {
  const navigation = useNavigation();
  const { cartItems } = useCart();

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const prevCount = useRef(cartItems.length);

  // 🔹 Sa herë që numri i produkteve në cart ndryshon → animim i ikonës
  useEffect(() => {
    if (cartItems.length !== prevCount.current) {
      prevCount.current = cartItems.length;

      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 120,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 120,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [cartItems.length, scaleAnim]);

  const handlePress = () => {
    navigation.navigate("Cart");
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8} style={{ marginRight: 16 }}>
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Ionicons name="cart-outline" size={26} color="#facc15" />
      </Animated.View>
    </TouchableOpacity>
  );
};

export default CartIconButton;
