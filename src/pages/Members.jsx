import React, { useState } from "react";
import api from "../api/axios";

const Members = () => {
  const [phone, setPhone] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const fetchMemberSummary = async () => {
    try {
      setError("");
      const response = await api.get(`/members/profile?phone=${phone}`);
      setData(response.data);
    } catch (err) {
      console.error(err);
      setError("Member not found or server error.");
      setData(null);
    }
  };

  const styles = {
    container: {
      marginLeft: "270px",
      padding: "30px",
      backgroundColor: "#f8f8f8",
      minHeight: "100vh",
    },
    heading: {
      fontSize: "28px",
      marginBottom: "20px",
    },
    searchBox: {
      marginBottom: "20px",
    },
    input: {
      padding: "10px",
      fontSize: "16px",
      borderRadius: "4px",
      border: "1px solid #ccc",
      marginRight: "10px",
      width: "240px",
    },
    button: {
      padding: "10px 16px",
      backgroundColor: "#2196F3",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    },
    section: {
      background: "#fff",
      padding: "20px",
      marginBottom: "20px",
      borderRadius: "6px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      backgroundColor: "#444",
      color: "white",
      padding: "10px",
      textAlign: "left",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid #ccc",
    },
    error: {
      color: "red",
      marginBottom: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🔍 Search Member</h2>

      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={styles.input}
        />
        <button style={styles.button} onClick={fetchMemberSummary}>
          Search
        </button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {data && (
        <>
          <div style={styles.section}>
            <h3>👤 Member Profile</h3>
            <p><strong>ID:</strong> {data.member.id}</p>
            <p><strong>Name:</strong> {data.member.name}</p>
            <p><strong>Phone:</strong> {data.member.phone}</p>
            <p><strong>Balance:</strong> ₹{data.member.balance}</p>
          </div>

          <div style={styles.section}>
            <h3>💰 Recharge History</h3>
            {data.rechargeHistory.length === 0 ? (
              <p>No recharges found.</p>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Amount</th>
                    <th style={styles.th}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.rechargeHistory.map((rec, i) => (
                    <tr key={i}>
                      <td style={styles.td}>₹{rec.amount}</td>
                      <td style={styles.td}>{new Date(rec.dateTime).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={styles.section}>
            <h3>🎮 Available Games</h3>
            {data.games.length === 0 ? (
              <p>No games available.</p>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Description</th>
                    <th style={styles.th}>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {data.games.map((game) => (
                    <tr key={game.id}>
                      <td style={styles.td}>{game.name}</td>
                      <td style={styles.td}>{game.description}</td>
                      <td style={styles.td}>₹{game.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={styles.section}>
            <h3>📜 Played History</h3>
            {data.playedHistory.length === 0 ? (
              <p>No played history.</p>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Game</th>
                    <th style={styles.th}>Amount</th>
                    <th style={styles.th}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.playedHistory.map((play, i) => (
                    <tr key={i}>
                      <td style={styles.td}>{play.gameName}</td>
                      <td style={styles.td}>₹{play.amount}</td>
                      <td style={styles.td}>{new Date(play.dateTime).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Members;
