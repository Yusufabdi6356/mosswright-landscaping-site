// Renders public/og-image.png (1200x630) from the built home page hero, using installed Edge.
// Run after `npm run build`:  node scripts/og.mjs
import { spawn, execSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "http://localhost:3105";
const server = spawn("npx", ["next", "start", "-p", "3105"], { cwd: root, shell: true, stdio: "ignore" });
try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) break; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, "public", "og-image.png") });
  await browser.close();
  console.log("wrote public/og-image.png");
} finally {
  try { execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: "ignore" }); } catch {}
}
