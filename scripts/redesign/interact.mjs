// Interaction checks at 1440x900: lens trail, entrance frames, menu, detail
// sheet, theme transition, keyboard focus return, idle stillness.
//   node scripts/redesign/interact.mjs <base> <outdir>
import fs from "node:fs";
import path from "node:path";
import { BASE, launch, sleep } from "./pw.mjs";

const out = process.argv[3] ?? "/tmp/interact";
fs.mkdirSync(out, { recursive: true });
const shot = (page, name) => page.screenshot({ path: path.join(out, `${name}.png`) });

const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

// entrance frames
await page.goto(BASE + "/", { waitUntil: "commit" });
for (const t of [200, 600, 1000, 1600]) {
  await sleep(t === 200 ? 200 : t - [200, 600, 1000, 1600][[200, 600, 1000, 1600].indexOf(t) - 1]);
  await shot(page, `entrance-${t}`);
}
await page.waitForLoadState("networkidle");
await sleep(3500); // let the teaching sweep finish

// lens trail along a scripted path
const pts = [
  [200, 640], [420, 660], [640, 640], [860, 670], [1080, 650], [1300, 640],
];
await page.mouse.move(pts[0][0], pts[0][1]);
for (let i = 1; i < pts.length; i++) {
  await page.mouse.move(pts[i][0], pts[i][1], { steps: 6 });
  await sleep(30);
  await shot(page, `lens-${i}`);
}
await sleep(2500);
await shot(page, "lens-settled");
const parked = await page.evaluate(
  () =>
    new Promise((res) => {
      const el = document.querySelector("[data-lens-layer]");
      const a = el.style.clipPath;
      setTimeout(() => res(a === el.style.clipPath), 500);
    }),
);
console.log("lens parked after settle:", parked);
await page.mouse.move(700, 120);
await sleep(1500);

// idle: nothing animates
const idle = await page.evaluate(async () => {
  await new Promise((r) => setTimeout(r, 1500));
  return document.getAnimations().map((a) => `${a.constructor.name}:${a.animationName ?? a.transitionProperty ?? ""}:${a.playState}`);
});
console.log("animations while idle:", idle.length ? idle : "none");

// menu
await page.click("[data-menu-open]");
await sleep(900);
await shot(page, "menu-open");
const menuFocus = await page.evaluate(() => document.activeElement?.closest("[data-menu]") !== null);
console.log("focus inside menu:", menuFocus);
await page.keyboard.press("Escape");
await sleep(800);
const back = await page.evaluate(() => document.activeElement?.hasAttribute("data-menu-open"));
console.log("focus returned to menu button:", back);

// menu link jump
await page.click("[data-menu-open]");
await sleep(800);
await page.click('[data-menu] a[href="#projects"]');
await sleep(900);
const landed = await page.evaluate(() => {
  const r = document.getElementById("projects").getBoundingClientRect();
  return Math.round(r.top);
});
console.log("projects top after menu jump (px):", landed);
await shot(page, "menu-jump-projects");

// detail sheet
await page.evaluate(() => document.getElementById("experience").scrollIntoView());
await sleep(800);
await page.evaluate(() => document.querySelector('[data-exp="ruby"]').click());
await sleep(1000);
await shot(page, "sheet-open");
await page.keyboard.press("Escape");
await sleep(1000);

// theme transition mid-way
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(800);
await page.click(".frame-theme");
await sleep(280);
await shot(page, "theme-mid");
await sleep(900);
await shot(page, "theme-after");
const stored = await page.evaluate(() => localStorage.getItem("theme"));
await page.reload({ waitUntil: "networkidle" });
const afterReload = await page.evaluate(() => document.documentElement.dataset.theme);
console.log("theme stored:", stored, "after reload:", afterReload);

console.log("errors:", errors.length ? errors : "none");
await browser.close();
