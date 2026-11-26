import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// envDir root: satu .env untuk semua app; hanya variabel VITE_* yang masuk bundle browser.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  envDir: "../..",
  server: { port: 5173 },
});
