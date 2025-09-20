import React, { useState } from "react";
import api from "../api/axios";

const Transactions = () => {
  const [memberId, setMemberId] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    if (!memberId) {
      setError("Please enter a member ID");
      return;
    }
    setLoading(true);
    setError("");
    setTransactions([]);
    try {
      const response = await api.get(`/transactions/${memberId}`);
      setTransactions(response.data);
      if (response.data.length === 0) {
        setError("No transactions found for this member.");
      }
    } catch (err) {
      setError("Failed to fetch transactions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <h2 style={{ marginBottom: "20px", color: "#2c3e50" }}>Transactions History</h2>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Member ID"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          style={inputStyle}
        />
        <button onClick={fetchTransactions} style={buttonStyle} disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      {error && <p style={{ color: "red", fontWeight: "600" }}>{error}</p>}

      {transactions.length > 0 && (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Member ID</th>
              <th>Amount</th>
              <th>Game</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{new Date(tx.date).toLocaleString()}</td>
                <td>{tx.memberId}</td>
                <td>{tx.amount}</td>
                <td>{tx.game}</td>
                <td>{tx.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const inputStyle = {
  flex: 1,
  padding: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const buttonStyle = {
  padding: "12px 20px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#2ecc71",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
};

export default Transactions;
