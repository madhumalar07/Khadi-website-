import Link from "next/link";

export default function Page() {
  return (
    <main>
{/* Hero Banner */}
<section className="relative w-full h-[819px] min-h-[600px] flex items-center justify-center overflow-hidden bg-[#4a3219]">
<div className="absolute inset-0 texture-overlay z-10 pointer-events-none"></div>
<img className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" data-alt="A cinematic, wide-angle shot of traditional Indian handloom fabric being woven on a wooden loom. The scene is illuminated by warm, soft natural light streaming from a side window, highlighting the intricate textures of the unbleached cotton threads and rich earthy brown tones. The mood is authentic, artisanal, and timeless, capturing the essence of slow fashion and heritage craftsmanship. The overall aesthetic perfectly matches the brand's wabi-sabi, tactile design system." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMW977CEW-LL1cwER9DfGawQwX6dOIhFiZ0sIxHa7TeGyKaZtYiA-wNOvE18q6R-MRJFvWwbLlMri-zZhjj6iSbqZ3rRJFJbubvPR6bu9V1NGN-f4SafUWu3CZCtc5T1H0qZPXSWfDIe1IOc5DmNsGcI6XxRL8vxpKJfsmKUfFxswSoE0hKHVkdBPar61S0ltaXc5s3_ohRUnytKAQj9E89ToFpGFVsI_U40WHOShQx8g1VdoingqZbnkq1zsyOr_eU1Cw0jjzBGQ"/>
<div className="absolute inset-x-0 top-0 h-4 bg-[url('data:image/svg+xml,%3Csvg width=%2240%22 height=%2216%22 viewBox=%220 0 40 16%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M20 0L40 16H0L20 0z%22 fill=%22%238b5e3c%22 fill-opacity=%220.4%22/%3E%3C/svg%3E')] z-20"></div>
<div className="relative z-30 text-center px-4 max-w-3xl mx-auto flex flex-col items-center">
<h1 className="font-display-lg text-display-lg md:text-[64px] text-white mb-6 drop-shadow-lg leading-tight">Woven with Heritage. Crafted with Soul.</h1>
<p className="font-accent-italic text-accent-italic text-[#F5ECD7] mb-10 md:text-xl drop-shadow-md">Discover the timeless elegance of pure handspun textiles.</p>
<Link href="/collections" className="bg-[#8B5E3C] text-white px-8 py-4 rounded-DEFAULT font-label-md text-label-md hover:bg-[#6f4627] transition-colors duration-300 shadow-sm flex items-center gap-2">
                    Explore Collections
                    <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</Link>
</div>
<div className="absolute inset-x-0 bottom-0 h-4 bg-[url('data:image/svg+xml,%3Csvg width=%2240%22 height=%2216%22 viewBox=%220 0 40 16%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M20 16L0 0h40L20 16z%22 fill=%22%238b5e3c%22 fill-opacity=%220.4%22/%3E%3C/svg%3E')] z-20"></div>
</section>
{/* Category Grid */}
<section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div className="flex items-center justify-center mb-12 gap-4">
<div className="h-px bg-[#E8D5B7] w-16 md:w-32"></div>
<h2 className="font-headline-lg text-headline-lg text-primary text-center">Shop by Category</h2>
<div className="h-px bg-[#E8D5B7] w-16 md:w-32"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
{/* Sarees */}
<Link className="group block relative bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT overflow-hidden hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] transition-all duration-300" href="/collections">
<div className="aspect-[3/4] overflow-hidden relative">
<div className="absolute inset-0 bg-[#8B5E3C] opacity-0 group-hover:opacity-10 transition-opacity z-10"></div>
<img className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]" data-alt="A beautifully draped traditional Indian Saree in rich, earthy terracotta and indigo hues, hanging gracefully against a textured cream wall. Soft, natural light highlights the intricate handloom weaves and subtle borders. The setting is warm, minimal, and wabi-sabi inspired, conveying high-quality artisanal craftsmanship within a slow-fashion aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMIgOkzR6FCOeRAuvF0rggVI6Za-5O4g5WLM8yslTsiocD4gAtGY73WdhcU0qYgpjmWKEgtFOwnTZanikdm3-M63kcx6UhXMDNIubDpbUTdO8b0Rg47BZLswFrdn7io04VL5TUxy4gqdBVE3MQZZNzavkSYZciX3SlPXtpmN8IsisEly9FppRJ-Ic4MTMC2U9hzOb0v2p73NHozfIEPRpZdKeJK8_AgVIrA40t8TK24UHFtJLnChHNxQgMDwZXRYB6hbtd2_FQqBk"/>
</div>
<div className="p-4 text-center border-t border-[#E8D5B7] bg-[#F5ECD7]">
<h3 className="font-headline-md text-headline-md text-on-surface">Sarees</h3>
<p className="font-accent-italic text-accent-italic text-primary-container text-sm mt-1">Pure Cotton &amp; Silk</p>
</div>
</Link>
{/* Kurtas */}
<Link className="group block relative bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT overflow-hidden hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] transition-all duration-300" href="/collections">
<div className="aspect-[3/4] overflow-hidden relative">
<div className="absolute inset-0 bg-[#8B5E3C] opacity-0 group-hover:opacity-10 transition-opacity z-10"></div>
<img className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]" data-alt="A close-up of a high-quality, hand-stitched Kurta made of textured unbleached khadi cotton. The garment features subtle wooden buttons and delicate threadwork. It is laid flat on a rustic wooden table illuminated by soft, diffused daylight. The earthy tones and wabi-sabi minimalism emphasize the grounded, sustainable nature of the brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFmkpAJBg-UFtAcu6DhgWysb1Q8Q9X4fUEMai9AczsZcnPffbx2s9uYMFHCqiS_GaZKmyd9o47RQnQcyseOalAjB211RCqorQpZR0a5Ojboy9WMxL2KkaYlaFuNqN7NMraHLghhYGwabwObKny_0ePopEO7az4Kk8WYlSp-C3zrEDHcY8oq10hpJQVYw_PaktvNmkgU89IV5sa_Nqoi7ZE_-AC-MBLUAqYAz8LlQWIIdFbSz0tTx_-qYWcKehj1B_GCwzVSsWb26o"/>
</div>
<div className="p-4 text-center border-t border-[#E8D5B7] bg-[#F5ECD7]">
<h3 className="font-headline-md text-headline-md text-on-surface">Kurtas</h3>
<p className="font-accent-italic text-accent-italic text-primary-container text-sm mt-1">Everyday Comfort</p>
</div>
</Link>
{/* Fabrics */}
<Link className="group block relative bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT overflow-hidden hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] transition-all duration-300" href="/collections">
<div className="aspect-[3/4] overflow-hidden relative">
<div className="absolute inset-0 bg-[#8B5E3C] opacity-0 group-hover:opacity-10 transition-opacity z-10"></div>
<img className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]" data-alt="Stacks of neatly folded hand-dyed fabrics in a muted palette of indigo, madder red, and turmeric yellow. The textiles sit on a wooden surface, showcasing their organic textures and block-printed motifs. The lighting is soft and cinematic, creating a warm, artisanal mood that aligns perfectly with a high-end, tactile design system." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJvcAq_ieP0Q-ngsvcOoSFU4rv8hC_fn0-gU856Y4r77GXO6htUcK_fH5Bu43mc6KxkZAgoxlSmpUe8D7z3E0y_uGb6TyHBD4B-ZvF4SQ3wIZKz-2LoQlXfRzcYyi2p1_-G-Ke0kDA1C4djFrGHEG26O9-DhcT7_yUP1tJZcbPr0PG5ADskV9nAkO6CfNhTVSPM6hStp7tGe9f_T6qAT2BxMBeMEruciFkQ2fXBaFaAhuoMrmfACFd_L9a_UrF44q4qhYHrDaWQGs"/>
</div>
<div className="p-4 text-center border-t border-[#E8D5B7] bg-[#F5ECD7]">
<h3 className="font-headline-md text-headline-md text-on-surface">Fabrics</h3>
<p className="font-accent-italic text-accent-italic text-primary-container text-sm mt-1">By the Meter</p>
</div>
</Link>
{/* Stoles & Dupattas */}
<Link className="group block relative bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT overflow-hidden hover:shadow-[0_8px_24px_rgba(139,94,60,0.08)] transition-all duration-300" href="/collections">
<div className="aspect-[3/4] overflow-hidden relative">
<div className="absolute inset-0 bg-[#8B5E3C] opacity-0 group-hover:opacity-10 transition-opacity z-10"></div>
<img className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]" data-alt="A delicate, semi-transparent handwoven cotton stole blowing gently in a soft breeze against a minimal, warm white background. The fabric features intricate jamdani motifs in subtle contrasting threads. The image captures a sense of lightness, slow fashion, and heritage craftsmanship in a clean, editorial composition." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLM3oDiQq5r-TEpkQdywPN2iMo1nkRGAvr3-YJK7RhU8HbvnlmbvuBnsmIfb15A_qXKDl9MxotIPYKhTNJTYq88xqK5Ke0kaRFLGrphYfyxffriBiA2fv2D9b-pZzS76c6g7rafguXPBZY5U6xjP8jfqdVrHoLXJYMDOmSwRT9mz5LbQqPey8skdRA1sUeGytVmRHaC4Gfc6wUq8SVNVgs7aL1c6mzJHdau2B5aQeb0DjAyAe_0kYfMTtfHyLwPXdba11k4adbYeY"/>
</div>
<div className="p-4 text-center border-t border-[#E8D5B7] bg-[#F5ECD7]">
<h3 className="font-headline-md text-headline-md text-on-surface">Stoles</h3>
<p className="font-accent-italic text-accent-italic text-primary-container text-sm mt-1">Handwoven Accents</p>
</div>
</Link>
</div>
</section>
{/* New Arrivals (Horizontal Scroll) */}
<section className="py-section-gap bg-[#EDE0CC] border-y border-[#E8D5B7]">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div className="flex items-center justify-between mb-8">
<h2 className="font-headline-lg text-headline-lg text-primary">New Arrivals</h2>
<Link className="text-primary-container hover:text-primary font-label-md text-label-md flex items-center gap-1 transition-colors" href="/collections">
                        View All
                        <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</Link>
