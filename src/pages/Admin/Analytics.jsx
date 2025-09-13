import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";

const barData = [
  { month: "Jan", active: 120, cancelled: 30 },
  { month: "Feb", active: 150, cancelled: 40 },
  { month: "Mar", active: 170, cancelled: 50 },
  { month: "Apr", active: 140, cancelled: 33 },
  { month: "May", active: 190, cancelled: 37 },
  { month: "Jun", active: 210, cancelled: 22 },
];

const pieData = [
  { name: "Basic Plan", value: 400 },
  { name: "Pro Plan", value: 300 },
  { name: "Enterprise Plan", value: 300 },
  { name: "Other", value: 200 },
];

const COLORS = ['#2563eb', '#16a34a', '#7c3aed', '#fec84b'];

export default function Analytics() {
  return (
    <div style={{
      padding: 48,
      fontFamily: "Inter, Segoe UI, Arial, sans-serif",
      backgroundColor: "#f8fafc",
      minHeight: "100vh",
      color: "#1e293b"
    }}>
      <h1 style={{
        fontSize: 44,
        fontWeight: 700,
        marginBottom: 48,
        letterSpacing: ".02em",
        color: "#111827",
      }}>
        Analytics
      </h1>

      <div style={{
        display: "flex",
        gap: 48,
        justifyContent: "center",
        flexWrap: "wrap",
      }}>
        {/* Bar Chart Card */}
        <div style={{
          flex: "1 1 480px",
          background: "white",
          borderRadius: 20,
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.07)",
          padding: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: 320
        }}>
          <h2 style={{
            fontWeight: 700,
            color: "#2563eb",
            fontSize: 26,
            marginBottom: 24,
            textAlign: "center"
          }}>
            Subscriptions Over Last 6 Months
          </h2>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={barData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 14 }} />
              <YAxis tick={{ fontSize: 14 }} />
              <Tooltip />
              <Legend verticalAlign="top" wrapperStyle={{fontSize: 14, fontWeight: 600}}/>
              <Bar dataKey="active" fill="#2563eb" name="Active Subscribers" radius={[8, 8, 0, 0]} />
              <Bar dataKey="cancelled" fill="#ef4444" name="Cancelled Subscribers" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart Card */}
        <div style={{
          flex: "1 1 400px",
          background: "white",
          borderRadius: 20,
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.07)",
          padding: 28,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: 320
        }}>
          <h2 style={{
            fontWeight: 700,
            color: "#7c3aed",
            fontSize: 26,
            marginBottom: 24,
            textAlign: "center"
          }}>
            Plan Distribution
          </h2>

          <PieChart width={320} height={320}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={110}
              dataKey="value"
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
              fill="#8884d8"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>

          <div style={{ marginTop: 24, width: "100%", maxWidth: 320, fontSize: 16, color: "#475569" }}>
            {pieData.map((plan) => (
              <div key={plan.name} style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
                <span style={{
                  width: 18,
                  height: 18,
                  backgroundColor: COLORS[pieData.indexOf(plan) % COLORS.length],
                  borderRadius: "50%",
                  marginRight: 10
                }} />
                <span>{plan.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
