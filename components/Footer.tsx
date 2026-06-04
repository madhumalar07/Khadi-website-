import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-inverse-surface dark:bg-on-background border-t-4 border-tertiary-container bg-inverse-surface w-full py-section-gap px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter">
<div className="flex flex-col gap-4">
<div className="font-display-lg text-display-lg text-secondary-fixed">Khadi Vasthralayam</div>
<p className="font-body-md text-body-md text-tertiary-fixed dark:text-tertiary-fixed-dim">
                Preserving the art of hand-spun textiles. Every thread tells a story of heritage and craftsmanship.
            </p>
</div>
<div className="flex flex-col gap-3">
<h4 className="font-headline-md text-headline-md text-tertiary-fixed dark:text-tertiary-fixed-dim mb-2">Quick Links</h4>
<Link className="font-accent-italic text-accent-italic text-surface-variant hover:text-tertiary-fixed transition-colors hover:underline" href="/">Our Story</Link>
<Link className="font-accent-italic text-accent-italic text-surface-variant hover:text-tertiary-fixed transition-colors hover:underline" href="/">Handloom Certification</Link>
<Link className="font-accent-italic text-accent-italic text-surface-variant hover:text-tertiary-fixed transition-colors hover:underline" href="/">Shipping Policy</Link>
<Link className="font-accent-italic text-accent-italic text-surface-variant hover:text-tertiary-fixed transition-colors hover:underline" href="/">Privacy Policy</Link>
<Link className="font-accent-italic text-accent-italic text-surface-variant hover:text-tertiary-fixed transition-colors hover:underline" href="/">Contact Us</Link>
</div>
<div className="flex flex-col gap-3">
<h4 className="font-headline-md text-headline-md text-tertiary-fixed dark:text-tertiary-fixed-dim mb-2">Contact</h4>
<p className="font-body-md text-body-md text-surface-variant">123 Heritage Lane, Weavers District<br/>Hyderabad, TS 500001</p>
<p className="font-body-md text-body-md text-surface-variant">hello@khadivasthralayam.com</p>
<p className="font-body-md text-body-md text-surface-variant">+91 98765 43210</p>
</div>
<div className="flex flex-col gap-4">
<h4 className="font-headline-md text-headline-md text-tertiary-fixed dark:text-tertiary-fixed-dim mb-2">Newsletter</h4>
<p className="font-body-md text-body-md text-surface-variant">Subscribe for updates on new collections and artisan stories.</p>
<div className="flex items-center border-b-2 border-[#C49A6C] py-2 bg-[#F5ECD7] px-3">
<input className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-body-md placeholder:text-on-surface-variant/50" placeholder="Your email address" type="email"/>
<button className="text-primary-container hover:text-primary transition-colors">
<span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</div>
<div className="col-span-1 md:col-span-4 mt-12 pt-8 border-t border-outline/30 text-center">
<p className="font-body-md text-body-md text-surface-variant">© 2024 Khadi Vasthralayam. Thank You! Visit Again!!</p>
</div>
</footer>
  );
}