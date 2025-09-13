import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HiOutlineChartBar } from "react-icons/hi";
import { FaRegListAlt, FaPercent, FaChartPie } from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  // Sidebar modules (only those you have)
  const modules = [
    { label: "Dashboard", icon: <HiOutlineChartBar />, path: "/admin/dashboard" },
    { label: "Manage Plans", icon: <FaRegListAlt />, path: "/admin/manageplans" },
    { label: "Manage Discounts", icon: <FaPercent />, path: "/admin/managediscounts" },
    { label: "Analytics", icon: <FaChartPie />, path: "/admin/analytics" },
  ];

  // Main dashboard stat cards data
  const stats = [
    { label: "Total Plans", value: 10, color: "#2563eb" },
    { label: "Total Discounts", value: 5, color: "#16a34a" },
    { label: "Total Users", value: 1234, color: "#f59e42" },
    { label: "Total Subscriptions", value: 567, color: "#7c3aed" }
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Inter, Segoe UI, Arial, sans-serif", background: "#fafbfc" }}>
      {/* Sidebar */}
      <aside style={{
        width: 220,
        background: "#fff",
        borderRight: "1px solid #f1f1f5",
        paddingTop: 28,
        paddingBottom: 28,
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh"
      }}>
        <div style={{ fontSize: 28, fontWeight: 800, textAlign: "center", marginBottom: 36, color: "#7c3aed", letterSpacing: 1 }}>
          MODULES
        </div>
        {modules.map(module => {
          const active = location.pathname === module.path;
          return (
            <div key={module.label}
              onClick={() => navigate(module.path)}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "16px 40px 16px 32px",
                marginBottom: 6,
                cursor: "pointer",
                borderRadius: 13,
                fontWeight: 700,
                fontSize: 18,
                color: active ? "#7c3aed" : "#1e2637",
                background: active ? "#eeeeff" : "transparent",
                transition: "background 0.14s"
              }}
            >
              <span style={{ marginRight: 14, fontSize: 22 }}>{module.icon}</span>
              {module.label}
            </div>
          );
        })}
        <div style={{ marginTop: "auto", padding: "22px 32px", borderRadius: 13, background: "#f1f5f9", fontSize: 16, color: "#64748b", fontWeight: 600 }}>
          <div style={{ fontWeight: 700, marginBottom: 7 }}>Help & Support</div>
          Need assistance? <br />
          <span style={{ color: "#7c3aed", fontWeight: 700, cursor: "pointer" }}>Contact us.</span>
        </div>
      </aside>

      {/* Main dashboard area */}
      <main style={{ flex: 1, padding: "36px 40px" }}>
        {/* Heading */}
        <h1 style={{ fontWeight: 800, fontSize: 60, marginBottom: 56, color: "#262845", letterSpacing: ".018em" }}>
          Dashboard
        </h1>

        {/* Stat cards */}
        <div style={{ display: "flex", gap: 52, marginBottom: 32, flexWrap: "wrap" }}>
          {stats.map(({ label, value, color }) => (
            <div key={label} style={{
              backgroundColor: "#fff",
              borderRadius: 27,
              boxShadow: "0 6px 32px rgba(0,0,0,0.08)",
              padding: "44px 52px",
              width: 340,
              height: 170,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "start",
              userSelect: "none"
            }}>
              <div style={{ fontWeight: 600, fontSize: 28, color: "#484958", marginBottom: 18 }}>
                {label}
              </div>
              <div style={{ fontWeight: 900, fontSize: 48, color }}>{value}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
