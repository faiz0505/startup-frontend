import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.locmart.com", // ✅ your API base
  withCredentials: true, // for cookies/session
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default api;
