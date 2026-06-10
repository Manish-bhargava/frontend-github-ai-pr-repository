// src/api/config.js
// ─────────────────────────────────────────────────────────────
//  Paste your deployed backend URL in .env as:
//    VITE_API_BASE_URL=https://your-deployed-backend.com
//
//  Never hardcode localhost here — Vite exposes VITE_* vars at
//  build time so this works correctly in both dev and production.
// ─────────────────────────────────────────────────────────────

import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!BASE_URL) {
  console.warn(
    "[API] VITE_API_BASE_URL is not set. Copy .env.example → .env and add your backend URL."
  );
}

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor — normalise errors
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message || err.message || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

export default api;
