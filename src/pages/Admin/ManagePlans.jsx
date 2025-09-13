import React, { useState } from "react";

export default function ManagePlans() {
  const [plans, setPlans] = useState([
    { id: 1, name: "Basic", price: 9.99, quota: 50, status: "Active" },
    { id: 2, name: "Standard", price: 14.99, quota: 100, status: "Active" },
    { id: 3, name: "Pro", price: 19.99, quota: 150, status: "Active" },
    { id: 4, name: "Business", price: 29.99, quota: 300, status: "Inactive" },
    { id: 5, name: "Enterprise", price: 49.99, quota: 500, status: "Active" }
  ]);

  const [newPlan, setNewPlan] = useState({
    name: "",
    price: "",
    quota: "",
    status: "Active",
  });

  // NEW: Filter state variable
  const [filterStatus, setFilterStatus] = useState("All");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPlan(prev => ({ ...prev, [name]: value }));
  };

  const addPlan = () => {
    if (!newPlan.name || !newPlan.price || !newPlan.quota) {
      alert("Please fill in all fields");
      return;
    }
    const maxId = plans.length > 0 ? Math.max(...plans.map(p => p.id)) : 0;
    const planToAdd = {
      ...newPlan,
      id: maxId + 1,
      price: parseFloat(newPlan.price),
      quota: parseInt(newPlan.quota, 10),
    };
    setPlans(prev => [...prev, planToAdd]);
    setNewPlan({ name: "", price: "", quota: "", status: "Active" });
  };

  const removePlan = id => {
    setPlans(prev => prev.filter(p => p.id !== id));
  };

  const toggleStatus = id => {
    setPlans(prev =>
      prev.map(plan =>
        plan.id === id
          ? { ...plan, status: plan.status === "Active" ? "Inactive" : "Active" }
          : plan
      )
    );
  };

  // NEW: Implements the filtering logic
  const displayedPlans = filterStatus === "All"
    ? plans
    : plans.filter(plan => plan.status === filterStatus);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        fontFamily: "Inter, Segoe UI, Arial, sans-serif",
        padding: "0 0 40px 0",
      }}
    >
      <div
        style={{
          fontSize: 54,
          fontWeight: 800,
          marginLeft: 60,
          marginTop: 40,
          marginBottom: 38,
        }}
      >
        Manage Plans
      </div>

      <div
        style={{
          margin: "0 auto 32px auto",
          maxWidth: 1280,
          background: "#e8f0fe",
          borderRadius: 28,
          boxShadow: "0 6px 32px 0 rgba(37,99,235,0.06)",
          padding: 24,
        }}
      >
        {/* Add new plan form WITH filter */}
        <div style={{ display: "flex", gap: 24, marginBottom: 24, alignItems: "center" }}>
          {/* FILTER DROPDOWN - for table, not for adding */}
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            style={{ ...selectStyle, minWidth: 140, fontWeight: 700, background: "#fff" }}
            title="Filter Plans"
          >
            <option value="All">Show: All</option>
            <option value="Active">Show: Active</option>
            <option value="Inactive">Show: Inactive</option>
          </select>

          {/* Add Plan fields */}
          <input
            name="name"
            type="text"
            placeholder="Plan Name"
            value={newPlan.name}
            onChange={handleInputChange}
            style={inputStyle}
          />
          <input
            name="price"
            type="number"
            placeholder="Price"
            value={newPlan.price}
            onChange={handleInputChange}
            style={inputStyle}
          />
          <input
            name="quota"
            type="number"
            placeholder="Monthly Quota (GB)"
            value={newPlan.quota}
            onChange={handleInputChange}
            style={inputStyle}
          />
          <select
            name="status"
            value={newPlan.status}
            onChange={handleInputChange}
            style={selectStyle}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button onClick={addPlan} style={addButtonStyle}>
            Add Plan
          </button>
        </div>

        {/* Plans table */}
        <table style={{ width: "100%", fontSize: 22, borderSpacing: 0 }}>
          <thead>
            <tr style={{ color: "#2563eb", fontWeight: 700 }}>
              <th style={tableThStyle}>Name</th>
              <th style={tableThStyle}>Price ($)</th>
              <th style={tableThStyle}>Monthly Quota (GB)</th>
              <th style={tableThStyle}>Status</th>
              <th style={{ ...tableThStyle, textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedPlans.map(plan => (
              <tr key={plan.id} style={{ background: "#e8f0fe" }}>
                <td style={tableTdStyle}>{plan.name}</td>
                <td style={tableTdStyle}>{plan.price.toFixed(2)}</td>
                <td style={tableTdStyle}>{plan.quota}</td>
                <td style={tableTdStyle}>
                  <button
                    onClick={() => toggleStatus(plan.id)}
                    style={{
                      padding: "10px 38px",
                      borderRadius: 15,
                      border: "none",
                      fontWeight: 700,
                      fontSize: 20,
                      cursor: "pointer",
                      background: plan.status === "Active" ? "#16a34a" : "#e5e7eb",
                      color: plan.status === "Active" ? "#fff" : "#374151",
                      boxShadow: plan.status === "Inactive" ? "0 3px 10px 0 rgba(120,130,130, .11)" : "none",
                      transition: "background 0.18s, color 0.18s"
                    }}
                    title="Toggle Active/Inactive"
                  >
                    {plan.status}
                  </button>
                </td>
                <td style={{ ...tableTdStyle, textAlign: "center" }}>
                  <button
                    onClick={() => removePlan(plan.id)}
                    style={removeButtonStyle}
                    title="Remove Plan"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
            {displayedPlans.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: 24, color: "#777" }}>
                  No plans available. Please add new plans.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tableThStyle = {
  padding: "18px 24px",
  textAlign: "left",
  fontSize: 21,
  background: "#e8f0fe",
  borderBottom: "2px solid #c6dafc",
};

const tableTdStyle = {
  padding: "15px 24px",
  textAlign: "left",
  fontSize: 20,
  color: "#203050",
  borderBottom: "1px solid #c6dafc",
};

const inputStyle = {
  padding: "10px 14px",
  fontSize: 18,
  borderRadius: 10,
  border: "1px solid #bbbbbb",
  outline: "none",
  flex: "1 1 180px",
};

const selectStyle = {
  padding: "12px 16px",
  fontSize: 18,
  borderRadius: 10,
  border: "1px solid #bbbbbb",
  outline: "none",
};

const addButtonStyle = {
  padding: "14px 28px",
  backgroundColor: "#2563eb",
  color: "white",
  fontWeight: "700",
  fontSize: 20,
  borderRadius: 14,
  border: "none",
  cursor: "pointer",
};

const removeButtonStyle = {
  padding: "11px 28px",
  backgroundColor: "#ef4444",
  color: "white",
  borderRadius: 14,
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: 20,
};
