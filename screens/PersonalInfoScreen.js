// screens/PersonalInfoScreen.js
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import Screen from "../components/Screen";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PROFILE_KEY = "user_profile";

const PersonalInfoScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    name: "Alba Idrizi",
    email: "alba@example.com",
    phone: "+389 xx xxx xxx",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const stored = await AsyncStorage.getItem(PROFILE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setForm((prev) => ({
            ...prev,
            ...parsed,
          }));
        }
      } catch (e) {
        console.log("Error loading profile:", e);
      }
    };
    loadProfile();
  }, []);

  const handleSave = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      Alert.alert("Missing info", "Name and email are required.");
      return;
    }

    try {
      await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(form));
      Alert.alert("Saved", "Your personal info has been updated.", [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (e) {
      console.log("Error saving profile:", e);
      Alert.alert("Error", "Could not save your info. Try again.");
    }
  };

  return (
    <Screen>
      <LinearGradient
        colors={["#000000", "#020617", "#064e3b"]}
        style={styles.gradient}
      >
        <View style={styles.container}>
          {/* HEADER */}
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-back" size={20} color="#e5e7eb" />
            </TouchableOpacity>

            <Text style={styles.title}>Personal info</Text>

            <View style={{ width: 32 }} />
          </View>

          <Text style={styles.subtitle}>
            Update your basic profile details used across the app.
          </Text>

          {/* FORM */}
          <View style={styles.card}>
            <Text style={styles.label}>Full name</Text>
            <TextInput
              value={form.name}
              onChangeText={(text) => setForm({ ...form, name: text })}
              placeholder="Your name"
              placeholderTextColor="#6b7280"
              style={styles.input}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              value={form.email}
              onChangeText={(text) => setForm({ ...form, email: text })}
              placeholder="you@example.com"
              placeholderTextColor="#6b7280"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Phone</Text>
            <TextInput
              value={form.phone}
              onChangeText={(text) => setForm({ ...form, phone: text })}
              placeholder="+389 ..."
              placeholderTextColor="#6b7280"
              style={styles.input}
              keyboardType="phone-pad"
            />
          </View>

          {/* SAVE BUTTON */}
          <TouchableOpacity
            style={styles.saveBtn}
            activeOpacity={0.9}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>Save changes</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </Screen>
  );
};

const styles = StyleSheet.create({
  gradient: { flex: 1 },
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
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#f9fafb",
  },
  subtitle: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 16,
  },

  card: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "rgba(15,23,42,0.98)",
    borderWidth: 1,
    borderColor: "#16a34a66",
  },
  label: {
    fontSize: 11,
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 6,
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1f2937",
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: "#f9fafb",
    backgroundColor: "#020617",
  },

  saveBtn: {
    marginTop: 18,
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#22c55e",
  },
  saveText: {
    color: "#022c22",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.9,
    fontSize: 13,
  },
});

export default PersonalInfoScreen;
