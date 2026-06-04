"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/shop");
  };

  return (
    <main className="flex-1 flex flex-col md:flex-row min-h-screen relative z-10">
{/* Left Side: Brand Imagery (Hidden on small mobile, visible on tablets/desktop) */}
<div className="hidden md:flex md:w-1/2 lg:w-3/5 charkha-bg relative flex-col justify-center items-center p-12 text-center" data-alt="A warm, slightly sepia-toned photograph of a traditional Indian charkha (spinning wheel) resting on textured handloom fabric. Soft, natural sunlight streams in from a window, casting gentle shadows across the wooden details. The composition is minimalist and grounding, evoking a sense of slow craftsmanship and artisanal heritage. The color palette is earthy, dominated by warm creams, deep browns, and subtle ochre tones.">
<div className="relative z-10 max-w-lg mx-auto">
<span className="material-symbols-outlined text-[80px] text-primary-container mb-6 opacity-80" data-icon="water_drop" data-weight="fill" style={{ fontVariationSettings: "\'FILL\' 1" }}>water_drop</span>
<h1 className="font-display-lg text-display-lg text-primary-container mb-4">Khadi Vasthralayam</h1>
<p className="font-accent-italic text-accent-italic text-secondary-container mt-2 opacity-90 text-xl">"Always the Best!"</p>
<div className="mt-12 flex justify-center">
<div className="w-16 h-px bg-primary-container opacity-30 relative">
<span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary-container rotate-45"></span>
</div>
</div>
</div>
</div>
{/* Right Side: Login Panel */}
<div className="w-full md:w-1/2 lg:w-2/5 bg-[#FAF7F2] flex flex-col justify-center items-center p-6 sm:p-12">
{/* Mobile Brand Header (Visible only on mobile) */}
<div className="md:hidden text-center mb-8">
<h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary-container">Khadi Vasthralayam</h1>
<p className="font-accent-italic text-accent-italic text-secondary-container mt-1">Always the Best!</p>
</div>
<div className="w-full max-w-md">
{/* Login / Register Tabs */}
<div className="flex border-b border-outline-variant mb-8 relative">
<button className="flex-1 pb-3 text-center font-headline-md text-headline-md text-primary-container border-b-2 border-primary-container font-medium" id="tab-login">
                        Login
                    </button>
<button className="flex-1 pb-3 text-center font-headline-md text-headline-md text-outline-variant hover:text-secondary-container transition-colors" id="tab-register">
                        Register
                    </button>
</div>
{/* Form Card */}
<div className="bg-[#FFFDF8] border-traditional p-8 shadow-sm relative">
<form className="space-y-6" id="login-form" onSubmit={handleLogin}>
{/* Mobile Number Field */}
<div>
<label className="block font-label-md text-label-md text-on-surface-variant mb-2" htmlFor="mobile">Mobile Number</label>
<div className="flex">
<span className="inline-flex items-center px-3 bg-[#F5ECD7] border-b-2 border-outline-variant text-on-surface-variant font-body-md text-body-md">
                                    +91
                                </span>
<input className="flex-1 bg-[#F5ECD7] border-0 border-b-2 border-outline-variant focus:border-[#C49A6C] focus:ring-0 font-body-md text-body-md text-on-surface px-4 py-3 placeholder-outline transition-colors" id="mobile" name="mobile" placeholder="Enter your 10-digit number" type="tel"/>
</div>
</div>
{/* Password Field */}
<div>
<label className="block font-label-md text-label-md text-on-surface-variant mb-2" htmlFor="password">Password</label>
<div className="relative">
<input className="w-full bg-[#F5ECD7] border-0 border-b-2 border-outline-variant focus:border-[#C49A6C] focus:ring-0 font-body-md text-body-md text-on-surface px-4 py-3 placeholder-outline transition-colors" id="password" name="password" placeholder="Enter password" type="password"/>
<button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-outline-variant hover:text-primary-container" onClick={() => {}} type="button">
<span className="material-symbols-outlined" data-icon="visibility" id="visibility-icon">visibility</span>
</button>
</div>
<div className="flex justify-end mt-2">
<Link className="font-label-md text-label-md text-secondary-container hover:text-primary-container transition-colors" href="/login">Forgot Password?</Link>
</div>
</div>
{/* Primary Button */}
<button className="w-full bg-primary-container text-on-primary py-3 rounded hover:bg-secondary transition-colors font-label-md text-label-md flex justify-center items-center gap-2" type="submit">
                            Login
                            <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
</button>
{/* Divider */}
<div className="relative py-4">
<div className="absolute inset-0 flex items-center">
<div className="w-full border-t border-outline-variant"></div>
</div>
<div className="relative flex justify-center">
<span className="bg-[#FFFDF8] px-4 font-body-md text-body-md text-outline-variant text-sm">OR</span>
</div>
</div>
{/* Secondary Actions */}
<div className="space-y-3">
<button className="w-full bg-transparent border-[1.5px] border-primary-container text-primary-container py-3 rounded hover:bg-surface-container-low transition-colors font-label-md text-label-md flex justify-center items-center gap-2" type="button">
<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
                                Continue with Google
                            </button>
<button className="w-full bg-transparent border-[1.5px] border-primary-container text-primary-container py-3 rounded hover:bg-surface-container-low transition-colors font-label-md text-label-md flex justify-center items-center gap-2" type="button">
<span className="material-symbols-outlined text-sm" data-icon="sms">sms</span>
                                Continue with OTP
                            </button>
</div>
</form>
{/* New Customer Link */}
<div className="mt-8 text-center">
<p className="font-body-md text-body-md text-on-surface-variant">
                            New Customer? 
                            <Link className="font-label-md text-label-md text-primary-container hover:underline decoration-2 underline-offset-4" href="/login">Create Account</Link>
</p>
</div>
</div>
</div>
{/* Bottom decorative element */}
<div className="mt-12 opacity-50 flex justify-center w-full">
<span className="material-symbols-outlined text-primary-container" data-icon="filter_vintage">filter_vintage</span>
</div>
</div>
</main>
  );
}