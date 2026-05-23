// context/ThemeContext.js
import React, { createContext, useContext, useState, useMemo } from "react";
import { StatusBar } from "react-native";

const ThemeContext = createContext();

const LIGHT = {
  mode: "light",
  bg: "#f5f5f5",
  card: "#ffffff",
  text: "#111111",
  textMuted: "#666666",
  primary: "#111111",
  accent: "#ff3b30",
  border: "#e5e5e5",
};

const DARK = {
  mode: "dark",
  bg: "#050509",
  card: "#111218",
  text: "#f9fafb",
  textMuted: "#9ca3af",
  primary: "#f9fafb",
  accent: "#ff3b30",
  border: "#27272f",
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true);

  const theme = isDark ? DARK : LIGHT;

  const toggleTheme = () => setIsDark((prev) => !prev);

  const value = useMemo(
    () => ({ theme, isDark, toggleTheme }),
    [theme, isDark]
  );

  return (
    <ThemeContext.Provider value={value}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.bg}
      />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
