"use client";

import Link from "next/link";
import { useCart } from "../../../context/CartContext";
import { useRouter } from "next/navigation";

import { PRODUCTS } from '../../../data/products';

import { use } from "react";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const resolvedParams = use(params);
  const product = PRODUCTS[resolvedParams.id] || PRODUCTS["1"];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      details: product.details
    });
    alert("Added to cart!");
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
{/* Breadcrumbs */}
<nav className="mb-8 flex items-center space-x-2 text-on-surface-variant font-label-md text-label-md uppercase tracking-wider text-xs">
<Link className="hover:text-primary transition-colors" href="/">Home</Link>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<Link className="hover:text-primary transition-colors" href={product.categoryLink}>{product.category}</Link>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-primary font-semibold">{product.name}</span>
</nav>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/* Product Gallery (Left) */}
<div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
{/* Thumbnails (Desktop side, Mobile bottom via flex-col-reverse below) */}
<div className="hidden md:flex flex-col space-y-4 w-24 flex-shrink-0">
{product.thumbs.map((thumb: string, index: number) => (
  <button key={index} className={`w-full aspect-[3/4] border border-[#E8D5B7] p-1 bg-surface cursor-pointer transition-opacity ${index === 0 ? 'opacity-100 ring-1 ring-primary' : 'opacity-60 hover:opacity-100'}`}>
  <img alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" src={thumb}/>
  </button>
))}
</div>
{/* Main Image */}
<div className="w-full aspect-[3/4] md:aspect-auto md:h-[800px] border border-[#E8D5B7] bg-surface p-2 relative overflow-hidden">
<img alt="Main Product Image" className="w-full h-full object-cover textile-glow transition-transform duration-700 hover:scale-105 cursor-zoom-in" id="main-product-image" src={product.image}/>
{/* Mobile Thumbnails */}
<div className="md:hidden absolute bottom-4 left-0 w-full px-4">
<div className="flex space-x-3 overflow-x-auto hide-scrollbar pb-2">
{product.thumbs.map((thumb: string, index: number) => (
  <button key={index} className={`w-16 flex-shrink-0 aspect-[3/4] border border-[#E8D5B7] p-0.5 bg-surface ${index === 0 ? 'ring-1 ring-primary' : 'opacity-70'}`}>
  <img alt={`Mobile Thumb ${index + 1}`} className="w-full h-full object-cover" src={thumb}/>
  </button>
))}
</div>
</div>
</div>
</div>
{/* Product Details (Right) */}
<div className="lg:col-span-5 flex flex-col pt-4 lg:pt-0 lg:pl-8">
{/* Badge */}
<div className="mb-4">
<span className="inline-flex items-center px-3 py-1 bg-[#F5ECD7] text-[#6f4627] font-label-md text-label-md uppercase tracking-widest text-[11px] border border-[#E8D5B7]">
<span className="material-symbols-outlined text-[14px] mr-1" data-icon="eco">eco</span>
                        100% Pure Cotton
                    </span>
</div>
{/* Title */}
<h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
                    {product.name}
                </h1>
{/* Artisan Info */}
<div className="flex items-center mb-6 text-on-surface-variant font-accent-italic text-accent-italic text-sm">
<span>Crafted by Master Artisan Ramesh Weaver, Bagru Village</span>
</div>
{/* Price */}
<div className="mb-8 flex items-end space-x-4 border-b border-[#E8D5B7] pb-6">
<span className="font-display-lg text-display-lg text-[#6f4627]">₹{product.price.toLocaleString()}</span>
<span className="text-on-surface-variant line-through text-lg mb-2">{product.oldPrice}</span>
<span className="text-[#8B5E3C] font-label-md text-label-md uppercase mb-2 ml-auto">(Incl. of all taxes)</span>
</div>
{/* Description Snippet */}
<p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
                    {product.description}
                </p>
{/* Color Selection */}
<div className="mb-8">
<h3 className="font-label-md text-label-md text-primary uppercase tracking-wider mb-3">Dye Variation</h3>
<div className="flex space-x-3">
<button aria-label="Selected Color" className="w-10 h-10 rounded-full bg-[#2B3A5A] ring-2 ring-offset-2 ring-primary ring-offset-[#FAF7F2] relative">
<span className="absolute inset-0 flex items-center justify-center text-white">
<span className="material-symbols-outlined text-[18px]" data-icon="check">check</span>
</span>
</button>
</div>
<p className="mt-2 text-xs text-on-surface-variant italic">* Natural dyes may bleed slightly on first wash, a hallmark of authenticity.</p>
</div>
{/* Actions */}
<div className="flex flex-col sm:flex-row gap-4 mb-10 mt-4">
<button onClick={handleAddToCart} className="flex-1 py-4 bg-primary-container text-white font-label-md text-label-md uppercase tracking-wider hover:bg-[#7a5234] transition-colors rounded-sm flex justify-center items-center">
<span className="material-symbols-outlined mr-2" data-icon="shopping_cart">shopping_cart</span>
                        Add to Cart
                    </button>
<button onClick={handleBuyNow} className="flex-1 py-4 bg-on-background text-white font-label-md text-label-md uppercase tracking-wider hover:bg-black transition-colors rounded-sm flex justify-center items-center">
<span className="material-symbols-outlined mr-2" data-icon="bolt">bolt</span>
                        Buy Now
                    </button>
</div>
{/* Trust Badges */}
<div className="grid grid-cols-3 gap-4 border-t border-b border-[#E8D5B7] py-6 mb-10">
<div className="flex flex-col items-center text-center">
<span className="material-symbols-outlined text-[32px] text-primary mb-2 font-light" data-icon="handshake">handshake</span>
<span className="font-label-md text-label-md text-xs text-on-surface-variant">Direct from Artisans</span>
</div>
<div className="flex flex-col items-center text-center">
<span className="material-symbols-outlined text-[32px] text-primary mb-2 font-light" data-icon="recycling">recycling</span>
<span className="font-label-md text-label-md text-xs text-on-surface-variant">Eco-Friendly Dyes</span>
</div>
<div className="flex flex-col items-center text-center">
<span className="material-symbols-outlined text-[32px] text-primary mb-2 font-light" data-icon="local_shipping">local_shipping</span>
<span className="font-label-md text-label-md text-xs text-on-surface-variant">Ships in 48 Hours</span>
</div>
</div>
</div>
</div>
</main>
  );
}