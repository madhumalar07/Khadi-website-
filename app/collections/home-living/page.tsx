export default function Page() {
  return (
    <main className="lg:ml-64 min-h-screen">
{/* Hero Section */}
<section className="px-margin-mobile md:px-margin-desktop pt-12 pb-8">
<div className="max-w-container-max mx-auto">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
<div className="max-w-2xl">
<nav className="flex gap-2 text-label-md text-outline mb-4">
<span>Home</span> / <span className="text-primary">Home &amp; Living</span>
</nav>
<h1 className="font-display-lg text-display-lg text-primary mb-4">Home &amp; Living</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">Handwoven comfort for your sanctuary. Discover our collection of pure cotton bedsheets, cushions, and towels.</p>
</div>
<div className="flex items-center gap-4 border-b border-outline-variant pb-2">
<span className="font-label-md text-label-md">Sort by:</span>
<select className="bg-transparent border-none font-label-md text-primary focus:ring-0 cursor-pointer">
<option>Newest Arrivals</option>
<option>Price: Low to High</option>
<option>Price: High to Low</option>
<option>Popularity</option>
</select>
</div>
</div>
<div className="flex flex-col lg:flex-row gap-gutter">
{/* Filters Sidebar */}
<aside className="w-full lg:w-64 flex-shrink-0">
<div className="space-y-8 sticky top-28">
<div>
<h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-4">Categories</h3>
<ul className="space-y-3">
<li className="flex items-center gap-2 group cursor-pointer">
<div className="w-4 h-4 border border-outline-variant rounded-sm group-hover:border-primary transition-colors"></div>
<span className="font-body-md text-body-md">Bedsheets</span>
</li>
<li className="flex items-center gap-2 group cursor-pointer">
<div className="w-4 h-4 border border-primary bg-primary-container rounded-sm flex items-center justify-center">
<span className="material-symbols-outlined text-[12px] text-white">check</span>
</div>
<span className="font-body-md text-body-md font-bold text-primary">Cushion Covers</span>
</li>
<li className="flex items-center gap-2 group cursor-pointer">
<div className="w-4 h-4 border border-outline-variant rounded-sm group-hover:border-primary transition-colors"></div>
<span className="font-body-md text-body-md">Towels</span>
</li>
<li className="flex items-center gap-2 group cursor-pointer">
<div className="w-4 h-4 border border-outline-variant rounded-sm group-hover:border-primary transition-colors"></div>
<span className="font-body-md text-body-md">Throws</span>
</li>
</ul>
</div>
<div className="thread-divider !my-4"></div>
<div>
<h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-4">Material</h3>
<div className="flex flex-wrap gap-2">
<span className="px-3 py-1 bg-secondary-fixed-dim text-on-secondary-fixed font-label-md text-label-md rounded-full cursor-pointer hover:bg-secondary-fixed transition-colors">Pure Cotton</span>
<span className="px-3 py-1 bg-surface-container text-on-surface-variant font-label-md text-label-md rounded-full cursor-pointer hover:bg-surface-container-high transition-colors">Organic Linen</span>
<span className="px-3 py-1 bg-surface-container text-on-surface-variant font-label-md text-label-md rounded-full cursor-pointer hover:bg-surface-container-high transition-colors">Khadi Silk</span>
</div>
</div>
<div className="thread-divider !my-4"></div>
<div>
<h3 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-4">Price Range</h3>
<input className="w-full accent-primary bg-outline-variant h-1 rounded-lg appearance-none cursor-pointer" type="range"/>
<div className="flex justify-between mt-2 font-label-md text-label-md text-outline">
<span>₹500</span>
<span>₹5,000+</span>
</div>
</div>
</div>
</aside>
{/* Product Grid */}
<div className="flex-grow">
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
{/* Product 1 */}
<div className="group">
<div className="aspect-[4/5] bg-[#FFFDF8] border border-[#E8D5B7] rounded-lg overflow-hidden relative linen-texture">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A luxurious high-resolution close-up of a hand-spun cream-colored khadi cotton bedsheet set neatly folded on a rustic wooden bench. The lighting is soft and natural, coming from a side window, highlighting the organic texture and slight imperfections of the weave. The overall aesthetic is calm, artisanal, and grounded in Indian heritage textiles." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxPJZ6m_XG18k7or0VpsjTm_5orafmEt2Fl1tU_QA3cxnc7oQ7qcjc4Rgy6Q7WAFGnFv239AgxsJWBhCzrrHKftyXS-r__FBwA8lQueuB7lG-iy038Azsm1WKaVMJXTY81jWCrSMateZbzMEGAFRU1QI0IlPxAQ8uvNTeXrBl96hSlfTpIf9FtLi6VQF2fhXSIC5SRXAZYZbPwj127LeJksLlUgf17LeQby-JaX3Q7TL1UsT7fK7DDKB8YV6Id32EijtPyl6M24ec"/>
<button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
<span className="material-symbols-outlined">favorite</span>
</button>
<div className="absolute bottom-4 left-4">
<span className="bg-secondary-container text-on-secondary-container px-3 py-1 text-[10px] font-bold uppercase tracking-tighter rounded-sm">Hand-spun</span>
</div>
</div>
<div className="mt-4 space-y-1">
<h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">Hand-spun Cotton Bedsheet Set</h3>
<p className="font-label-md text-label-md text-outline">Natural/Cream, Queen Size</p>
<p className="font-headline-md text-headline-md text-primary mt-2">₹2,450</p>
</div>
</div>
{/* Product 2 */}
<div className="group">
<div className="aspect-[4/5] bg-[#FFFDF8] border border-[#E8D5B7] rounded-lg overflow-hidden relative linen-texture">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Two beautiful indigo blue block-print cushion covers featuring traditional Indian dabu patterns arranged on a light-colored jute rug. The blue is deep and vibrant, contrasted against the warm beige of the base fabric. The atmosphere is cozy and artisanal, shot with a shallow depth of field to emphasize the intricate printed details." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfhSmaGX8cCvDFqAjaSGq-i5laZNdJT3kc0SKfB2bW0WOJ-cdcoj8aI85yxf_c7VI6NbhmODhRQwIlVdmXRxkEBGEbMDroPX3FCgce6pvFu9cjNQwRvkO3lRnPHPV5yvTCCd5-oudkKBPkZZcJIi6J1uR90fXGT2KUTRVPXly0MJ9-NjujbQlrd2Fhix6PtyDJVgVqdOcAD6ixbw28Zs3uQslhVUs-7Fgf4M52AmOERO2G-bK5T5DZRazpMlbJJwTBox6YPXqGVd8"/>
<button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
<span className="material-symbols-outlined">favorite</span>
</button>
</div>
<div className="mt-4 space-y-1">
<h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">Indigo Block-print Cushion Cover</h3>
<p className="font-label-md text-label-md text-outline">Set of 2</p>
<p className="font-headline-md text-headline-md text-primary mt-2">₹850</p>
</div>
</div>
{/* Product 3 */}
<div className="group">
<div className="aspect-[4/5] bg-[#FFFDF8] border border-[#E8D5B7] rounded-lg overflow-hidden relative linen-texture">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A stack of four waffle-weave handloom towels in a warm mustard yellow color, draped over a minimal bamboo ladder in a bright, airy bathroom setting. The honeycomb texture of the waffle weave is clearly visible, conveying high absorbency and soft tactile quality. The palette is dominated by earthy yellow and warm whites." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYSwDpBaXGt5ZsyX7hCQAnuP3MBOic5o1Ncmj9xgNy9M6mtDCKkaIFj-3o6YZ-su5cLMWYb0rQQ85Lmo5IXyUOdlObRpophr8kKDZ4JComSiK6yTpva1GqMiE0SVNdwtxGr46snJbatQxv-7of2SWNjKWrHoJR3C3F41hc3sP0l-WbGVRz4iK9afIVe1nELMxTyiomC48rE9AMly2LZkfgLYYOAUhr2clvC5k_Z6W-U29Btr8w43IVlLiTzkow_2Ut88F4yjBvayE"/>
<button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
<span className="material-symbols-outlined">favorite</span>
</button>
</div>
<div className="mt-4 space-y-1">
<h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">Waffle Weave Handloom Towel</h3>
<p className="font-label-md text-label-md text-outline">Set of 4, Mustard Yellow</p>
<p className="font-headline-md text-headline-md text-primary mt-2">₹1,200</p>
</div>
</div>
{/* Product 4 */}
<div className="group">
<div className="aspect-[4/5] bg-[#FFFDF8] border border-[#E8D5B7] rounded-lg overflow-hidden relative linen-texture">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A textured khadi throw blanket in a rich earthy brown tone draped over the arm of a mid-century modern wooden armchair. The fabric shows a heavy, tactile weave with visible hand-spun irregularities. The room is filled with warm, golden-hour sunlight that creates soft shadows, emphasizing the blanket's depth and artisanal soul." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBY0dvji9mndprrW7FzxMZfrhgM6ChZKfcdfye5RrgaHI7YPYCUCB6q4VSYgmV6ONoXKPH8lkdO9PRA7NFitE2E8FAlYZ2b8I5ynpnGvoy9BoW5W1CrvcF3Xs3x2LbM9SO1MJGypnTsa2raaFRaBAYJNkB1YDvQSGLEryygSYw6whyNvBaqBKbEl0kKmCVMwaT7Wdl-Nr15LJEWHrDzkM0XkzBE6nJ4P1-9Cd7APZ_OQIwfDI3yQrTISsGSCqGNy_6vMUrksQS42c"/>
<button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
<span className="material-symbols-outlined">favorite</span>
</button>
</div>
<div className="mt-4 space-y-1">
<h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">Textured Khadi Throw</h3>
<p className="font-label-md text-label-md text-outline">Earthy Brown</p>
<p className="font-headline-md text-headline-md text-primary mt-2">₹1,800</p>
</div>
</div>
{/* Product 5 */}
<div className="group">
<div className="aspect-[4/5] bg-[#FFFDF8] border border-[#E8D5B7] rounded-lg overflow-hidden relative linen-texture">
<img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="An elegant white khadi bolster cover with intricate gold thread embroidery in floral motifs, resting on a white bed. The embroidery is delicate and reflects a soft sheen. The image has a high-key, bright aesthetic with an focus on the traditional Indian craftsmanship and luxury slow fashion appeal." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiBhVJUpLWjSfEjZ9pHMef4Dq5WS-v6QqMIofcaeNiy6WAkG75aRV03XRG2hIFSiYTk--42mDat2CaeJm3CHT8Yddbx9PFrcPBwUkO-AgaVuyOLK5vhBMWOgqodhfLEg77g69MbNNmhIzD5nXjv2-Wnfr_kyuNs0JZ-qpX-0N11I4_btEQBYksU1kFKoVuLByCys8jpr0RXQuvyQQeapZdDNYRoBO81LRuUEMfYm7QwB_CAOuay22Z46A3My8iqNy_FmVgEtT1eKc"/>
<button className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all">
<span className="material-symbols-outlined">favorite</span>
</button>
</div>
<div className="mt-4 space-y-1">
<h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">Embroidered Bolster Cover</h3>
<p className="font-label-md text-label-md text-outline">White/Gold</p>
<p className="font-headline-md text-headline-md text-primary mt-2">₹950</p>
</div>
</div>
{/* Featured Teaser Card */}
<div className="aspect-[4/5] rounded-lg p-8 flex flex-col justify-between bg-primary-container text-white relative overflow-hidden group">
<div className="absolute inset-0 opacity-10 pointer-events-none">
<svg className="w-full h-full" viewBox="0 0 100 100">
<pattern height="20" id="charkha" patternUnits="userSpaceOnUse" width="20" x="0" y="0">
<circle cx="10" cy="10" fill="white" r="2"></circle>
</pattern>
<rect fill="url(#charkha)" height="100%" width="100%"></rect>
</svg>
</div>
<div className="relative z-10">
<h2 className="font-display-lg text-headline-lg mb-4">The Artisan's Touch</h2>
<p className="font-body-md text-body-md opacity-90 leading-relaxed">Each piece in our Home &amp; Living collection takes 4-6 weeks to weave, passing through the hands of master weavers in remote Indian villages.</p>
</div>
<a className="relative z-10 flex items-center gap-2 font-label-md text-label-md group/btn transition-all" href="#">
                                    MEET OUR WEAVERS
                                    <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">trending_flat</span>
</a>
</div>
</div>
{/* Pagination */}
<div className="mt-16 flex items-center justify-center gap-4">
<button className="w-10 h-10 border border-outline-variant flex items-center justify-center rounded-sm text-outline hover:border-primary hover:text-primary transition-colors">
<span className="material-symbols-outlined">chevron_left</span>
</button>
<span className="font-label-md text-label-md px-4 py-2 bg-primary text-white">1</span>
<span className="font-label-md text-label-md px-4 py-2 hover:bg-surface-container transition-colors cursor-pointer">2</span>
<span className="font-label-md text-label-md px-4 py-2 hover:bg-surface-container transition-colors cursor-pointer">3</span>
<button className="w-10 h-10 border border-outline-variant flex items-center justify-center rounded-sm text-outline hover:border-primary hover:text-primary transition-colors">
<span className="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
</section>
{/* Newsletter Section */}
<section className="bg-surface-container-low py-section-gap px-margin-mobile md:px-margin-desktop">
<div className="max-w-3xl mx-auto text-center">
<span className="material-symbols-outlined text-primary text-4xl mb-4">pen_magic</span>
<h2 className="font-display-lg text-headline-lg text-primary mb-4">Join our Slow Living Community</h2>
<p className="font-body-md text-body-md text-on-surface-variant mb-8">Receive stories about artisan heritage and early access to our limited-edition textile releases.</p>
<form className="flex flex-col sm:flex-row gap-4">
<input className="flex-grow bg-surface border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-body-md transition-colors" placeholder="Your email address" type="email"/>
<button className="bg-primary text-white px-8 py-3 font-label-md text-label-md rounded-sm hover:opacity-90 transition-opacity">SUBSCRIBE</button>
</form>
</div>
</section>
</main>
  );
}