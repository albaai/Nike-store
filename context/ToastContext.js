import React, { createContext, useContext, useState, useEffect } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useTheme } from "./ThemeContext";

const ToastContext = createContext();
export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const { theme } = useTheme();
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const slide = new Animated.Value(100);

  const showToast = (msg) => {
    setMessage(msg);
    setVisible(true);

    // slide IN
    Animated.timing(slide, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();

    // hide after 1.5s
    setTimeout(() => {
      Animated.timing(slide, {
        toValue: 100,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    }, 1500);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {visible && (
        <Animated.View
          style={[
            styles.toast,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              transform: [{ translateY: slide }],
            },
          ]}
        >
          <Text style={{ color: theme.text, fontWeight: "600" }}>
            {message}
          </Text>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 40,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    elevation: 4,
  },
});
