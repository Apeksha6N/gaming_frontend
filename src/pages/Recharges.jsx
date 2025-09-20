import React, { useState } from "react";
import api from "../api/axios";

const Recharges = () => {
  const [formData, setFormData] = useState({
    memberId: "",
    amount: "",
    dateTime: new Date().toISOString().slice(0, 16), // default to current datetime
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!formData.memberId || !formData.amount || !formData.dateTime) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/recharges", formData);
      setMessage("Recharge successful!");
      setFormData({
        memberId: "",
        amount: "",
        dateTime: new Date().toISOString().slice(0, 16),
      });
    } catch (err) {
      setError("Recharge failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "500px", margin: "auto" }}>
      <h2 style={{ marginBottom: "20px", color: "#2c3e50" }}>Recharge Member Account</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          name="memberId"
          placeholder="Member ID"
          value={formData.memberId}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          style={inputStyle}
          min="0"
          step="any"
        />
        <input
          type="datetime-local"
          name="dateTime"
          value={formData.dateTime}
          onChange={handleChange}
          style={inputStyle}
        />
        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Processing..." : "Recharge"}
        </button>
      </form>
      {message && <p style={{ color: "green", marginTop: "15px", fontWeight: "600" }}>{message}</p>}
      {error && <p style={{ color: "red", marginTop: "15px", fontWeight: "600" }}>{error}</p>}
    </div>
  );
};

const inputStyle = {
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "16px",
  outline: "none",
  transition: "border-color 0.3s",
};

const buttonStyle = {
  padding: "12px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#3498db",
  color: "#fff",
  fontSize: "18px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "background-color 0.3s",
};

export default Recharges;
