import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/',
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' }
});

// Сюда же можно повесить интерцептор (перехватчик), чтобы автоматом слать JWT-токен
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
