"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function Page() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, itemCount } = useCart();
  
  const discount = itemCount > 0 ? 723 : 0;
  const shipping = "Free";
  const grandTotal = cartTotal > 0 ? cartTotal - discount : 0;

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap flex flex-col lg:flex-row gap-gutter">
{/* Cart Items Column */}
<div className="w-full lg:w-2/3 flex flex-col gap-unit">
<h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">Your Cart</h1>

{cartItems.length === 0 ? (
  <div className="text-center py-12 bg-[#FFFDF8] border border-[#E8D5B7] rounded">
    <p className="text-on-surface-variant font-body-lg mb-4">Your cart is empty.</p>
    <Link href="/collections" className="inline-block bg-primary-container text-white px-6 py-3 rounded font-label-md uppercase tracking-wider hover:bg-[#7a5234] transition-colors">
      Browse Collections
    </Link>
  </div>
) : (
  cartItems.map((item) => (
    <div key={item.id} className="bg-[#FFFDF8] border border-[#E8D5B7] rounded flex p-4 gap-4 items-start md:items-center relative mb-4">
    <div className="w-24 h-24 bg-surface-container-highest shrink-0 relative overflow-hidden rounded">
    <img alt={item.name} className="w-full h-full object-cover" src={item.image}/>
    <div className="absolute inset-0 shadow-[inset_0_0_10px_rgba(139,94,60,0.1)] pointer-events-none"></div>
    </div>
    <div className="flex-grow flex flex-col md:flex-row md:justify-between w-full">
    <div className="mb-2 md:mb-0">
    <h3 className="font-headline-md text-headline-md text-on-surface">{item.name}</h3>
    <p className="font-label-md text-label-md text-on-surface-variant mt-1">{item.details}</p>
    <p className="font-body-md text-body-md text-primary mt-2">₹{item.price.toLocaleString()}</p>
    </div>
    <div className="flex items-center gap-4 md:flex-col md:items-end md:justify-between h-full">
    <div className="flex items-center border-b-2 border-[#C49A6C] bg-[#F5ECD7] rounded-t w-max">
    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 text-primary hover:bg-surface-container-high transition-colors"><span className="material-symbols-outlined text-sm">remove</span></button>
    <span className="px-3 font-body-md text-body-md">{item.quantity}</span>
    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 text-primary hover:bg-surface-container-high transition-colors"><span className="material-symbols-outlined text-sm">add</span></button>
    </div>
    <button onClick={() => removeFromCart(item.id)} className="text-error hover:text-on-error-container font-label-md text-label-md flex items-center gap-1 transition-colors mt-auto md:mt-4">
    <span className="material-symbols-outlined text-sm">delete</span> Remove
    </button>
    </div>
    </div>
    </div>
  ))
)}

{/* Thread Divider */}
<div className="flex items-center justify-center my-6 opacity-60">
<div className="h-px bg-[#E8D5B7] w-full"></div>
<span className="material-symbols-outlined mx-2 text-[#8B5E3C]" data-icon="all_inclusive" style={{ fontVariationSettings: "\'wght\' 200" }}>all_inclusive</span>
<div className="h-px bg-[#E8D5B7] w-full"></div>
</div>
{/* Coupons Section */}
<div className="bg-[#FFFDF8] border border-[#E8D5B7] rounded p-6">
<h4 className="font-headline-md text-headline-md text-on-surface mb-4">Apply Coupon</h4>
<div className="flex flex-col sm:flex-row gap-4">
<input className="flex-grow bg-[#F5ECD7] border-0 border-b-2 border-[#C49A6C] focus:ring-0 focus:border-primary px-4 py-2 font-body-md text-body-md text-on-surface placeholder-on-surface-variant/50 rounded-t" placeholder="Enter code here" type="text"/>
<button className="bg-primary-container text-on-primary border border-transparent hover:bg-primary transition-colors px-6 py-2 rounded font-label-md text-label-md uppercase tracking-wider">Apply</button>
</div>
<div className="mt-4 flex items-center gap-2">
<span className="bg-[#8B5E3C]/10 text-[#8B5E3C] font-label-md text-label-md px-3 py-1 rounded flex items-center gap-1 border border-[#8B5E3C]/20">
<span className="material-symbols-outlined text-sm">check_circle</span>
                         FESTIVAL10 Applied
                     </span>
</div>
</div>
</div>
{/* Order Summary Column */}
<div className="w-full lg:w-1/3">
<div className="bg-[#F5ECD7] border border-[#E8D5B7] rounded p-6 sticky top-[100px] shadow-[0_4px_20px_rgba(139,94,60,0.05)]">
<h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 border-b border-[#C49A6C] pb-2">Order Summary</h2>
<div className="flex justify-between items-center mb-4 font-body-md text-body-md text-on-surface">
<span>Subtotal ({itemCount} items)</span>
<span>₹{cartTotal.toLocaleString()}</span>
</div>
<div className="flex justify-between items-center mb-4 font-body-md text-body-md text-on-surface">
<span>Shipping</span>
<span>{shipping}</span>
</div>
<div className="flex justify-between items-center mb-6 font-body-md text-body-md text-[color:#4caf50]">
<span>Discount (FESTIVAL10)</span>
<span>-₹{discount}</span>
</div>
<div className="border-t border-[#C49A6C] pt-4 mb-8 flex justify-between items-end">
<span className="font-headline-md text-headline-md text-primary">Grand Total</span>
<span className="font-display-lg text-display-lg text-primary">₹{grandTotal.toLocaleString()}</span>
</div>
<Link href="/checkout" className="w-full bg-primary-container text-on-primary py-4 rounded font-label-md text-label-md uppercase tracking-widest hover:bg-primary transition-colors shadow-sm flex items-center justify-center gap-2 group">
                    Proceed to Checkout
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</Link>
<p className="font-accent-italic text-accent-italic text-center mt-4 text-on-surface-variant/70 text-sm">
                    Taxes calculated at checkout. Secure payment.
                </p>
</div>
</div>
</main>
  );
}