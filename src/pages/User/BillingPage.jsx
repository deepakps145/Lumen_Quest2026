import React, { useState, useEffect, useMemo } from "react";
import Button from '../../components/Button.jsx';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  RefreshCw,
  XCircle,
  Download,
  Search,
  Bell,
  CreditCard,
  CheckCircle,
  PauseCircle,
  Clock
} from "lucide-react";

// --- MOCK DATA ---
const mockSubscriptions = [
  {
    subscription_id: 'sub_1',
    product_id: 'prod_pro',
    planName: 'Pro Plan',
    subscription_type: 'Monthly',
    status: 'Active',
    start_date: '2023-01-15',
    last_renewed_date: '2024-01-15',
    terminated_date: null,
    expiryDate: '2024-02-15',
    pricePerMonth: 29.99,
    currentUsage: 350,
    maxUsage: 500,
    usageUnit: 'GB',
    billing: {
      last_billed_date: '2024-01-15',
      amount: 29.99,
      payment_status: 'Paid',
    },
  },
  {
    subscription_id: 'sub_2',
    product_id: 'prod_team',
    planName: 'Team Plan',
    subscription_type: 'Annual',
    status: 'Paused',
    start_date: '2023-06-01',
    last_renewed_date: '2023-06-01',
    terminated_date: null,
    expiryDate: '2024-06-01',
    pricePerMonth: 75.00,
    currentUsage: 800,
    maxUsage: 2000,
    usageUnit: 'GB',
    billing: {
      last_billed_date: '2023-06-01',
      amount: 900.00,
      payment_status: 'Paid',
    },
  },
  {
    subscription_id: 'sub_3',
    product_id: 'prod_basic',
    planName: 'Basic Plan',
    subscription_type: 'Monthly',
    status: 'Cancelled',
    start_date: '2023-11-10',
    last_renewed_date: '2023-12-10',
    terminated_date: '2024-01-10',
    expiryDate: '2024-01-10',
    pricePerMonth: 9.99,
    currentUsage: 45,
    maxUsage: 50,
    usageUnit: 'GB',
    billing: {
      last_billed_date: '2023-12-10',
      amount: 9.99,
      payment_status: 'Paid',
    },
  },
];

const mockBillingHistory = [
  {
    billing_id: 'bill_1',
    subscription_id: 'sub_1',
    planName: 'Pro Plan',
    billing_date: '2024-01-15',
    amount: 29.99,
    payment_status: 'Paid',
    next_billing_date: '2024-02-15',
  },
  {
    billing_id: 'bill_2',
    subscription_id: 'sub_1',
    planName: 'Pro Plan',
    billing_date: '2023-12-15',
    amount: 29.99,
    payment_status: 'Paid',
    next_billing_date: '2024-01-15',
  },
  {
    billing_id: 'bill_3',
    subscription_id: 'sub_2',
    planName: 'Team Plan (Annual)',
    billing_date: '2023-06-01',
    amount: 900.00,
    payment_status: 'Paid',
    next_billing_date: '2024-06-01',
  },
   {
    billing_id: 'bill_4',
    subscription_id: 'sub_3',
    planName: 'Basic Plan',
    billing_date: '2023-12-10',
    amount: 9.99,
    payment_status: 'Paid',
    next_billing_date: '2024-01-10',
  },
   {
    billing_id: 'bill_5',
    subscription_id: 'sub_x',
    planName: 'One-time Purchase',
    billing_date: '2023-11-20',
    amount: 150.00,
    payment_status: 'Failed',
    next_billing_date: null,
  },
];


// --- HELPER FUNCTIONS ---
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const getStatusStyles = (status) => {
  switch (status) {
    case 'Active': return 'bg-green-500/10 text-green-400 border-green-500/20';
    case 'Paused': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
    case 'Cancelled': return 'bg-red-500/10 text-red-400 border-red-500/20';
    default: return 'bg-slate-700 text-slate-400 border-slate-600';
  }
};

const getPaymentStatusStyles = (status) => {
    switch(status) {
        case 'Paid': return 'bg-green-500/10 text-green-400 border-green-500/20';
        case 'Failed': return 'bg-red-500/10 text-red-400 border-red-500/20';
        case 'Pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
        default: return 'bg-slate-700 text-slate-400 border-slate-600';
    }
}

