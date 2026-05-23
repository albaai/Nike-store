// context/CartContext.js
import React, { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const addToCart = (product, selectedVariant, quantity = 1) => {
    setCartItems((prev) => {
      const key = product.id + "-" + selectedVariant?.id;
      const existing = prev.find((item) => item.key === key);

      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          key,
          product,
          variant: selectedVariant,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  };

  const isFavorite = (productId) =>
    favorites.some((p) => p.id === productId);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.variant?.price || item.product.price) * item.quantity,
    0
  );

  const value = useMemo(
    () => ({
      cartItems,
      favorites,
      addToCart,
      removeFromCart,
      toggleFavorite,
      isFavorite,
      totalPrice,
    }),
    [cartItems, favorites, totalPrice]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
