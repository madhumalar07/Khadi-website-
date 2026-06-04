"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS } from "../data/products";

export type WishlistItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

type WishlistContextType = {
  wishlistItems: WishlistItem[];
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("khadi_wishlist");
      if (stored) {
        setWishlistItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load wishlist from local storage", e);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when wishlist changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("khadi_wishlist", JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, isLoaded]);

  const addToWishlist = (id: string) => {
    setWishlistItems((prev) => {
      if (prev.some((i) => i.id === id)) return prev;
      const product = PRODUCTS[id];
      if (!product) return prev;
      
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category || "Collections"
      }];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlistItems((prev) => prev.filter((i) => i.id !== id));
  };

  const toggleWishlist = (id: string) => {
    setWishlistItems((prev) => {
      if (prev.some((i) => i.id === id)) {
        return prev.filter((i) => i.id !== id);
      }
      const product = PRODUCTS[id];
      if (!product) return prev;
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category || "Collections"
      }];
    });
  };

  const isInWishlist = (id: string) => {
    return wishlistItems.some((i) => i.id === id);
  };

  const clearWishlist = () => setWishlistItems([]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
