// Measure a string's advance width in em for the fit-to-width constants.
//   node scripts/redesign/measure.mjs <base> '<css font shorthand parts>' 'TEXT' [letterSpacingEm] [stretch]
// Example: node scripts/redesign/measure.mjs http://localhost:3000 900 KHIMSHIASHVILI -0.005 72%
import { BASE, launch } from "./pw.mjs";

const [weight = "900", text = "KHIMSHIASHVILI", ls = "0", stretch = "100%", family = "archivo", style = "normal"] =
  process.argv.slice(3);

const browser = await launch();
const page = await browser.newPage();
await page.goto(BASE + "/", { waitUntil: "networkidle" });
const em = await page.evaluate(
  async ({ weight, text, ls, stretch, family, style }) => {
    await document.fonts.ready;
    const fam = getComputedStyle(document.documentElement).getPropertyValue(`--font-${family}`);
    const s = document.createElement("span");
    s.textContent = text;
    Object.assign(s.style, {
      position: "absolute",
      left: "-9999px",
      fontFamily: fam,
      fontWeight: weight,
      fontStretch: stretch,
      fontStyle: style,
      letterSpacing: `${ls}em`,
      fontSize: "100px",
      whiteSpace: "nowrap",
    });
    document.body.appendChild(s);
    await document.fonts.load(`${style} ${weight} 100px ${fam}`, text);
    const w = s.getBoundingClientRect().width;
    s.remove();
    return w / 100;
  },
  { weight, text, ls, stretch, family, style },
);
console.log(`${text} @ ${weight} ${stretch} ls ${ls}em ${style}: ${em.toFixed(4)}em`);
await browser.close();
