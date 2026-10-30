import axios from "axios";

const apiRequests = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
    Auth: "Bearer Token",
  },
});

export default apiRequests;
