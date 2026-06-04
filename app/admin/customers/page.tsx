export default function CustomerRegistry() {
  const customers = [
    { initials: "AA", name: "Ananya Agarwal", email: "ananya.a@example.com", status: "Active", orders: 14, ltv: "₹45,500", lastOrder: "Oct 12, 2023" },
    { initials: "RM", name: "Rohan Malhotra", email: "rohan.m@mail.com", status: "Active", orders: 3, ltv: "₹18,000", lastOrder: "Nov 05, 2023" },
    { initials: "SK", name: "Sanya Kapoor", email: "sanya.k@mail.com", status: "Inactive", orders: 2, ltv: "₹5,400", lastOrder: "Jan 14, 2023" },
    { initials: "VJ", name: "Vikram Joshi", email: "v.joshi@example.com", status: "Active", orders: 26, ltv: "₹1,24,000", lastOrder: "Today" },
    { initials: "PD", name: "Priya Das", email: "priya.das@email.com", status: "Active", orders: 5, ltv: "₹12,200", lastOrder: "Oct 30, 2023" }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-[#C49A6C]/20 pb-6 gap-4">
        <div>
          <h1 className="font-display-md text-[#3E2723]">Customer Registry</h1>
          <p className="font-body-md text-on-surface-variant mt-1 italic">Managing the artisans and patrons of the heritage loom.</p>
        </div>
        <button className="bg-[#8B5E3C] text-white font-label-md px-4 py-2 rounded shadow-sm hover:bg-primary transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">person_add</span> Add Customer
        </button>
      </header>

      <div className="bg-[#FFFDF8] rounded-xl border border-[#E8D5B7] shadow-sm mb-8 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-[#E8D5B7] flex flex-col md:flex-row justify-between gap-4 bg-[#FAF7F2]">
            <div className="relative flex-1 max-w-md">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[16px]">search</span>
                <input type="text" placeholder="Search patrons by name or ID..." className="pl-9 pr-4 py-2 w-full rounded border border-outline-variant bg-white text-sm focus:outline-none focus:border-primary"/>
            </div>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar text-xs font-label-md">
                <button className="px-4 py-2 bg-primary-container text-[#3E2723] rounded border border-[#C49A6C] whitespace-nowrap">All Patrons</button>
                <button className="px-4 py-2 bg-white text-on-surface-variant border border-outline-variant hover:bg-surface-container rounded whitespace-nowrap">VIP Clients</button>
                <button className="px-4 py-2 bg-white text-on-surface-variant border border-outline-variant hover:bg-surface-container rounded whitespace-nowrap">At Risk</button>
                <button className="px-4 py-2 bg-white text-on-surface-variant border border-outline-variant hover:bg-surface-container rounded whitespace-nowrap">Inactive</button>
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-[#F5ECD7]/50 text-[#8B5E3C] font-label-md text-[10px] uppercase tracking-widest border-b border-[#E8D5B7]">
                        <th className="p-4">Customer Name</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Total Orders</th>
                        <th className="p-4">Lifetime Value</th>
                        <th className="p-4">Last Order</th>
                        <th className="p-4 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="font-body-sm text-sm">
                    {customers.map((c, i) => (
                        <tr key={i} className="border-b border-[#E8D5B7]/50 hover:bg-[#Fdf5e6]/30 transition-colors">
                            <td className="p-4 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#E8D5B7] text-[#3E2723] flex items-center justify-center font-bold text-xs">
                                    {c.initials}
                                </div>
                                <div>
                                    <p className="font-bold text-[#3E2723]">{c.name}</p>
                                    <p className="text-[10px] text-outline">{c.email}</p>
                                </div>
                            </td>
                            <td className="p-4">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${c.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {c.status}
                                </span>
                            </td>
                            <td className="p-4 text-on-surface-variant">{c.orders} Orders</td>
                            <td className="p-4 font-semibold text-[#3E2723]">{c.ltv}</td>
                            <td className="p-4 text-on-surface-variant">{c.lastOrder}</td>
                            <td className="p-4 text-center">
                                <button className="text-outline hover:text-[#3E2723]">
                                    <span className="material-symbols-outlined text-[18px]">more_vert</span>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-[#E8D5B7] flex justify-between items-center text-xs font-label-md bg-[#FAF7F2]">
            <span className="text-outline">Showing 1 to 5 of 2,349 artisans and patrons</span>
            <div className="flex items-center gap-1">
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container"><span className="material-symbols-outlined text-[14px]">chevron_left</span></button>
                <button className="w-6 h-6 flex items-center justify-center rounded bg-[#8B5E3C] text-white">1</button>
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container">2</button>
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container">3</button>
                <span className="text-outline mx-1">...</span>
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-surface-container"><span className="material-symbols-outlined text-[14px]">chevron_right</span></button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patron of the Month */}
        <div className="lg:col-span-2 bg-[#FFFDF8] rounded-xl border border-[#E8D5B7] shadow-sm flex flex-col sm:flex-row overflow-hidden">
            <div className="p-6 flex-1 flex flex-col justify-center">
                <span className="font-label-md text-[10px] text-[#8B5E3C] uppercase tracking-widest mb-1">Patron of the Month</span>
                <h3 className="font-display-sm text-[#3E2723] mb-3">Vikram Joshi</h3>
                <p className="font-body-sm text-sm text-on-surface-variant mb-6 italic border-l-2 border-[#C49A6C] pl-3">
                    "Contributing to the preservation of block-printing traditions through consistent support of Bagru artisans."
                </p>
                <div>
                    <button className="text-xs font-label-md border border-[#C49A6C] text-[#C49A6C] px-4 py-2 rounded hover:bg-[#F5ECD7] transition-colors">View Full Profile</button>
                </div>
            </div>
            <div className="sm:w-1/3 bg-[#F5ECD7] h-48 sm:h-auto">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt3NZr444H0bmCY5rnFTJ2AcijQ1keYvmKlk6OHc4ULuwVT_YCi6uBub2G-2-_dh4FgK8VLfc0c5EXgnxNT0UL2IgYGfLXUeKTrGAlsVtdXjf5sU8sknzXkH9siigXcN8cFkpiUKlBIWXxfbTPwDXBt6k34NgtZcoYFbe6UsL7zFp3n1YKq-XHC1AoWV6ek624YeAAAFK0JOFPxYriU_T5Z1t5Z4Fwosp3Nq_3PJFagKnlfwTg9xn9xxTiIJdQrYYCUDYGtfspvpY" alt="Vikram Joshi" className="w-full h-full object-cover mix-blend-multiply opacity-80" />
            </div>
        </div>

        {/* CRM Insights */}
        <div className="bg-[#3E2723] rounded-xl shadow-sm p-6 text-white flex flex-col justify-between relative overflow-hidden">
            <span className="material-symbols-outlined absolute top-[-10px] right-[-10px] text-[100px] text-white/5 rotate-12">trending_up</span>
            <div className="z-10">
                <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-[#E8D5B7]">insights</span>
                    <h3 className="font-headline-sm text-[#F5ECD7]">CRM Insights</h3>
                </div>
                <p className="font-body-sm text-sm text-white/80 leading-relaxed">
                    New customers from tier II cities grew by 12% this quarter, largely driven by interest in sustainable winter wear.
                </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-end z-10">
                <span className="font-label-md text-[10px] text-[#E8D5B7] uppercase tracking-wider">Conversion Rate</span>
                <span className="font-display-md text-white">4.8%</span>
            </div>
        </div>
      </div>

    </div>
  );
}
