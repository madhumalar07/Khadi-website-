import Link from "next/link";

export default function Page() {
  return (
    <main className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col lg:flex-row gap-gutter relative">
{/* Mobile Filter Toggle */}
<div className="lg:hidden flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
<span className="font-headline-md text-headline-md text-on-surface">124 Products</span>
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
<ul className="space-y-2"><li className=""><div className="flex flex-col gap-2"><label className="flex items-center gap-3 cursor-pointer group"><input className="form-checkbox h-4 w-4 text-primary bg-surface border-outline rounded" type="checkbox" /><span className="font-body-md text-body-md text-on-surface-variant font-semibold">Men's Wear</span></label><ul className="ml-7 space-y-1 mt-1"><li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Shirts</li><li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Dhotis</li><li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Kurtas</li></ul></div></li><li className=""><div className="flex flex-col gap-2 mt-4"><label className="flex items-center gap-3 cursor-pointer group"><input className="form-checkbox h-4 w-4 text-primary bg-surface border-outline rounded" type="checkbox" /><span className="font-body-md text-body-md text-on-surface-variant font-semibold">Women's Wear</span></label><ul className="ml-7 space-y-1 mt-1"><li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Sarees</li><li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Tops</li><li className="text-sm text-on-surface-variant hover:text-primary cursor-pointer">- Dresses</li></ul></div></li></ul>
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
{/* Thread Divider */}
<div className="relative py-2 flex items-center justify-center">
<div className="w-full border-t border-[#C49A6C]/40"></div>
<span className="material-symbols-outlined text-[#C49A6C] absolute bg-[#F5ECD7] px-2 text-sm">filter_vintage</span>
</div>
{/* Color Swatches */}
<div>
<h3 className="font-label-md text-label-md text-on-surface mb-3 uppercase tracking-wider text-xs">Colors</h3>
<div className="flex flex-wrap gap-2">
<button aria-label="Off White" className="w-6 h-6 rounded-full bg-[#fdf5e6] border border-outline-variant ring-2 ring-transparent hover:ring-[#C49A6C] transition-all"></button>
<button aria-label="Earthy Brown" className="w-6 h-6 rounded-full bg-[#8B5E3C] border border-outline-variant ring-2 ring-offset-1 ring-[#C49A6C] transition-all"></button>
<button aria-label="Burnt Orange" className="w-6 h-6 rounded-full bg-[#cc5500] border border-outline-variant ring-2 ring-transparent hover:ring-[#C49A6C] transition-all"></button>
<button aria-label="Forest Green" className="w-6 h-6 rounded-full bg-[#2E8B57] border border-outline-variant ring-2 ring-transparent hover:ring-[#C49A6C] transition-all"></button>
<button aria-label="Indigo" className="w-6 h-6 rounded-full bg-[#4682B4] border border-outline-variant ring-2 ring-transparent hover:ring-[#C49A6C] transition-all"></button>
<button aria-label="Charcoal" className="w-6 h-6 rounded-full bg-[#1a1a1a] border border-outline-variant ring-2 ring-transparent hover:ring-[#C49A6C] transition-all"></button>
</div>
</div>
</div>
</aside>
{/* Product Grid Area */}
<div className="flex-1">
<div className="hidden lg:flex justify-between items-center mb-6">
<p className="font-body-md text-body-md text-on-surface-variant">Showing 1-12 of 124 results</p>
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
  <Link href="/collections" className="px-6 py-2 rounded-full bg-primary text-white font-label-md text-label-md">All</Link>
  <Link href="/collections/mens" className="px-6 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container/20 transition-colors font-label-md text-label-md">Men's Collection</Link>
  <Link href="/collections/womens" className="px-6 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-primary-container/20 transition-colors font-label-md text-label-md">Women's Collection</Link>
</div><div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
{/* Product Card 1 */}
<Link href="/product/womens-saree" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] block">
<div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
<span className="bg-tertiary-container text-on-tertiary-container font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">New</span>
</div>
<button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
<div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
<div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
<img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A close-up studio shot of a traditional Indian cotton saree in warm earthy tones, draped elegantly. The fabric texture is highly visible, showing the fine handloom weave. Soft, natural lighting enhances the Wabi-sabi aesthetic against a minimal, cream-colored background, embodying a slow fashion identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiFVdTv2Ym6Jh745mS7GCpl3IOJJjURornP5wgONj6jPfcBvZThYaEbuPC8PjK9cxu8ZO8Iu2GRLRcukGsqeMR6oiYRy25JFEWKMIFF0GATiW0WysMW9iwNyB2NXXnKT1nWwP6qGw4wB4HiKrhKI0LHcua13aLsRc-dZFnVB3JtH9Jhj6zhYzaYQz-ULMGobX1ulRoqxJ7_-Wc-iAPPYtr9we_K0QLzvyUx100PdVdq0g3MGX8JU92p561zvhmMo9b0BJEd-ZkWdE" />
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
{/* Product Card 2 (Featured/Taller) */}
<Link href="/product/mens-shirt" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] sm:col-span-2 xl:col-span-1 xl:row-span-2 block">
<div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
<span className="bg-[#C49A6C] text-white font-label-md text-label-md text-[10px] px-2 py-1 rounded-sm uppercase tracking-wider">-15% Off</span>
</div>
<button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
<div className="relative aspect-square sm:aspect-auto sm:h-[400px] xl:h-[600px] overflow-hidden bg-surface-container-low p-2">
<div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
<img className="w-full h-full object-cover object-top mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A portrait shot of a model wearing a finely spun pure khadi cotton shirt in a natural, unbleached off-white color. The setting is minimal, perhaps outdoors in soft morning light, highlighting the rustic, breathable texture of the fabric. The image exudes an artisanal, grounded brand personality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp0hAYOn2cGay62Hni975H9ELVWYk9-T7tMzUdY_2FKEQ0JTZ2C600Tju0pC8B3jn_9OpRgwm1FyM4qiEW2FRWJxlX9AYyybOZ3sMjoTgxgPBYwqXPbTrvgwmaeKuFjQZ6idYONCjG8JZ3X85XdvnbpHB3RlmvArEt4VNEwHqAEltqMvIg9q8q6rxzDwSk2AiOY9uK5w1G-DJDZSXE6upMgikl5gzTMo4QQNRH5yIZwjZDU_v7scUf1U8kqz9tNgk6FcbdYFatYBI" />
</div>
</div>
<div className="p-5 flex flex-col flex-grow">
<div className="flex flex-wrap gap-1 mb-2">
<span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Pure Cotton</span>
<span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Everyday</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-background text-xl leading-tight mb-2 group-hover:text-primary transition-colors">Classic Unbleached Khadi Shirt</h3>
<p className="font-body-md text-body-md text-on-surface-variant text-sm mb-4">Breathable, lightweight, and perfect for the tropical climate. Features subtle natural variations in the weave.</p>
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
{/* Product Card 3 */}
<Link href="/product/womens-zari" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
<button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
<div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
<div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
<img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A detailed flat lay of a luxurious silk saree in a deep, rich indigo blue with golden zari borders. The fabric is arranged softly on a wooden table, emphasizing depth through low-contrast shadows and tonal layers. The aesthetic is tactile and deeply rooted in Indian craftsmanship." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjA449uoh1QNlvasSJn4OVQqDS6Gq1x7ZfGqml8WCkZV_tPxx9ZSqkDpb0EkiMX2_Ne-fFkkQHETuTvx9qZCWLWkYgtnjOrcMtC8v_ZAbFezNBiEL7nXfrFfJ3a48gMg__rUkImTIGkL3leImJvz8M-pjvFG2lXnCunEUxFS0uDAhVxxvw9iMP5Tczf9iXk_vTdmG13FedGb6HmRDV0Hb3pK2EcQSfPpkVbAjBQwXZsvXouPJ-UsWyJBoLWo_7tB13z3p4tELfC3o" />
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
{/* Product Card 4 */}
<Link href="/product/mens-dhoti" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
<button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
<div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
<div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
<img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A neatly folded traditional white cotton dhoti with a thin gold kasavu border. It rests on a textured surface that mimics unbleached cotton, displaying an editorial lookbook feel. The scene is minimal, using warm white light to convey a calm, pure, and grounded visual tone." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzN4rkmP7mUSCJwhhHdtkP91dQoBoNXxJJUED658KVPyAmDgSXhARHzhzvFul62pyT0OvzTQ-7-GeFy6TdDA90wgK4oxv5skE26RDb8zw7jnSZ5PZtuslHUQkHnAswpRB17VT5VVXyHvLlAb83lGCmm40v9Q_WGyZkrcmYdhODVxW0DJ62R0dTuDUWPEzmlj-BM0jEZvoFcxC-6qVMLomCkxCLYsDyRSlePf1ZndRuLcESpVou0AADeKNTN72Hc5y6pdNuoAKGy3w" />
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
{/* Product Card 5 */}
<Link href="/product/womens-bundle" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]">
<button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm">
<span className="material-symbols-outlined text-[20px]">favorite</span>
</button>
<div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2">
<div className="w-full h-full border border-[#E8D5B7]/50 shadow-[inset_0_0_10px_rgba(139,94,60,0.05)] relative">
<img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-in-out" data-alt="A stack of folded hand-spun cotton sarees in earthy muted tones like rust, olive, and mustard. The textures are raw and organic. The lighting is diffused, casting soft, warm shadows to create an ambient glow, reflecting an artisanal Wabi-sabi design style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2Bq8avL7Da1eQ1BVqAR31yOB49HcXuf7J_k7sz8Z9w4KakM1D67rGAC2GMlZ9G-FG8bXAcclXVUjNvc8FA8VgevHtLJ-u3GXH7YxjvpYWOFAs6WwwpoQj4nRI-VUOnj18SRSGQZ1anq9ISoWCANRUFrOvRmzfK2-_ERlMlZ1EOsq6VsCJYNEItdHVqBcRBqNfC052nDUVrGoYHC6uGGU9LRChcOn7snXdxAYNInMYLo8GnHx8lYjMcogDwzQiVxmILip9j7JD4dE" />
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
<Link href="/product/womens-top" className="group bg-[#FFFDF8] border border-[#E8D5B7] rounded flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)]"><button className="absolute top-2 right-2 z-10 text-on-surface-variant hover:text-error transition-colors p-2 bg-white/50 rounded-full backdrop-blur-sm"><span className="material-symbols-outlined text-[20px]">favorite</span></button><div className="relative aspect-[3/4] overflow-hidden bg-surface-container-low p-2"><div className="w-full h-full border border-[#E8D5B7]/50 relative"><img className="w-full h-full object-cover object-center mix-blend-multiply group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp0hAYOn2cGay62Hni975H9ELVWYk9-T7tMzUdY_2FKEQ0JTZ2C600Tju0pC8B3jn_9OpRgwm1FyM4qiEW2FRWJxlX9AYyybOZ3sMjoTgxgPBYwqXPbTrvgwmaeKuFjQZ6idYONCjG8JZ3X85XdvnbpHB3RlmvArEt4VNEwHqAEltqMvIg9q8q6rxzDwSk2AiOY9uK5w1G-DJDZSXE6upMgikl5gzTMo4QQNRH5yIZwjZDU_v7scUf1U8kqz9tNgk6FcbdYFatYBI" /></div></div><div className="p-4 flex flex-col flex-grow"><div className="flex flex-wrap gap-1 mb-2"><span className="bg-[#F5ECD7] text-secondary font-label-md text-label-md text-[11px] px-2 py-0.5 rounded-sm">Women's Tops</span></div><h3 className="font-headline-md text-headline-md text-on-background text-lg leading-tight mb-1">Hand-embroidered Khadi Top</h3><p className="font-body-md text-body-md text-on-surface-variant text-sm mb-3">Artisanal details on soft breathable cotton.</p><div className="mt-auto flex items-center justify-between pb-4"><span className="font-headline-md text-headline-md text-primary text-xl">₹1,850</span></div><button className="w-full bg-transparent border-[1.5px] border-[#8B5E3C] text-primary hover:bg-[#8B5E3C] hover:text-white font-label-md text-label-md py-2 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2"><span className="material-symbols-outlined text-[18px]">shopping_bag</span> Add to Cart</button></div></Link></div>
{/* Pagination (Thread style) */}
<div className="mt-12 flex justify-center items-center gap-4">
<button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:border-[#C49A6C] hover:text-[#C49A6C] transition-colors">
<span className="material-symbols-outlined">chevron_left</span>
</button>
<div className="flex items-center gap-2 font-label-md text-label-md">
<button className="w-8 h-8 flex items-center justify-center rounded-full bg-[#8B5E3C] text-white">1</button>
<button className="w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container">2</button>
<button className="w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container">3</button>
<span className="text-outline-variant">...</span>
<button className="w-8 h-8 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container">12</button>
</div>
<button className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:border-[#C49A6C] hover:text-[#C49A6C] transition-colors">
<span className="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</main>
  );
}