// Viewport screenshots at scroll stops (never fullPage: it misrepresents
// fixed and sticky content).
//   node scripts/redesign/shoot.mjs <base> <outdir> [route=/] [stops=0,.1,...]
//        [sizes=1440x900,390x844] [themes=light,dark] [motion=full|reduce] [js=on|off]
import fs from "node:fs";
import path from "node:path";
import { BASE, launch, sleep } from "./pw.mjs";

const out = process.argv[3] ?? "/tmp/shots";
const opt = Object.fromEntries(
  process.argv.slice(4).map((a) => a.split("=")).map(([k, v]) => [k, v]),
);
const route = opt.route ?? "/";
const stops = (opt.stops ?? "0,0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1").split(",").map(Number);
const sizes = (opt.sizes ?? "1440x900,390x844").split(",").map((s) => s.split("x").map(Number));
const themes = (opt.themes ?? "light,dark").split(",");
const reduce = opt.motion === "reduce";
const js = opt.js !== "off";
fs.mkdirSync(out, { recursive: true });

const browser = await launch();
for (const [w, h] of sizes) {
  for (const theme of themes) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      colorScheme: theme,
      reducedMotion: reduce ? "reduce" : "no-preference",
      javaScriptEnabled: js,
      hasTouch: w < 768,
      isMobile: w < 768,
    });
    const page = await ctx.newPage();
    page.on("console", (m) => m.type() === "error" && console.log(`[console ${w} ${theme}]`, m.text()));
    page.on("pageerror", (e) => console.log(`[pageerror ${w} ${theme}]`, e.message));
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await sleep(1800);
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (const s of stops) {
      const y = Math.round(max * s);
      await page.evaluate((y) => {
        const l = window.__lenis;
        if (l) l.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      }, y);
      await sleep(1100);
      const name = `${route === "/" ? "home" : route.replace(/\W+/g, "-").replace(/^-/, "")}-${w}x${h}-${theme}${reduce ? "-reduce" : ""}${js ? "" : "-nojs"}-${String(Math.round(s * 100)).padStart(3, "0")}.png`;
      await page.screenshot({ path: path.join(out, name) });
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) console.log(`OVERFLOW ${w}x${h} ${theme}: ${overflow}px`);
    await ctx.close();
  }
}
await browser.close();
console.log("shots ->", out);
