import Link from "next/link";
import WishlistButton from "../../../components/WishlistButton";
export default function Page() {
  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col lg:flex-row gap-gutter relative">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
        <span className="font-headline-md text-headline-md text-on-surface">2 Products</span>
        <button className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded border border-outline-variant text-primary font-label-md text-label-md">
          <span className="material-symbols-outlined">tune</span>
          Filter &amp; Sort
        </button>
      </div>

      {/* Filter Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto pr-4 custom-scrollbar">
        <div className="bg-[#F5ECD7] rounded-lg border border-[#E8D5B7] p-6 space-y-8">
          <div className="flex justify-between items-center pb-2 border-b border-[#C49A6C]/30">
            <h2 className="font-headline-md text-headline-md text-primary">Filters</h2>
            <button className="font-label-md text-label-md text-secondary hover:underline">Clear All</button>
          </div>
          {/* Category Filter */}
          <div>
            <h3 className="font-label-md text-label-md text-on-surface mb-3 uppercase tracking-wider text-xs">Categories</h3>
            <ul className="space-y-2">
              <li className="">
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="form-checkbox h-4 w-4 text-primary bg-surface border-outline rounded" type="checkbox" defaultChecked />
                    <span className="font-body-md text-body-md text-on-surface-variant font-semibold">Men's Wear</span>
                  </label>
                  <ul className="ml-7 space-y-1 mt-1">
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Shirts</li>
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Dhotis</li>
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Kurtas</li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
          {/* Thread Divider */}
          <div className="relative py-2 flex items-center justify-center">
            <div className="w-full border-t border-[#C49A6C]/40"></div>
            <span className="material-symbols-outlined text-[#C49A6C] absolute bg-[#F5ECD7] px-2 text-sm">filter_vintage</span>
          </div>
          {/* Price Slider */}
          <div>
            <h3 className="font-label-md text-label-md text-on-surface mb-4 uppercase tracking-wider text-xs">Price Range</h3>
            <input className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-[#C49A6C]" max="100" min="0" type="range" defaultValue="75" />
            <div className="flex justify-between mt-2 font-body-md text-body-md text-on-surface-variant text-sm">
              <span className="">₹500</span>
              <span className="">₹15,000+</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Product Grid Area */}
      <div className="flex-1">
        <div className="hidden lg:flex justify-between items-center mb-6">
          <p className="font-body-md text-body-md text-on-surface-variant">Showing 1-2 of 2 results</p>
          <div className="flex items-center gap-2">
            <span className="font-label-md text-label-md text-on-surface-variant">Sort by:</span>
            <select className="bg-surface border-b-2 border-transparent hover:border-[#C49A6C] focus:border-[#C49A6C] focus:ring-0 text-primary font-body-md text-body-md py-1 pr-8 outline-none cursor-pointer bg-transparent">
              <option>Recommended</option>
              <option>Newest Arrivals</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Bento-style Asymmetric Grid */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-outline-variant/30 pb-4">
          <Link href="/collections" className="px-6 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container/20 transition-colors font-label-md text-label-md">All</Link>
          <Link href="/collections/mens" className="px-6 py-2 rounded-full bg-primary text-white font-label-md text-label-md">Men's Collection</Link>
          <Link href="/collections/womens" className="px-6 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container/20 transition-colors font-label-md text-label-md">Women's Collection</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Product Card (Shirt) */}
          <Link href="/product/mens-shirt" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] sm:col-span-2 xl:col-span-1 xl:row-span-2 block">
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              <span className="bg-[#C49A6C] text-white font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">-15% Off</span>
            </div>
            <WishlistButton productId="mens-shirt" />
            <div className="relative aspect-square sm:aspect-auto sm:h-[400px] xl:h-[600px] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-top mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp0hAYOn2cGay62Hni975H9ELVWYk9-T7tMzUdY_2FKEQ0JTZ2C600Tju0pC8B3jn_9OpRgwm1FyM4qiEW2FRWJxlX9AYyybOZ3sMjoTgxgPBYwqXPbTrvgwmaeKuFjQZ6idYONCjG8JZ3X85XdvnbpHB3RlmvArEt4VNEwHqAEltqMvIg9q8q6rxzDwSk2AiOY9uK5w1G-DJDZSXE6upMgikl5gzTMo4QQNRH5yIZwjZDU_v7scUf1U8kqz9tNgk6FcbdYFatYBI" />
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Pure Cotton</span>
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Everyday</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-xl leading-tight mb-2 group-hover:text-primary transition-colors">Classic Unbleached Khadi Shirt</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4">Breathable, lightweight, and perfect for the tropical climate.</p>
              <div className="mt-auto flex items-center justify-between pb-5">
                <div className="flex items-center gap-2">
                  <span className="font-headline-md text-headline-md text-primary text-2xl">₹1,250</span>
                  <span className="font-body-md text-body-md text-outline line-through text-sm">₹1,470</span>
                </div>
              </div>
              <div className="w-full bg-[#8B5E3C] text-white hover:bg-primary border-[1.5px] border-[#8B5E3C] font-label-md text-label-md py-3 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> View Details
              </div>
            </div>
          </Link>

          {/* Product Card (Dhoti) */}
          <Link href="/product/mens-dhoti" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
            <WishlistButton productId="mens-dhoti" />
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzN4rkmP7mUSCJwhhHdtkP91dQoBoNXxJJUED658KVPyAmDgSXhARHzhzvFul62pyT0OvzTQ-7-GeFy6TdDA90wgK4oxv5skE26RDb8zw7jnSZ5PZtuslHUQkHnAswpRB17VT5VVXyHvLlAb83lGCmm40v9Q_WGyZkrcmYdhODVxW0DJ62R0dTuDUWPEzmlj-BM0jEZvoFcxC-6qVMLomCkxCLYsDyRSlePf1ZndRuLcESpVou0AADeKNTN72Hc5y6pdNuoAKGy3w" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Menswear</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Premium Kasavu Dhoti</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">Traditional 4-meter dhoti with golden border detail.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹950</span>
              </div>
              <button className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> Add to Cart
              </button>
            </div>
          </Link>
        </div>

      </div>
    </main>
  );
}