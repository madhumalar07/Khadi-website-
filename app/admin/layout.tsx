"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const getLinkClass = (path: string) => {
    const isActive = pathname === path || (path !== "/admin" && pathname?.startsWith(path));
    return isActive 
      ? "px-4 py-3 bg-primary-container text-on-primary rounded-lg font-label-md flex items-center gap-3 shadow-sm w-full"
      : "px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg font-label-md flex items-center gap-3 transition-colors text-left w-full";
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] bg-[#FAF7F2]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#FFFDF8] border-r border-[#E8D5B7] hidden md:block">
        <div className="p-6">
          <h2 className="font-headline-sm text-[#3E2723] uppercase tracking-wider border-b border-[#C49A6C]/40 pb-4">Admin Portal</h2>
        </div>
        <nav className="flex flex-col gap-2 px-4">
          <Link href="/admin" className={getLinkClass("/admin")}>
            <span className="material-symbols-outlined text-sm">analytics</span> Analytics
          </Link>
          <Link href="/admin/orders" className={getLinkClass("/admin/orders")}>
            <span className="material-symbols-outlined text-sm">receipt_long</span> Orders
          </Link>
          <Link href="/admin/customers" className={getLinkClass("/admin/customers")}>
            <span className="material-symbols-outlined text-sm">group</span> Customers
          </Link>
        </nav>
        
        <div className="absolute bottom-10 left-4 w-56 flex flex-col gap-2">
            <button className="px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg font-label-md flex items-center gap-3 transition-colors text-left w-full">
                <span className="material-symbols-outlined text-sm">help</span> Support
            </button>
            <button className="px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg font-label-md flex items-center gap-3 transition-colors text-left w-full">
                <span className="material-symbols-outlined text-sm">logout</span> Logout
            </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {children}
        <footer className="mt-12 text-center text-xs text-outline border-t border-[#E8D5B7] pt-6 pb-4 font-label-md">
            Khadi Vasthralayam<br/>
            Privacy Policy · Terms of Service · Artisan Support<br/>
            © 2024 Khadi Vasthralayam. Handcrafted in India.
        </footer>
      </main>
    </div>
  );
}
