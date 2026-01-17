import express from "express";
import cors from "cors";
import crypto from "crypto";
import OpenAI from "openai";

const app = express();

app.use(cors({
  origin: [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "http://127.0.0.1:5173",
    "http://localhost:5173",
  ],
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));
app.options("*", cors());

app.use(express.json({ limit: "2mb" }));

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
  console.error("Missing OPENAI_API_KEY");
}
const client = new OpenAI({ apiKey: OPENAI_API_KEY });

// Model: gpt-4o-mini rẻ/nhanh; nếu muốn sâu hơn dùng gpt-4.1 / gpt-4o
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

// Cache để tránh gọi nhiều lần khi bấm export liên tục
const cache = new Map(); // key -> { ts, data }
const CACHE_TTL_MS = 60_000;

app.get("/", (_, res) => res.send("OK"));

app.post("/api/generate-report", async (req, res) => {
  try {
    if (!OPENAI_API_KEY) return res.status(500).json({ error: "Missing OPENAI_API_KEY" });

    const dashboard = req.body?.dashboard;
    if (!dashboard) return res.status(400).json({ error: "Missing dashboard" });

    const cacheKey = crypto.createHash("sha256").update(JSON.stringify(dashboard)).digest("hex");
    const hit = cache.get(cacheKey);
    if (hit && Date.now() - hit.ts < CACHE_TTL_MS) {
      return res.json(hit.data);
    }

    const prompt = buildPrompt(dashboard);

    // ✅ Structured Outputs (JSON schema) để chắc chắn trả đúng format
    const resp = await client.responses.create({
      model: MODEL,
      input: [
        {
          role: "system",
          content: [
            {
              type: "input_text",
              text:
                "You are a senior operations analyst writing a management-ready task report. " +
                "Do NOT just restate numbers. Provide interpretation, implications, and actions grounded in data."
            }
          ]
        },
        {
          role: "user",
          content: [{ type: "input_text", text: prompt }]
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "task_report",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              summary: { type: "string" },
              challenges: { type: "string" },
              priorities: { type: "string" },
              notes: { type: "string" }
            },
            required: ["summary", "challenges", "priorities", "notes"]
          }
        }
      }
    });

    const txt = resp.output_text || "";
    const json = safeJsonParse(txt);

    // Fallback: không để fail
    const out = normalizeResult(json || {
      summary: toBullets(txt),
      challenges: "",
      priorities: "",
      notes: ""
    });

    cache.set(cacheKey, { ts: Date.now(), data: out });
    return res.json(out);
  } catch (e) {
    // Rate limit / quota / etc.
    console.error("OpenAI error:", e?.status, e?.message || e);
    return res.status(500).json({
      error: "OpenAI request failed",
      status: e?.status || 500,
      detail: e?.message || String(e)
    });
  }
});

function buildPrompt(dashboard) {
  return `
Return JSON with keys: summary, challenges, priorities, notes.

Rules:
- Use "-" bullets and new lines in each field.
- Summary MUST include:
  - Overall status (on track / at risk / behind) with reasons grounded in tasks/KPIs
  - 3–6 insights (trends/anomalies/efficiency)
  - Mention KPI relationships (revenue vs expenses vs profit) if present
- Challenges must be grounded in tasks and KPI signals.
- Priorities must be concrete action items; each bullet should include action + suggested owner + impact.
- Notes: dependencies, data gaps, follow-ups.

Dashboard snapshot JSON:
${JSON.stringify(dashboard)}
`.trim();
}

function safeJsonParse(text) {
  if (!text) return null;
  try { return JSON.parse(text); } catch {}
  const m = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (m?.[1]) { try { return JSON.parse(m[1].trim()); } catch {} }
  const m2 = text.match(/\{[\s\S]*\}/);
  if (m2?.[0]) { try { return JSON.parse(m2[0]); } catch {} }
  return null;
}

function normalizeResult(obj) {
  const o = obj && typeof obj === "object" ? obj : {};
  return {
    summary: String(o.summary ?? "").trim(),
    challenges: String(o.challenges ?? "").trim(),
    priorities: String(o.priorities ?? "").trim(),
    notes: String(o.notes ?? "").trim()
  };
}

function toBullets(s) {
  const t = String(s || "").trim();
  if (!t) return "";
  if (/^\s*-\s+/m.test(t)) return t;
  return "- " + t.replace(/\s+/g, " ");
}

app.listen(3001, () => {
  console.log("Server on http://localhost:3001");
  console.log("Model:", MODEL);
});
