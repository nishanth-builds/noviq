$vite = @'
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE is set to "/noviq/" only for the GitHub Pages build; everywhere else the site lives at "/".
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  server: { port: 5173, proxy: { "/api": "http://localhost:5000" } }
});
'@
[IO.File]::WriteAllText("$PWD\client\vite.config.js", $vite)