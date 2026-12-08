"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  compareAtPrice: number;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  capturedPhone: string;
  capturedLeadId: string | null;
  setCapturedLead: (phone: string, leadId?: string | null) => void;
  clearCapturedLead: () => void;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const STORAGE_KEY = "myomed_cart_v1";
const PHONE_KEY = "myomed_captured_phone_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [capturedPhone, setCapturedPhone] = useState("");
  const [capturedLeadId, setCapturedLeadId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedPhone = sessionStorage.getItem(PHONE_KEY);
      if (savedPhone) setCapturedPhone(savedPhone);
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const setCapturedLead = (phone: string, leadId?: string | null) => {
    setCapturedPhone(phone);
    if (leadId !== undefined) setCapturedLeadId(leadId);
    try {
      sessionStorage.setItem(PHONE_KEY, phone);
    } catch {
      // ignore storage errors
    }
  };

  const clearCapturedLead = () => {
    setCapturedPhone("");
    setCapturedLeadId(null);
    try {
      sessionStorage.removeItem(PHONE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const addItem = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { ...item, quantity }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setItems([]);

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shippingFee =
    subtotal === 0 ||
    siteConfig.freeShippingThreshold === 0 ||
    subtotal >= siteConfig.freeShippingThreshold
      ? 0
      : siteConfig.standardShippingFee;
  const total = subtotal + shippingFee;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        itemCount,
        subtotal,
        shippingFee,
        total,
        capturedPhone,
        capturedLeadId,
        setCapturedLead,
        clearCapturedLead,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
