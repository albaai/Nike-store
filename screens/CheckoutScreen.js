// screens/CheckoutScreen.js
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Switch,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Screen from "../components/Screen";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

const SHIPPING_KEY = "checkout_shipping";
const PAYMENT_KEY = "checkout_paymentMethod";
const DELIVERY_KEY = "checkout_deliveryOption";

const CheckoutScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { cartItems, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();

  const insets = useSafeAreaInsets();

  const [loading, setLoading] = useState(true);

  // banner state
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // loading i butonit Place order
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Shipping info
  const [shipping, setShipping] = useState({
    country: "North Macedonia",
    city: "Tetovë",
    address: "Some Street 123",
    phone: "+389 xx xxx xxx",
  });
  const [isEditingShipping, setIsEditingShipping] = useState(false);

  // Save address toggle
  const [saveAddress, setSaveAddress] = useState(true);

  // Payment
  const [paymentMethod, setPaymentMethod] = useState("cod"); // "cod" | "card"
  const [isEditingPayment, setIsEditingPayment] = useState(false);

  // Card details (UI only)
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  // Delivery
  const [deliveryOption, setDeliveryOption] = useState("standard"); // "standard" | "express"
  const shippingCost = deliveryOption === "express" ? 5.99 : 0;

  // Promo
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const DISCOUNT_RATE = 0.1;

  const subtotal = Number(totalPrice || 0);
  const discount = promoApplied ? subtotal * DISCOUNT_RATE : 0;
  const finalTotal = Math.max(0, subtotal - discount + shippingCost);

  // bottom spacing (avoid overlap with bottom button)
  const bottomBarHeight = 64;
  const scrollPaddingBottom = useMemo(
    () => bottomBarHeight + 24 + insets.bottom,
    [insets.bottom]
  );

  // -------- Helpers (format inputs) --------
  const formatCardNumber = (raw) => {
    const digits = String(raw || "")
      .replace(/\D/g, "")
      .slice(0, 19);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (raw) => {
    const digits = String(raw || "")
      .replace(/\D/g, "")
      .slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const dismissBannerSoon = () => {
    setTimeout(() => {
      setOrderPlaced(false);
      setStatusMessage("");
    }, 2800);
  };

  // Load saved data
  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const savedShipping = await AsyncStorage.getItem(SHIPPING_KEY);
        const savedPayment = await AsyncStorage.getItem(PAYMENT_KEY);
        const savedDelivery = await AsyncStorage.getItem(DELIVERY_KEY);

        if (savedShipping) {
          const parsed = JSON.parse(savedShipping);
          setShipping((prev) => ({ ...prev, ...parsed }));
          setSaveAddress(true);
        } else {
          setSaveAddress(false);
        }

        if (savedPayment === "cod" || savedPayment === "card") {
          setPaymentMethod(savedPayment);
        }

        if (savedDelivery === "standard" || savedDelivery === "express") {
          setDeliveryOption(savedDelivery);
        }
      } catch (e) {
        console.log("Error loading checkout data:", e);
      } finally {
        setLoading(false);
      }
    };

    loadSavedData();
  }, []);

  // Save shipping (only if saveAddress)
  useEffect(() => {
    const saveShippingData = async () => {
      try {
        if (saveAddress) {
          await AsyncStorage.setItem(SHIPPING_KEY, JSON.stringify(shipping));
        } else {
          await AsyncStorage.removeItem(SHIPPING_KEY);
        }
      } catch (e) {
        console.log("Error saving shipping:", e);
      }
    };
    saveShippingData();
  }, [shipping, saveAddress]);

  // Save payment
  useEffect(() => {
    const savePayment = async () => {
      try {
        await AsyncStorage.setItem(PAYMENT_KEY, paymentMethod);
      } catch (e) {
        console.log("Error saving payment method:", e);
      }
    };
    savePayment();
  }, [paymentMethod]);

  // Save delivery option
  useEffect(() => {
    const saveDelivery = async () => {
      try {
        await AsyncStorage.setItem(DELIVERY_KEY, deliveryOption);
      } catch (e) {
        console.log("Error saving delivery:", e);
      }
    };
    saveDelivery();
  }, [deliveryOption]);

  const handleApplyPromo = () => {
    if (promoApplied) {
      showToast("Promo already applied.");
      return;
    }

    if (promoCode.trim().toUpperCase() === "NIKE10") {
      setPromoApplied(true);
      showToast("Code applied: -10%");
    } else {
      showToast("Invalid promo code.");
    }
  };

  const handlePlaceOrder = () => {
    if (isPlacingOrder) return;

    if (!cartItems?.length) {
      showToast("Your cart is empty.");
      return;
    }

    // card validation
    if (paymentMethod === "card") {
      const name = cardDetails.name.trim();
      const numberDigits = cardDetails.number.replace(/\s/g, "");
      const expiry = cardDetails.expiry.trim();
      const cvv = cardDetails.cvv.trim();

      if (!name || !numberDigits || !expiry || !cvv) {
        showToast("Please fill in all card details.");
        return;
      }

      if (numberDigits.length < 12) {
        showToast("Please enter a valid card number.");
        return;
      }

      if (cvv.length < 3) {
        showToast("Please enter a valid CVV.");
        return;
      }

      if (!/^\d{2}\/\d{2}$/.test(expiry)) {
        showToast("Expiry must be in MM/YY format.");
        return;
      }
    }

    setIsPlacingOrder(true);

    setTimeout(() => {
      showToast(
        `Order placed successfully with ${
          paymentMethod === "cod" ? "cash on delivery" : "card payment"
        } 🎉`
      );

      if (typeof clearCart === "function") clearCart();

      setStatusMessage(
        paymentMethod === "card"
          ? "Payment was successful"
          : "You will pay when the order is delivered"
      );
      setOrderPlaced(true);
      dismissBannerSoon();

      setIsPlacingOrder(false);
    }, 1100);
  };

  const onCloseEditing = () => {
    setIsEditingShipping(false);
    setIsEditingPayment(false);
  };

  if (loading) {
    return (
      <Screen
        style={[
          styles.container,
          { backgroundColor: theme.bg, justifyContent: "center" },
        ]}
      >
        <Text style={{ color: theme.textMuted, textAlign: "center" }}>
          Loading checkout...
        </Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={Platform.OS === "ios" ? 8 : 0}
        >
          <Pressable style={{ flex: 1 }} onPress={onCloseEditing}>
            <View style={[styles.container, { paddingTop: 10 + insets.top * 0.2 }]}>
              {/* HEADER */}
              <View style={styles.headerRow}>
                <TouchableOpacity
                  style={styles.backBtn}
                  onPress={() => navigation.goBack()}
                  activeOpacity={0.8}
                >
                  <Ionicons name="chevron-back" size={20} color="#e5e7eb" />
                </TouchableOpacity>

                <View>
                  <Text style={styles.title}>Checkout</Text>
                  <Text style={styles.subtitle}>
                    {cartItems.length} item{cartItems.length === 1 ? "" : "s"} in
                    your bag
                  </Text>
                </View>

                <View style={{ width: 32 }} />
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ paddingBottom: scrollPaddingBottom }}
              >
                {/* SHIPPING */}
                <View
                  style={[
                    styles.card,
                    { backgroundColor: theme.card, borderColor: theme.border },
                  ]}
                >
                  <View style={styles.cardHeaderRow}>
                    <Text style={[styles.cardTitle, { color: theme.text }]}>
                      Shipping
                    </Text>
                    <TouchableOpacity
                      onPress={() => setIsEditingShipping((prev) => !prev)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.linkText, { color: theme.textMuted }]}>
                        {isEditingShipping ? "Done" : "Edit"}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {isEditingShipping ? (
                    <View style={styles.formGroup}>
                      <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                        Country
                      </Text>
                      <TextInput
                        value={shipping.country}
                        onChangeText={(text) =>
                          setShipping((prev) => ({ ...prev, country: text }))
                        }
                        style={[
                          styles.input,
                          {
                            backgroundColor: theme.bg,
                            color: theme.text,
                            borderColor: theme.border,
                          },
                        ]}
                        returnKeyType="next"
                      />

                      <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                        City
                      </Text>
                      <TextInput
                        value={shipping.city}
                        onChangeText={(text) =>
                          setShipping((prev) => ({ ...prev, city: text }))
                        }
                        style={[
                          styles.input,
                          {
                            backgroundColor: theme.bg,
                            color: theme.text,
                            borderColor: theme.border,
                          },
                        ]}
                        returnKeyType="next"
                      />

                      <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                        Address
                      </Text>
                      <TextInput
                        value={shipping.address}
                        onChangeText={(text) =>
                          setShipping((prev) => ({ ...prev, address: text }))
                        }
                        style={[
                          styles.input,
                          {
                            backgroundColor: theme.bg,
                            color: theme.text,
                            borderColor: theme.border,
                          },
                        ]}
                        returnKeyType="next"
                      />

                      <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                        Phone
                      </Text>
                      <TextInput
                        value={shipping.phone}
                        onChangeText={(text) =>
                          setShipping((prev) => ({ ...prev, phone: text }))
                        }
                        keyboardType="phone-pad"
                        style={[
                          styles.input,
                          {
                            backgroundColor: theme.bg,
                            color: theme.text,
                            borderColor: theme.border,
                          },
                        ]}
                        returnKeyType="done"
                      />
                    </View>
                  ) : (
                    <Text style={[styles.cardText, { color: theme.textMuted }]}>
                      {shipping.country} · {shipping.city}
                      {"\n"}
                      {shipping.address}
                      {"\n"}
                      Phone: {shipping.phone}
                    </Text>
                  )}

                  {/* SAVE ADDRESS */}
                  <View style={styles.saveRow}>
                    <Text style={[styles.saveLabel, { color: theme.textMuted }]}>
                      Save this address for next time
                    </Text>
                    <Switch
                      value={saveAddress}
                      onValueChange={setSaveAddress}
                      thumbColor={saveAddress ? "#22c55e" : "#f9fafb"}
                      trackColor={{
                        false: "rgba(148,163,184,0.5)",
                        true: "rgba(34,197,94,0.6)",
                      }}
                    />
                  </View>
                </View>

                {/* PAYMENT */}
                <View
                  style={[
                    styles.card,
                    { backgroundColor: theme.card, borderColor: theme.border },
                  ]}
                >
                  <View style={styles.cardHeaderRow}>
                    <Text style={[styles.cardTitle, { color: theme.text }]}>
                      Payment
                    </Text>
                    <TouchableOpacity
                      onPress={() => setIsEditingPayment((prev) => !prev)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.linkText, { color: theme.textMuted }]}>
                        {isEditingPayment ? "Done" : "Edit"}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {isEditingPayment ? (
                    <View>
                      <View style={styles.paymentOptionsRow}>
                        <TouchableOpacity
                          style={[
                            styles.paymentOption,
                            {
                              borderColor:
                                paymentMethod === "cod" ? "#22c55e" : theme.border,
                              backgroundColor:
                                paymentMethod === "cod"
                                  ? "rgba(34,197,94,0.12)"
                                  : theme.bg,
                            },
                          ]}
                          onPress={() => setPaymentMethod("cod")}
                          activeOpacity={0.9}
                        >
                          <Ionicons
                            name="cash-outline"
                            size={18}
                            color={paymentMethod === "cod" ? "#22c55e" : theme.textMuted}
                            style={{ marginRight: 8 }}
                          />
                          <Text
                            style={[
                              styles.paymentOptionText,
                              { color: paymentMethod === "cod" ? "#22c55e" : theme.text },
                            ]}
                          >
                            Cash on delivery
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.paymentOption,
                            {
                              borderColor:
                                paymentMethod === "card" ? "#60a5fa" : theme.border,
                              backgroundColor:
                                paymentMethod === "card"
                                  ? "rgba(96,165,250,0.12)"
                                  : theme.bg,
                            },
                          ]}
                          onPress={() => setPaymentMethod("card")}
                          activeOpacity={0.9}
                        >
                          <Ionicons
                            name="card-outline"
                            size={18}
                            color={paymentMethod === "card" ? "#60a5fa" : theme.textMuted}
                            style={{ marginRight: 8 }}
                          />
                          <Text
                            style={[
                              styles.paymentOptionText,
                              { color: paymentMethod === "card" ? "#60a5fa" : theme.text },
                            ]}
                          >
                            Card payment
                          </Text>
                        </TouchableOpacity>
                      </View>

                      {paymentMethod === "card" ? (
                        <View style={styles.cardForm}>
                          <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                            Card holder name
                          </Text>
                          <TextInput
                            placeholder="Alba Idrizi"
                            placeholderTextColor={theme.textMuted}
                            value={cardDetails.name}
                            onChangeText={(text) =>
                              setCardDetails((prev) => ({ ...prev, name: text }))
                            }
                            style={[
                              styles.input,
                              {
                                backgroundColor: theme.bg,
                                color: theme.text,
                                borderColor: theme.border,
                              },
                            ]}
                            autoCapitalize="words"
                            returnKeyType="next"
                          />

                          <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                            Card number
                          </Text>
                          <TextInput
                            placeholder="1234 5678 9012 3456"
                            placeholderTextColor={theme.textMuted}
                            keyboardType="numeric"
                            value={cardDetails.number}
                            onChangeText={(text) =>
                              setCardDetails((prev) => ({
                                ...prev,
                                number: formatCardNumber(text),
                              }))
                            }
                            style={[
                              styles.input,
                              {
                                backgroundColor: theme.bg,
                                color: theme.text,
                                borderColor: theme.border,
                              },
                            ]}
                            returnKeyType="next"
                          />

                          <View style={styles.cardRow}>
                            <View style={styles.cardHalf}>
                              <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                                Expiry (MM/YY)
                              </Text>
                              <TextInput
                                placeholder="08/27"
                                placeholderTextColor={theme.textMuted}
                                value={cardDetails.expiry}
                                onChangeText={(text) =>
                                  setCardDetails((prev) => ({
                                    ...prev,
                                    expiry: formatExpiry(text),
                                  }))
                                }
                                style={[
                                  styles.input,
                                  {
                                    backgroundColor: theme.bg,
                                    color: theme.text,
                                    borderColor: theme.border,
                                  },
                                ]}
                                keyboardType="numeric"
                                returnKeyType="next"
                              />
                            </View>

                            <View style={styles.cardHalf}>
                              <Text style={[styles.inputLabel, { color: theme.textMuted }]}>
                                CVV
                              </Text>
                              <TextInput
                                placeholder="123"
                                placeholderTextColor={theme.textMuted}
                                keyboardType="numeric"
                                secureTextEntry
                                maxLength={4}
                                value={cardDetails.cvv}
                                onChangeText={(text) =>
                                  setCardDetails((prev) => ({
                                    ...prev,
                                    cvv: String(text || "").replace(/\D/g, "").slice(0, 4),
                                  }))
                                }
                                style={[
                                  styles.input,
                                  {
                                    backgroundColor: theme.bg,
                                    color: theme.text,
                                    borderColor: theme.border,
                                  },
                                ]}
                                returnKeyType="done"
                              />
                            </View>
                          </View>

                          <Text style={[styles.paymentHint, { color: theme.textMuted }]}>
                            This is a demo screen. Card details are not really charged or stored.
                          </Text>
                        </View>
                      ) : (
                        <Text style={[styles.paymentHint, { color: theme.textMuted }]}>
                          You will pay in cash when the order is delivered.
                        </Text>
                      )}
                    </View>
                  ) : (
                    <View style={styles.rowCenter}>
                      <Ionicons
                        name={paymentMethod === "cod" ? "cash-outline" : "card-outline"}
                        size={18}
                        color={theme.textMuted}
                        style={{ marginRight: 6 }}
                      />
                      <Text style={[styles.cardText, { color: theme.textMuted }]}>
                        {paymentMethod === "cod" ? "Cash on delivery" : "Card payment"}
                      </Text>
                    </View>
                  )}
                </View>

                {/* DELIVERY */}
                <View
                  style={[
                    styles.card,
                    { backgroundColor: theme.card, borderColor: theme.border },
                  ]}
                >
                  <View style={styles.cardHeaderRow}>
                    <Text style={[styles.cardTitle, { color: theme.text }]}>
                      Delivery
                    </Text>
                  </View>

                  <View style={styles.paymentOptionsRow}>
                    <TouchableOpacity
                      style={[
                        styles.paymentOption,
                        {
                          borderColor:
                            deliveryOption === "standard" ? "#22c55e" : theme.border,
                          backgroundColor:
                            deliveryOption === "standard"
                              ? "rgba(34,197,94,0.12)"
                              : theme.bg,
                        },
                      ]}
                      onPress={() => setDeliveryOption("standard")}
                      activeOpacity={0.9}
                    >
                      <Ionicons
                        name="timer-outline"
                        size={18}
                        color={deliveryOption === "standard" ? "#22c55e" : theme.textMuted}
                        style={{ marginRight: 8 }}
                      />
                      <View>
                        <Text
                          style={[
                            styles.paymentOptionText,
                            {
                              color: deliveryOption === "standard" ? "#22c55e" : theme.text,
                            },
                          ]}
                        >
                          Standard (3–5 days)
                        </Text>
                        <Text style={{ fontSize: 11, color: theme.textMuted }}>
                          Free shipping
                        </Text>
                      </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.paymentOption,
                        {
                          borderColor:
                            deliveryOption === "express" ? "#60a5fa" : theme.border,
                          backgroundColor:
                            deliveryOption === "express"
                              ? "rgba(96,165,250,0.12)"
                              : theme.bg,
                        },
                      ]}
                      onPress={() => setDeliveryOption("express")}
                      activeOpacity={0.9}
                    >
                      <Ionicons
                        name="flash-outline"
                        size={18}
                        color={deliveryOption === "express" ? "#60a5fa" : theme.textMuted}
                        style={{ marginRight: 8 }}
                      />
                      <View>
                        <Text
                          style={[
                            styles.paymentOptionText,
                            {
                              color: deliveryOption === "express" ? "#60a5fa" : theme.text,
                            },
                          ]}
                        >
                          Express (1–2 days)
                        </Text>
                        <Text style={{ fontSize: 11, color: theme.textMuted }}>
                          +€5.99
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* ORDER SUMMARY */}
                <View
                  style={[
                    styles.card,
                    { backgroundColor: theme.card, borderColor: theme.border },
                  ]}
                >
                  <Text style={[styles.cardTitle, { color: theme.text }]}>
                    Order summary
                  </Text>

                  {cartItems.map((item) => {
                    const price = item.variant?.price ?? item.product.basePrice;
                    const lineTotal = price * item.quantity;

                    return (
                      <View style={styles.summaryRow} key={item.key}>
                        <View style={{ flex: 1 }}>
                          <Text
                            style={[styles.itemName, { color: theme.text }]}
                            numberOfLines={1}
                          >
                            {item.product.name}
                          </Text>
                          <Text
                            style={[styles.itemMeta, { color: theme.textMuted }]}
                            numberOfLines={1}
                          >
                            {item.variant
                              ? `${item.variant.colorName || "Color"} · EU ${
                                  item.variant.size ?? "-"
                                }`
                              : `${item.product.brand || ""}`}
                          </Text>
                        </View>

                        <Text style={[styles.itemQty, { color: theme.textMuted }]}>
                          x{item.quantity}
                        </Text>

                        <Text style={[styles.itemPrice, { color: theme.text }]}>
                          €{lineTotal.toFixed(2)}
                        </Text>
                      </View>
                    );
                  })}

                  {/* PROMO */}
                  <View style={styles.promoRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.smallLabel, { color: theme.textMuted }]}>
                        Promo code
                      </Text>
                      <TextInput
                        placeholder="NIKE10"
                        placeholderTextColor={theme.textMuted}
                        value={promoCode}
                        onChangeText={setPromoCode}
                        editable={!promoApplied}
                        style={[
                          styles.input,
                          {
                            backgroundColor: theme.bg,
                            color: theme.text,
                            borderColor: theme.border,
                            marginTop: 4,
                          },
                        ]}
                        autoCapitalize="characters"
                        returnKeyType="done"
                      />
                    </View>

                    <TouchableOpacity
                      style={[
                        styles.promoBtn,
                        {
                          backgroundColor: promoApplied
                            ? "rgba(34,197,94,0.12)"
                            : "#22c55e",
                          borderColor: promoApplied ? "#22c55e" : "#16a34a66",
                        },
                      ]}
                      onPress={handleApplyPromo}
                      disabled={promoApplied}
                      activeOpacity={0.85}
                    >
                      <Text
                        style={[
                          styles.promoBtnText,
                          { color: promoApplied ? "#22c55e" : "#022c22" },
                        ]}
                      >
                        {promoApplied ? "Applied" : "Apply"}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* TOTALS */}
                  <View style={styles.separator} />

                  <View style={styles.summaryRow}>
                    <Text style={[styles.smallLabel, { color: theme.textMuted }]}>
                      Subtotal
                    </Text>
                    <Text style={[styles.smallValue, { color: theme.text }]}>
                      €{subtotal.toFixed(2)}
                    </Text>
                  </View>

                  {promoApplied && (
                    <View style={styles.summaryRow}>
                      <Text style={[styles.smallLabel, { color: theme.textMuted }]}>
                        Discount (NIKE10)
                      </Text>
                      <Text style={[styles.smallValue, { color: "#22c55e" }]}>
                        -€{discount.toFixed(2)}
                      </Text>
                    </View>
                  )}

                  <View style={styles.summaryRow}>
                    <Text style={[styles.smallLabel, { color: theme.textMuted }]}>
                      Shipping
                    </Text>
                    <Text style={[styles.smallValue, { color: theme.text }]}>
                      €{shippingCost.toFixed(2)}
                    </Text>
                  </View>

                  <View style={styles.summaryRow}>
                    <Text style={[styles.totalLabel, { color: theme.text }]}>
                      Total
                    </Text>
                    <Text style={[styles.totalValue, { color: theme.text }]}>
                      €{finalTotal.toFixed(2)}
                    </Text>
                  </View>
                </View>
              </ScrollView>

              {/* BOTTOM */}
              <View style={[styles.bottomWrapper, { bottom: 14 + insets.bottom }]}>
                {orderPlaced && !!statusMessage && (
                  <View style={styles.successBanner}>
                    <Ionicons
                      name={paymentMethod === "card" ? "checkmark-circle" : "information-circle"}
                      size={20}
                      color="#22c55e"
                      style={{ marginRight: 8 }}
                    />
                    <View>
                      <Text style={styles.successText}>{statusMessage}</Text>
                      {paymentMethod === "card" && (
                        <Text style={styles.successSub}>Thank you for your order!</Text>
                      )}
                    </View>
                  </View>
                )}

                <TouchableOpacity
                  style={[
                    styles.placeBtn,
                    {
                      backgroundColor: isPlacingOrder ? "#e5e7eb" : "#ffffff",
                      borderColor: theme.border,
                      opacity: isPlacingOrder ? 0.9 : 1,
                    },
                  ]}
                  activeOpacity={0.9}
                  onPress={handlePlaceOrder}
                  disabled={isPlacingOrder}
                >
                  {isPlacingOrder ? (
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <ActivityIndicator size="small" color="#000" />
                      <Text style={[styles.placeBtnText, { marginLeft: 8 }]}>
                        Placing order...
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.placeBtnText}>Place order</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </LinearGradient>
    </Screen>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 16 },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15,23,42,0.9)",
    borderWidth: 1,
    borderColor: "#16a34a66",
  },
  title: { fontSize: 22, fontWeight: "800", color: "#f9fafb" },
  subtitle: { fontSize: 12, color: "#9ca3af", marginTop: 2 },

  card: {
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardTitle: { fontSize: 16, fontWeight: "700" },
  cardText: { fontSize: 13, lineHeight: 20 },
  linkText: { fontSize: 12, fontWeight: "500" },
  rowCenter: { flexDirection: "row", alignItems: "center" },

  formGroup: { marginTop: 4 },
  inputLabel: { fontSize: 11, marginTop: 8, marginBottom: 4 },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 13,
  },

  saveRow: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  saveLabel: { fontSize: 12 },

  paymentOptionsRow: {
    flexDirection: "row",
    marginTop: 6,
    gap: 8,
  },
  paymentOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  paymentOptionText: { fontSize: 13, fontWeight: "600" },
  paymentHint: { fontSize: 11, marginTop: 8 },

  cardForm: { marginTop: 10 },
  cardRow: { flexDirection: "row", gap: 8, marginTop: 4 },
  cardHalf: { flex: 1 },

  summaryRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  itemName: { fontSize: 13, fontWeight: "600" },
  itemMeta: { fontSize: 11, marginTop: 2 },
  itemQty: { fontSize: 12, marginHorizontal: 8 },
  itemPrice: { fontSize: 13, fontWeight: "700", minWidth: 70, textAlign: "right" },

  separator: {
    height: 1,
    backgroundColor: "rgba(148,163,184,0.4)",
    marginTop: 10,
    marginBottom: 6,
  },
  smallLabel: { fontSize: 12 },
  smallValue: { fontSize: 13, fontWeight: "600" },
  totalLabel: { fontSize: 14, fontWeight: "700", marginTop: 4 },
  totalValue: { fontSize: 16, fontWeight: "800", marginTop: 4 },

  promoRow: { flexDirection: "row", alignItems: "flex-end", marginTop: 12, gap: 8 },
  promoBtn: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  promoBtnText: { fontSize: 13, fontWeight: "700", textTransform: "uppercase" },

  bottomWrapper: { position: "absolute", left: 16, right: 16 },

  successBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(34,197,94,0.12)",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#22c55e",
    marginBottom: 8,
  },
  successText: { color: "#16a34a", fontWeight: "700", fontSize: 14 },
  successSub: { color: "#16a34a", fontSize: 11 },

  placeBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  placeBtnText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },
});

export default CheckoutScreen;