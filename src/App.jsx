// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './Components/Sidebar';
import Dashboard from './pages/Dashboard';
import Games from './pages/Games';
import Members from './pages/Members';
import Recharges from './pages/Recharges';
import Transactions from './pages/Transactions';
import AdminUsers from './pages/AdminUsers';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/games" element={<Games />} />
            <Route path="/members" element={<Members />} />
            <Route path="/recharges" element={<Recharges />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/admin-users" element={<AdminUsers />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
