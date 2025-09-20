// src/pages/Dashboard.jsx
import React from 'react';

const Dashboard = () => {
  const styles = {
    wrapper: {
      padding: '40px',
      marginLeft: '250px', // match your sidebar width
      backgroundColor: '#f9f9f9',
      minHeight: '100vh',
      boxSizing: 'border-box',
    },
    heading: {
      fontSize: '2.5rem',
      marginBottom: '20px',
      color: '#333',
    },
    description: {
      fontSize: '1.2rem',
      color: '#666',
      maxWidth: '600px',
      lineHeight: '1.6',
    },
  };

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.heading}>🎮 Welcome to the Game System Dashboard</h1>
      <p style={styles.description}>
        This is your control center for managing members, games, transactions, and recharges. Use the sidebar to navigate through different sections and keep track of all gaming activities.
      </p>
    </div>
  );
};

export default Dashboard;
