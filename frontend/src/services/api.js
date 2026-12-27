import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getFileUrl = (filePath) => {
  if (!filePath) return null;
  if (filePath.startsWith("http") || filePath.startsWith("/images/")) {
    return filePath;
  }
  return `${API_BASE_URL}${filePath}`;
};

export default api;