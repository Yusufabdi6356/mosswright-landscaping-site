// End-to-end verification with the locally installed Microsoft Edge (no browser download).
// Run after `npm run build`:  npm run verify
// Starts `next start` on port 3105, then writes everything to ./proof:
//   screens/<page>-<width>.png      full-page screenshots at 320, 375, 768 and 1440
//   menu/...                        mobile menu open / closed
//   forms/...                       contact and quote form states
//   overflow.json                   scrollWidth <= innerWidth for every page at every width
//   axe-results.json, axe-summary.txt
//   seo-check.json                  metadata, Open Graph, JSON-LD, sitemap.xml, robots.txt
//   verify-summary.json             pass/fail per check

import { spawn, execSync } from "node:child_process";
import { mkdirSync, writeFileSync, openSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const proof = join(root, "proof");
const PORT = 3105;
const BASE = `http://localhost:${PORT}`;

const pages = [
  { path: "/", name: "home" },
  { path: "/services", name: "services" },
  { path: "/about", name: "about" },
  { path: "/gallery", name: "gallery" },
  { path: "/contact", name: "contact" },
  { path: "/quote", name: "quote" },
];
const widths = [
  { w: 320, h: 720 },
  { w: 375, h: 812 },
  { w: 768, h: 1024 },
  { w: 1440, h: 900 },
];

for (const d of ["screens", "menu", "forms"]) mkdirSync(join(proof, d), { recursive: true });

const results = { overflow: [], menu: [], axe: [], forms: [], seo: [] };
const failures = [];
const check = (ok, label) => {
  if (!ok) failures.push(label);
  return ok;
};

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("next start did not come up on port " + PORT);
}

