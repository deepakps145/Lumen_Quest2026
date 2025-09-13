import React, { useState } from "react";

export default function ManageDiscounts() {
  const [discounts, setDiscounts] = useState([
    { id: 1, code: "SUMMER20", type: "Percentage", value: "20%", condition: "Seasonal Offer (June-Aug)", validFrom: "2025-06-01", validTo: "2025-08-31", status: "Active" },
    { id: 2, code: "FLAT50", type: "Flat", value: "$50", condition: "Min Spend $200", validFrom: "2025-01-01", validTo: "2025-12-31", status: "Inactive" },
    { id: 3, code: "WELCOME10", type: "Percentage", value: "10%", condition: "First Order Only", validFrom: "2025-09-01", validTo: "2025-12-31", status: "Active" },
    { id: 4, code: "REFER25", type: "Flat", value: "$25", condition: "Referral Discount", validFrom: "2025-02-01", validTo: "2025-12-31", status: "Inactive" },
    { id: 5, code: "INDIA15", type: "Percentage", value: "15%", condition: "Region: India Only", validFrom: "2025-03-01", validTo: "2025-06-30", status: "Active" },
    { id: 6, code: "UNLIMITED30", type: "Percentage", value: "30%", condition: "Unlimited Data Plans", validFrom: "2025-04-10", validTo: "2025-06-15", status: "Active" },
    { id: 7, code: "BIRTHDAY50", type: "Flat", value: "$50", condition: "Birthday Month", validFrom: "2025-05-01", validTo: "2025-05-31", status: "Inactive" },
    { id: 8, code: "STUDENT5", type: "Percentage", value: "5%", condition: "Student ID Required", validFrom: "2025-01-01", validTo: "2025-12-31", status: "Active" },
    { id: 9, code: "VIP100", type: "Flat", value: "$100", condition: "High-value Customer", validFrom: "2025-06-01", validTo: "2025-12-31", status: "Inactive" },
    { id: 10, code: "FLASH10", type: "Percentage", value: "10%", condition: "24-Hour Flash Sale", validFrom: "2025-09-14", validTo: "2025-09-15", status: "Active" }
  ]);

  const [newDiscount, setNewDiscount] = useState({
    code: "",
    type: "Percentage",
    value: "",
    condition: "",
    validFrom: "",
    validTo: "",
    status: "Active",
  });

  const handleInputChange = e => {
    const { name, value } = e.target;
    setNewDiscount(prev => ({ ...prev, [name]: value }));
  };

  const addDiscount = () => {
    if (!newDiscount.code || !newDiscount.value || !newDiscount.validFrom || !newDiscount.validTo) {
      alert("Please fill in all required fields.");
      return;
    }
    const maxId = discounts.length > 0 ? Math.max(...discounts.map(d => d.id)) : 0;
    setDiscounts(prev => [...prev, { ...newDiscount, id: maxId + 1 }]);
    setNewDiscount({
      code: "",
      type: "Percentage",
      value: "",
      condition: "",
      validFrom: "",
      validTo: "",
      status: "Active",
    });
  };

  const removeDiscount = id => {
    setDiscounts(prev => prev.filter(d => d.id !== id));
  };

  const toggleStatus = id => {
    setDiscounts(prev =>
      prev.map(d =>
        d.id === id
          ? { ...d, status: d.status === "Active" ? "Inactive" : "Active" }
          : d
      )
    );
  };

  return (
    <div style={{ padding: 40, minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "Inter, Segoe UI, Arial, sans-serif" }}>
      <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 32 }}>Manage Discounts</h1>

      {/* Add Discount Form */}
      <div style={{ display: "flex", gap: 18, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
        <input
          name="code"
          type="text"
          placeholder="Code"
          value={newDiscount.code}
          onChange={handleInputChange}
          style={inputStyle}
        />
        <select name="type" value={newDiscount.type} onChange={handleInputChange} style={selectStyle}>
          <option value="Percentage">Percentage</option>
          <option value="Flat">Flat</option>
        </select>
        <input
          name="value"
          type="text"
          placeholder="Value"
          value={newDiscount.value}
          onChange={handleInputChange}
          style={inputStyle}
        />
        <input
          name="condition"
          type="text"
          placeholder="Condition"
          value={newDiscount.condition}
          onChange={handleInputChange}
          style={inputStyle}
        />
        <input
          name="validFrom"
          type="date"
          value={newDiscount.validFrom}
          onChange={handleInputChange}
          style={inputStyle}
        />
        <input
          name="validTo"
          type="date"
          value={newDiscount.validTo}
          onChange={handleInputChange}
          style={inputStyle}
        />
        <select name="status" value={newDiscount.status} onChange={handleInputChange} style={selectStyle}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button onClick={addDiscount} style={addButtonStyle}>Add Discount</button>
      </div>

      {/* Discounts Table */}
      <table style={{ width: "100%", backgroundColor: "white", borderRadius: 20, boxShadow: "0 6px 32px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <thead style={{ backgroundColor: "#e3fde7", color: "#16a34a", fontWeight: "700" }}>
          <tr>
            <th style={tableThStyle}>Code</th>
            <th style={tableThStyle}>Type</th>
            <th style={tableThStyle}>Value</th>
            <th style={tableThStyle}>Condition</th>
            <th style={tableThStyle}>Valid From</th>
            <th style={tableThStyle}>Valid To</th>
            <th style={tableThStyle}>Status</th>
            <th style={{ ...tableThStyle, textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {discounts.map(discount => (
            <tr key={discount.id} style={{ color: "#207040", borderBottom: "1px solid #a7f2c1" }}>
              <td style={tableTdStyle}>{discount.code}</td>
              <td style={tableTdStyle}>{discount.type}</td>
              <td style={tableTdStyle}>{discount.value}</td>
              <td style={tableTdStyle}>{discount.condition}</td>
              <td style={tableTdStyle}>{discount.validFrom}</td>
              <td style={tableTdStyle}>{discount.validTo}</td>
              <td style={tableTdStyle}>
                <button
                  onClick={() => toggleStatus(discount.id)}
                  style={{
                    padding: "7px 24px",
                    borderRadius: 11,
                    border: "none",
                    fontWeight: 700,
                    fontSize: 17,
                    cursor: "pointer",
                    background: discount.status === "Active" ? "#16a34a" : "#e5e7eb",
                    color: discount.status === "Active" ? "#fff" : "#374151",
                    boxShadow: discount.status === "Inactive" ? "0 3px 10px 0 rgba(120,130,130, .09)" : "none",
                    transition: "background 0.18s, color 0.18s"
                  }}
                  title="Toggle Active/Inactive"
                >
                  {discount.status}
                </button>
              </td>
              <td style={{ ...tableTdStyle, textAlign: "center" }}>
                <button onClick={() => removeDiscount(discount.id)} style={removeButtonStyle} title="Remove Discount">Remove</button>
              </td>
            </tr>
          ))}
          {discounts.length === 0 && (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: 20, color: "#666" }}>
                No discounts available. Please add one.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const tableThStyle = {
  padding: "18px 24px",
  textAlign: "left",
  fontSize: 21,
  borderBottom: "2px solid #a7f2c1",
};

const tableTdStyle = {
  padding: "15px 24px",
  textAlign: "left",
  fontSize: 20,
};

const inputStyle = {
  padding: "10px 14px",
  fontSize: 18,
  borderRadius: 10,
  border: "1px solid #bbbbbb",
  outline: "none",
  flex: "1 1 120px",
};

const selectStyle = {
  padding: "12px 16px",
  fontSize: 18,
  borderRadius: 10,
  border: "1px solid #bbbbbb",
  outline: "none",
};

const addButtonStyle = {
  padding: "12px 26px",
  backgroundColor: "#16a34a",
  color: "white",
  fontWeight: "600",
  fontSize: 18,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
};

const removeButtonStyle = {
  padding: "6px 14px",
  backgroundColor: "#ef4444",
  color: "white",
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: 16,
};
