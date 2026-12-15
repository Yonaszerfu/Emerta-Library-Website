import { LIBRARY_KNOWLEDGE } from "../src/data/libraryKnowledge.js";

const GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 10;
const MAX_REQUEST_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;

const LANG_NAMES = {
  en: "English (en)",
  am: "Amharic (am)",
  om: "Afaan Oromoo (om)",
  so: "Somali (so)"
};

const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) || []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);

  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      if (!timestamps.some((ts) => ts > cutoff)) {
        ipHits.delete(key);
      }
    }
  }
  return false;
}

function getClientIp(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(body);
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return JSON.parse(req.body);
  }

  return new Promise((resolve, reject) => {
    let raw = "";
    let bytes = 0;
    req.on("data", (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_REQUEST_BODY_BYTES) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      raw += chunk.toString("utf8");
    });
    req.on("end", () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", () => reject(new Error("READ_ERROR")));
  });
}

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { error: "Please enter a message before sending." };
  }

  const trimmedSlice = rawMessages.slice(-MAX_HISTORY_MESSAGES);
  const cleaned = [];

  for (const item of trimmedSlice) {
    if (!item || typeof item !== "object") continue;
    const role = item.role === "assistant" || item.role === "model" ? "model" : item.role === "user" ? "user" : null;
    if (!role) continue;
    const text = typeof item.content === "string" ? item.content.trim() : "";
    if (!text) continue;
    if (role === "user" && text.length > MAX_MESSAGE_LENGTH) {
      return { error: "Please keep your message under 500 characters." };
    }
    cleaned.push({ role, text: text.slice(0, 2000) });
  }

  while (cleaned.length > 0 && cleaned[0].role !== "user") {
    cleaned.shift();
  }

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== "user") {
    return { error: "Please enter a message before sending." };
  }

  return { messages: cleaned };
}

function buildSystemPrompt(lang) {
  const langLabel = LANG_NAMES[lang] || LANG_NAMES.en;
  return `You are the Emerta Library assistant in Dire Dawa, Ethiopia. Answer only about the library using the knowledge base below. Reply in the same language the user writes in; if unclear, use the site language (${langLabel}). Be short, friendly and accurate. Never invent hours, rules, prices or book availability. If the answer is not in the knowledge base, say so and point the user to the Contact section. For book recommendations you may suggest general titles by topic, but say availability must be confirmed with staff.

KNOWLEDGE BASE:
${LIBRARY_KNOWLEDGE}`;
}

export async function handleChatRequest(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      error: "Too many messages right now. Please wait a minute and try again."
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const msg =
      err?.message === "BODY_TOO_LARGE"
        ? "Your message is too large to process."
        : "Invalid request format.";
    return sendJson(res, 400, { error: msg });
  }

  const lang = typeof body?.lang === "string" && LANG_NAMES[body.lang] ? body.lang : "en";
  const validated = sanitizeMessages(body?.messages);
  if (validated.error) {
    return sendJson(res, 400, { error: validated.error });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return sendJson(res, 500, {
      error: "The assistant is temporarily unavailable. Please use the Contact section below."
    });
  }

  const contents = validated.messages.map((m) => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));

  try {
    const geminiRes = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemPrompt(lang) }]
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 450
        }
      })
    });

    const data = await geminiRes.json().catch(() => null);

    if (!geminiRes.ok) {
      console.error(`Gemini API returned status ${geminiRes.status}`);
      return sendJson(res, 502, {
        error: "Sorry, I couldn't respond right now. Please try again or use the Contact section below."
      });
    }

    const reply = (data?.candidates?.[0]?.content?.parts || [])
      .map((part) => (typeof part?.text === "string" ? part.text : ""))
      .join("")
      .trim();

    if (!reply) {
      return sendJson(res, 502, {
        error: "Sorry, I couldn't generate a response. Please try again or use the Contact section below."
      });
    }

    return sendJson(res, 200, { reply });
  } catch {
    console.error("Gemini API network request failed");
    return sendJson(res, 502, {
      error: "Sorry, I couldn't connect to the assistant right now. Please try again or use the Contact section below."
    });
  }
}
