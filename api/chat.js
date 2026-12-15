import { handleChatRequest } from "../server/chatHandler.js";

export default async function handler(req, res) {
  return handleChatRequest(req, res);
}
