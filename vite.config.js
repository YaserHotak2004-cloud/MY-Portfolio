import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Use "/" for a domain root (Vercel, Netlify). For a GitHub Pages project
  // site, set VITE_BASE_PATH=/repo-name/ at build time.
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [tailwindcss()],
});
