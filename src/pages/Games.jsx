// src/pages/Games.jsx
import React, { useEffect, useState } from "react";
import api from "../api/axios";

const Games = () => {
  const [games, setGames] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const response = await api.get("/games");
      setGames(response.data);
    } catch (error) {
      console.error("Failed to fetch games:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Ensure price is sent as a number, not string
      const payload = {
        ...form,
        price: parseFloat(form.price),
      };

      if (isEditing) {
        await api.put(`/games/${editId}`, payload);
      } else {
        await api.post("/games", payload);
      }
      fetchGames();
      resetForm();
    } catch (error) {
      console.error("Error saving game:", error);
    }
  };

  const handleEdit = (game) => {
    setForm({
      name: game.name,
      description: game.description,
      price: game.price,
    });
    setIsEditing(true);
    setEditId(game.id);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/games/${id}`);
      fetchGames();
    } catch (error) {
      console.error("Error deleting game:", error);
    }
  };

  const resetForm = () => {
    setForm({ name: "", description: "", price: "" });
    setIsEditing(false);
    setEditId(null);
  };

  // 🖼️ Inline styles
  const styles = {
    container: {
      marginLeft: "270px", // space for sidebar
      padding: "30px",
      background: "#f9f9f9",
      minHeight: "100vh",
    },
    heading: {
      fontSize: "28px",
      marginBottom: "20px",
    },
    form: {
      marginBottom: "30px",
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
    },
    input: {
      padding: "10px",
      fontSize: "16px",
      border: "1px solid #ccc",
      borderRadius: "4px",
      width: "200px",
    },
    button: {
      padding: "10px 16px",
      fontSize: "16px",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      backgroundColor: "#4CAF50",
      color: "white",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      backgroundColor: "#333",
      color: "white",
      padding: "10px",
      textAlign: "left",
    },
    td: {
      padding: "10px",
      borderBottom: "1px solid #ddd",
    },
    actionBtn: {
      padding: "6px 10px",
      marginRight: "10px",
      cursor: "pointer",
      border: "none",
      borderRadius: "4px",
    },
    editBtn: {
      backgroundColor: "#2196F3",
      color: "white",
    },
    deleteBtn: {
      backgroundColor: "#f44336",
      color: "white",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🎮 Manage Games</h2>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Game Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          style={styles.input}
          step="0.01"
          required
        />
        <button type="submit" style={styles.button}>
          {isEditing ? "Update Game" : "Add Game"}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={resetForm}
            style={{ ...styles.button, backgroundColor: "#999" }}
          >
            Cancel
          </button>
        )}
      </form>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {games.map((game) => (
            <tr key={game.id}>
              <td style={styles.td}>{game.name}</td>
              <td style={styles.td}>{game.description}</td>
              <td style={styles.td}>₹{game.price}</td>
              <td style={styles.td}>
                <button
                  style={{ ...styles.actionBtn, ...styles.editBtn }}
                  onClick={() => handleEdit(game)}
                >
                  Edit
                </button>
                <button
                  style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                  onClick={() => handleDelete(game.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Games;
