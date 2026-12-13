
import axios from "axios";

let accessToken: string | null = null;

// Keep the access token in memory, not localStorage.
export function setAccessToken(token: string | null) {
  accessToken = token;
}

// Use the deployed backend URL when configured.
// Otherwise, use the local backend during development.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the current access token to protected API requests.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

export default api;
