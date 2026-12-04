import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
).replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const salonApi = {
  getCategories: () => api.get("/api/v1/categories"),
  getServices: () => api.get("/api/v1/services"),
  getSalonDetails: () => api.get("/api/v1/salon"),
};
