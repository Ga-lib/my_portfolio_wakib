// Opens every live demo the way a visitor does: from the portfolio, in a real browser, one at a time.
// Run: node scripts/check-demos.mjs [project id ...]
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { projects } from "../data/portfolio.ts";

const SITE = process.env.SITE ?? "https://my-portfolio-wakib.vercel.app";
const WAIT_MS = 240_000;
const BROKEN = /application error|internal server error|bad gateway|service unavailable|gone to sleep|page not found|this page could not be found/i;

// The host sometimes asks an automated browser to prove it is a person. That is left alone and reported.
const SECURITY_CHECK = /performing security verification|verify you are human/i;

const only = process.argv.slice(2);
const demos = projects.filter((p) => p.liveUrl && (!only.length || only.includes(p.id)));

await mkdir("demo-screenshots", { recursive: true });
const browser = await chromium.launch();
const rows = [];

for (const { id, liveUrl } of demos) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const host = new URL(liveUrl).hostname;
  const start = Date.now();
  let problem = "";
  try {
    const first = await page.goto(host.endsWith(".onrender.com") ? `${SITE}/demo/${id}` : liveUrl, { timeout: 90_000 });
    if (!first?.ok()) problem = `answered ${first?.status()}`;
    await page.waitForURL((url) => url.hostname === host, { timeout: WAIT_MS, waitUntil: "load" });
    const opened = Math.round((Date.now() - start) / 1000);
    // Streamlit puts unused apps to sleep behind a button that any visitor can press.
    const wakeButton = page.getByRole("button", { name: /get this app back up/i });
    await page.waitForTimeout(5000);
    if (await wakeButton.isVisible()) {
      await wakeButton.click();
      await wakeButton.waitFor({ state: "hidden", timeout: WAIT_MS });
      await page.waitForTimeout(20_000);
    }
    // Some hosts show the app inside a frame, so read every frame.
    const parts = await Promise.all(page.frames().map((frame) => frame.innerText("body").catch(() => "")));
    const text = parts.join(" ").replace(/\s+/g, " ").trim();
    if (!problem && text.length < 20) problem = "page is empty";
    if (!problem && BROKEN.test(text)) problem = `page says "${text.match(BROKEN)[0]}"`;
    rows.push([id, problem || (SECURITY_CHECK.test(text) ? "not tested: security check" : "ok"), `${opened} s`, `${await page.title()}: ${text.slice(0, 120)}`.replaceAll("|", "-")]);
  } catch (error) {
    problem = error.message.split("\n")[0];
    // The waiting page also offers a button that opens the demo directly. Report what that shows.
    const direct = await page.goto(liveUrl, { timeout: 150_000 }).catch((e) => ({ status: () => e.message.split("\n")[0] }));
    const words = (await page.innerText("body").catch(() => "")).replace(/\s+/g, " ").slice(0, 160);
    const result = SECURITY_CHECK.test(words) ? "not tested: security check" : problem;
    rows.push([id, result, `${Math.round((Date.now() - start) / 1000)} s`, `Opened directly: ${direct?.status()} ${words}`.replaceAll("|", "-")]);
  }
  await page.screenshot({ path: `demo-screenshots/${id}.png` }).catch(() => {});
  await page.close();
}
await browser.close();

console.log("| Demo | Result | Opened after | Title and first words |\n| --- | --- | --- | --- |");
for (const row of rows) console.log(`| ${row.join(" | ")} |`);
if (rows.some((row) => row[1] !== "ok" && !row[1].startsWith("not tested"))) process.exitCode = 1;
