
import axios from "axios";

let accessToken: string | null = null;

// Keep the access token in memory, not localStorage.
export function setAccessToken(token: string | null) {
  accessToken = token;
}

// Backend URL
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Attach access token and handle request content type.
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  // Allow the browser to set the multipart boundary for FormData.
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  } else if (config.data !== undefined) {
    config.headers.set("Content-Type", "application/json");
  }

  return config;
});

export default api;
