// Free-tier AI services. Gemini answers first; Groq is an optional backup.
export interface Turn {
  role: "user" | "assistant";
  content: string;
}

const GEMINI = "https://generativelanguage.googleapis.com/v1beta/models";
const ANSWER_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const EMBED_MODEL = "gemini-embedding-2";
const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

async function postJson(url: string, headers: Record<string, string>, body: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`${new URL(url).host} answered ${response.status}`);
  return response.json();
}

export async function embed(texts: string[]): Promise<number[][]> {
  const data = await postJson(
    `${GEMINI}/${EMBED_MODEL}:batchEmbedContents`,
    { "x-goog-api-key": process.env.GEMINI_API_KEY! },
    {
      requests: texts.map((text) => ({
        model: `models/${EMBED_MODEL}`,
        content: { parts: [{ text }] },
        output_dimensionality: 768,
      })),
    },
  );
  return data.embeddings.map((e: { values: number[] }) => e.values);
}

async function askGemini(system: string, turns: Turn[]): Promise<string> {
  const data = await postJson(
    `${GEMINI}/${ANSWER_MODEL}:generateContent`,
    { "x-goog-api-key": process.env.GEMINI_API_KEY! },
    {
      systemInstruction: { parts: [{ text: system }] },
      contents: turns.map((t) => ({
        role: t.role === "assistant" ? "model" : "user",
        parts: [{ text: t.content }],
      })),
      generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
    },
  );
  const parts: { text?: string; thought?: boolean }[] = data.candidates?.[0]?.content?.parts ?? [];
  return parts.filter((p) => !p.thought).map((p) => p.text ?? "").join("").trim();
}

async function askGroq(system: string, turns: Turn[]): Promise<string> {
  const data = await postJson(
    "https://api.groq.com/openai/v1/chat/completions",
    { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    {
      model: GROQ_MODEL,
      temperature: 0.2,
      max_completion_tokens: 1024,
      messages: [{ role: "system", content: system }, ...turns],
    },
  );
  return (data.choices?.[0]?.message?.content ?? "").trim();
}

export async function answer(system: string, turns: Turn[]): Promise<string> {
  const services = [
    process.env.GEMINI_API_KEY && askGemini,
    process.env.GROQ_API_KEY && askGroq,
  ].filter(Boolean) as (typeof askGemini)[];

  for (const ask of services) {
    try {
      const text = await ask(system, turns);
      if (text) return text;
    } catch (error) {
      console.error("assistant:", error instanceof Error ? error.message : error);
    }
  }
  throw new Error("No AI service could answer");
}
