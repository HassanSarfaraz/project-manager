import axios from 'axios';

import { useAuthStore } from '../store/authStore';

const defaultApiUrl = import.meta.env.DEV
  ? 'http://127.0.0.1:8000'
  : 'https://project-manager-2hyy.onrender.com';
const apiBaseUrl = (import.meta.env.VITE_API_URL || defaultApiUrl).replace(/\/+$/, '');
const client = axios.create({ baseURL: apiBaseUrl });

client.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.skipAuthLogout) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
);

export default client;
