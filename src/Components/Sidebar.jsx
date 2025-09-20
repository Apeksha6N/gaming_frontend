// src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const styles = {
    sidebar: {
      width: "250px",
      height: "100vh",
      position: "fixed",
      top: 0,
      left: 0,
      backgroundColor: "#1e1e2f",
      paddingTop: "30px",
      paddingLeft: "20px",
      color: "#fff",
      boxShadow: "2px 0 10px rgba(0,0,0,0.2)",
    },
    link: {
      display: "block",
      padding: "12px 0",
      color: "#fff",
      textDecoration: "none",
      fontSize: "18px",
      transition: "0.3s",
    },
    linkHover: {
      backgroundColor: "#333",
    },
    title: {
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "30px",
      paddingLeft: "5px",
    },
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.title}>🎮 Game Admin</div>
      <nav>
        <Link to="/" style={styles.link}>Dashboard</Link>
        <Link to="/games" style={styles.link}>Games</Link>
        <Link to="/members" style={styles.link}>Members</Link>
        <Link to="/recharges" style={styles.link}>Recharges</Link>
        <Link to="/transactions" style={styles.link}>Transactions</Link>
        <Link to="/admin-users" style={styles.link}>Admin Users</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
