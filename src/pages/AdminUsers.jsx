import React, { useState, useEffect } from "react";
import api from "../api/axios";

const AdminUsers = () => {
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminId, setAdminId] = useState("admin123"); // Replace with actual admin ID from auth
  const [newMember, setNewMember] = useState({ name: "", phone: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [addingMember, setAddingMember] = useState(false);

  useEffect(() => {
    const fetchAdmins = async () => {
      setLoadingAdmins(true);
      try {
        const response = await api.get("/admin-users");
        setAdminUsers(response.data);
      } catch {
        setError("Failed to load admin users.");
      } finally {
        setLoadingAdmins(false);
      }
    };
    fetchAdmins();
  }, []);

  const handleInputChange = (e) => {
    setNewMember({ ...newMember, [e.target.name]: e.target.value });
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    if (!newMember.name || !newMember.phone) {
      setError("Please fill all fields");
      return;
    }
    setAddingMember(true);
    try {
      await api.post("/members", newMember);
      setMessage("Member added successfully!");
      setNewMember({ name: "", phone: "" });
    } catch {
      setError("Failed to add member.");
    } finally {
      setAddingMember(false);
    }
  };

  return (
    <div style={container}>
      <h2 style={header}>Admin Dashboard</h2>
      <p style={adminIdStyle}><strong>Admin ID:</strong> {adminId}</p>

      <section style={section}>
        <h3 style={subHeader}>Add New Member</h3>
        <form onSubmit={handleAddMember} style={formStyle}>
          <input
            type="text"
            name="name"
            placeholder="Member Name"
            value={newMember.name}
            onChange={handleInputChange}
            style={inputStyle}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={newMember.phone}
            onChange={handleInputChange}
            style={inputStyle}
          />
          <button type="submit" disabled={addingMember} style={buttonStyle}>
            {addingMember ? "Adding..." : "Add Member"}
          </button>
        </form>
        {message && <p style={successMsg}>{message}</p>}
        {error && <p style={errorMsg}>{error}</p>}
      </section>

      <section style={section}>
        <h3 style={subHeader}>Admin Users List</h3>
        {loadingAdmins ? (
          <p>Loading admins...</p>
        ) : (
          <ul style={listStyle}>
            {adminUsers.length === 0 ? (
              <li>No admin users found.</li>
            ) : (
              adminUsers.map((admin) => (
                <li key={admin.id} style={listItem}>
                  <strong>{admin.name}</strong> (ID: {admin.id})
                </li>
              ))
            )}
          </ul>
        )}
      </section>
    </div>
  );
};

// Styles below

const container = {
  maxWidth: "600px",
  margin: "30px auto",
  padding: "20px",
  backgroundColor: "#f7f9fc",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  color: "#34495e",
};

const header = {
  fontSize: "28px",
  marginBottom: "10px",
  textAlign: "center",
  color: "#2c3e50",
};

const adminIdStyle = {
  fontSize: "16px",
  marginBottom: "25px",
  textAlign: "center",
  color: "#7f8c8d",
};

const section = {
  marginBottom: "30px",
};

const subHeader = {
  fontSize: "22px",
  marginBottom: "15px",
  borderBottom: "2px solid #3498db",
  paddingBottom: "5px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const inputStyle = {
  padding: "12px",
  fontSize: "16px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  outline: "none",
  transition: "border-color 0.3s",
};

const buttonStyle = {
  padding: "12px",
  fontSize: "18px",
  backgroundColor: "#2980b9",
  color: "#fff",
  fontWeight: "600",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  transition: "background-color 0.3s",
};

const successMsg = {
  color: "green",
  marginTop: "10px",
  fontWeight: "600",
  textAlign: "center",
};

const errorMsg = {
  color: "red",
  marginTop: "10px",
  fontWeight: "600",
  textAlign: "center",
};

const listStyle = {
  listStyleType: "none",
  paddingLeft: 0,
  maxHeight: "200px",
  overflowY: "auto",
  border: "1px solid #ddd",
  borderRadius: "6px",
  backgroundColor: "#fff",
};

const listItem = {
  padding: "10px 15px",
  borderBottom: "1px solid #eee",
  fontSize: "16px",
};

export default AdminUsers;
