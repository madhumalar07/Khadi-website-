"use client";

import Link from "next/link";
import { useCart } from "../../context/CartContext";

export default function Page() {
  const { cartItems, cartTotal } = useCart();
  const grandTotal = cartTotal;

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
<div className="flex flex-col lg:flex-row gap-gutter">
{/* Main Checkout Area */}
<div className="w-full lg:w-2/3 flex flex-col gap-10">
{/* Progress Bar */}
<div className="flex items-center justify-between relative mb-4">
<div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-outline-variant -z-10"></div>
<div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-0.5 bg-primary-container -z-10"></div>
<div className="flex flex-col items-center gap-2">
<div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-md text-label-md">
<span className="material-symbols-outlined text-sm">check</span>
</div>
<span className="font-label-md text-label-md text-primary-container">Address</span>
</div>
<div className="flex flex-col items-center gap-2">
<div className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-md text-label-md">2</div>
<span className="font-label-md text-label-md text-primary-container">Payment</span>
</div>
<div className="flex flex-col items-center gap-2">
<div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant flex items-center justify-center font-label-md text-label-md">3</div>
<span className="font-label-md text-label-md text-on-surface-variant">Confirmation</span>
</div>
</div>
{/* Payment Section */}
<section className="bg-surface rounded-xl border border-outline-variant p-6 md:p-8 shadow-sm">
<h2 className="font-headline-md text-headline-md text-primary mb-6">Payment Method</h2>
<div className="space-y-4">
{/* UPI Option */}
<label className="block cursor-pointer">
<div className="flex items-center p-4 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors">
<input className="w-4 h-4 text-primary-container focus:ring-primary-container border-outline-variant mr-4" name="payment" type="radio"/>
<div className="flex-1">
<span className="font-label-md text-label-md text-on-background block">UPI (GPay, PhonePe, Paytm)</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant">qr_code_scanner</span>
</div>
</label>
{/* Netbanking Option */}
<label className="block cursor-pointer">
<div className="flex items-center p-4 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors">
<input className="w-4 h-4 text-primary-container focus:ring-primary-container border-outline-variant mr-4" name="payment" type="radio"/>
<div className="flex-1">
<span className="font-label-md text-label-md text-on-background block">Netbanking</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant">account_balance</span>
</div>
</label>
{/* Credit/Debit Card Option (Active) */}
<label className="block cursor-pointer relative">
<div className="p-4 border-2 border-primary-container rounded-lg bg-surface-container-low">
<div className="flex items-center mb-4">
<input defaultChecked className="w-4 h-4 text-primary-container focus:ring-primary-container border-outline-variant mr-4" name="payment" type="radio"/>
<div className="flex-1">
<span className="font-label-md text-label-md text-on-background block font-bold">Credit / Debit Card</span>
</div>
<span className="material-symbols-outlined text-primary-container">credit_card</span>
</div>
<div className="pl-8">
{/* Card Preview */}
<div className="w-full max-w-sm h-48 rounded-xl bg-gradient-to-br from-[#8B5E3C] to-[#5f401a] text-white p-6 mb-6 shadow-md relative overflow-hidden flex flex-col justify-between">
<div className="absolute -right-10 -top-10 w-40 h-40 rounded-full border-4 border-white/10"></div>
<div className="absolute -right-4 top-10 w-24 h-24 rounded-full border-2 border-white/10"></div>
<div className="flex justify-between items-start relative z-10">
<span className="material-symbols-outlined opacity-80" style={{ fontVariationSettings: "\'FILL\' 1" }}>contactless</span>
<div className="font-accent-italic text-accent-italic opacity-90">Bank Name</div>
</div>
<div className="relative z-10">
<div className="font-body-lg text-body-lg tracking-widest mb-2 opacity-90">**** **** **** 1234</div>
<div className="flex justify-between text-sm opacity-80">
<span>Card Holder</span>
<span>MM/YY</span>
</div>
</div>
</div>
{/* Input Fields */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="col-span-1 md:col-span-2">
<label className="font-label-md text-label-md text-on-surface-variant block mb-1">Card Number</label>
<input className="w-full bg-[#F5ECD7] border-0 border-b-2 border-[#C49A6C] focus:ring-0 focus:border-primary-container px-4 py-3 font-body-md text-body-md rounded-t-sm" placeholder="0000 0000 0000 0000" type="text"/>
</div>
<div>
<label className="font-label-md text-label-md text-on-surface-variant block mb-1">Expiry Date</label>
<input className="w-full bg-[#F5ECD7] border-0 border-b-2 border-[#C49A6C] focus:ring-0 focus:border-primary-container px-4 py-3 font-body-md text-body-md rounded-t-sm" placeholder="MM/YY" type="text"/>
</div>
<div>
<label className="font-label-md text-label-md text-on-surface-variant block mb-1">CVV</label>
<input className="w-full bg-[#F5ECD7] border-0 border-b-2 border-[#C49A6C] focus:ring-0 focus:border-primary-container px-4 py-3 font-body-md text-body-md rounded-t-sm" placeholder="***" type="password"/>
</div>
<div className="col-span-1 md:col-span-2 mt-2">
<label className="flex items-center cursor-pointer">
<input className="w-4 h-4 text-primary-container rounded border-outline-variant focus:ring-primary-container mr-2" type="checkbox"/>
<span className="font-body-md text-body-md text-on-surface-variant">Save this card securely for future purchases</span>
</label>
</div>
</div>
</div>
</div>
</label>
</div>
</section>
{/* Action Area */}
<div className="flex justify-between items-center mt-4">
<Link href="/cart" className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-sm">arrow_back</span>
                        Return to Cart
                    </Link>
<button onClick={() => alert("Order placed successfully!")} className="bg-primary-container hover:bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md text-label-md transition-colors shadow-sm flex items-center gap-2">
<span className="material-symbols-outlined text-sm">lock</span>
                        Pay ₹{grandTotal.toLocaleString()}
                    </button>
</div>
</div>
{/* Sidebar / Order Summary */}
<div className="w-full lg:w-1/3">
<div className="bg-[#FFFDF8] border border-[#E8D5B7] rounded-xl p-6 sticky top-24">
<h3 className="font-headline-md text-headline-md text-primary mb-6">Order Summary</h3>
<div className="space-y-4 mb-6">
{cartItems.length === 0 ? (
  <p className="text-on-surface-variant">Your cart is empty.</p>
) : (
  cartItems.map((item) => (
    <div key={item.id} className="flex gap-4">
    <div className="w-20 h-24 bg-surface-container-high rounded border border-outline-variant overflow-hidden shrink-0">
    <img alt={item.name} className="w-full h-full object-cover sepia-[.3]" src={item.image}/>
    </div>
    <div className="flex flex-col justify-between flex-1 py-1">
    <div>
    <h4 className="font-label-md text-label-md text-on-background">{item.name}</h4>
    <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1">{item.details}</p>
    </div>
    <div className="flex justify-between items-end">
    <span className="font-body-md text-body-md text-on-surface-variant text-sm">Qty: {item.quantity}</span>
    <span className="font-label-md text-label-md text-primary">₹{(item.price * item.quantity).toLocaleString()}</span>
    </div>
    </div>
    </div>
  ))
)}
</div>
<div className="thread-divider"></div>
<div className="space-y-3 mb-6">
<div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
<span>Subtotal</span>
<span>₹{cartTotal.toLocaleString()}</span>
</div>
<div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
<span>Shipping</span>
<span className="text-primary-container">Free</span>
</div>
<div className="flex justify-between font-body-md text-body-md text-on-surface-variant">
<span>Taxes</span>
<span>Included</span>
</div>
</div>
<div className="border-t border-[#E8D5B7] pt-4">
<div className="flex justify-between items-center mb-6">
<span className="font-headline-md text-headline-md text-on-background">Total</span>
<span className="font-headline-md text-headline-md text-primary">₹{grandTotal.toLocaleString()}</span>
</div>
<div className="flex items-start gap-2 bg-[#F5ECD7] p-3 rounded text-sm font-body-md text-body-md text-on-surface-variant">
<span className="material-symbols-outlined text-primary-container text-base">local_shipping</span>
<p>Estimated delivery by <span className="font-bold">Oct 24 - Oct 28</span></p>
</div>
</div>
</div>
</div>
</div>
</main>
  );
}