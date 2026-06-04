import Link from "next/link";

export default function Page() {
  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col lg:flex-row gap-gutter relative">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
        <span className="font-headline-md text-headline-md text-on-surface">3 Products</span>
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
              <li>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input className="form-checkbox h-4 w-4 text-primary bg-surface border-outline rounded" type="checkbox" />
                    <span className="font-body-md text-body-md text-on-surface-variant font-semibold">New Arrivals</span>
                  </label>
                  <ul className="ml-7 space-y-1 mt-1">
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Sarees</li>
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Shirts</li>
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Towels</li>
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
          <p className="font-body-md text-body-md text-on-surface-variant">Showing 1-3 of 3 results</p>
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
          <Link href="/collections/new-arrivals" className="px-6 py-2 rounded-full bg-primary text-white font-label-md text-label-md">New Arrivals</Link>
          <Link href="/collections/best-sellers" className="px-6 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container/20 transition-colors font-label-md text-label-md">Best Sellers</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {/* Product Card 1: Saree */}
          <Link href="/product/new-saree" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] block">
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              <span className="bg-tertiary-container text-on-tertiary-container font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">New</span>
            </div>
            <button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </button>
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="/images/new_arrival_saree_1780594386687.png" alt="New Arrival Saree" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Silk</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Geometric Woven Silk Saree</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">Modern geometric patterns on premium handwoven silk.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹6,450</span>
              </div>
              <div className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> View Details
              </div>
            </div>
          </Link>

          {/* Product Card 2: Shirt */}
          <Link href="/product/new-shirt" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] block">
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              <span className="bg-tertiary-container text-on-tertiary-container font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">New</span>
            </div>
            <button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </button>
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="/images/new_arrival_shirt_1780594401949.png" alt="New Arrival Shirt" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Cotton</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Indigo Khadi Cotton Shirt</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">Deep indigo blue with subtle white artisanal stitching.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹1,850</span>
              </div>
              <div className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> View Details
              </div>
            </div>
          </Link>

          {/* Product Card 3: Towel */}
          <Link href="/product/new-towel" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] block">
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              <span className="bg-tertiary-container text-on-tertiary-container font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">New</span>
            </div>
            <button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </button>
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="/images/new_arrival_towel_1780594419455.png" alt="New Arrival Towel" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Home & Living</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Waffle Texture Towel Set</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">Handcrafted organic cotton towels in earthy sage green.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹950</span>
              </div>
              <div className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> View Details
              </div>
            </div>
          </Link>

        </div>
      </div>
    </main>
  );
}