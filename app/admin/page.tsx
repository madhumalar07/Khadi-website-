export default function SalesAnalytics() {
  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-[#C49A6C]/20 pb-6 gap-4">
        <div>
          <h1 className="font-display-md text-[#3E2723]">Sales Analytics Overview</h1>
          <p className="font-body-md text-on-surface-variant mt-1 italic">A detailed review of your business performance this season.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[16px]">search</span>
            <input type="text" placeholder="Search insights..." className="pl-9 pr-4 py-2 rounded-full border border-outline-variant bg-[#FFFDF8] text-sm focus:outline-none focus:border-primary w-64"/>
          </div>
          <button className="w-10 h-10 rounded-full border border-outline-variant bg-white flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#FFFDF8] p-6 rounded-xl border border-[#E8D5B7] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="flex justify-between items-start z-10">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant">Total Revenue</span>
            <span className="text-green-600 text-[10px] font-bold bg-green-50 px-2 py-0.5 rounded-sm">+15.5%</span>
          </div>
          <div className="z-10">
            <h2 className="font-display-md text-[#3E2723]">₹1,24,000</h2>
            <p className="font-body-sm text-[10px] text-outline mt-1">Last 30 days revenue</p>
          </div>
          <span className="material-symbols-outlined absolute -bottom-4 -right-2 text-[80px] text-[#C49A6C]/5 z-0">payments</span>
        </div>
        
        <div className="bg-[#FFFDF8] p-6 rounded-xl border border-[#E8D5B7] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="flex justify-between items-start z-10">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant">Average Order Value</span>
            <span className="text-green-600 text-[10px] font-bold bg-green-50 px-2 py-0.5 rounded-sm">+3.2%</span>
          </div>
          <div className="z-10">
            <h2 className="font-display-md text-[#3E2723]">₹3,850</h2>
            <p className="font-body-sm text-[10px] text-outline mt-1">Premium saree sales driving growth</p>
          </div>
          <span className="material-symbols-outlined absolute -bottom-4 -right-2 text-[80px] text-[#C49A6C]/5 z-0">receipt_long</span>
        </div>
        
        <div className="bg-[#FFFDF8] p-6 rounded-xl border border-[#E8D5B7] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="flex justify-between items-start z-10">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant">Active Customers</span>
            <span className="text-orange-500 text-[10px] font-bold bg-orange-50 px-2 py-0.5 rounded-sm">20% New</span>
          </div>
          <div className="z-10">
            <h2 className="font-display-md text-[#3E2723]">4,710</h2>
            <p className="font-body-sm text-[10px] text-outline mt-1">YTD active users</p>
          </div>
          <span className="material-symbols-outlined absolute -bottom-4 -right-2 text-[80px] text-[#C49A6C]/5 z-0">group</span>
        </div>

        <div className="bg-[#FFFDF8] p-6 rounded-xl border border-[#E8D5B7] shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="flex justify-between items-start z-10">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant">Refund Rate</span>
            <span className="text-red-600 text-[10px] font-bold bg-red-50 px-2 py-0.5 rounded-sm">-0.8%</span>
          </div>
          <div className="z-10">
            <h2 className="font-display-md text-[#3E2723]">1.2%</h2>
            <p className="font-body-sm text-[10px] text-outline mt-1">Below industry standard (3%)</p>
          </div>
          <span className="material-symbols-outlined absolute -bottom-4 -right-2 text-[80px] text-[#C49A6C]/5 z-0">assignment_return</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Trends Chart */}
        <div className="lg:col-span-2 bg-[#FFFDF8] p-6 rounded-xl border border-[#E8D5B7] shadow-sm">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="font-headline-sm text-[#3E2723]">Revenue Trends</h3>
                    <p className="font-body-sm text-on-surface-variant text-[11px] mt-1">Daily sales performance over the last 30 days.</p>
                </div>
                <div className="flex gap-2">
                    <button className="text-[10px] font-label-md border border-[#C49A6C] text-[#C49A6C] px-3 py-1 rounded-full">Export Data</button>
                    <button className="text-[10px] font-label-md bg-[#8B5E3C] text-white px-3 py-1 rounded-full flex items-center gap-1">
                        Last 30 Days <span className="material-symbols-outlined text-[12px]">expand_more</span>
                    </button>
                </div>
            </div>
            {/* Mock Chart using SVG */}
            <div className="w-full h-[220px] relative border-b border-l border-outline-variant/30 pl-2 pb-2">
                <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full stroke-primary fill-[#F5ECD7]/30">
                    <path d="M0,180 C50,180 80,100 120,120 C160,140 180,60 220,70 C260,80 280,150 320,130 C360,110 380,30 420,50 C460,70 480,140 500,160 L500,200 L0,200 Z" className="stroke-2" />
                    <circle cx="220" cy="70" r="4" className="fill-[#8B5E3C] stroke-white stroke-2" />
                    <circle cx="420" cy="50" r="4" className="fill-[#8B5E3C] stroke-white stroke-2" />
                </svg>
                {/* Chart Tooltip Mock */}
                <div className="absolute top-10 left-[40%] bg-[#3E2723] text-white text-[10px] px-2 py-1 rounded-sm shadow-md flex flex-col items-center">
                    <span className="font-bold">₹12,450</span>
                    <span className="opacity-80">Oct 24</span>
                    <div className="absolute -bottom-1 w-2 h-2 bg-[#3E2723] rotate-45"></div>
                </div>
                
                <div className="absolute bottom-[-20px] w-full flex justify-between text-[9px] text-outline font-label-md px-4">
                    <span>Oct 01</span>
                    <span>Oct 10</span>
                    <span>Oct 20</span>
                    <span>Oct 30</span>
                </div>
                <div className="absolute left-[-24px] h-full flex flex-col justify-between text-[9px] text-outline font-label-md py-4">
                    <span>15k</span>
                    <span>10k</span>
                    <span>5k</span>
                    <span>0</span>
                </div>
            </div>
        </div>

        {/* Sales by Category */}
        <div className="bg-[#FFFDF8] p-6 rounded-xl border border-[#E8D5B7] shadow-sm flex flex-col">
            <h3 className="font-headline-sm text-[#3E2723] mb-6">Sales by Category</h3>
            
            <div className="space-y-5 flex-grow">
                <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-label-md">
                        <span className="text-on-surface-variant">Sarees</span>
                        <span className="text-[#3E2723] font-bold">45%</span>
                    </div>
                    <div className="w-full bg-[#F5ECD7] rounded-full h-1.5 overflow-hidden">
                        <div className="bg-[#8B5E3C] h-full rounded-full" style={{width: '45%'}}></div>
                    </div>
                </div>
                
                <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-label-md">
                        <span className="text-on-surface-variant">Kurtas</span>
                        <span className="text-[#3E2723] font-bold">28%</span>
                    </div>
                    <div className="w-full bg-[#F5ECD7] rounded-full h-1.5 overflow-hidden">
                        <div className="bg-[#C49A6C] h-full rounded-full" style={{width: '28%'}}></div>
                    </div>
                </div>
                
                <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-label-md">
                        <span className="text-on-surface-variant">Fabrics</span>
                        <span className="text-[#3E2723] font-bold">17%</span>
                    </div>
                    <div className="w-full bg-[#F5ECD7] rounded-full h-1.5 overflow-hidden">
                        <div className="bg-[#D2B48C] h-full rounded-full" style={{width: '17%'}}></div>
                    </div>
                </div>
                
                <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-label-md">
                        <span className="text-on-surface-variant">Home & Living</span>
                        <span className="text-[#3E2723] font-bold">10%</span>
                    </div>
                    <div className="w-full bg-[#F5ECD7] rounded-full h-1.5 overflow-hidden">
                        <div className="bg-[#E8D5B7] h-full rounded-full" style={{width: '10%'}}></div>
                    </div>
                </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#C49A6C]/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#F5ECD7] overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVAH3QNlT2KD6egfGnLwJMKkVKYerIhzc8vk2e7R4DMHxzF_uOJcReqUUlLgxUYWoOWIc3hbHCvqFgFfooj02Rw769rTUHQHB6FAfz7GcILS2CUhICUML9GFE98y_-OwOUAnEx-uPUgBoab7SoscM3P_-kcjncuQkRJ9Cx8YW6CMA2Zcpvjn-pFFvKi0ycE62vxyHMJd0KoRjLlquCxslhCgkp4irRc95jF2IIrPoUEjLM3jxb-BmdnZDXvNsjvmydxw0ju18yDV8" className="w-full h-full object-cover" alt="Bestseller" />
                </div>
                <div>
                    <h4 className="text-[11px] font-bold text-[#3E2723]">Bestseller Alert</h4>
                    <p className="text-[10px] text-on-surface-variant">Indigo Block Print Saree (32 sold today)</p>
                </div>
            </div>
        </div>
      </div>

      {/* Artisan Support Callout */}
      <div className="bg-[#Fdf5e6] p-6 rounded-xl border border-[#E8D5B7] flex flex-col md:flex-row gap-6 items-center shadow-sm">
        <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#C49A6C]">loyalty</span>
                <h3 className="font-headline-sm text-[#3E2723]">Artisan Support Update</h3>
            </div>
            <p className="font-body-md text-on-surface-variant text-sm italic border-l-2 border-[#C49A6C] pl-4 my-4">
                "The recent surge in Chanderi cotton demand has empowered 45 new weaver families in Madhya Pradesh."
            </p>
            <button className="text-primary text-[11px] font-label-md font-bold uppercase tracking-wider hover:underline">View Artisan Impact Report →</button>
        </div>
        <div className="flex gap-2">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOVYA_gBV1_E0rv3hktI28ucq9JIAZpX_ThSfES6y5cwEJJpF5pKXHpVDJKUNY4G2n2hoDBDhxCywZNTRyhvYUqa7tWbygsPHzqg2nW1S2GC965ohM3SdhABivSMokDVvKzBHJY1664qh0QFZqUDTQnuQ92pDYdKQhA8ScgjCC4hIl8U3SKDqp86seeDepKjCdZLvTtawwaAiOJaM1-zONx1Sb7nxTeu5fIuMoXmGayWA54Qhz7Uoo0LQ_PeqvZQOV9zOJUW4cHXo" className="w-24 h-24 object-cover rounded shadow-sm border border-white" alt="Artisan 1" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2Bq8avL7Da1eQ1BVqAR31yOB49HcXuf7J_k7sz8Z9w4KakM1D67rGAC2GMlZ9G-FG8bXAcclXVUjNvc8FA8VgevHtLJ-u3GXH7YxjvpYWOFAs6WwwpoQj4nRI-VUOnj18SRSGQZ1anq9ISoWCANRUFrOvRmzfK2-_ERlMlZ1EOsq6VsCJYNEItdHVqBcRBqNfC052nDUVrGoYHC6uGGU9LRChcOn7snXdxAYNInMYLo8GnHx8lYjMcogDwzQiVxmILip9j7JD4dE" className="w-24 h-24 object-cover rounded shadow-sm border border-white" alt="Artisan 2" />
        </div>
      </div>

    </div>
  );
}
