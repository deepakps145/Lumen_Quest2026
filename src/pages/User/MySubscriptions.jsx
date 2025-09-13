import React, { useState, useEffect } from "react";
import Button from "../../components/Button";

import { 
  RefreshCcw, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  XCircle, 
  Download, 
  Search,
  CheckCircle
} from "lucide-react";

// Mock subscription data (aligned with SUBSCRIPTIONS + BILLING_INFORMATION)
const mockSubscriptions = [
  {
    subscription_id: 1,
    product_id: 101,
    planName: "Pro Cloud Storage",
    subscription_type: "monthly",
    status: "active",
    start_date: "2024-01-15",
    last_renewed_date: "2024-02-15",
    terminated_date: null,
    expiryDate: "2024-03-15",
    pricePerMonth: 29.99,
    currentUsage: 120,
    maxUsage: 500,
    usageUnit: "GB",
    billing: {
      billing_id: 501,
      amount: 29.99,
      billing_date: "2024-02-15",
      payment_status: "paid"
    }
  },
  {
    subscription_id: 2,
    product_id: 102,
    planName: "Premium Analytics",
    subscription_type: "monthly",
    status: "active",
    start_date: "2024-02-01",
    last_renewed_date: "2024-03-01",
    terminated_date: null,
    expiryDate: "2024-04-01",
    pricePerMonth: 49.99,
    currentUsage: 85,
    maxUsage: 100,
    usageUnit: "Reports",
    billing: {
      billing_id: 502,
      amount: 49.99,
      billing_date: "2024-03-01",
      payment_status: "paid"
    }
  }
];

export default function MySubscriptions() {
  const [subscriptions, setSubscriptions] = useState(mockSubscriptions);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    let filtered = mockSubscriptions.filter(sub => 
      sub.planName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (statusFilter === "All" || sub.status === statusFilter)
    );
    setSubscriptions(filtered);
  }, [searchTerm, statusFilter]);

  const handleRenew = (id) => alert(`Renew subscription ${id}`);
  const handleCancel = (id) => alert(`Cancel subscription ${id}`);
  const handleDownloadInvoice = (id) => alert(`Download invoice for subscription ${id}`);

  const formatDate = (date) => new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">My Subscriptions</h1>

        {/* Search + Filters */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input
              placeholder="Search subscriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 h-10 rounded-md bg-slate-900 border border-slate-700 text-slate-100"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-md bg-slate-900 border border-slate-700 text-slate-100"
          >
            <option value="All">All</option>
            <option value="active">Active</option>
            <option value="PAUSED">Paused</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Subscription List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subscriptions.map((sub) => (
            <Card key={sub.subscription_id} className="bg-slate-800 border border-slate-700 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-white">{sub.planName}</h3>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  sub.status === "active" ? "bg-green-600" : "bg-gray-600"
                }`}>
                  {sub.status}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-2">
                Started: {formatDate(sub.start_date)} | Expires: {formatDate(sub.expiryDate)}
              </p>
              <p className="text-sm text-slate-400 mb-2">
                Last Billed: {formatDate(sub.billing.billing_date)} – ${sub.billing.amount} ({sub.billing.payment_status})
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => handleRenew(sub.subscription_id)}>
                  <RefreshCcw className="w-4 h-4 mr-1" /> Renew
                </Button>
                <Button size="sm" variant="outline" className="text-red-400" onClick={() => handleCancel(sub.subscription_id)}>
                  <XCircle className="w-4 h-4 mr-1" /> Cancel
                </Button>
              </div>
              <Button size="sm" variant="ghost" className="w-full mt-3" onClick={() => handleDownloadInvoice(sub.billing.billing_id)}>
                <Download className="w-4 h-4 mr-1" /> Download Invoice
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
