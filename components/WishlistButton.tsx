"use client";

import React from "react";
import { useWishlist } from "../context/WishlistContext";

export default function WishlistButton({ productId }: { productId: string }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const active = isInWishlist(productId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
  };

  return (
    <button 
      onClick={handleClick}
      className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm"
    >
      <span className={`material-symbols-outlined text-[20px] transition-colors duration-300 ${active ? 'fill-current text-error' : ''}`} style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>
        favorite
      </span>
    </button>
  );
}
