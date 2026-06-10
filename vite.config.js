// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // No proxy — the app uses VITE_API_BASE_URL pointing to your deployed backend.
  // Never hardcode localhost here so the same build works in production.
});
