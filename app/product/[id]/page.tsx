"use client";

import Link from "next/link";
import { useCart } from "../../../context/CartContext";
import { useRouter } from "next/navigation";

export default function Page({ params }: { params: { id: string } }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: params.id || "1",
      name: "Indigo Block Print Handloom Saree",
      price: 3450,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVAH3QNlT2KD6egfGnLwJMKkVKYerIhzc8vk2e7R4DMHxzF_uOJcReqUUlLgxUYWoOWIc3hbHCvqFgFfooj02Rw769rTUHQHB6FAfz7GcILS2CUhICUML9GFE98y_-OwOUAnEx-uPUgBoab7SoscM3P_-kcjncuQkRJ9Cx8YW6CMA2Zcpvjn-pFFvKi0ycE62vxyHMJd0KoRjLlquCxslhCgkp4irRc95jF2IIrPoUEjLM3jxb-BmdnZDXvNsjvmydxw0ju18yDV8",
      details: "Pure Cotton • Indigo"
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
<Link className="hover:text-primary transition-colors" href="/collections">Collections</Link>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-primary font-semibold">Indigo Block Print Handloom Saree</span>
</nav>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
{/* Product Gallery (Left) */}
<div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
{/* Thumbnails (Desktop side, Mobile bottom via flex-col-reverse below) */}
<div className="hidden md:flex flex-col space-y-4 w-24 flex-shrink-0">
<button className="w-full aspect-[3/4] border border-[#E8D5B7] p-1 bg-surface cursor-pointer opacity-100 transition-opacity ring-1 ring-primary">
<img alt="Thumbnail 1" className="w-full h-full object-cover" data-alt="Close up of indigo blue hand block printed cotton fabric with intricate traditional floral motifs. Natural lighting highlighting the subtle texture of the handloom weave. The artisanal quality and organic imperfections of the khadi textile are visible. A warm, artisanal vibe suitable for a premium slow fashion lookbook." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt3NZr444H0bmCY5rnFTJ2AcijQ1keYvmKlk6OHc4ULuwVT_YCi6uBub2G-2-_dh4FgK8VLfc0c5EXgnxNT0UL2IgYGfLXUeKTrGAlsVtdXjf5sU8sknzXkH9siigXcN8cFkpiUKlBIWXxfbTPwDXBt6k34NgtZcoYFbe6UsL7zFp3n1YKq-XHC1AoWV6ek624YeAAAFK0JOFPxYriU_T5Z1t5Z4Fwosp3Nq_3PJFagKnlfwTg9xn9xxTiIJdQrYYCUDYGtfspvpY"/>
</button>
<button className="w-full aspect-[3/4] border border-[#E8D5B7] p-1 bg-surface cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
<img alt="Thumbnail 2" className="w-full h-full object-cover" data-alt="Full shot of an indigo blue hand block printed cotton saree draped on a mannequin against a warm beige textured wall. Soft, diffused lighting enhances the drape and flow of the handloom fabric. A minimalist, sophisticated presentation that emphasizes the artisanal craftsmanship of the garment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAe78cKeAo4AfZV6iNuxbtWxqfX0y9B_sR-22bZSl3u_mH3gLVdehwBLnADaTFrVEbpvf1PppBrjT0xyBOIO9zg34RjxWJu1PHxsdVGr7XCzor1o_iQHhdLDIqO0r3buC_pqus3GmnZ1IjACbJnt35MPPJ1ibwcSdQ1mJexkfPCLCf_aUoZrVfRk3R2XTftrejJwqSjkjuSnkR2bK-a3m0SDkIt-nEalhPJXWgq42nCGcRJGkzDbtNoy6X4mowZLGy5fW6B17TFZg"/>
</button>
<button className="w-full aspect-[3/4] border border-[#E8D5B7] p-1 bg-surface cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
<img alt="Thumbnail 3" className="w-full h-full object-cover" data-alt="Detailed view of the pallu (end piece) of an indigo block print saree, showing complex geometric borders and tassel details. The natural indigo dye variations are prominent, showcasing the handmade process. Photographed flat on a rustic wooden table with soft side lighting, creating an earthy, grounded aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNUnXsoI3AajrtgnJ75F1I6PTb8iAsNXTRFrcqpavT4IJ62aIwwZfkwwRTJi4womycnio0JUCrdCIYjSrls7M0maOU7sJW0XyIjlNu1kx-D_zd0IOALVMbTgWjBx2E46MXdbAr54A3scsjB1F3-HtisiE4BwinCW46AfhGmfvpmw6-0j_mRCqAuLXyBH5MmzhYXfT3RS9LXhBXNdRNxrHv9UQMYO22Rg5Nhgqg6LJUnmfot52Ltu05S8dygHn9o6jyXD59sCvUbzs"/>
</button>
<button className="w-full aspect-[3/4] border border-[#E8D5B7] p-1 bg-surface cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
<img alt="Thumbnail 4" className="w-full h-full object-cover" data-alt="Close up of a hand holding the edge of the blue indigo cotton fabric, demonstrating its softness and lightweight nature. The focus is on the tactile quality of the khadi material and the human connection to the textile. Soft natural light, warm beige background, wabi-sabi minimalist style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8nuAV5f6bfbX0Oh1phyARKFUALe-ZGZU5iCYg-v4TJzive4qAqfL50KLQjM3yBozHJT7qof_6sEHJsljTNdpFD36XVDb3gMpLHY9rC-LO_lidvaM1WBTVfUCDaAAeJn2SySnXGdGoWZ-8dLPf1J2zJuyIxTP24J23L2WaAB2lcklgnLpmdsNMWAmFuxxz-h4nP5WRlhOxxUFxglnJYvPUvDcVUIFuJutRvIb-RtpaoNw7GodLV4luIKSI9Axis-RgP4jvDYFIO-Y"/>
</button>
</div>
{/* Main Image */}
<div className="w-full aspect-[3/4] md:aspect-auto md:h-[800px] border border-[#E8D5B7] bg-surface p-2 relative overflow-hidden">
<img alt="Main Product Image" className="w-full h-full object-cover textile-glow transition-transform duration-700 hover:scale-105 cursor-zoom-in" data-alt="Close up of indigo blue hand block printed cotton fabric with intricate traditional floral motifs. Natural lighting highlighting the subtle texture of the handloom weave. The artisanal quality and organic imperfections of the khadi textile are visible. A warm, artisanal vibe suitable for a premium slow fashion lookbook." id="main-product-image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVAH3QNlT2KD6egfGnLwJMKkVKYerIhzc8vk2e7R4DMHxzF_uOJcReqUUlLgxUYWoOWIc3hbHCvqFgFfooj02Rw769rTUHQHB6FAfz7GcILS2CUhICUML9GFE98y_-OwOUAnEx-uPUgBoab7SoscM3P_-kcjncuQkRJ9Cx8YW6CMA2Zcpvjn-pFFvKi0ycE62vxyHMJd0KoRjLlquCxslhCgkp4irRc95jF2IIrPoUEjLM3jxb-BmdnZDXvNsjvmydxw0ju18yDV8"/>
{/* Mobile Thumbnails */}
<div className="md:hidden absolute bottom-4 left-0 w-full px-4">
<div className="flex space-x-3 overflow-x-auto hide-scrollbar pb-2">
<button className="w-16 flex-shrink-0 aspect-[3/4] border border-[#E8D5B7] p-0.5 bg-surface ring-1 ring-primary">
<img alt="Mobile Thumb 1" className="w-full h-full object-cover" data-alt="Close up of indigo blue hand block printed cotton fabric with intricate traditional floral motifs. Natural lighting highlighting the subtle texture of the handloom weave. The artisanal quality and organic imperfections of the khadi textile are visible. A warm, artisanal vibe suitable for a premium slow fashion lookbook." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOVYA_gBV1_E0rv3hktI28ucq9JIAZpX_ThSfES6y5cwEJJpF5pKXHpVDJKUNY4G2n2hoDBDhxCywZNTRyhvYUqa7tWbygsPHzqg2nW1S2GC965ohM3SdhABivSMokDVvKzBHJY1664qh0QFZqUDTQnuQ92pDYdKQhA8ScgjCC4hIl8U3SKDqp86seeDepKjCdZLvTtawwaAiOJaM1-zONx1Sb7nxTeu5fIuMoXmGayWA54Qhz7Uoo0LQ_PeqvZQOV9zOJUW4cHXo"/>
</button>
<button className="w-16 flex-shrink-0 aspect-[3/4] border border-[#E8D5B7] p-0.5 bg-surface opacity-70">
<img alt="Mobile Thumb 2" className="w-full h-full object-cover" data-alt="Full shot of an indigo blue hand block printed cotton saree draped on a mannequin against a warm beige textured wall. Soft, diffused lighting enhances the drape and flow of the handloom fabric. A minimalist, sophisticated presentation that emphasizes the artisanal craftsmanship of the garment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu5I8WjO4DohI9hJ10Ww1G-T-gUWNJFwwEi8nZOMsPe8esVSUTG9jyHfIISwpgoCajlnZARjfA4Gsu2CstCs2cg6TcnWbSWu9Z_80P1zzm7w677CY3UpiRtrH2j7yd-mobtb4QFC4l131rgkslp3h0tN0cSTptN3vGmFjBw4jwRqSe_LmFTh-nYUb7tGy0neduReRlcxGjxn8PMJ4NxZ-PJ48YJ-H3Cp-NrpUpr6-1vMzSAZ6nz7hZ2jYgx8e4EoCY1rOrkizk8KE"/>
</button>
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
                    Indigo Block Print Handloom Saree
                </h1>
{/* Artisan Info */}
<div className="flex items-center mb-6 text-on-surface-variant font-accent-italic text-accent-italic text-sm">
<span>Crafted by Master Artisan Ramesh Weaver, Bagru Village</span>
</div>
{/* Price */}
<div className="mb-8 flex items-end space-x-4 border-b border-[#E8D5B7] pb-6">
<span className="font-display-lg text-display-lg text-[#6f4627]">₹3,450</span>
<span className="text-on-surface-variant line-through text-lg mb-2">₹4,200</span>
<span className="text-[#8B5E3C] font-label-md text-label-md uppercase mb-2 ml-auto">(Incl. of all taxes)</span>
</div>
{/* Description Snippet */}
<p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
                    A celebration of traditional Bagru hand-block printing. This lightweight Khadi cotton saree features intricate floral motifs stamped entirely by hand using natural indigo dyes. Perfect for all-day comfort with an elegant drape.
                </p>
{/* Color Selection (Simplified for Saree usually one color per listing, but keeping pattern) */}
<div className="mb-8">
<h3 className="font-label-md text-label-md text-primary uppercase tracking-wider mb-3">Dye Variation</h3>
<div className="flex space-x-3">
<button aria-label="Deep Indigo" className="w-10 h-10 rounded-full bg-[#2B3A5A] ring-2 ring-offset-2 ring-primary ring-offset-[#FAF7F2] relative">
<span className="absolute inset-0 flex items-center justify-center text-white">
<span className="material-symbols-outlined text-[18px]" data-icon="check">check</span>
</span>
</button>
<button aria-label="Earthy Olive" className="w-10 h-10 rounded-full bg-[#4A5D23] ring-1 ring-outline hover:ring-primary transition-all"></button>
</div>
<p className="mt-2 text-xs text-on-surface-variant italic">* Natural dyes may bleed slightly on first wash, a hallmark of authenticity.</p>
</div>
{/* Size/Blouse Selection */}
<div className="mb-8">
<div className="flex justify-between items-center mb-3">
<h3 className="font-label-md text-label-md text-primary uppercase tracking-wider">Blouse Piece</h3>
</div>
<div className="flex flex-wrap gap-3">
<button className="px-5 py-2 border-2 border-primary bg-[#F5ECD7] text-primary font-label-md text-label-md transition-colors">
                            With Unstitched Blouse
                        </button>
<button className="px-5 py-2 border border-outline bg-transparent text-on-surface-variant hover:border-primary hover:text-primary transition-colors font-label-md text-label-md">
                            Saree Only
                        </button>
</div>
</div>
{/* Actions */}
<div className="flex flex-col sm:flex-row gap-4 mb-10">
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
{/* Accordion/Tabs for details */}
<div className="border border-[#E8D5B7] bg-surface p-1">
<div className="flex border-b border-[#E8D5B7]">
<button className="flex-1 py-3 text-center font-label-md text-label-md text-primary border-b-2 border-primary bg-[#F5ECD7]">Description</button>
<button className="flex-1 py-3 text-center font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Fabric &amp; Care</button>
<button className="flex-1 py-3 text-center font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Shipping</button>
</div>
<div className="p-6">
<div className="font-body-md text-body-md text-on-surface-variant space-y-4">
<p>Woven on traditional pit looms, this Khadi saree represents the slow, deliberate art of Indian textiles. The yarn is hand-spun, giving it a characteristic slub texture that allows the fabric to breathe remarkably well.</p>
<ul className="list-disc pl-5 space-y-2 text-sm">
<li>Length: 5.5 meters (plus 0.8m blouse piece)</li>
<li>Width: 47 inches</li>
<li>Technique: Bagru Hand Block Printing</li>
<li>Dye: Natural Indigo (Indigofera tinctoria)</li>
</ul>
</div>
</div>
</div>
</div>
</div>
</main>
  );
}