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

## Phases 1–4 — done (2026-12-05, single session, Opus 5.5)

Executed in one session, so Phase 1 (foundation) and Phase 2 (sections) were built together and committed as one (`33c6970`); Phase 3–4 follow.

Measured constants (measure.mjs):
- Surname `KHIMSHIASHVILI`, Archivo 900 / wdth 72 / -0.005em = 6.982em → `--em-last: 6.99` (hero.css)
- Same at wdth 78 / -0.01em = 7.425em → footer mark `100cqi / 7.43`
- Email at 800 / wdth 70 / -0.01em = 11.83em for 29 chars (0.408em/char) → `100cqi / (chars × 0.43)`
- `font-stretch` works: next/font emits `font-stretch: 62% 125%` for Archivo.

Verification (all against `yarn dev` unless noted):
- `yarn lint` 0 problems (baseline had 2 errors, 3 warnings); `tsc` clean; `yarn build` both routes static.
- Copy check: OK (allowed removals in allowed-removals.json; product names now shown on experience plates).
- verify.mjs: 33/33 — JS off ×2 schemes ×2 routes, hydration blocked (watchdog + stored theme), reduced motion, no overflow at 390/768/1024/1366×768/1440/1920, sticky panels fit 1366×768, all 7 menu links land at top=0, focus ring on every early tab stop, contrast ≥ 4.5 for every tone pair in both themes.
- interact.mjs: lens trail + park, no running animations when idle, menu focus trap/return, menu jump, sheet, theme view-transition + persistence; no console errors.
- WebKit (cached 2336) and Firefox (cached 1538) via executablePath: lens clip-path and gallery render; no errors.
- Production (`yarn start`): LCP 1.84s desktop / 1.70s mobile, CLS 0, ~420 KB transferred.
- Anti-slop grep: no gradient/blur/box-shadow/backdrop-filter/infinite; no colour literals outside 01-tokens.css (TS keeps the two theme-color meta values, which cannot read CSS vars).

Deviations from PLAN.md:
- Stroke: the starting path read as a scribble crossing out the product screenshot; replaced with a hand-drawn loop that circles the plate.
- "After the merge" panels got a mono tab strip each so the stacked state shows clean labels instead of half-cut text.
- Phone frame is a solid top bar (transparent corner UI over content was illegible at 390px).
- Touch/narrow with JS shows two bullets per role; the rest are in the detail sheet. JS off still shows everything.
- `scripts/redesign/` is kept until Luka approves the branch (the plan deletes it in Phase 4); delete it in the merge commit.

## Follow-up (2026-12-05)

- Luka asked to remove the MeetReferral screenshot from the statement section. The plate is gone; with nothing to circle, the loop read as random, so the stroke is now a marker underline that sweeps under the moving grotesk line and whips back (viewBox 0 0 1200 160). Stage shortened to 170svh.
- Fixed: a dot appeared at the stroke start before drawing (round cap on a zero-length dash at offset 1). Dash pattern is now `1 1.1` and the hidden offset `1.02`.
- Fixed: the hero lens's teaching sweep could index `path[-1]` when a rAF timestamp preceded the sweep start (page error "reading 'x'"); time is clamped to ≥ 0.
- Phones: the statement stage is a block layout (centre alignment was shrink-wrapping the lines box to ~6000px and scaling the stroke with it).