</div>
<div className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar snap-x snap-mandatory">
{/* Product Card 1 */}
<div className="flex-none w-72 md:w-80 snap-start bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT p-4 hover:shadow-[0_4px_12px_rgba(139,94,60,0.05)] transition-shadow">
<div className="aspect-[4/5] mb-4 overflow-hidden rounded-sm relative">
<span className="absolute top-2 left-2 bg-[#F5ECD7] text-primary-container px-2 py-1 text-xs font-label-md rounded-sm z-10">New</span>
<img className="w-full h-full object-cover" data-alt="A close-up of a beautifully textured indigo dyed handloom fabric draped softly. The deep blue tones contrast with subtle white block-printed patterns. The lighting is soft and moody, highlighting the tactile quality of the cotton weave, perfectly suited for an artisanal, slow-fashion aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjFL2CtWpSoCA2KuMlnIeZErit_z8TkQ-l-wCabZ9PhhH9-SheW3qZ_liT0-r9qfaskRyCpuqERBbyIFkOURUJmoGEOvmdxBpUPN738MQRFym7qYagaKANTZuagDbzI7v8CSXJsPq5uNzHtVbZbN4ONzxCVIhZj-YrH6r8cLid160T4VAdfUP0kYCJ2ijkTJEXLnQ8qVM4I-had0bI0au1fbVaefHdl04BlMQ0EYQOzqxW597KRW8i_BPvHuBYQ1KftTcAcWQTu_o"/>
</div>
<h4 className="font-body-lg text-body-lg text-on-surface mb-1 truncate">Indigo Block Print Saree</h4>
<p className="font-accent-italic text-accent-italic text-on-surface-variant text-sm mb-3">Organic Cotton</p>
<div className="flex justify-between items-center border-t border-dashed border-[#C49A6C] pt-3">
<span className="font-label-md text-label-md text-primary">₹3,499</span>
<button className="text-primary-container hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
{/* Product Card 2 */}
<div className="flex-none w-72 md:w-80 snap-start bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT p-4 hover:shadow-[0_4px_12px_rgba(139,94,60,0.05)] transition-shadow">
<div className="aspect-[4/5] mb-4 overflow-hidden rounded-sm relative">
<img className="w-full h-full object-cover" data-alt="A folded stack of earthy, madder-red and turmeric-yellow handloom kurtas resting on a wooden stool. The image captures the natural, slightly imperfect texture of khadi fabric under warm, inviting natural light. The aesthetic is minimal, grounded, and celebrates traditional Indian craftsmanship." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6dc0LQdXvY1fKEooomcn7zBEDK0FWzdeiFLA-Ku1NlpAiAc2FiMgAHLCDaPyxNrOzzPkd2NRU5CDSmo5spwVPWPRGw_zTDSYSdnIjEq6GL0YXiJwF3610OIs2AqWjBlD1FLv5vnZJom87SFxXJmjcsunOHBAWQWVzN7Mje7SyxDY3GcG_7PAuPBFHTcZslI4aIle9j8CCA8kAZq3lJwiD_pwk2DxDalw2Dhq8VBoldgCZ6LjOyuNPl66tCaJ1MAkWgkDaObmJx4c"/>
</div>
<h4 className="font-body-lg text-body-lg text-on-surface mb-1 truncate">Madder Red Kurta Set</h4>
<p className="font-accent-italic text-accent-italic text-on-surface-variant text-sm mb-3">Natural Dyes</p>
<div className="flex justify-between items-center border-t border-dashed border-[#C49A6C] pt-3">
<span className="font-label-md text-label-md text-primary">₹2,899</span>
<button className="text-primary-container hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
{/* Product Card 3 */}
<div className="flex-none w-72 md:w-80 snap-start bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT p-4 hover:shadow-[0_4px_12px_rgba(139,94,60,0.05)] transition-shadow">
<div className="aspect-[4/5] mb-4 overflow-hidden rounded-sm relative">
<img className="w-full h-full object-cover" data-alt="A close detail shot of a classic off-white khadi fabric with subtle golden zari thread borders. The fabric is softly draped, catching soft morning light that emphasizes its tactile, slubby texture. The mood is serene, pure, and elegant, reflecting a wabi-sabi approach to textile design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhayzMgZPthfnd-cFZDZTTXe9w5aNqq2epXvHKyQxS7NcBct5bQLl2T1IuE1wMcu3_a8TSJMCoYx7iOBgGDboJSAyeyixkbqUIDWtjp2r7dV3_0Jvot-2tfhqM2XQzitzDiMINFvE55EfwVQ02A0YRB-vszh24Cg06YuOor3ki66exxOOvQ3h_niNlvM5Xx5exN3yXmttFMfO8d_W0fosBJt5Ao4l7gVk5k8FGWQ7OGYQyCn1smzOKjW75StPRYnl7hIP-nzFxYnI"/>
</div>
<h4 className="font-body-lg text-body-lg text-on-surface mb-1 truncate">Classic Khadi Yardage</h4>
<p className="font-accent-italic text-accent-italic text-on-surface-variant text-sm mb-3">Unbleached Handspun</p>
<div className="flex justify-between items-center border-t border-dashed border-[#C49A6C] pt-3">
<span className="font-label-md text-label-md text-primary">₹450 / meter</span>
<button className="text-primary-container hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
{/* Product Card 4 */}
<div className="flex-none w-72 md:w-80 snap-start bg-[#FFFDF8] border border-[#E8D5B7] rounded-DEFAULT p-4 hover:shadow-[0_4px_12px_rgba(139,94,60,0.05)] transition-shadow">
<div className="aspect-[4/5] mb-4 overflow-hidden rounded-sm relative">
<img className="w-full h-full object-cover" data-alt="A beautifully composed shot of a handloom stole in a soft pastel green shade with intricate white threadwork. It is casually draped over a rustic wooden chair in a sunlit room. The image feels warm, tactile, and rooted in artisanal heritage, perfectly matching the design system's earthy aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh2Zhgt_WpSTnaIRpMfZgTfeAVYRAnMdU6rQACSvjHwZcFxlpLGUTFdJ03SvzfFqvY-SvxPsnIR6p8_sAFZXpe3ImYsdgxkq0sRrFk2gHCI3Gmkii48IcIpyrNsjMU74DRmuT1H2zIUYMJ4xfKWqOBPfAC5blEdj4ISLM1FLZxUmuc3YLQrulUFi47TQZK7e4mrUqtB1V5Kw0Hm-mVXglRsYZuieS70ir2FM3Zno2fwWn6fTZcvsZ7rgYhYDwDm_P8wnDqoPhAuAw"/>
</div>
<h4 className="font-body-lg text-body-lg text-on-surface mb-1 truncate">Mint Jamdani Stole</h4>
<p className="font-accent-italic text-accent-italic text-on-surface-variant text-sm mb-3">Silk Cotton Blend</p>
<div className="flex justify-between items-center border-t border-dashed border-[#C49A6C] pt-3">
<span className="font-label-md text-label-md text-primary">₹1,299</span>
<button className="text-primary-container hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="add_shopping_cart">add_shopping_cart</span>
</button>
</div>
</div>
</div>
</div>
</section>
{/* Trust Badges Strip */}
<section className="bg-[#3A2415] text-[#F5ECD7] py-12">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
<div className="flex flex-col items-center gap-3">
<span className="material-symbols-outlined text-4xl font-light text-[#E8D5B7]" data-icon="spa">spa</span>
<h5 className="font-label-md text-label-md uppercase tracking-widest">Pure Cotton</h5>
</div>
<div className="flex flex-col items-center gap-3">
<span className="material-symbols-outlined text-4xl font-light text-[#E8D5B7]" data-icon="handshake">handshake</span>
<h5 className="font-label-md text-label-md uppercase tracking-widest">Handloom Certified</h5>
</div>
<div className="flex flex-col items-center gap-3">
<span className="material-symbols-outlined text-4xl font-light text-[#E8D5B7]" data-icon="history_edu">history_edu</span>
<h5 className="font-label-md text-label-md uppercase tracking-widest">Since 1990</h5>
</div>
<div className="flex flex-col items-center gap-3">
<span className="material-symbols-outlined text-4xl font-light text-[#E8D5B7]" data-icon="local_shipping">local_shipping</span>
<h5 className="font-label-md text-label-md uppercase tracking-widest">Free Returns</h5>
</div>
</div>
</section>
</main>
  );
}