// --- MAIN COMPONENT ---
export default function UserBilling() {
  // State for subscriptions
  const [subSearchTerm, setSubSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  
  // State for billing
  const [billSearchTerm, setBillSearchTerm] = useState("");

  const filteredSubscriptions = useMemo(() => {
    return mockSubscriptions
      .filter(sub => sub.planName.toLowerCase().includes(subSearchTerm.toLowerCase()))
      .filter(sub => statusFilter === 'All' || sub.status === statusFilter);
  }, [subSearchTerm, statusFilter]);

  const filteredBillingHistory = useMemo(() => {
    return mockBillingHistory
      .filter(bill => bill.planName.toLowerCase().includes(billSearchTerm.toLowerCase()));
  }, [billSearchTerm]);

  return (
    <div className="bg-slate-900 text-slate-300 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Billing & Subscriptions</h1>
          <p className="text-lg text-slate-400">Manage your plans and view your payment history.</p>
        </header>

        {/* Subscriptions Section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3"><Bell /> Your Subscriptions</h2>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input 
                  placeholder="Search plans..." 
                  className="bg-slate-800 border-slate-700 pl-10 w-48" 
                  value={subSearchTerm}
                  onChange={(e) => setSubSearchTerm(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40 bg-slate-800 border-slate-700">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700 text-white">
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Paused">Paused</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSubscriptions.map(sub => (
              <Card key={sub.subscription_id} className="bg-slate-800/50 border-slate-700 text-slate-300 flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl font-bold text-white">{sub.planName} <span className="text-base font-normal text-slate-400">({sub.subscription_type})</span></CardTitle>
                    <Badge className={getStatusStyles(sub.status)}>
                        {sub.status === 'Active' && <CheckCircle className="w-3 h-3 mr-1.5"/>}
                        {sub.status === 'Paused' && <PauseCircle className="w-3 h-3 mr-1.5"/>}
                        {sub.status === 'Cancelled' && <XCircle className="w-3 h-3 mr-1.5"/>}
                        {sub.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow">
                   <div className="space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-slate-400">Start Date:</span><span>{formatDate(sub.start_date)}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Last Renewed:</span><span>{formatDate(sub.last_renewed_date)}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Next Billing/Expiry:</span><span>{formatDate(sub.expiryDate)}</span></div>
                   </div>
                   <div className="space-y-2">
                        <div className="flex justify-between text-sm"><span className="text-slate-400">Current Usage</span><span>{sub.currentUsage} / {sub.maxUsage} {sub.usageUnit}</span></div>
                        <Progress value={(sub.currentUsage / sub.maxUsage) * 100} className="h-2 [&>div]:bg-emerald-500" />
                   </div>
                   <div className="border-t border-slate-700 pt-4 space-y-2 text-sm">
                        <div className="flex justify-between"><span className="text-slate-400">Last Bill:</span><span>{formatDate(sub.billing.last_billed_date)}</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">Amount:</span><span>${sub.billing.amount.toFixed(2)}</span></div>
                        <div className="flex justify-between items-center"><span className="text-slate-400">Status:</span><Badge variant="outline" className={getPaymentStatusStyles(sub.billing.payment_status)}>{sub.billing.payment_status}</Badge></div>
                   </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                    <Button variant="outline" className="w-full border-slate-600 hover:bg-slate-700 hover:text-white" onClick={() => alert(`Renew action for ${sub.planName}`)}><RefreshCw className="w-4 h-4 mr-2"/>Renew</Button>
                    <Button variant="destructive" className="w-full bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600/40" onClick={() => alert(`Cancel action for ${sub.planName}`)}><XCircle className="w-4 h-4 mr-2"/>Cancel</Button>
                    <Button variant="ghost" className="w-full hover:bg-slate-700" onClick={() => alert(`Download invoice for ${sub.planName}`)}><Download className="w-4 h-4 mr-2"/>Invoice</Button>
                </CardFooter>
              </Card>
            ))}
             {filteredSubscriptions.length === 0 && <p className="text-slate-500 lg:col-span-2 text-center py-8">No subscriptions match your criteria.</p>}
          </div>
        </section>

        {/* Billing History Section */}
        <section>
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3"><CreditCard /> Billing History</h2>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input 
                  placeholder="Search by plan name..." 
                  className="bg-slate-800 border-slate-700 pl-10 w-64"
                  value={billSearchTerm}
                  onChange={(e) => setBillSearchTerm(e.target.value)}
                />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredBillingHistory.map(bill => (
                <Card key={bill.billing_id} className="bg-slate-800/50 border-slate-700 text-slate-300">
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-white text-lg">{bill.planName}</h3>
                            <p className="text-sm text-slate-400">Billed on: {formatDate(bill.billing_date)}</p>
                            {bill.next_billing_date && <p className="text-sm text-slate-400">Next bill: {formatDate(bill.next_billing_date)}</p>}
                        </div>
                        <div className="text-right flex flex-col items-end gap-2">
                            <p className="text-xl font-bold text-white">${bill.amount.toFixed(2)}</p>
                            <Badge variant="outline" className={getPaymentStatusStyles(bill.payment_status)}>{bill.payment_status}</Badge>
                            <Button variant="ghost" size="sm" className="mt-2 text-xs" onClick={() => alert(`Download invoice ${bill.billing_id}`)}><Download className="w-3 h-3 mr-2" /> Download Invoice</Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
            {filteredBillingHistory.length === 0 && <p className="text-slate-500 lg:col-span-2 text-center py-8">No billing records match your criteria.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}