"use client";

import Link from "next/link";
import { useWishlist } from "../../../context/WishlistContext";
import { useCart } from "../../../context/CartContext";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 min-h-[calc(100vh-100px)]">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex items-center space-x-2 text-on-surface-variant font-label-md text-xs uppercase tracking-wider">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="hover:text-primary transition-colors cursor-pointer">My Account</span>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-primary font-semibold">Wishlist</span>
      </nav>

      {/* Header */}
      <header className="mb-10 border-b border-outline-variant/30 pb-6">
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary mb-2">My Wishlist</h1>
        <p className="font-body-md text-on-surface-variant italic">A curated collection of your favorite hand-spun treasures.</p>
      </header>

      {wishlistItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant/30 mb-4">favorite_border</span>
          <h2 className="font-headline-md text-2xl text-primary mb-2">Your Wishlist is Empty</h2>
          <p className="font-body-md text-on-surface-variant mb-6">Discover beautiful hand-spun textiles and add them to your wishlist.</p>
          <Link href="/collections" className="bg-primary text-white font-label-md py-3 px-8 rounded hover:bg-secondary transition-colors">
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map(item => (
            <article key={item.id} className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-md">
              {/* Remove button */}
              <button 
                onClick={() => removeFromWishlist(item.id)}
                className="absolute top-2 right-2 z-10 text-error p-2 bg-white/70 rounded-full backdrop-blur-sm hover:scale-110 transition-transform"
              >
                <span className="material-symbols-outlined text-[20px] fill-current" data-icon="favorite">favorite</span>
              </button>
              
              <Link href={`/product/${item.id}`} className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2 block">
                <div className="w-full h-full border border-[#E8D5B7]/50 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover object-top mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
                </div>
              </Link>

              <div className="p-4 flex flex-col flex-grow">
                <span className="font-label-md text-[10px] text-[#8B5E3C] uppercase tracking-widest mb-1">{item.category}</span>
                <Link href={`/product/${item.id}`}>
                  <h3 className="font-headline-sm text-[#3E2723] text-sm leading-tight mb-3 group-hover:text-primary transition-colors">{item.name}</h3>
                </Link>
                <div className="mt-auto flex items-center justify-between pb-3">
                  <span className="font-headline-sm text-primary">₹{item.price.toLocaleString("en-IN")}</span>
                </div>
                <button 
                  onClick={() => addToCart({ ...item, quantity: 1, details: "Standard" })}
                  className="w-full bg-transparent border border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 text-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">shopping_cart</span> Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
