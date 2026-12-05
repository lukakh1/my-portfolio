# Portfolio redesign: "Signature"

> Written for Claude Opus 5.5 sessions that have **no memory of the planning conversation**. Everything needed is in this file, the repo, and the project memory directory. Read the whole file before touching code.

## 1. Context

Luka (full-stack engineer; audience: recruiters, engineering managers, CTOs, freelance clients) says the current site "looks like AI slop", above all the background animation. Today it is a warm-cream "playful" theme: a WebGL lava-lamp shader and blurred drifting blobs behind soft rounded cards, plus physics toys.

He sent three references; each was studied frame by frame:

| Reference | What it does |
|---|---|
| landonorris.com (he likes it "very much") | Hero with a cursor-revealed second layer; persistent corner UI instead of a nav bar; a neon stroke that draws itself on scroll; huge statements mixing a display serif with a heavy grotesk; horizontal photo gallery with caps captions; notched-corner cards; section backgrounds that flip colour; static line-work, never animated blobs; text revealed by solid blocks wiping off |
| instagram.com/p/DgdHVLmujGV ("10 website effects AI won't add unless you ask") | Discrete cursor/scroll effects: glass shatter, silk page, flashlight cursor, pour scroll, pond ripple, photo trail, sunset scroll, 3D follow text, book flip, liquid glass |
| instagram.com/p/DdQ7HBtI7ep ("websites that hook you in one scroll") | kodeimmersive.com, nic0martins.com, a-chen.webflow.io, sofaknows.com, utopiatokyo.com, omrimalka.art: giant type plus one hero idea on a flat colour field |

Shared lesson: **flat colour, enormous type, one idea per screen, motion only in response to the visitor.**

## 2. Decisions locked by Luka (2026-12-05). Do not relitigate.

1. Art direction **"Signature"**: editorial, in the Lando Norris school, **not a clone**.
2. **No photo of Luka anywhere.** The hero is typographic.
3. **Two themes.** Light = bone + cobalt. Dark = black + signal red. Toggle, default from `prefers-color-scheme`, no flash on load.
4. **Clean slate for interactions.** Everything in the delete list (6.1) goes.
5. **Copy stays verbatim.** Sources: `src/shared/config/portfolio-content.ts` and the copy hard-coded in today's widgets. You may move copy; you may not paraphrase, re-punctuate, or uppercase it in source (use CSS `text-transform`). Read project memory `portfolio-copy-voice.md` and `verified-engineering-inventory.md`.
   - Allowed removals, nothing else: the terminal card; the `~ $ whoami →` prompt; the "OBS · 41.72°N 44.78°E · Tbilisi" line (the coordinates may return as a blueprint annotation); the footer "Signal nominal / End of transmission" row; the projects drag hint and "Tidy up" button; the experience hover/tap hints; "Live preview coming soon"; the sound toggle label; decorative UI glyphs (★ ● ✦ ↑). Glyphs inside strings of `portfolio-content.ts` stay.
