import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Calendar, CheckCircle2, Clock, Edit3, Trash2, Eye, BarChart3, Target, Users } from "lucide-react";
import React, { useState, useEffect, useMemo } from "react";
import Button from '../../components/Button.jsx';


export default function HomePage() {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Mock user data
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  };

  // Mock plans data
  const [plans, setPlans] = useState([
    {
      id: 1,
      name: "Premium Membership",
      type: "Subscription",
      status: "active",
      expiry: "2024-06-15",
      color: "bg-green-500"
    },
    {
      id: 2,
      name: "Health Insurance",
      type: "Insurance",
      status: "pending",
      expiry: "2024-12-31",
      color: "bg-blue-500"
    },
    {
      id: 3,
      name: "Investment Portfolio",
      type: "Investment",
      status: "active",
      expiry: "2025-03-20",
      color: "bg-purple-500"
    }
  ]);

  // Mock stats
  const stats = [
    { title: "Total Plans", value: "12", icon: BarChart3, change: "+3 this month", color: "text-blue-600" },
    { title: "Active Plans", value: "8", icon: CheckCircle2, change: "2 expiring soon", color: "text-green-600" },
    { title: "Pending Reviews", value: "4", icon: Clock, change: "Needs attention", color: "text-orange-600" },
    { title: "Recommendations", value: "6", icon: Target, change: "2 new today", color: "text-purple-600" }
  ];

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'expired': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleDeletePlan = (id) => {
    // Here you can implement your API call to delete
    setPlans(prev => prev.filter(plan => plan.id !== id));
    navigate(`/plans/deletePlan/${id}`);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      
      {/* Header / Welcome Section */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-purple-700 p-8 mb-8">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Welcome back, {user.name}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Manage your plans and discover new opportunities
              </p>
            </div>
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 shadow-lg flex items-center"
              onClick={() => navigate("/plans/addPlan")}
            >
              <Plus className="w-5 h-5 mr-2" /> Add New Plan
            </Button>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx} className={`transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.title}</p>
                    <p className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Plans Section */}
        <Card className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader className="flex items-center justify-between">
            <CardTitle className={`flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              <Calendar className="w-5 h-5 text-green-600" /> Recent Plans
            </CardTitle>
            <Button variant="outline" size="sm" onClick={() => navigate("/plans")}>
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div key={plan.id} className={`p-4 rounded-lg border transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-3 h-3 rounded-full ${plan.color} flex-shrink-0 mt-1`}></div>
                    <Badge className={getStatusColor(plan.status)}>{plan.status}</Badge>
                  </div>
                  <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                  <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{plan.type}</p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                      Expires: {new Date(plan.expiry).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => navigate(`/plans/editPlan/${plan.id}`)}>
                      <Edit3 className="w-4 h-4 mr-1" /> Edit
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => handleDeletePlan(plan.id)}>
                      <Trash2 className="w-4 h-4 mr-1" /> Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
