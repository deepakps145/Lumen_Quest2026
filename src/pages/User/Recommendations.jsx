import React, { useState, useMemo } from "react";
import Button from "../../components/Button";

import { Check, Flame, Heart, Sparkles, Star } from "lucide-react";

// Mock Subscription Plans (aligned with SUBSCRIPTION_PLANS)
const allPlans = [
  {
    product_id: 101,
    name: "Pro Cloud Storage",
    price: 29.99,
    status: "Active",
    description: "500 GB storage with backup support",
    duration_type: "monthly",
    isPopular: true,
    isTrending: true,
    features: ["500 GB Storage", "24/7 Support", "Secure Encryption"]
  },
  {
    product_id: 102,
    name: "AI Analytics Plus",
    price: 159.99,
    status: "Active",
    description: "Unlimited reports with AI dashboards",
    duration_type: "monthly",
    isPopular: false,
    isTrending: true,
    features: ["Unlimited Reports", "AI Dashboards", "API Access"]
  }
];

// Plan Card Component
const PlanCard = ({ plan, onSave, isSaved }) => {
  return (
    <Card className="bg-slate-800 border border-slate-700 text-slate-200 p-6 flex flex-col justify-between">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-bold text-white">{plan.name}</h3>
        {plan.isPopular && (
          <span className="text-xs px-2 py-1 rounded bg-emerald-600/20 text-emerald-400 flex items-center gap-1">
            <Star className="w-3 h-3" /> Popular
          </span>
        )}
      </div>
      <p className="text-3xl font-bold mb-2">${plan.price}<span className="text-sm text-slate-400">/{plan.duration_type}</span></p>
      <p className="text-slate-400 mb-3">{plan.description}</p>
      <ul className="space-y-2 mb-4">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm">
            <Check className="w-4 h-4 text-emerald-400" /> {f}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2">
        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">Subscribe</Button>
        <Button variant="outline" className={`border-slate-600 ${isSaved ? "text-red-400" : "text-slate-300"}`} onClick={onSave}>
          <Heart className="w-4 h-4" /> {isSaved ? "Saved" : "Save"}
        </Button>
      </div>
    </Card>
  );
};

export default function Recommendations() {
  const [savedPlans, setSavedPlans] = useState([]);

  const handleSavePlan = (id) => {
    setSavedPlans((prev) => prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]);
  };

  const trendingPlans = allPlans.filter((p) => p.isTrending);

  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Find Your Perfect Plan
          </h1>
          <p className="text-lg text-slate-400 mt-2">Choose from flexible subscription options.</p>
        </header>

        {/* Trending Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Flame className="text-orange-400" /> Trending Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trendingPlans.map((plan) => (
              <PlanCard 
                key={plan.product_id}
                plan={plan}
                isSaved={savedPlans.includes(plan.product_id)}
                onSave={() => handleSavePlan(plan.product_id)}
              />
            ))}
          </div>
        </section>

        {/* All Plans */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="text-yellow-400" /> All Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allPlans.map((plan) => (
              <PlanCard 
                key={plan.product_id}
                plan={plan}
                isSaved={savedPlans.includes(plan.product_id)}
                onSave={() => handleSavePlan(plan.product_id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