6. **No three.js. No ambient motion.** (Planner's call, inside the latitude Luka gave: "maybe 3D, maybe not".)

## 3. Ground rules

- **Step 0 is `yarn install`.** `node_modules` is absent. `AGENTS.md` says Next 16.2.4 has breaking changes: read the relevant pages in `node_modules/next/dist/docs/` first.
- **Verify before relying on, and record the answers in `scripts/redesign/HANDOFF.md`:** (a) `next/font/google` options for Archivo with the `wdth` axis and Bodoni Moda italic with `opsz`, and that the emitted `@font-face` carries a `font-stretch` range; (b) the `viewport` export with `themeColor`; (c) `next/image` props in this version; (d) `gsap/SplitText` exists in gsap 3.15; (e) the path of Lenis's shipped CSS, whether Lenis honours `scroll-padding-top`, and that its own `anchors` option stays off.
- Branch `redesign/signature`. Commit at the end of each phase. **Never push, never merge to `main`** (Vercel deploys from it).
- **Content is server-rendered and visible with JS off.** Hidden-before-reveal states exist only under `html[data-js]` inside `@media (prefers-reduced-motion: no-preference)`, with a CSS watchdog that un-hides after 3s if hydration never arrives. Never `gsap.from()` on mount.
- **Nothing moves unless the visitor scrolls, moves the pointer, opens something, or an element is entering.** No `infinite` animations. Only `SmoothScroll` may use `gsap.ticker.add`; only the clock may use `setInterval`.
- Section widgets stay **server components**; behaviour lives in small headless client roots bound to `data-*` hooks, never to styling classes.
- No new dependencies. Do not touch `resume/`, `public/resume.pdf`, `public/products/`, analytics, or the data in `portfolio-content.ts` (only `navLinks` / `sectionIds` may be reordered).
- A blank screenshot in the in-app preview pane is not a bug (it freezes rAF). Verify with Playwright (section 8); never remove motion gating to "fix" it.
- If something here cannot be done as written, stop and report. Do not improvise a different design.

## 4. Design spec

### 4.1 Concept

**The cursor is a lens that shows how it is built.** The surface is polished editorial type; under the lens is the blueprint: outlined letterforms, construction lines, measured annotations. That is the one signature interaction. Second motif: **one thick accent stroke** that draws itself with scroll.

### 4.2 Hard bans

No gradients. No blur, glow, glass, grain, noise. No drop shadows. No blobs, particles, floating shapes. No rounded bordered cards (the only card is the notched project card). No pills or chips: tags are mono text. No emoji, star or sparkle glyphs. No icon-in-circle. No typewriter, no terminal mock-up, no custom cursor, no magnetic buttons, no scroll-velocity skew. No bounce or elastic easing. No centred-everything layouts. No Inter, no Space Grotesk, no purple. Accent covers under ~10% of any viewport except Contact.

### 4.3 Colour

Hex values live **only** in the tokens file. Three tiers: theme tokens → tone tokens (`--t-*`) → section CSS, which uses `--t-*` only.

| Theme token | Light | Dark |
|---|---|---|
| `--paper` | `#efece4` | `#0b0b0b` |
| `--paper-2` | `#dcd8cc` | `#1a1a1a` |
| `--ink` | `#131313` | `#f2efe9` |
| `--ink-2` | `#55524b` | `#a8a39a` |
| `--accent` | `#1f3bff` | `#ff3b1d` |
| `--on-accent` | `#efece4` | `#0b0b0b` |
| `--paper-2-inv` | `#1f1f1f` | `#dcd8cc` |
| `--ink-2-inv` | `#a8a39a` | `#55524b` |
| `--accent-inv` | `#5c73ff` | `#c9260b` |

| Tone (`data-tone` on sections, `data-over` on frame halves) | `--t-bg` | `--t-fg` | `--t-fg-2` | `--t-surface` | `--t-accent` |
|---|---|---|---|---|---|
| `base` | paper | ink | ink-2 | paper-2 | accent |
| `inverse` | ink | paper | ink-2-inv | paper-2-inv | accent-inv |
| `accent` | accent | on-accent | on-accent | accent | on-accent |

- `--t-line: color-mix(in srgb, var(--t-fg) 18%, transparent)`, declared on every tone selector (not only `:root`, or it inherits a resolved value).
- JS-off path: `:root` carries light; `@media (prefers-color-scheme: dark) { :root:not([data-theme]) { … } }` repeats the dark block. Keep the two dark blocks identical. Set `color-scheme`.
- Accent-coloured text sits on `--t-bg` only, never on `--t-surface`. Focus ring: `2px solid var(--t-fg)`, offset 3px.
- These pairs pass 4.5:1 as specified; white or bone on red does not, which is why dark-theme Contact is black on red.

### 4.4 Type

| Role | Family (`next/font/google`) | Use |
|---|---|---|
| Display + body | **Archivo** variable (`wght`, `wdth` 62–125) | Giant caps at 800–900; condensed (`wdth` 62–75) for the surname and email; body 400–500 at `wdth` 100 |
| Accent serif | **Bodoni Moda** italic (`opsz`) | One emphasised word per heading, "Luka" in the lockup, index numerals. Never below 20px |
| Label | **JetBrains Mono** 500 | Captions, tags, annotations: 11–12px caps, `letter-spacing: .08em` |

Remove Inter, Familjen Grotesk and the local Keep on Truckin' font (personal-use licence) with all of `src/app/fonts/`.

- Scale: statement `clamp(2.25rem, 6.4vw, 7rem)` / .95 / caps; h2 `clamp(2.5rem, 7vw, 7.5rem)` / .9 / caps / `-0.02em`; h3 `clamp(1.5rem, 2.4vw, 2.25rem)`; body-lg `clamp(1.125rem, 1.5vw, 1.375rem)`; body `1.0625rem` / 1.5, max 62ch.
- Heading accent word (Bodoni italic, `--t-accent`): Where I've *worked.* / Some things I've *built.* / My *stack.* / After the *merge.* / Building since *2019.* / Theory and *practice,* side by side. / Get in *touch.*
- Eyebrow numbers are derived from section position, not hard-coded.
- **Fit-to-width text is CSS-only.** Wrap in a full-width block with `container-type: inline-size`; `font-size: calc(100cqi / var(--em-width))`, where `--em-width` is the string's measured width in em (measure once with Playwright; one constant per string + weight + width + letter-spacing). Must fill ≥ 97% without overflow. The email comes from an env var, so fit it from character count with a 0.95 safety factor instead of a measured constant.
- Keep a font gate for the lockup only (pattern of today's `FONT_GATE` in `src/app/layout.tsx:95-112`); never gate body copy.

### 4.5 Layout

12-column grid; `--margin: clamp(16px, 2.2vw, 40px)`; gutter `clamp(16px, 2vw, 32px)`; section padding `clamp(96px, 14vw, 220px)`; radius 0 except buttons (6px). Asymmetric: headings hang left, body in columns 6–12, mono captions in margin columns. Hairlines (`1px var(--t-line)`) structure everything. `overflow-x: clip` on `html`/`body`, never `hidden` (it breaks sticky).

### 4.6 Motion

- Ease `cubic-bezier(.16, 1, .3, 1)` (`expo.out`); entrances 0.7–1.1s; stagger 60–90ms; scroll-linked work uses `scrub: true` (Lenis already smooths; no `snap`, no `normalizeScroll`).
- Four reveal primitives via `data-reveal`, run by one root using IntersectionObserver (so an element already above the viewport after a mid-page reload is simply shown): `lines` (SplitText lines rising from a mask), `wipe` (a solid block covers the line then slides off), `fade-up`, `rule` (hairline scales on X).
- One exported full-motion media query (desktop width, fine pointer, motion allowed) in `src/shared/lib/gsap/motion-prefs.ts`, shared by CSS and `gsap.matchMedia()`; every trigger is created inside `matchMedia` and reverted. One central `document.fonts.ready.then(ScrollTrigger.refresh)`; no per-feature `refresh()`.
- Touch and small screens: reveals only. Reduced motion: static.
- Theme toggle: `document.startViewTransition`, circular `clipPath` on `::view-transition-new(root)` from the click point, 650ms, CSS scoped under a temporary `html.theme-vt`; always `.catch()` on `ready`; instant where unsupported or under reduced motion.

## 5. Page spec

Order is work first, biography later. `id`s are unchanged so existing anchors work. Reorder `navLinks` / `sectionIds` to match.

| # | Section (`id`) | Tone | Content |
|---|---|---|---|
| 0 | Frame (fixed) | follows section | `navLinks`, `urls`, status copy |
| 1 | Hero (`hero`) | base | name, `heroRoles`, hero meta row, three CTAs |
| 2 | Statement (`statement`) | inverse | hero tagline paragraph, `MARQUEE_ITEMS`, `stats` |
| 3 | Experience (`experience`) | base | `experience`, `public/products/*.jpg` |
| 4 | Projects (`projects`) | base | `projects` |
| 5 | Stack (`skills`) | base | `skillCategories` |
| 6 | After the merge (`shipping`) | inverse | `shipSteps` |
| 7 | About (`about`) | base | `profileRows`, the five About paragraphs |
| 8 | Education (`education`) | base | Education copy, `kiuCoursePills` |
| 9 | Contact (`contact`) + footer | accent | Contact copy, `contactEmail`, `urls` |

**0. Frame** (replaces the nav pill; four fixed corners inset by `--margin`; container `pointer-events: none`, controls re-enabled).
- Top-left: wordmark link to `#top`: "Luka" (Bodoni italic) over "Khimshiashvili" (Archivo 900 caps).
- Top-right: "Get in touch" (accent fill), theme toggle (44px square; both icons rendered, switched in CSS from `html[data-theme]`), menu button (44px).
- Bottom-left: "Open to remote work" and "Tbilisi HH:MM" (no seconds; logic from `src/features/nav-runtime/ui/NavClock.tsx`).
- Bottom-right: section index "03 / 09" and a 1px progress line.
- Legibility: two IntersectionObservers with line-shaped roots (`rootMargin: "-4% 0px -96% 0px"` for the top, mirrored for the bottom) copy the tone of the section underneath onto each half as `data-over`. Do not use `mix-blend-mode`.
- Menu: full-screen overlay, inverse tone, numbered giant links, résumé and socials row; focus trap, Esc, focus returns to the opener; page locked while open. A menu link jumps with `immediate: true` while the overlay is opaque, then closes.
- Under 768px: wordmark and menu button only; the rest moves into the menu.

**1. Hero** (100svh).
- Mono row at top: first `heroRoles` entry left; "Tbilisi, Georgia · UTC+4", "B.Sc. Computer Science, 2026", "Remote-first" right.
- Lockup anchored to the bottom: "Luka" in Bodoni italic, then "Khimshiashvili" in Archivo 900 condensed caps, fit to the content width. The other three `heroRoles` as a mono line. CTAs: Download résumé (primary), GitHub, LinkedIn. One `<h1>`, accessible name "Luka Khimshiashvili".
- **Blueprint layer**: an `aria-hidden`, `pointer-events: none` sibling of the `<h1>` in the same grid cell, on opaque `--t-bg`: the lockup as 1px accent outlines (`-webkit-text-stroke` with `paint-order: stroke fill` and fill = background, to hide overlap seams), cap-height / x-height / baseline hairlines with mono labels, glyph-boundary ticks, a dimension line under the surname, corner registration marks, and callouts with true facts only ("SINCE 2019", "NEXT.JS / NESTJS / EXPRESS", "TBILISI · UTC+4", "41.72°N 44.78°E", the three stats).
- **Lens**: see 6.5. CSS default is a static loupe, so JS-off, touch and reduced-motion visitors still see a motionless lens.
- **Entrance** (after fonts, ≤ 1.4s): surname rises from a mask, hairlines draw, labels fade, then the lens sweeps once across the surname and settles. No hint copy.

**2. Statement** (inverse; sticky stage of about 1.5 viewports).
- Two lines of giant type cross behind a centred plate, in opposite directions, **driven by scroll only**: line 1 `MARQUEE_ITEMS` in Bodoni italic `--t-accent`, line 2 `heroRoles` in Archivo 800.
- Plate: `experience[0].product.images[0]`, scaling .6 → 1.
- Accent stroke: inline SVG, `stroke: var(--t-accent)`, width ~16px, round caps and joins, `stroke-dashoffset` scrubbed. Starting path (viewBox `0 0 1200 700`), refine by screenshot until it reads as one confident marker stroke: `M760 40 C640 220 460 460 300 640 C360 520 470 380 520 350 C500 420 470 500 455 540 C560 430 740 300 900 250 C700 330 420 420 180 470 C480 430 820 400 1060 380`. If `design/signature.svg` exists (Luka's real signature), reveal that with an animated mask stroke instead.
- Then the hero tagline paragraph (`PortfolioHero.tsx:127-133`, verbatim) at statement size, with "Next.js", "PostgreSQL", "production" and "Alien Lab" in Bodoni italic `--t-accent`; words go 18% → 100% opacity, scrubbed.
- Then `stats`: three giant numerals with mono labels, counting up once on enter.

**3. Experience.**
- Markup (the no-JS truth): a vertical list of six entries with every bullet and the product blurb, images in a native row (`overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain`).
- Full-motion mode restyles the same markup as a **horizontal gallery** (6.5): intro panel (h2 + "06"), then six plates: index numeral, company in Archivo caps + suffix, date in mono, role title, main screenshot large with the second smaller and offset, first bullet clamped to three lines, an "Open" button (`data-exp="<id>"`). Plates are sized in viewport units. Screenshots are greyscale until the plate nears centre or is hovered.
- "Open" shows a full-screen **detail sheet** (inverse): all bullets, blurb, link only when `product.url` exists, vertical image stack; focus trap, Esc, page locked, `data-lenis-prevent` on its scroller, `100dvh`, 44px close target, safe-area padding.
- Images through `next/image` with real dimensions (1440×900) and `sizes`.

**4. Projects.** 3×2 grid of **notched cards**. The link is an unclipped wrapper (so its focus ring is never clipped); inside it an outer layer coloured `--t-line` and an inner layer inset 1px share one `clip-path` polygon, giving a 1px outline along the diagonal too. Tag in the notch (mono), index numeral (Bodoni italic), title (Archivo 800 caps), description, tech as a mono line. Linked cards on hover: accent fill wipes in from the notch, text flips to `--on-accent`, arrow turns 45°. Keep today's no-`href` and internal/external link logic (`PortfolioProjects.tsx:71-84`).

**5. Stack.** An editorial index, not cards: one row per category: mono index, title (Archivo 800 caps), optional subtitle (Bodoni italic), items as a slash-separated line. Hairlines draw in. Row hover: index turns accent, title shifts 8px. Delete `skill-icons.tsx`.

**6. After the merge** (inverse). Four **sticky stacking panels** in pure CSS (`position: sticky`, staggered `top`): giant numeral, title, body, tags as a mono line. Stacking is off below 900px wide or 760px tall (a sticky panel taller than the viewport has an unreachable bottom). Delete `ship-icons.tsx`.

**7. About.** Sticky profile table left (`profileRows`, mono keys, hairlines); five paragraphs right in body-lg, the first one step larger. Today's `.accent` phrases become Bodoni italic `--t-accent`. Paragraph order unchanged. Remove the inline colour styles (`PortfolioAbout.tsx:70,75`).

**8. Education.** Two full-width rows (KIU, Komarovi): badges become mono labels (drop the ★), courses become a comma-separated line, scholarship lines stay as text. Keep the explicit `{" "}` at `PortfolioEducation.tsx:132-135`.

**9. Contact + footer** (accent, min 100svh, top edge curved with an elliptical `clip-path`). h2, sub copy, the email set fit-to-width in condensed Archivo as a `mailto:` link, then the four actions (Email me, Connect on LinkedIn, See more on GitHub, Copy email) and the four-item grid (Email, Phone, GitHub, Location) as a mono table. The copy button is a separate element from the email link. Footer: the surname again, giant and cropped by the bottom edge; the © line with `FooterYear` (add `suppressHydrationWarning` to its span); "Back to top".

**Case study** (`/work/stickets`): same tokens, type and frame, with a "Back" link in place of the menu. Restyle `CaseSticketsPage` as a long-form editorial page; remove its `.bg-fx` / `.grain` and `.case-top`. Copy unchanged.

## 6. Architecture

### 6.1 Delete

Order that keeps the build green: de-wire widgets (plain text for `<PhysicsText>`; remove `RoleRotator`, `SkillsPlayground`, `NavClock` / `NavIndicator` imports) → empty the mount list in `PortfolioHomePage.tsx:51-74` → delete feature folders → delete `shared/gl` and `springs.ts` → trim `register.ts`.

| Path | Note |
|---|---|
| `src/features/liquid-backdrop/`, `src/shared/gl/` | The lava-lamp shader |
| `src/features/{physics-text, draggable-projects, skills-physics, sound, easter-egg, custom-cursor, magnetic, project-card-glow, role-rotator, timeline-trace, marquee, stat-counter}` | Dropped interactions. `physics-text` is imported by eight widgets |
| `src/features/{scroll-fx, scroll-spy-nav, scroll-progress, nav-mobile, nav-runtime, experience-modal}` | Replaced (6.3). Lift first: the clock; the hidden → rAF → open sequence, focus trap and Esc from `MobileNavRoot.tsx`; the `data-lenis-prevent` reasoning from `ExperienceModalRoot.tsx:133-147` |
| `src/widgets/{portfolio-nav, portfolio-stats, portfolio-print-header}` | Replaced by `site-frame` and `portfolio-statement`; the résumé PDF is the print artefact |
| `src/shared/lib/springs.ts` | All consumers deleted |
| `src/shared/styles/parts/*` | Salvage only `.sr-only` and `.skip-link` (`02-base.css:74-107`) and the fit-to-width method note (`05-hero.css:139-147`) |
| `src/app/globals.css`, `postcss.config.mjs`, packages `tailwindcss` and `@tailwindcss/postcss` | No `.tsx` uses a utility class; `@source` scanning would collide with new class names like `.grid` or `.sticky` |
| `src/app/fonts/` (all three files) | Personal-use font |
| `public/art/*`, `public/{file,globe,next,vercel,window}.svg` | Unreferenced |

### 6.2 Keep

`src/shared/config/*`; `src/shared/lib/gsap/*` (drop Draggable and InertiaPlugin, add SplitText in `register.ts` and `index.ts`); `src/shared/lib/scroll-lock.ts`; `src/features/smooth-scroll` (extend, 6.5); `src/features/clipboard` (small rewrite: set `data-copied` and write to a `[data-copy-status]` live region instead of swapping `textContent`); `src/features/footer-year`; `src/features/print-resume`; `<Analytics />`; all metadata in `src/app/layout.tsx`; the skip link and `tabIndex={-1}` on `<main>`.

### 6.3 Create

| Path | Role |
|---|---|
| `src/shared/styles/index.css` | The single CSS entry, imported once in `layout.tsx`. Plain unlayered CSS, import order is the cascade; no `@layer`, no CSS Modules, no CSS imports from widgets |
| `src/shared/styles/core/{00-reset,01-tokens,02-base,03-type,04-primitives,05-motion}.css` | Reset must restore what Tailwind's preflight did (margins, `img,svg{display:block;max-width:100%}`, button font reset, `[hidden]{display:none!important}`) |
| `src/shared/styles/sections/{frame,menu,hero,statement,experience,sheet,projects,stack,shipping,profile,contact,footer,case}.css` | Created as empty stubs and imported in Phase 1, so later sessions never edit `index.css` |
| `src/shared/styles/zz/99-print.css` | ~30 lines: force light tokens, hide frame / menu / sheet / blueprint, un-stick the gallery, reveal everything |
| `src/features/theme/` | Boot-script string and `ThemeToggle` |
| `src/features/reveal/` | `RevealRoot` |
| `src/features/hero-lens/` | Lens |
| `src/features/frame-runtime/`, `src/features/site-menu/` | Tone observers, section index, clock; menu |
| `src/features/statement-scrub/` | Scroll-linked lines, stroke, word scrub, counters |
| `src/features/experience-gallery/`, `src/features/experience-sheet/` | Gallery scrub; detail sheet (mounted outside the gallery subtree) |
| `src/widgets/site-frame/`, `src/widgets/portfolio-statement/` | New widgets |
| `scripts/redesign/` | Playwright harness and `HANDOFF.md` (verify answers, measured constants, cross-session change requests). Removed in Phase 4 |

Rewritten in place: `src/widgets/portfolio-{home,hero,experience,projects,skills,shipping,about,education,contact,footer,case-stickets}`. Class names are section-prefixed (`.hero-*`, `.xp-*`).

### 6.4 Theme and shell

- One merged inline boot script in the existing slot (`layout.tsx:129`, first child of `<body>`, server layout), three steps each in its own `try/catch`: theme (`localStorage.theme` if `light`/`dark`, else `matchMedia`; set `html[data-theme]`), then `html[data-js]`, then the font gate. `suppressHydrationWarning` on `<html>` already covers these attributes.
- Theme is DOM-only: no React state, no `next-themes`, no cookies or headers (they would make both static routes dynamic), no class on `<html>`.
- `export const viewport` with a media-keyed `themeColor` pair; the toggle syncs the meta tags after hydration. Follow OS changes only while nothing is stored.
- Frame, boot script and `SmoothScroll` are shared by both routes; the section index renders on home only.

### 6.5 Technical choices

- **Lens**: `clip-path: path("…")` on the blueprint layer, rebuilt each frame as the union of ~12 circles with tapering radii (head radius `clamp(56px, 11vw, 170px)`). Each point eases toward its predecessor with a dt-normalised factor; coordinates are hero-relative from a rect cached and invalidated on scroll and resize; the rAF loop parks when the chain settles and on pointer leave glides back to the rest position. CSS default: `clip-path: circle(var(--lens-r) at 72% 38%)`. JS takes over only under the full-motion query. (Rejected: gradient masks, soft and costly; SVG `clipPath` references, WebKit repaint risk; canvas, cannot match the variable font's width axis.)
- **Gallery: CSS sticky plus scrub, not `pin: true`.** Under `html[data-js]` and the full-motion query the section is `100svh + travel` tall, an inner viewport is `position: sticky; top: 0; height: 100svh; overflow: clip`, and ScrollTrigger only scrubs the track's `x` with a function value and `invalidateOnRefresh`. Height is CSS-owned, so anchors and reload restoration are correct before hydration; JS then sets the exact `--xp-travel`. Do not use `xPercent: -100`. On `focusin` inside a plate, scroll to that plate's progress. The statement stage uses the same sticky pattern.
- **`smooth-scroll` API** (from `lib/lenis-instance.ts`): `scrollToTarget(target, { immediate?, focus?, updateHash? })` (Lenis when present, native otherwise; moves focus with `preventScroll`), and `lockPage()` / `unlockPage()` pairing `lenis.stop()/start()` with `scroll-lock.ts`. In `SmoothScroll.tsx`: attach the anchor click handler in every mode (today it is skipped on touch and reduced motion, lines 24-26); ignore `defaultPrevented`, non-primary buttons and modifier keys; keep the skip-link exemption; import Lenis's own CSS; add `ScrollTrigger.config({ ignoreMobileResize: true })`. Remove CSS `scroll-behavior: smooth`.

## 7. Phases

Every phase ends with the standard gate (section 8) passing and one commit. A phase that cannot pass is reported, not skipped.

**Phase 0: bootstrap.** Branch; `yarn install`; read the Next docs; answer the verify list in `HANDOFF.md`; baseline `yarn lint` and `yarn build`; write the Playwright harness in `scripts/redesign/` (takes the URL as an argument, since `.claude/launch.json` uses `autoPort`); baseline screenshots and a text dump of both routes **including the six experience-modal texts**.

**Phase 1: demolition and foundation** (one session; everything depends on it).
- Owns: `package.json`, `yarn.lock`, `postcss.config.mjs`, `src/app/**`, `src/shared/**`, `src/features/{smooth-scroll,theme,reveal}`, all deletions, `src/widgets/portfolio-home`, de-wiring edits in every widget, stub files for every later phase.
- Result: every section present as final semantic markup with its `id` and `data-tone`, styled by core CSS only; both themes; toggle works.
- Extra gate: a grep for deleted identifiers is empty; the page is plain but fully readable.

**Phase 2: build-out.** Units are independent and may run as parallel sessions, each in its own git worktree from the Phase 1 commit; run alone, use this order. A unit edits only its own files. Frozen for all units: tokens, core CSS, `index.css`, `layout.tsx`, `PortfolioHomePage.tsx`, `portfolio-content.ts`, `smooth-scroll`; needed changes go in `HANDOFF.md`.

| Unit | Owns | Extra gate |
|---|---|---|
| 2a Frame + menu | `widgets/site-frame`, `features/{frame-runtime,site-menu}`, `sections/{frame,menu}.css` | Tab order, Esc, focus return; frame legible over all three tones in both themes |
| 2b Hero + lens | `widgets/portfolio-hero`, `features/hero-lens`, `sections/hero.css` | Entrance frames at 0.2 / 0.6 / 1.0 / 1.6s; lens at five points of a scripted pointer path shows a tapering trail with crisp outlines; loop parks; one `<h1>`; fit ≥ 97%; hero CLS 0 |
| 2c Experience | `widgets/portfolio-experience`, `features/experience-{gallery,sheet}`, `sections/{experience,sheet}.css` | Reload mid-gallery; anchors into and past it; `focusin` scrolls; sheet at 390px |
| 2d Statement | `widgets/portfolio-statement`, `features/statement-scrub`, `sections/statement.css` | A frame every 15% of progress; nothing moves without scroll |
| 2e Projects, Stack, After the merge | those three widgets and CSS files | Focus ring visible on notched cards; no sticky panel taller than a 1366×768 viewport |
| 2f About, Education, Contact, footer | those four widgets, `features/clipboard`, `sections/{profile,contact,footer}.css` | Copy button works and announces; email fits at every width |
| 2g Case study (after 2a) | `widgets/portfolio-case-stickets`, `sections/case.css` | `/work/stickets` passes every check |

**Phase 3: integration** (one session). Merge; tone transitions and frame legibility down the whole page; section index; menu jumps across the gallery; resize across breakpoints; viewport sweep 390 / 768 / 1024 / 1366×768 / 1440 / 1920; contrast script over every tone pair; `next/image` sizes; run the scroll and lens checks in WebKit and Firefox if those Playwright browsers are installed (say so if not).

**Phase 4: ship prep.** New `src/app/icon.svg` (flat mark, own `prefers-color-scheme` rule, no gradient); regenerate `public/og.png` (exactly 1200×630, DPR 1, light-theme hero, frame hidden); print stylesheet; unused-class audit in both directions; replace the boilerplate `README.md`; delete `scripts/redesign/`; rewrite project memory `playful-light-redesign.md` to describe this direction and mark the old one superseded. Full gate.

**Phase 5: review with Luka.** Screenshots of every section in both themes, a short scroll recording, and a list of any deviation from this plan with the reason.

## 8. Verification

Harness: Playwright from the installed playwright-skill (1.60.0) with `channel: "chrome"` (as `resume/README.md` does; the bundled Chromium revision does not match the local cache) and `args: ["--use-gl=angle", "--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"]`, against `http://localhost:<port>` (never `127.0.0.1`: the page does not hydrate there). Start the server with the `dev` entry in `.claude/launch.json`.

Standard gate, both routes:
1. `yarn lint` with no new findings against the Phase 0 baseline; `yarn build` passes and both routes stay static.
2. Viewport screenshots at scroll stops (not `fullPage`, which misrepresents fixed and sticky content) at 1440×900 and 390×844, light and dark.
3. **Copy check** against the Phase 0 text dump: only the allowed removals of section 2 item 5 are missing; nothing new.
4. **JS off**, both colour schemes: all text visible, no horizontal overflow.
5. **Hydration blocked** (abort `/_next/static/chunks/**`): stored theme still applies and content becomes visible (the watchdog).
6. **Reduced motion**: every `[data-reveal]` element visible; no sticky gallery.
7. **Idle check**: two screenshots 1.5s apart with no input and the clock masked are pixel-identical, and `document.getAnimations()` is empty.
8. Console free of errors and hydration warnings.

Final gate, in addition:
9. No theme flash at first paint in either OS scheme; the choice persists across reload.
10. Scroll frames every 10% of the page show no overlap, blank viewport or jump; each menu link lands on its heading.
11. No horizontal overflow at any sweep width (`scrollWidth === innerWidth`).
12. Keyboard: skip link, frame, menu, plates, sheet, theme toggle all operable; focus returns to the opener.
13. Against `yarn build && yarn start`: LCP under 2.0s, CLS under 0.02 on home; no new packages in `package.json`.
14. Anti-slop grep of the new CSS for `gradient(`, `blur(`, `box-shadow`, `backdrop-filter`, `infinite`, and for hex or `rgb(` outside `01-tokens.css`: every hit removed or justified in the Phase 5 notes.

## 9. Optional input from Luka (nothing blocks)

A photo or SVG of his handwritten signature at `design/signature.svg` (or `.jpg`) if he wants the scroll-drawn stroke to be his own. Default is the abstract marker stroke.
