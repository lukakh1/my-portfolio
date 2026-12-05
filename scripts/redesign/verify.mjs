// Phase-3 verification sweep.
//   node scripts/redesign/verify.mjs <base> <outdir>
import fs from "node:fs";
import path from "node:path";
import { BASE, launch, sleep } from "./pw.mjs";

const out = process.argv[3] ?? "/tmp/verify";
fs.mkdirSync(out, { recursive: true });
const browser = await launch();
const results = [];
const log = (ok, msg) => {
  results.push({ ok, msg });
  console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`);
};

/* 1. JS off, both schemes: nothing hidden, no overflow */
for (const scheme of ["light", "dark"]) {
  for (const route of ["/", "/work/stickets"]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false, colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto(BASE + route, { waitUntil: "load" });
    const r = await page.evaluate(() => {
      const hidden = [...document.querySelectorAll("main *")].filter((el) => {
        const cs = getComputedStyle(el);
        return el.textContent.trim() && (cs.opacity === "0" || cs.visibility === "hidden");
      }).length;
      const bg = getComputedStyle(document.documentElement).backgroundColor;
      return { hidden, overflow: document.documentElement.scrollWidth - innerWidth, bg };
    });
    log(r.hidden === 0 && r.overflow <= 0, `JS off ${scheme} ${route}: hidden=${r.hidden} overflow=${r.overflow} bg=${r.bg}`);
    await page.screenshot({ path: path.join(out, `nojs-${scheme}${route.replace(/\W+/g, "-")}.png`) });
    await ctx.close();
  }
}

/* 2. Hydration blocked: stored theme applies, watchdog reveals content */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" });
  await ctx.addInitScript(() => localStorage.setItem("theme", "dark"));
  const page = await ctx.newPage();
  await page.route("**/_next/static/chunks/**/*.js", (r) => r.abort());
  await page.route("**/_next/static/chunks/*.js", (r) => r.abort());
  await page.goto(BASE + "/", { waitUntil: "load" });
  await sleep(3800);
  const r = await page.evaluate(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];
    const invisible = els.filter((el) => getComputedStyle(el).opacity === "0").length;
    return { theme: document.documentElement.dataset.theme, hydrated: document.documentElement.hasAttribute("data-hydrated"), invisible, total: els.length };
  });
  log(r.theme === "dark" && !r.hydrated && r.invisible === 0, `hydration blocked: theme=${r.theme} hydrated=${r.hydrated} invisible=${r.invisible}/${r.total}`);
  await page.screenshot({ path: path.join(out, "hydration-blocked.png") });
  await ctx.close();
}

/* 3. Reduced motion: everything visible, no sticky gallery, static lens */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await sleep(800);
  const r = await page.evaluate(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];
    const invisible = els.filter((el) => getComputedStyle(el).opacity === "0").length;
    const vp = getComputedStyle(document.querySelector(".xp-viewport")).position;
    const lens = document.querySelector("[data-lens-layer]").style.clipPath;
    const lenis = document.documentElement.classList.contains("lenis");
    return { invisible, vp, lens, lenis };
  });
  log(r.invisible === 0 && r.vp !== "sticky" && !r.lens && !r.lenis, `reduced motion: invisible=${r.invisible} gallery=${r.vp} lensJS=${!!r.lens} lenis=${r.lenis}`);
  await ctx.close();
}

/* 4. Overflow sweep */
for (const [w, h] of [[390, 844], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]]) {
  for (const route of ["/", "/work/stickets"]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1024, isMobile: w < 768 });
    const page = await ctx.newPage();
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await sleep(600);
    const max = await page.evaluate(() => document.documentElement.scrollHeight);
    let worst = 0;
    for (let y = 0; y < max; y += Math.round(h * 0.9)) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await sleep(60);
      worst = Math.max(worst, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    }
    log(worst <= 0, `overflow ${w}x${h} ${route}: ${worst}px`);
    await ctx.close();
  }
}

/* 5. Short desktop: sticky panels fit the viewport */
{
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const r = await page.evaluate(() =>
    [...document.querySelectorAll(".shp-panel")].map((p) => {
      const top = parseFloat(getComputedStyle(p).top) || 0;
      return { h: Math.round(p.getBoundingClientRect().height), top: Math.round(top), sticky: getComputedStyle(p).position };
    }),
  );
  const ok = r.every((p) => p.sticky !== "sticky" || p.h + p.top <= 768);
  log(ok, `sticky panels at 1366x768: ${JSON.stringify(r)}`);
  await ctx.close();
}

/* 6. Menu links land on their headings (desktop, Lenis on) */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await sleep(1500);
  const hrefs = await page.$$eval("[data-menu] nav a", (as) => as.map((a) => a.getAttribute("href")));
  for (const href of hrefs) {
    await page.click("[data-menu-open]");
    await sleep(750);
    await page.click(`[data-menu] nav a[href="${href}"]`);
    await sleep(900);
    const top = await page.evaluate((id) => Math.round(document.querySelector(id).getBoundingClientRect().top), href);
    log(Math.abs(top) <= 2, `menu ${href} lands at top=${top}`);
  }
  await ctx.close();
}

/* 7. Keyboard: tab order reaches frame, hero CTAs, plates; focus visible */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await sleep(1200);
  const seen = [];
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press("Tab");
    seen.push(
      await page.evaluate(() => {
        const a = document.activeElement;
        const cs = getComputedStyle(a);
        return `${a.tagName.toLowerCase()}:${(a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 28)}:${cs.outlineStyle !== "none" ? "ring" : "NO-RING"}`;
      }),
    );
  }
  const noRing = seen.filter((s) => s.endsWith("NO-RING"));
  log(noRing.length === 0, `keyboard first 16 stops (${noRing.length} without ring): ${seen.join(" | ")}`);
  await page.keyboard.press("Tab");
  await ctx.close();
}

/* 8. Contrast of tone pairs, computed from live CSS in both themes */
{
  const lum = ([r, g, b]) => {
    const f = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  for (const scheme of ["light", "dark"]) {
    const ctx = await browser.newContext({ colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "load" });
    const pairs = await page.evaluate(() => {
      const rgb = (v) => {
        const d = document.createElement("i");
        d.style.color = v;
        document.body.appendChild(d);
        const c = getComputedStyle(d).color.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
        d.remove();
        return c;
      };
      const out = [];
      for (const tone of ["base", "inverse", "accent"]) {
        const s = document.createElement("div");
        s.dataset.tone = tone;
        document.body.appendChild(s);
        const cs = getComputedStyle(s);
        const v = (n) => rgb(cs.getPropertyValue(n).trim());
        out.push({ tone, bg: v("--t-bg"), fg: v("--t-fg"), fg2: v("--t-fg-2"), accent: v("--t-accent"), surface: v("--t-surface") });
        s.remove();
      }
      return out;
    });
    for (const p of pairs) {
      const checks = [
        ["fg/bg", ratio(p.fg, p.bg)],
        ["fg-2/bg", ratio(p.fg2, p.bg)],
        ["accent/bg", ratio(p.accent, p.bg)],
        ["bg-on-accent", ratio(p.bg, p.accent)],
        ["fg/surface", ratio(p.fg, p.surface)],
      ];
      const bad = checks.filter(([, r]) => r < 4.5);
      log(bad.length === 0, `contrast ${scheme}/${p.tone}: ${checks.map(([n, r]) => `${n} ${r.toFixed(2)}`).join(", ")}`);
    }
    await ctx.close();
  }
}

await browser.close();
const fails = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - fails}/${results.length} checks passed`);
process.exitCode = fails ? 1 : 0;
