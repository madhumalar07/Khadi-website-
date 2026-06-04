"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Header() {
  const { itemCount } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <header className="bg-surface sticky top-0 z-50 flat no shadows bg-surface-container-low flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-4">
<div className="flex items-center gap-4">
<button className="md:hidden text-primary">
<span className="material-symbols-outlined" data-icon="menu">menu</span>
</button>
<Link href="/shop" className="font-display-lg text-display-lg text-primary">Khadi Vasthralayam</Link>
</div>
<nav className="hidden md:flex gap-8">
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections">Collections</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections/home-living">Home & Living</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections/new-arrivals">New Arrivals</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections/best-sellers">Best Sellers</Link>
</nav>
<div className="flex items-center gap-4 text-primary">
<Link href="/cart" className="relative hover:text-primary transition-colors duration-200 opacity-80 hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
{itemCount > 0 && (
  <span className="absolute -top-2 -right-2 bg-error text-on-error text-[10px] font-bold px-1.5 py-0.5 rounded-full">
    {itemCount}
  </span>
)}
</Link>
<Link href="/account/transactions" className="hover:text-primary transition-colors duration-200 opacity-80 hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined" data-icon="person">person</span>
</Link>
<Link href="/admin" className="hover:text-primary transition-colors duration-200 opacity-80 hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined" data-icon="admin_panel_settings">admin_panel_settings</span>
</Link>
<Link href="/account/wishlist" className="relative hover:text-primary transition-colors duration-200 opacity-80 hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined" data-icon="favorite">favorite</span>
{wishlistItems.length > 0 && (
  <span className="absolute -top-2 -right-2 bg-error text-on-error text-[10px] font-bold px-1.5 py-0.5 rounded-full">
    {wishlistItems.length}
  </span>
)}
</Link>
</div>
</header>
  );
}