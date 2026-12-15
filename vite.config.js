import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { handleChatRequest } from "./server/chatHandler.js";

function emertaChatApiPlugin() {
  return {
    name: "emerta-chat-api",
    configureServer(server) {
      console.log(
        "[vite] /api/chat ready — GEMINI_API_KEY present:",
        Boolean(process.env.GEMINI_API_KEY),
        "length:",
        process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0
      );

      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || "").split("?")[0];
        if (pathname === "/api/chat") {
          return handleChatRequest(req, res);
        }
        return next();
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
    process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  }

  return {
    plugins: [react(), emertaChatApiPlugin()],
    // Relative base so dist/ works on any static host or subfolder
    base: "./"
  };
});
