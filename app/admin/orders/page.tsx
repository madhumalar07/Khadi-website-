export default function OrderFulfillment() {
  const orders = [
    {
        id: "ORD-12-OCT-2023-0822",
        customer: "Ananya Sharma",
        item: "Indigo Block Print Saree (Natural Colors)",
        status: "weaving", // received, assigned, weaving, qc, shipped
        priority: true,
        note: "Artisan Ramesh Weaver has completed 60% of the weaving. The indigo dye batch passed color fastness tests this morning.",
    },
    {
        id: "ORD-10-OCT-2023-0419",
        customer: "Vikram Mehta",
        item: "Hand-spun Khadi Silk Kurta (Natural Tan)",
        status: "assigned",
        priority: false,
    },
    {
        id: "ORD-05-OCT-2023-0112",
        customer: "Meeta Iyer",
        item: "Zari Border Table Linen Set (Saffron Tint)",
        status: "qc",
        priority: false,
    }
  ];

  const steps = [
    { id: "received", label: "Order Received" },
    { id: "assigned", label: "Artisan Assigned" },
    { id: "weaving", label: "Weaving in Progress" },
    { id: "qc", label: "Quality Check" },
    { id: "shipped", label: "Shipped" }
  ];

  const getStepIndex = (status: string) => steps.findIndex(s => s.id === status);

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10 border-b border-[#C49A6C]/20 pb-6">
        <h1 className="font-display-md text-[#3E2723]">Order Fulfillment</h1>
        <p className="font-body-md text-on-surface-variant mt-1 italic">Tracking the journey from thread to masterpiece.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#FFFDF8] p-5 rounded-xl border border-[#E8D5B7] shadow-sm text-center">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-2 block">Active Orders</span>
            <span className="font-display-md text-[#3E2723] text-3xl">24</span>
        </div>
        <div className="bg-[#FFFDF8] p-5 rounded-xl border border-[#E8D5B7] shadow-sm text-center">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-2 block">In Weaving</span>
            <span className="font-display-md text-[#3E2723] text-3xl">12</span>
        </div>
        <div className="bg-[#FFFDF8] p-5 rounded-xl border border-[#E8D5B7] shadow-sm text-center">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-2 block">QC Process</span>
            <span className="font-display-md text-[#3E2723] text-3xl">05</span>
        </div>
        <div className="bg-[#FFFDF8] p-5 rounded-xl border border-[#E8D5B7] shadow-sm text-center">
            <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-2 block">Ready to Ship</span>
            <span className="font-display-md text-[#3E2723] text-3xl">07</span>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order, idx) => {
            const currentIndex = getStepIndex(order.status);
            
            return (
                <div key={idx} className="bg-[#FFFDF8] rounded-xl border border-[#E8D5B7] shadow-sm p-6 relative overflow-hidden">
                    {order.priority && (
                        <div className="absolute top-4 right-4 bg-orange-100 text-orange-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                            Priority
                        </div>
                    )}
                    
                    <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <span className="text-[10px] text-outline font-label-md uppercase tracking-wider">{order.id}</span>
                            <h3 className="font-headline-sm text-[#3E2723] mt-1">{order.customer}</h3>
                            <p className="font-body-sm text-sm text-on-surface-variant">{order.item}</p>
                        </div>
                    </div>

                    {/* Progress Tracker */}
                    <div className="relative py-4">
                        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[#E8D5B7] -translate-y-1/2 z-0"></div>
                        <div className="absolute top-1/2 left-0 h-[2px] bg-[#8B5E3C] -translate-y-1/2 z-0 transition-all duration-500" style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}></div>
                        
                        <div className="flex justify-between items-center relative z-10 w-full">
                            {steps.map((step, sIdx) => {
                                const isCompleted = sIdx <= currentIndex;
                                const isCurrent = sIdx === currentIndex;
                                
                                return (
                                    <div key={step.id} className="flex flex-col items-center gap-2">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 bg-[#FFFDF8] transition-colors
                                            ${isCompleted ? 'border-[#8B5E3C] text-[#8B5E3C]' : 'border-[#E8D5B7] text-transparent'}`}>
                                            <span className="material-symbols-outlined text-[14px]">{isCompleted ? 'check' : 'circle'}</span>
                                        </div>
                                        <span className={`text-[10px] font-label-md text-center max-w-[80px] leading-tight ${isCurrent ? 'text-[#8B5E3C] font-bold' : 'text-outline'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Note & Action */}
                    <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-t border-[#E8D5B7]/50 pt-4">
                        <div className="flex-1">
                            {order.note && (
                                <p className="text-sm font-body-sm text-on-surface-variant italic border-l-2 border-[#C49A6C] pl-3 py-1 bg-[#F5ECD7]/30">
                                    "{order.note}"
                                </p>
                            )}
                        </div>
                        <button className="text-xs font-label-md border border-[#8B5E3C] text-[#8B5E3C] px-4 py-2 rounded hover:bg-[#F5ECD7] transition-colors whitespace-nowrap">
                            View Details
                        </button>
                    </div>
                </div>
            )
        })}
      </div>
    </div>
  );
}
