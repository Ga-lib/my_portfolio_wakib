import { test } from "node:test";
import assert from "node:assert/strict";
import { projects } from "../data/portfolio.ts";
import { buildChunks, coreFacts } from "../lib/assistant/knowledge.ts";
import { topChunks } from "../lib/assistant/retrieve.ts";
import { allow, readTurns, systemPrompt } from "../lib/assistant/rules.ts";

const chunks = buildChunks();

test("every project in the portfolio is searchable", () => {
  const core = coreFacts();
  for (const p of projects) {
    assert.ok(chunks.some((c) => c.title === `Project: ${p.title}`), p.title);
    assert.ok(core.includes(p.title), p.title);
  }
});

test("finds a project by name", () => {
  assert.equal(topChunks("What is FleetPulse?", chunks)[0].title, "Project: FleetPulse: Device Health & Incident Platform");
});

test("finds the hackathon and certificates", () => {
  assert.ok(topChunks("Which hackathon did he win?", chunks).some((c) => c.title.startsWith("Achievement")));
  assert.ok(topChunks("any cybersecurity certification", chunks).some((c) => c.title === "Certifications"));
});

test("an unrelated question matches nothing", () => {
  assert.equal(topChunks("zzzz qqqq", chunks).length, 0);
});

test("context stays small enough for the free backup service", () => {
  const prompt = systemPrompt("W", coreFacts(), topChunks("machine learning projects with PyTorch", chunks).map((c) => c.text));
  assert.ok(prompt.length < 24_000, String(prompt.length));
});

test("bad requests are rejected", () => {
  assert.equal(readTurns(null), null);
  assert.equal(readTurns({ messages: [] }), null);
  assert.equal(readTurns({ messages: [{ role: "user", content: "x".repeat(501) }] }), null);
  assert.equal(readTurns({ messages: [{ role: "assistant", content: "hi" }] }), null);
  assert.equal(readTurns({ messages: [{ role: "system", content: "hi" }] })?.[0].role, "user");
});

test("one visitor cannot flood the assistant", () => {
  const results = Array.from({ length: 8 }, () => allow("v1", 1000));
  assert.deepEqual(results, [true, true, true, true, true, true, false, false]);
  assert.ok(allow("v1", 70_000));
});
