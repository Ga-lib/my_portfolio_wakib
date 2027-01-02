// Picks the portfolio pieces most related to a question.
// Keyword scoring (BM25) always works; meaning-based vectors are added when available.
import type { Chunk } from "./knowledge.ts";

const STOP = new Set(
  "a an and are about be been by can did do does for from has have he her him his how i in is it its me my of on or project projects she tell that the their them this to was what when where which who why with wakib you your".split(" "),
);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[\p{L}\p{M}\p{N}+#.]+/gu) ?? [])
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => w.length > 1 && !STOP.has(w));
}

export function keywordScores(question: string, chunks: Chunk[]): number[] {
  const docs = chunks.map((c) => tokenize(`${c.title} ${c.title} ${c.text}`));
  const average = docs.reduce((n, d) => n + d.length, 0) / (docs.length || 1);
  const terms = [...new Set(tokenize(question))];
  const found = terms.map((t) => docs.filter((d) => d.includes(t)).length);

  return docs.map((doc) =>
    terms.reduce((score, term, i) => {
      const count = doc.filter((w) => w === term).length;
      if (!count) return score;
      const rarity = Math.log(1 + (docs.length - found[i] + 0.5) / (found[i] + 0.5));
      return score + (rarity * count * 2.2) / (count + 1.2 * (0.25 + (0.75 * doc.length) / average));
    }, 0),
  );
}

export function cosine(a: number[], b: number[]): number {
  let dot = 0, x = 0, y = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    x += a[i] * a[i];
    y += b[i] * b[i];
  }
  return x && y ? dot / Math.sqrt(x * y) : 0;
}

// Merges the two rankings by position, so their different score scales don't matter.
export function topChunks(
  question: string,
  chunks: Chunk[],
  vectors?: { question: number[]; chunks: number[][] },
  limit = 6,
): Chunk[] {
  const total = new Array<number>(chunks.length).fill(0);
  const add = (scores: number[], onlyPositive: boolean) => {
    scores
      .map((score, i) => ({ score, i }))
      .filter((r) => !onlyPositive || r.score > 0)
      .sort((a, b) => b.score - a.score)
      .forEach((r, rank) => (total[r.i] += 1 / (10 + rank)));
  };

  add(keywordScores(question, chunks), true);
  if (vectors) add(vectors.chunks.map((v) => cosine(vectors.question, v)), false);

  return total
    .map((score, i) => ({ score, i }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => chunks[r.i]);
}
