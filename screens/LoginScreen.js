// screens/LoginScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ACCOUNT_KEY = "USER_ACCOUNT";
const LOGGED_IN_KEY = "LOGGED_IN";

const LoginScreen = ({ navigation }) => {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [hasAccount, setHasAccount] = useState(false);

  useEffect(() => {
    const checkAccount = async () => {
      const stored = await AsyncStorage.getItem(ACCOUNT_KEY);
      setHasAccount(!!stored);
    };
    checkAccount();
  }, []);

  const handleAuth = async () => {
    if (mode === "signup") {
      if (!name.trim() || !email.trim() || !password.trim()) {
        Alert.alert("Missing info", "Please fill in all fields.");
        return;
      }

      const account = { name, email, password };
      await AsyncStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
      await AsyncStorage.setItem(LOGGED_IN_KEY, "true");

      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
      return;
    }

    // LOGIN mode
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing info", "Please enter email and password.");
      return;
    }

    const stored = await AsyncStorage.getItem(ACCOUNT_KEY);
    if (!stored) {
      Alert.alert("No account", "No account found. Please sign up first.", [
        {
          text: "Go to Sign up",
          onPress: () => setMode("signup"),
        },
        { text: "OK", style: "cancel" },
      ]);
      return;
    }

    const parsed = JSON.parse(stored);
    if (parsed.email === email.trim() && parsed.password === password) {
      await AsyncStorage.setItem(LOGGED_IN_KEY, "true");
      navigation.reset({
        index: 0,
        routes: [{ name: "MainTabs" }],
      });
    } else {
      Alert.alert("Error", "Email or password is incorrect.");
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "login" ? "signup" : "login"));
  };

  return (
    <ImageBackground
      source={{
        uri: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
      }}
      style={styles.bg}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.15)", "rgba(0,0,0,0.9)"]}
        style={styles.overlay}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* container që i mban titullin + kartën në mes */}
          <View style={styles.content}>
            {/* Top text */}
            <View style={styles.topBrand}>
              <Text style={styles.smallTag}>Sneaker Store Pro</Text>
              <Text style={styles.mainTitle}>
                {mode === "login" ? "Welcome back" : "Create account"}
              </Text>
              <Text style={styles.subtitle}>
                {mode === "login"
                  ? "Sign in to unlock your curated Nike collection."
                  : "Sign up to start building your rotation."}
              </Text>
            </View>

            {/* Card në mes */}
            <View style={styles.card}>
              {mode === "signup" && (
                <>
                  <Text style={styles.label}>Full name</Text>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Alba Idrizi"
                    placeholderTextColor="#6b7280"
                    style={styles.input}
                  />
                </>
              )}

              <Text style={styles.label}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor="#6b7280"
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#6b7280"
                secureTextEntry
                style={styles.input}
              />

              <TouchableOpacity
                style={styles.primaryBtn}
                activeOpacity={0.9}
                onPress={handleAuth}
              >
                <Text style={styles.primaryText}>
                  {mode === "login" ? "Sign in" : "Create account"}
                </Text>
                <Ionicons name="arrow-forward" size={18} color="#022c22" />
              </TouchableOpacity>

              <TouchableOpacity onPress={toggleMode} style={styles.switchRow}>
                <Text style={styles.switchText}>
                  {mode === "login"
                    ? "Don’t have an account? "
                    : "Already have an account? "}
                </Text>
                <Text style={styles.switchHighlight}>
                  {mode === "login" ? "Sign up" : "Sign in"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },

  // container për të centëruar brand + card
  content: {
    flex: 1,
    justifyContent: "center",
  },

  topBrand: {
    marginBottom: 24,
  },
  smallTag: {
    color: "#d1fae5",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  mainTitle: {
    marginTop: 8,
    color: "#f9fafb",
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 4,
    color: "#9ca3af",
    fontSize: 13,
  },

  card: {
    backgroundColor: "rgba(15,23,42,0.96)",
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: "#16a34a66",
  },

  label: {
    color: "#e5e7eb",
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    borderRadius: 999,
    backgroundColor: "#020617",
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: "#f9fafb",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#111827",
  },

  primaryBtn: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: "#22c55e",
    gap: 6,
  },
  primaryText: {
    color: "#022c22",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  switchRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  switchText: {
    color: "#9ca3af",
    fontSize: 12,
  },
  switchHighlight: {
    color: "#bbf7d0",
    fontSize: 12,
    fontWeight: "600",
  },
});

export default LoginScreen;
