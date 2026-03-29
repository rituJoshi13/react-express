import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

// This adds the token to EVERY request made via 'API'
API.interceptors.request.use((config) => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    const { token } = JSON.parse(storedUser);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
