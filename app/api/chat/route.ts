import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import { personal } from "@/data/portfolio";
import { buildChunks, coreFacts } from "@/lib/assistant/knowledge";
import { answer, embed } from "@/lib/assistant/providers";
import { allow, readTurns, systemPrompt } from "@/lib/assistant/rules";
import { topChunks } from "@/lib/assistant/retrieve";

const chunks = buildChunks();
const texts = chunks.map((c) => `title: ${c.title} | text: ${c.text}`);
// A new key whenever the portfolio text changes, so vectors are rebuilt after an update.
const version = createHash("sha256").update(texts.join("\n")).digest("hex");
const chunkVectors = unstable_cache(() => embed(texts), ["portfolio-vectors", version], { revalidate: false });

async function vectorsFor(question: string) {
  if (!process.env.GEMINI_API_KEY) return undefined;
  try {
    const [stored, [asked]] = await Promise.all([
      chunkVectors(),
      embed([`task: question answering | query: ${question}`]),
    ]);
    return { question: asked, chunks: stored };
  } catch (error) {
    // Keyword search still works without vectors.
    console.error("assistant:", error instanceof Error ? error.message : error);
    return undefined;
  }
}

const reply = (text: string, status = 200) => Response.json({ reply: text }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return reply("Not allowed.", 403);

  const turns = readTurns(await request.json().catch(() => null));
  if (!turns) return reply("Please ask a shorter question.", 400);

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (!allow(visitor)) return reply(`Too many questions for now. Please try later, or email ${personal.email}.`, 429);

  // Earlier questions help with follow-ups such as "what did he use for it?".
  const asked = turns.filter((t) => t.role === "user").slice(-2).map((t) => t.content).join("\n");
  const pieces = topChunks(asked, chunks, await vectorsFor(asked)).map((c) => c.text);

  try {
    return reply(await answer(systemPrompt(personal.name, coreFacts(), pieces), turns));
  } catch {
    return reply(`The assistant is busy right now. Please try again, or email ${personal.email}.`, 503);
  }
}
