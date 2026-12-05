# Redesign hand-off notes

Running log for whoever executes the next phase of `PLAN.md`. Append; do not rewrite history.

## Phase 0 — verified facts (2026-12-05)

| Question | Answer |
|---|---|
| Archivo axes in `next/font/google` | `wdth` 62–125 and `wght` 100–900. Load with `axes: ["wdth"]`, weight omitted (variable) |
| Bodoni Moda axes | `opsz` 6–96, `wght` 400–900, styles normal + italic. Load with `style: ["italic"]`, `axes: ["opsz"]` |
| JetBrains Mono | `wght` 100–800 only |
| `viewport.themeColor` | Array of `{ media, color }` is supported and renders one `<meta name="theme-color" media=…>` per entry (`generate-viewport.md`) |
| `next/image` v16 | `priority` is deprecated in favour of `preload`; docs recommend `loading="eager"` / `fetchPriority="high"` instead. `sizes` drives a full `srcset` |
| `gsap/SplitText` | Present in gsap 3.15.0 (`node_modules/gsap/SplitText.js`) |
| Lenis 1.3.26 CSS | `node_modules/lenis/dist/lenis.css` (import as `lenis/dist/lenis.css`) |
| Lenis + `scroll-padding-top` | Honoured by `scrollTo(element)` (lenis.mjs ~L785). `anchors` option defaults to `false`; keep it off |

## Baseline (Phase 0)

- `yarn build`: passes, both routes static.
- `yarn lint`: **2 errors, 3 warnings** before any change — `CaseSticketsPage.tsx:62,275` use `<a href="/">` (no-html-link-for-pages); raw `<img>` in `ExperienceModalRoot.tsx:159,174` and `PortfolioExperience.tsx:102`. The redesign must end with **0 errors**; the `<img>` warnings disappear with `next/image`.
- Copy baseline: `baseline-text.json` (397 chunks on `/`, 84 on `/work/stickets`, six modal texts). Allowed removals: `allowed-removals.json`. Check with `node scripts/redesign/text.mjs http://localhost:3000 check`.
- Before screenshots: scratchpad only (not committed).

## Tooling

- `pw.mjs`: Playwright from the playwright-skill cache, `channel: "chrome"`, macOS GPU flags.
- `shoot.mjs`: `node scripts/redesign/shoot.mjs <base> <outdir> route=/ stops=0,0.5 sizes=1440x900,390x844 themes=light,dark motion=full|reduce js=on|off`. Expects `window.__lenis` to be exposed for scroll stops (set in `SmoothScroll`).
- Dev server: `.claude/launch.json` → `dev` (port 3000). Use `localhost`, never `127.0.0.1`.
