import React, { createContext, useContext, useState, ReactNode } from "react";
import { Service } from "@/data/services";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  duration: number;
  quantity: number;
  type: "service" | "offer";
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem | Service) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalPrice: number;
  totalDuration: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: CartItem | Service) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev;
      return [...prev, { id: item.id, name: item.name, price: item.price, duration: item.duration, quantity: 1, type: (item as CartItem).type || "service" }];
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalDuration = items.reduce((sum, i) => sum + i.duration * i.quantity, 0);
  const itemCount = items.length;

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, totalPrice, totalDuration, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