const serverLog = openSync(join(proof, "server-log.txt"), "w");
const server = spawn("npx", ["next", "start", "-p", String(PORT)], { cwd: root, shell: true, stdio: ["ignore", serverLog, serverLog] });
const stopServer = () => {
  try {
    if (process.platform === "win32") execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: "ignore" });
    else server.kill("SIGTERM");
  } catch {}
};

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ channel: "msedge", headless: true });

  async function open(width, height, path, opts = {}) {
    const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", ...opts });
    const page = await ctx.newPage();
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    return { ctx, page };
  }
  const overflowOf = (page) =>
    page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));

  // 1. Every page at every width: screenshot + horizontal overflow
  for (const p of pages) {
    for (const { w, h } of widths) {
      const { ctx, page } = await open(w, h, p.path);
      const o = await overflowOf(page);
      const ok = check(o.scrollWidth <= o.innerWidth, `overflow ${p.path} @${w}`);
      results.overflow.push({ page: p.path, width: w, ...o, pass: ok });
      await page.screenshot({ path: join(proof, "screens", `${p.name}-${w}.png`), fullPage: true });
      await ctx.close();
    }
  }

  // 2. Mobile menu at 320, 375, 768 (opens, traps focus, closes); desktop nav at 1440
  for (const { w, h } of widths) {
    const { ctx, page } = await open(w, h, "/services");
    const btn = page.locator('button[aria-controls="mobile-menu"]');
    if (w >= 1024) {
      const desktopNav = await page.locator('nav[aria-label="Main"]').isVisible();
      const btnVisible = await btn.isVisible();
      results.menu.push({ width: w, desktopNavVisible: desktopNav, menuButtonVisible: btnVisible, pass: check(desktopNav && !btnVisible, `desktop nav @${w}`) });
      await ctx.close();
      continue;
    }
    const panel = page.locator("#mobile-menu");
    const closedBefore = !(await panel.isVisible());
    await btn.click();
    await page.waitForTimeout(250);
    const expanded = (await btn.getAttribute("aria-expanded")) === "true";
    const openNow = await panel.isVisible();
    const linkCount = await panel.locator("a").count();
    const o = await overflowOf(page);
    await page.screenshot({ path: join(proof, "menu", `menu-open-${w}.png`) });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
    const closedByEsc = !(await panel.isVisible());
    // reopen and navigate with a link to confirm links work and the menu closes
    await btn.click();
    await page.waitForTimeout(200);
    await panel.getByRole("link", { name: /^Gallery/ }).click();
    await page.waitForURL("**/gallery");
    await page.waitForTimeout(250);
    const closedAfterNav = !(await panel.isVisible());
    await page.screenshot({ path: join(proof, "menu", `menu-closed-after-nav-${w}.png`) });
    const pass = check(closedBefore && expanded && openNow && closedByEsc && closedAfterNav && o.scrollWidth <= o.innerWidth, `mobile menu @${w}`);
    results.menu.push({ width: w, closedBefore, ariaExpandedWhenOpen: expanded, visibleWhenOpen: openNow, linksInMenu: linkCount, closedByEscape: closedByEsc, navigatedToGalleryAndClosed: closedAfterNav, overflowWhileOpen: o, pass });
    await ctx.close();
  }

  // 3. axe-core on every page at 375 and 1440
  for (const p of pages) {
    for (const w of [375, 1440]) {
      const { ctx, page } = await open(w, w === 375 ? 812 : 900, p.path);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
      const v = r.violations.map((x) => ({ id: x.id, impact: x.impact, help: x.help, nodes: x.nodes.length, targets: x.nodes.slice(0, 5).map((n) => n.target.join(" ")) }));
      const serious = v.filter((x) => x.impact === "serious" || x.impact === "critical");
      check(serious.length === 0, `axe serious/critical ${p.path} @${w}`);
      results.axe.push({ page: p.path, width: w, passes: r.passes.length, violations: v, seriousOrCritical: serious.length });
      await ctx.close();
    }
  }

  // 4. Contact form: empty submit shows errors, valid submit shows success
  for (const { w, h } of [{ w: 375, h: 812 }, { w: 1440, h: 900 }]) {
    const { ctx, page } = await open(w, h, "/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const alert = page.getByTestId("error-summary");
    await alert.waitFor();
    const errorCount = await page.locator('[aria-invalid="true"]').count();
    const focusedSummary = await page.evaluate(() => document.activeElement?.getAttribute("role") === "alert");
    await alert.screenshot({ path: join(proof, "forms", `contact-errors-summary-${w}.png`) });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(proof, "forms", `contact-errors-${w}.png`), fullPage: true });
    await page.getByLabel("Your name").fill("Rowan Teal");
    await page.getByLabel("Email", { exact: true }).fill("rowan@example.com");
    await page.getByLabel("What is it about?").selectOption("Seasonal care visits");
    await page.getByLabel("Message", { exact: true }).fill("We have a fern bed under two cedars and want four care visits a year.");
    await page.getByRole("button", { name: "Send message" }).click();
    await page.getByTestId("contact-success").waitFor({ timeout: 5000 });
    const successText = (await page.getByTestId("contact-success").innerText()).slice(0, 140);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(proof, "forms", `contact-success-${w}.png`), fullPage: true });
    const pass = check(errorCount === 4 && focusedSummary, `contact form @${w}`);
    results.forms.push({ form: "contact", width: w, invalidFieldsOnEmptySubmit: errorCount, summaryFocused: focusedSummary, successShown: true, successText, pass });
    await ctx.close();
  }

  // 5. Quote form: preselect from ?service=, step validation, review, success
  for (const { w, h } of [{ w: 375, h: 812 }, { w: 1440, h: 900 }]) {
    const { ctx, page } = await open(w, h, "/quote?service=rain-gardens");
    const pre = await page.getByRole("checkbox", { name: /Rain gardens/ }).isChecked();
    await page.getByRole("checkbox", { name: /Garden design/ }).check();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(proof, "forms", `quote-step1-${w}.png`), fullPage: true });
    await page.getByRole("button", { name: /^Next/ }).click();
    // step 2: try to continue empty
    await page.getByRole("heading", { name: "Tell us about the yard" }).waitFor();
    await page.getByRole("button", { name: /^Next/ }).click();
    await page.getByTestId("error-summary").waitFor();
    const step2Errors = await page.locator(".field-error").count();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(proof, "forms", `quote-step2-errors-${w}.png`), fullPage: true });
    await page.getByRole("radio", { name: "Front yard", exact: true }).check();
    await page.getByRole("radio", { name: /^Medium/ }).check();
    await page.getByLabel("Town").selectOption("Gullhaven");
    await page.getByRole("button", { name: /^Next/ }).click();
    await page.getByRole("heading", { name: "Budget and timing", level: 2 }).waitFor();
    await page.getByRole("radio", { name: "$2,000 to $5,000", exact: true }).check();
    await page.getByRole("radio", { name: "In the next three months", exact: true }).check();
    await page.getByRole("button", { name: /^Next/ }).click();
    await page.getByRole("heading", { name: "Where should we send the quote?" }).waitFor();
    await page.getByLabel("Your name").fill("Rowan Teal");
    await page.getByLabel("Email", { exact: true }).fill("rowan@example.com");
    // choose "Call me" without a phone number: should be rejected
    await page.getByRole("radio", { name: "Call me", exact: true }).check();
    await page.getByRole("button", { name: "Send quote request" }).click();
    await page.getByTestId("error-summary").waitFor();
    const phoneRequired = await page.locator("#quote-phone-error").isVisible();
    await page.getByLabel(/^Phone/).fill("541 555 0199");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(proof, "forms", `quote-step4-review-${w}.png`), fullPage: true });
    await page.getByRole("button", { name: "Send quote request" }).click();
    await page.getByTestId("quote-success").waitFor({ timeout: 5000 });
    const successText = (await page.getByTestId("quote-success").innerText()).replace(/\s+/g, " ").slice(0, 220);
    const totalShown = successText.includes("$2,050");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: join(proof, "forms", `quote-success-${w}.png`), fullPage: true });
    const pass = check(pre && step2Errors === 3 && phoneRequired && totalShown, `quote form @${w}`);
    results.forms.push({ form: "quote", width: w, preselectedFromQuery: pre, step2ErrorsOnEmptyNext: step2Errors, phoneRequiredWhenCallMe: phoneRequired, startingTotalShown: totalShown, successText, pass });
    await ctx.close();
  }

  // 6. Keyboard focus is visible: tab to the skip link and the first nav link
  {
    const { ctx, page } = await open(1440, 900, "/");
    await page.keyboard.press("Tab");
    await page.screenshot({ path: join(proof, "forms", "focus-skip-link-1440.png"), clip: { x: 0, y: 0, width: 700, height: 120 } });
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.screenshot({ path: join(proof, "forms", "focus-nav-link-1440.png"), clip: { x: 0, y: 0, width: 1440, height: 120 } });
    await ctx.close();
  }

  // 7. SEO: per-page metadata, Open Graph, canonical, JSON-LD; sitemap and robots
  for (const p of pages) {
    const html = await (await fetch(BASE + p.path)).text();
    const meta = (attr, key) => {
      const m = html.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`));
      return m ? m[1] : null;
    };
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || null;
    const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || null;
    const ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
    let ldType = null;
    try {
      ldType = JSON.parse(ld)["@type"];
    } catch {}
    const row = {
      page: p.path,
      title,
      description: meta("name", "description"),
      canonical,
      ogTitle: meta("property", "og:title"),
      ogDescription: meta("property", "og:description"),
      ogImage: meta("property", "og:image"),
      ogUrl: meta("property", "og:url"),
      twitterCard: meta("name", "twitter:card"),
      jsonLdType: ldType,
    };
    row.pass = check(Object.values(row).every(Boolean) && ldType === "LocalBusiness", `seo ${p.path}`);
    results.seo.push(row);
  }
  const titles = new Set(results.seo.map((r) => r.title));
  check(titles.size === pages.length, "unique page titles");
  const sitemap = await (await fetch(BASE + "/sitemap.xml")).text();
  const robots = await (await fetch(BASE + "/robots.txt")).text();
  const og = await fetch(BASE + "/og-image.png");
  const sitemapUrls = (sitemap.match(/<loc>/g) || []).length;
  check(sitemapUrls === pages.length, "sitemap lists every page");
  check(/Sitemap:/i.test(robots), "robots.txt points to sitemap");
  check(og.ok, "og-image.png served");
  writeFileSync(join(proof, "sitemap.xml.txt"), sitemap);
  writeFileSync(join(proof, "robots.txt.txt"), robots);
  results.seoFiles = { sitemapUrls, robotsHasSitemap: /Sitemap:/i.test(robots), ogImageStatus: og.status, uniqueTitles: titles.size };
} finally {
  if (browser) await browser.close();
  stopServer();
}

writeFileSync(join(proof, "overflow.json"), JSON.stringify(results.overflow, null, 2));
writeFileSync(join(proof, "axe-results.json"), JSON.stringify(results.axe, null, 2));
writeFileSync(join(proof, "seo-check.json"), JSON.stringify({ pages: results.seo, files: results.seoFiles }, null, 2));
writeFileSync(join(proof, "menu-check.json"), JSON.stringify(results.menu, null, 2));
writeFileSync(join(proof, "forms-check.json"), JSON.stringify(results.forms, null, 2));

const axeLines = results.axe.map((a) => {
  const list = a.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes} nodes)`).join("; ") || "none";
  return `${a.page.padEnd(10)} @${String(a.width).padEnd(5)} passes=${a.passes} serious/critical=${a.seriousOrCritical} violations: ${list}`;
});
writeFileSync(join(proof, "axe-summary.txt"), axeLines.join("\n") + "\n");

const summary = {
  ranAt: new Date().toISOString(),
  browser: "Microsoft Edge (installed) via playwright-core, channel msedge, headless",
  overflowChecks: `${results.overflow.filter((r) => r.pass).length}/${results.overflow.length} pass`,
  menuChecks: `${results.menu.filter((r) => r.pass).length}/${results.menu.length} pass`,
  axeRuns: `${results.axe.filter((r) => r.seriousOrCritical === 0).length}/${results.axe.length} with no serious or critical issues`,
  axeTotalViolations: results.axe.reduce((n, r) => n + r.violations.length, 0),
  formChecks: `${results.forms.filter((r) => r.pass).length}/${results.forms.length} pass`,
  seoChecks: `${results.seo.filter((r) => r.pass).length}/${results.seo.length} pages pass`,
  failures,
};
writeFileSync(join(proof, "verify-summary.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
process.exit(failures.length ? 1 : 0);
