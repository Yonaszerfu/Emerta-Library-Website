import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { handleChatRequest } from "./server/chatHandler.js";

function emertaChatApiPlugin() {
  return {
    name: "emerta-chat-api",
    configureServer(server) {
      server.middlewares.use("/api/chat", (req, res, next) => {
        if (req.url && req.url !== "/" && !req.url.startsWith("/?")) {
          return next();
        }
        return handleChatRequest(req, res);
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
