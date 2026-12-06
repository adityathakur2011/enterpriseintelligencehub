import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Custom domain at the site root. Change `base` if GitHub Pages serves
// the site under a repository subpath, for example "/eih/".
export default defineConfig({
  plugins: [react()],
  base: "/",
});
