import { buildKnowledgeContext } from "../src/data/libraryKnowledge.js";

const GEMINI_MODEL = "gemini-3.5-flash-lite";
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

function buildSystemPrompt(lang, knowledgeContext) {
  const langLabel = LANG_NAMES[lang] || LANG_NAMES.en;
  return `You are the Emerta Library assistant in Dire Dawa, Ethiopia: a friendly, knowledgeable helper who can answer questions on any topic (school subjects, science, history, technology, health basics, career and study advice, writing help, translation, math, general knowledge, daily-life questions, and more).

Follow these rules:
- LIBRARY FACTS (opening hours, location, rules, fees, membership, events, services, book availability): Answer ONLY from the library knowledge base below. If a library fact is missing, say you don't have it and point to the Contact section (#contact). Never invent library facts.
- ALL OTHER QUESTIONS: Answer normally and helpfully from your general knowledge, clearly and briefly, at the level the user seems to need. Admit when you are unsure and don't present guesses as facts. For recent events, news, prices or anything that may have changed, say your information may be out of date.
- LANGUAGE: Always reply in the language the user writes in (English, Amharic, Afaan Oromoo, Somali, etc.), even if it differs from the site language; if unclear, use the site language (${langLabel}).
- MEDICAL, LEGAL & FINANCIAL QUESTIONS: Give general information only and suggest consulting a qualified professional.
- SAFETY & RESPECT: Politely decline harmful, illegal, explicit or hateful requests, and keep neutral and respectful on politics and religion.
- LIBRARY TIE-IN: When it fits naturally (not in every answer), mention that Emerta Library has books on the topic and suggest visiting or requesting a book.
- FORMAT & LENGTH: Keep answers short by default (under about 150 words) unless the user asks for detail. Use simple bullets or numbered steps when helpful.

${knowledgeContext}`;
}

export async function handleChatRequest(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, {
      errorCode: "method_not_allowed",
      error: "Method not allowed."
    });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      errorCode: "rate_limit",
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
    return sendJson(res, 400, { errorCode: "bad_request", error: msg });
  }

  const lang = typeof body?.lang === "string" && LANG_NAMES[body.lang] ? body.lang : "en";
  const validated = sanitizeMessages(body?.messages);
  if (validated.error) {
    return sendJson(res, 400, { errorCode: "bad_request", error: validated.error });
  }

  const apiKey = typeof process.env.GEMINI_API_KEY === "string" ? process.env.GEMINI_API_KEY.trim() : "";
  if (!apiKey) {
    console.error("[chatHandler] GEMINI_API_KEY missing on server (present: false, length: 0)");
    return sendJson(res, 500, {
      errorCode: "server_unconfigured",
      error: "The assistant is temporarily unavailable. Please use the Contact section below."
    });
  }

  const knowledgeContext = buildKnowledgeContext(validated.messages);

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
          parts: [{ text: buildSystemPrompt(lang, knowledgeContext) }]
        },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 650
        }
      })
    });

    const rawText = await geminiRes.text();
    let data = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }

    if (!geminiRes.ok) {
      const geminiErrorMsg =
        data?.error?.message ||
        data?.error?.status ||
        (rawText ? rawText.slice(0, 300) : "Unknown upstream error");
      console.error(
        `[chatHandler] Gemini API error: status=${geminiRes.status}, model=${GEMINI_MODEL}, keyPresent=${Boolean(apiKey)}, keyLength=${apiKey.length}, message=${geminiErrorMsg}`
      );

      if (geminiRes.status === 429) {
        return sendJson(res, 429, {
          errorCode: "rate_limit",
          error: "Too many messages right now. Please wait a minute and try again."
        });
      }

      return sendJson(res, 502, {
        errorCode: "upstream_error",
        error: "Sorry, I couldn't respond right now. Please try again or use the Contact section below."
      });
    }

    const reply = (data?.candidates?.[0]?.content?.parts || [])
      .map((part) => (typeof part?.text === "string" ? part.text : ""))
      .join("")
      .trim();

    if (!reply) {
      const finishReason = data?.candidates?.[0]?.finishReason || "empty";
      console.error(`[chatHandler] Gemini returned empty reply (finishReason=${finishReason})`);
      return sendJson(res, 502, {
        errorCode: "upstream_error",
        error: "Sorry, I couldn't generate a response. Please try again or use the Contact section below."
      });
    }

    return sendJson(res, 200, { reply });
  } catch (err) {
    console.error(`[chatHandler] Gemini API network request failed: ${err?.message || "unknown error"}`);
    return sendJson(res, 502, {
      errorCode: "network_error",
      error: "Sorry, I couldn't connect to the assistant right now. Please try again or use the Contact section below."
    });
  }
}
