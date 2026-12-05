// Text capture + copy check.
//   node scripts/redesign/text.mjs <base> capture   -> writes baseline-text.json
//   node scripts/redesign/text.mjs <base> check     -> compares against it
// Uses textContent-equivalent text nodes (not innerText) so CSS text-transform
// and visibility never affect the comparison. Comparison strips all whitespace,
// so re-wrapping copy across new elements is fine; changing words is not.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE, launch } from "./pw.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, "baseline-text.json");
const mode = process.argv[3] ?? "check";
const ROUTES = ["/", "/work/stickets"];

const collect = () => {
  // No filter callback: with javaScriptEnabled:false the page cannot run one.
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const out = [];
  while (w.nextNode()) {
    if (w.currentNode.parentElement?.closest("script,style,noscript,template,[data-copy-ignore]")) continue;
    const t = w.currentNode.nodeValue.replace(/\s+/g, " ").trim();
    if (t.length >= 2) out.push(t);
  }
  return out;
};

const browser = await launch();
const result = {};
for (const route of ROUTES) {
  // JS off = the server-rendered truth.
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE + route, { waitUntil: "load" });
  result[route] = await page.evaluate(collect);
  await ctx.close();
}

if (mode === "capture") {
  // The six experience-modal texts exist only client-side in the old build.
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const ids = await page.$$eval("button[data-exp]", (b) => b.map((x) => x.dataset.exp));
  const modal = {};
  for (const id of ids) {
    await page.evaluate((i) => document.querySelector(`button[data-exp="${i}"]`).click(), id);
    await page.waitForTimeout(700);
    modal[id] = await page.evaluate(() => {
      const m = document.querySelector(".exp-modal");
      return m ? m.textContent.replace(/\s+/g, " ").trim() : null;
    });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(500);
  }
  result.modal = modal;
  await ctx.close();
  fs.writeFileSync(OUT, JSON.stringify(result, null, 2));
  console.log(`captured ${Object.values(result).flat().length} chunks ->`, OUT);
} else {
  const base = JSON.parse(fs.readFileSync(OUT, "utf8"));
  const allow = JSON.parse(fs.readFileSync(path.join(here, "allowed-removals.json"), "utf8"));
  // Decorative UI glyphs may be dropped (plan §2.5); arrows inside content stay.
  const squash = (s) => s.replace(/[★●✦↑↗←✕]/g, "").replace(/\s+/g, "");
  let missing = 0;
  for (const route of ROUTES) {
    const hay = squash(result[route].join(""));
    for (const chunk of base[route]) {
      if (hay.includes(squash(chunk))) continue;
      if (allow.some((a) => chunk === a || chunk.includes(a))) continue;
      missing++;
      console.log(`MISSING ${route}: ${JSON.stringify(chunk)}`);
    }
  }
  // Old modal copy (blurbs) must now be server-rendered on the home page.
  // Skip each modal's first sentence: it is the concatenated header.
  const home = squash(result["/"].join(""));
  for (const [id, text] of Object.entries(base.modal ?? {})) {
    const sentences = text.split(/(?<=[.!?])(?=[A-Z])/).slice(1);
    for (const s of sentences) {
      const clean = s.replace("Live preview coming soon", "");
      if (clean.length < 40 || home.includes(squash(clean))) continue;
      missing++;
      console.log(`MISSING modal ${id}: ${JSON.stringify(clean.slice(0, 120))}`);
    }
  }
  console.log(missing ? `\n${missing} chunk(s) missing` : "copy check: OK");
  process.exitCode = missing ? 1 : 0;
}
await browser.close();
