export default function Page() {
  return (
    <main className="flex-grow flex items-center justify-center py-section-gap px-margin-mobile md:px-margin-desktop">
<div className="max-w-3xl w-full mx-auto">
{/* Success Header */}
<div className="text-center mb-12">
<div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-custom-gold bg-white mb-6 shadow-sm">
<span className="material-symbols-outlined text-primary-container" style={{fontSize: "48px", fontVariationSettings: "'FILL' 1", }}>check_circle</span>
</div>
<h1 className="font-display-lg text-display-lg text-primary-container mb-4">Order Placed Successfully!</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">Thank you for choosing Khadi Vasthralayam. Your handloom textiles are being carefully prepared.</p>
</div>
{/* Order Details Card */}
<div className="bg-custom-cream border border-[#E8D5B7] rounded-xl p-8 md:p-12 mb-12 shadow-[0_4px_20px_-4px_rgba(139,94,60,0.05)] relative overflow-hidden">
{/* Decorative Corner Element */}
<div className="absolute top-0 right-0 w-16 h-16 opacity-10">
<span className="material-symbols-outlined absolute top-4 right-4" style={{fontSize: "32px", }}>texture</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div>
<p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-widest">Order Reference</p>
<p className="font-headline-md text-headline-md text-primary-container">#KV-8924-TL</p>
</div>
<div className="md:text-right">
<p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-widest">Estimated Delivery</p>
<p className="font-headline-md text-headline-md text-custom-gold">October 15 - 18, 2024</p>
</div>
</div>
<div className="thread-divider"></div>
<div className="space-y-6">
<h3 className="font-headline-md text-headline-md text-secondary">Order Summary</h3>
{/* Item 1 */}
<div className="flex items-start gap-4">
<div className="w-20 h-24 bg-surface rounded border border-[#E8D5B7] overflow-hidden flex-shrink-0">
<img alt="A detailed close-up of folded handloom khadi fabric in earthy tones, resting on a rustic wooden table. The texture of the unbleached cotton is clearly visible, illuminated by soft, warm natural light. The mood is artisanal and grounded, reflecting the slow fashion ethos of the brand." className="w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="A detailed close-up of folded handloom khadi fabric in earthy tones, resting on a rustic wooden table. The texture of the unbleached cotton is clearly visible, illuminated by soft, warm natural light. The mood is artisanal and grounded, reflecting the slow fashion ethos of the brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSbVXled118jeGyksWvpxqrsTusUAcns0st-BtOspgXa_e1V9pKEtufotPIz-PZ3H-EIqNuOOXg7stSqdya-Z5K8mgfZSKlfvn66qeElDdM4EOpR6_rQab5xZTfFAz9BMtjQ0bflCACAAkP2exAjCjuZjlCF9gGHIQNIb-OA0pbfLNE_qSqM4YMtjjY57R1hH5NGE-f3zJOzV1EmWGmeRAiqEv_0MMfBiy5O5LSFv9bnClJeF8JxwFtkVvS7oQvnvyJ2iDML0XEgc"/>
</div>
<div className="flex-grow">
<h4 className="font-body-md text-body-md font-semibold text-primary">Indigo Block Print Saree</h4>
<p className="font-label-md text-label-md text-on-surface-variant mt-1">Qty: 1 | Organic Cotton</p>
</div>
<div className="text-right">
<p className="font-body-md text-body-md text-secondary">₹4,250</p>
</div>
</div>
{/* Item 2 */}
<div className="flex items-start gap-4">
<div className="w-20 h-24 bg-surface rounded border border-[#E8D5B7] overflow-hidden flex-shrink-0">
<img alt="A soft, neutral-colored khadi stole draped elegantly over a wooden chair. The fabric features a subtle, traditional weave pattern. Warm sunlight casts gentle shadows, emphasizing the tactile quality of the textile. The aesthetic is minimal and organic." className="w-full h-full object-cover mix-blend-multiply opacity-90" data-alt="A soft, neutral-colored khadi stole draped elegantly over a wooden chair. The fabric features a subtle, traditional weave pattern. Warm sunlight casts gentle shadows, emphasizing the tactile quality of the textile. The aesthetic is minimal and organic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFv_cNVmH6fOe9bNGIm9tnyaYZSky-1HrluW808zHOr-c0TXrfAqX3ERK_8HweMOSCPacAAoNXVLRKrKbTqsf-BbgP0FnlCgt54LoPT6hg5mEer3bw1wIF7Ng2nqhI364ubu8k6YsLdqsJLPpH_q62UWszAr77uN4gKGyt--1tO4K8Wm2L0LrxsKcHVad00dgcHUaTf81E69FqZF2ZDs6E4zDNu-wOnj3YrDNGydAhR0c9tsLLKel-_cHs052iJ4U_Imvz7WDAoCM"/>
</div>
<div className="flex-grow">
<h4 className="font-body-md text-body-md font-semibold text-primary">Handspun Ivory Stole</h4>
<p className="font-label-md text-label-md text-on-surface-variant mt-1">Qty: 2 | Pure Khadi</p>
</div>
<div className="text-right">
<p className="font-body-md text-body-md text-secondary">₹1,800</p>
</div>
</div>
</div>
<div className="mt-8 pt-6 border-t border-[#E8D5B7] flex justify-between items-center">
<p className="font-body-lg text-body-lg text-on-surface-variant">Total Amount Paid</p>
<p className="font-headline-lg text-headline-lg text-primary-container">₹6,050</p>
</div>
</div>
{/* Actions */}
<div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
<button className="w-full sm:w-auto px-8 py-4 bg-primary-container text-white font-label-md text-label-md rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined" style={{fontSize: "20px", }}>local_shipping</span>
                    Track Order
                </button>
<button className="w-full sm:w-auto px-8 py-4 bg-custom-cream border border-primary-container text-primary-container font-label-md text-label-md rounded-lg hover:bg-[#E8D5B7] transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined" style={{fontSize: "20px", }}>storefront</span>
                    Continue Shopping
                </button>
</div>
{/* Social Share */}
<div className="mt-12 text-center">
<p className="font-label-md text-label-md text-on-surface-variant mb-4 uppercase tracking-widest">Share Your Purchase</p>
<button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full font-label-md text-label-md hover:bg-[#128C7E] transition-colors shadow-sm">
<span className="material-symbols-outlined" style={{fontSize: "20px", }}>share</span>
                    Share via WhatsApp
                </button>
</div>
</div>
</main>
  );
}