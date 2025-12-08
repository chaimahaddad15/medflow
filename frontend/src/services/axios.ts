import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:5000', // backend NestJS URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: attach JWT token if you use auth
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;
