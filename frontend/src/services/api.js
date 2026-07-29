import axios from "axios";

const api = axios.create({
  baseURL: "https://student-attendance-backend1.onrender.com/api",
});

// ==========================
// Axios Request Interceptor
// ==========================

api.interceptors.request.use(

  (config) => {

    // Get JWT token from Local Storage
    const token = localStorage.getItem("token");

    // If token exists, attach it to every request
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

  },

  (error) => {
    return Promise.reject(error);
  }

);

export default api;