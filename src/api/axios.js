// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080', // Make sure this is your Spring Boot backend
});

export default api;
