import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const serverPort = parseInt(process.env.VITE_SERVER_PORT || "3000", 10);
const allowedHosts = process.env.VITE_ALLOWED_HOSTS
  ? process.env.VITE_ALLOWED_HOSTS.split(",").map((host) => host.trim())
  : ["localhost", "127.0.0.1"];

export default defineConfig({
  server: {
    host: true,
    cors: true,
    allowedHosts,
    port: serverPort,
  },
  plugins: [tailwindcss()],
});
