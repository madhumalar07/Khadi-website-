"use client";

import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState(1);

  const handleReceipt = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Downloading receipt...");
  };

  const handleRetry = () => {
    alert("Retrying payment...");
  };

  return (
    <main className="relative z-10 max-w-container-max mx-auto px-margin-desktop py-12">
{/* Page Header */}
<div className="mb-10">
<h2 className="font-headline-lg text-headline-lg text-[#3E2723]">Payment Transactions</h2>
<p className="font-accent-italic text-accent-italic text-on-surface-variant mt-2 italic">A detailed record of your artisanal textile acquisitions and balance adjustments.</p>
</div>
{/* Summary Cards Row */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-10">
{/* Total Spent */}
<div className="bg-surface-container-lowest border-b-4 border-primary p-6 rounded-lg shadow-sm">
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Spent</p>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2">₹12,450</h3>
</div>
{/* Total Orders */}
<div className="bg-surface-container-lowest border-b-4 border-primary p-6 rounded-lg shadow-sm">
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Orders</p>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2">8</h3>
</div>
{/* Total Refunds */}
<div className="bg-surface-container-lowest border-b-4 border-primary p-6 rounded-lg shadow-sm">
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total Refunds</p>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2">₹1,890</h3>
</div>
{/* Wallet Balance */}
<div className="bg-surface-container-lowest border-b-4 border-primary p-6 rounded-lg shadow-sm">
<p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Wallet Balance</p>
<h3 className="font-headline-lg text-headline-lg text-primary mt-2">₹450</h3>
</div>
</div>
{/* Filter Bar */}
<div className="bg-[#F5ECD7] p-4 rounded-lg flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
<div className="flex items-center space-x-4 w-full md:w-auto">
<div className="relative w-full md:w-64">
<span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline" data-icon="calendar_today">calendar_today</span>
<input className="w-full bg-white border-b-2 border-[#C49A6C] py-2 pl-10 pr-4 text-body-md focus:outline-none focus:border-primary transition-colors rounded-t-sm" placeholder="Jan 01, 2024 - Dec 31, 2024" type="text"/>
</div>
<button onClick={() => alert("Filter applied!")} className="bg-white px-4 py-2 flex items-center gap-2 border border-outline-variant hover:bg-surface transition-all rounded-lg text-label-md font-label-md">
<span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
                    Filter
                </button>
</div>
<button onClick={() => alert("Statement exported successfully!")} className="bg-primary text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition-all font-label-md text-label-md">
<span className="material-symbols-outlined" data-icon="download">download</span>
                Export Statement
            </button>
</div>
{/* Transaction Table */}
<div className="overflow-x-auto bg-surface shadow-sm rounded-lg border border-outline-variant">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-[#5C3D2E] text-white">
<th className="p-4 font-label-md text-label-md whitespace-nowrap">Transaction ID</th>
<th className="p-4 font-label-md text-label-md whitespace-nowrap">Order ID</th>
<th className="p-4 font-label-md text-label-md whitespace-nowrap">Date &amp; Time</th>
<th className="p-4 font-label-md text-label-md whitespace-nowrap">Payment Method</th>
<th className="p-4 font-label-md text-label-md whitespace-nowrap">Amount</th>
<th className="p-4 font-label-md text-label-md whitespace-nowrap text-center">Status</th>
<th className="p-4 font-label-md text-label-md whitespace-nowrap text-right">Action</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant">
{/* Row 1: Success */}
<tr className="bg-[#FFFDF8] hover:bg-surface-container transition-colors group">
<td className="p-4 font-body-md text-on-surface">#TXN-8829410</td>
<td className="p-4 font-body-md text-on-surface-variant">#KV-5501</td>
<td className="p-4 font-body-md text-on-surface-variant">24 Oct, 2024 | 14:20</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-xl" data-icon="qr_code_2">qr_code_2</span>
<span className="text-label-md">UPI</span>
</div>
</td>
<td className="p-4 font-bold text-green-700">₹3,450.00</td>
<td className="p-4 text-center">
<span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Success</span>
</td>
<td className="p-4 text-right">
<button onClick={handleReceipt} className="text-primary hover:underline font-label-md text-label-md flex items-center justify-end gap-1 w-full">
<span className="material-symbols-outlined text-sm" data-icon="description">description</span>
                                Receipt
                            </button>
</td>
</tr>
{/* Row 2: Refunded */}
<tr className="bg-white hover:bg-surface-container transition-colors group">
<td className="p-4 font-body-md text-on-surface">#TXN-8829355</td>
<td className="p-4 font-body-md text-on-surface-variant">#KV-5482</td>
<td className="p-4 font-body-md text-on-surface-variant">20 Oct, 2024 | 09:12</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-xl" data-icon="credit_card">credit_card</span>
<span className="text-label-md">Card</span>
</div>
</td>
<td className="p-4 font-bold text-error">− ₹1,890.00</td>
<td className="p-4 text-center">
<span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Refunded</span>
</td>
<td className="p-4 text-right">
<button onClick={handleReceipt} className="text-primary hover:underline font-label-md text-label-md flex items-center justify-end gap-1 w-full">
<span className="material-symbols-outlined text-sm" data-icon="description">description</span>
                                Receipt
                            </button>
</td>
</tr>
{/* Row 3: Pending */}
<tr className="bg-[#FFFDF8] hover:bg-surface-container transition-colors group">
<td className="p-4 font-body-md text-on-surface">#TXN-8829312</td>
<td className="p-4 font-body-md text-on-surface-variant">#KV-5421</td>
<td className="p-4 font-body-md text-on-surface-variant">18 Oct, 2024 | 18:45</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-xl" data-icon="account_balance_wallet" style={{ fontVariationSettings: "\'FILL\' 1" }}>account_balance_wallet</span>
<span className="text-label-md">Wallet</span>
</div>
</td>
<td className="p-4 font-bold text-green-700">₹850.00</td>
<td className="p-4 text-center">
<span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Pending</span>
</td>
<td className="p-4 text-right">
<span className="text-outline-variant font-label-md text-label-md italic">Processing...</span>
</td>
</tr>
{/* Row 4: Failed */}
<tr className="bg-white hover:bg-surface-container transition-colors group">
<td className="p-4 font-body-md text-on-surface">#TXN-8829288</td>
<td className="p-4 font-body-md text-on-surface-variant">#KV-5419</td>
<td className="p-4 font-body-md text-on-surface-variant">15 Oct, 2024 | 11:30</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-xl" data-icon="credit_card">credit_card</span>
<span className="text-label-md">Card</span>
</div>
</td>
<td className="p-4 font-bold text-on-surface-variant">₹5,200.00</td>
<td className="p-4 text-center">
<span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Failed</span>
</td>
<td className="p-4 text-right">
<button onClick={handleRetry} className="bg-primary-container text-white px-3 py-1 rounded text-xs hover:bg-primary transition-colors">Retry</button>
</td>
</tr>
{/* Row 5: Success */}
<tr className="bg-[#FFFDF8] hover:bg-surface-container transition-colors group">
<td className="p-4 font-body-md text-on-surface">#TXN-8829104</td>
<td className="p-4 font-body-md text-on-surface-variant">#KV-5390</td>
<td className="p-4 font-body-md text-on-surface-variant">12 Oct, 2024 | 16:55</td>
<td className="p-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-xl" data-icon="qr_code_2">qr_code_2</span>
<span className="text-label-md">UPI</span>
</div>
</td>
<td className="p-4 font-bold text-green-700">₹2,950.00</td>
<td className="p-4 text-center">
<span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Success</span>
</td>
<td className="p-4 text-right">
<button onClick={handleReceipt} className="text-primary hover:underline font-label-md text-label-md flex items-center justify-end gap-1 w-full">
<span className="material-symbols-outlined text-sm" data-icon="description">description</span>
                                Receipt
                            </button>
</td>
</tr>
</tbody>
</table>
</div>
{/* Pagination */}
<div className="mt-8 flex justify-center items-center gap-4">
<button onClick={() => setPage(Math.max(1, page - 1))} className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface-container transition-colors disabled:opacity-50">
<span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
</button>
<div className="flex items-center gap-2">
<button onClick={() => setPage(1)} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${page === 1 ? 'bg-primary text-white' : 'hover:bg-surface-container'}`}>1</button>
<button onClick={() => setPage(2)} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${page === 2 ? 'bg-primary text-white' : 'hover:bg-surface-container'}`}>2</button>
<button onClick={() => setPage(3)} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${page === 3 ? 'bg-primary text-white' : 'hover:bg-surface-container'}`}>3</button>
</div>
<button onClick={() => setPage(Math.min(3, page + 1))} className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</main>
  );
}