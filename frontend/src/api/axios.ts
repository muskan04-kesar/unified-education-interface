import axios from "axios";

// Axios instance with your backend base URL
const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend root
  withCredentials: true,                // allows sending cookies / auth headers
});

// Automatically attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
