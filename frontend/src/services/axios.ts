import axios from 'axios';

const axiosInstance = axios.create({
  // Base URL should point to the backend root; services add the `/api/...` paths themselves.
  baseURL: 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
});

// Attacher automatiquement le token si présent
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
