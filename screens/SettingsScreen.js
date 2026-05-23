// screens/SettingsScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
} from "react-native";
import Screen from "../components/Screen";
import { useTheme } from "../context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const SettingsScreen = ({ navigation }) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);

  const openAccountSettings = () => {
    // hap ekranin ku ndryshon emrin/email/telefonin
    navigation.navigate("PersonalInfo");
  };

  const openAbout = () => {
    Alert.alert(
      "Sneaker Store Pro",
      "Demo Nike shop app built with React Native.\n\nVersion 1.0.0"
    );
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
            <Text style={styles.title}>Settings</Text>
            <View style={styles.iconCircle}>
              <Ionicons name="settings-outline" size={18} color="#bbf7d0" />
            </View>
          </View>

          {/* DARK MODE */}
          <View
            style={[
              styles.row,
              {
                backgroundColor: "rgba(15,23,42,0.95)",
                borderColor: "#16a34a66",
              },
            ]}
          >
            <View style={styles.rowLeft}>
              <Ionicons name="moon-outline" size={20} color="#22c55e" />
              <Text style={styles.label}>Dark mode</Text>
            </View>
            <Switch value={isDark} onValueChange={toggleTheme} />
          </View>

          {/* Notifications */}
          <View
            style={[
              styles.row,
              {
                backgroundColor: "rgba(15,23,42,0.95)",
                borderColor: "#16a34a66",
              },
            ]}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color="#22c55e"
              />
              <Text style={styles.label}>Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={() => setNotifications(!notifications)}
            />
          </View>

          {/* ACCOUNT – TANI FUNKSIONON */}
          <TouchableOpacity
            style={[
              styles.row,
              {
                backgroundColor: "rgba(15,23,42,0.95)",
                borderColor: "#16a34a66",
              },
            ]}
            activeOpacity={0.85}
            onPress={openAccountSettings}
          >
            <View style={styles.rowLeft}>
              <Ionicons name="person-outline" size={20} color="#22c55e" />
              <Text style={styles.label}>Account settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>

          {/* ABOUT APP */}
          <TouchableOpacity
            style={[
              styles.row,
              {
                backgroundColor: "rgba(15,23,42,0.95)",
                borderColor: "#16a34a66",
              },
            ]}
            activeOpacity={0.85}
            onPress={openAbout}
          >
            <View style={styles.rowLeft}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color="#22c55e"
              />
            <Text style={styles.label}>About this app</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>

          {/* VERSION */}
          <Text style={styles.versionTxt}>Sneaker Store Pro • v1.0.0</Text>
        </View>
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
    padding: 16,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#f9fafb",
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#16a34a66",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(6,95,70,0.8)",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#f9fafb",
  },

  versionTxt: {
    marginTop: 20,
    textAlign: "center",
    color: "#9ca3af",
    fontSize: 12,
  },
});

export default SettingsScreen;
