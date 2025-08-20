import axios from "axios";

const api = axios.create({
  baseURL: 'https://rouparia-back-dcw1.onrender.com', // URL base da API
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
