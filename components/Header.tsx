"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="bg-surface sticky top-0 z-50 flat no shadows bg-surface-container-low flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-4">
<div className="flex items-center gap-4">
<button className="md:hidden text-primary">
<span className="material-symbols-outlined" data-icon="menu">menu</span>
</button>
<Link href="/" className="font-display-lg text-display-lg text-primary">Khadi Vasthralayam</Link>
</div>
<nav className="hidden md:flex gap-8">
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections">Collections</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections">New Arrivals</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections">Best Sellers</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors duration-200 font-label-md text-label-md" href="/collections">Artisans</Link>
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
<Link href="/login" className="hover:text-primary transition-colors duration-200 opacity-80 hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined" data-icon="person">person</span>
</Link>
<button className="hover:text-primary transition-colors duration-200 opacity-80 hover:opacity-100 transition-opacity">
<span className="material-symbols-outlined" data-icon="favorite">favorite</span>
</button>
</div>
</header>
  );
}