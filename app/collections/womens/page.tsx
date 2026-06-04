import Link from "next/link";
import WishlistButton from "../../../components/WishlistButton";
export default function Page() {
  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col lg:flex-row gap-gutter relative">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
        <span className="font-headline-md text-headline-md text-on-surface">4 Products</span>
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
                    <span className="font-body-md text-body-md text-on-surface-variant font-semibold">Women's Wear</span>
                  </label>
                  <ul className="ml-7 space-y-1 mt-1">
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Sarees</li>
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Tops</li>
                    <li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Dresses</li>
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
          <p className="font-body-md text-body-md text-on-surface-variant">Showing 1-4 of 4 results</p>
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
          <Link href="/collections/mens" className="px-6 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container/20 transition-colors font-label-md text-label-md">Men's Collection</Link>
          <Link href="/collections/womens" className="px-6 py-2 rounded-full bg-primary text-white font-label-md text-label-md">Women's Collection</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {/* Product Card 1 */}
          <Link href="/product/womens-saree" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] block">
            <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
              <span className="bg-tertiary-container text-on-tertiary-container font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">New</span>
            </div>
            <WishlistButton productId="womens-saree" />
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiFVdTv2Ym6Jh745mS7GCpl3IOJJjURornP5wgONj6jPfcBvZThYaEbuPC8PjK9cxu8ZO8Iu2GRLRcukGsqeMR6oiYRy25JFEWKMIFF0GATiW0WysMW9iwNyB2NXXnKT1nWwP6qGw4wB4HiKrhKI0LHcua13aLsRc-dZFnVB3JtH9Jhj6zhYzaYQz-ULMGobX1ulRoqxJ7_-Wc-iAPPYtr9we_K0QLzvyUx100PdVdq0g3MGX8JU92p561zvhmMo9b0BJEd-ZkWdE" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Hand-dyed</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Ochre Block Print Saree</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">Pure organic cotton with traditional bagru motifs.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹2,450</span>
              </div>
              <div className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> View Details
              </div>
            </div>
          </Link>

          {/* Product Card 3 */}
          <Link href="/product/womens-zari" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
            <WishlistButton productId="womens-stole" />
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjA449uoh1QNlvasSJn4OVQqDS6Gq1x7ZfGqml8WCkZV_tPxx9ZSqkDpb0EkiMX2_Ne-fFkkQHETuTvx9qZCWLWkYgtnjOrcMtC8v_ZAbFezNBiEL7nXfrFfJ3a48gMg__rUkImTIGkL3leImJvz8M-pjvFG2lXnCunEUxFS0uDAhVxxvw9iMP5Tczf9iXk_vTdmG13FedGb6HmRDV0Hb3pK2EcQSfPpkVbAjBQwXZsvXouPJ-UsWyJBoLWo_7tB13z3p4tELfC3o" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Silk</span>
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Festive</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Indigo Zari Border Silk Saree</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">Handwoven silk with intricate golden zari work.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹8,900</span>
              </div>
              <button className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> Add to Cart
              </button>
            </div>
          </Link>

          {/* Product Card 5 */}
          <Link href="/product/womens-bundle" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
            <WishlistButton productId="womens-kurta" />
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2Bq8avL7Da1eQ1BVqAR31yOB49HcXuf7J_k7sz8Z9w4KakM1D67rGAC2GMlZ9G-FG8bXAcclXVUjNvc8FA8VgevHtLJ-u3GXH7YxjvpYWOFAs6WwwpoQj4nRI-VUOnj18SRSGQZ1anq9ISoWCANRUFrOvRmzfK2-_ERlMlZ1EOsq6VsCJYNEItdHVqBcRBqNfC052nDUVrGoYHC6uGGU9LRChcOn7snXdxAYNInMYLo8GnHx8lYjMcogDwzQiVxmILip9j7JD4dE" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Set of 3</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1 group-hover:text-primary transition-colors">Earthy Tones Cotton Saree Bundle</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3 line-clamp-2">A curated collection of our softest everyday wear khadi sarees.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹4,200</span>
              </div>
              <button className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">shopping_bag</span> Add to Cart
              </button>
            </div>
          </Link>

          {/* Product Card 6 */}
          <Link href="/product/womens-top" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
            <WishlistButton productId="womens-top" />
            <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
              <div className="w-full h-full border border-[#E8D5B7]/50 relative">
                <img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp0hAYOn2cGay62Hni975H9ELVWYk9-T7tMzUdY_2FKEQ0JTZ2C600Tju0pC8B3jn_9OpRgwm1FyM4qiEW2FRWJxlX9AYyybOZ3sMjoTgxgPBYwqXPbTrvgwmaeKuFjQZ6idYONCjG8JZ3X85XdvnbpHB3RlmvArEt4VNEwHqAEltqMvIg9q8q6rxzDwSk2AiOY9uK5w1G-DJDZSXE6upMgikl5gzTMo4QQNRH5yIZwjZDU_v7scUf1U8kqz9tNgk6FcbdYFatYBI" />
              </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex flex-wrap gap-1 mb-2">
                <span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Women's Tops</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1">Hand-embroidered Khadi Top</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3">Artisanal details on soft breathable cotton.</p>
              <div className="mt-auto flex items-center justify-between pb-4">
                <span className="font-headline-md text-headline-md text-primary text-xl">₹1,850</span>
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