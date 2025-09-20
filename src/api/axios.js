// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://game-backend-8bkn.onrender.com/', // Make sure this is your Spring Boot backend
});

export default api;
