# Luka Khimshiashvili — portfolio

Personal site: Next.js 16 (App Router, static), React 19, GSAP + Lenis, plain CSS.

```bash
yarn install
yarn dev        # http://localhost:3000
yarn lint
yarn build
```

## Where things live

| Path | What |
|---|---|
| `src/shared/config/portfolio-content.ts` | All copy and data: roles, experience, projects, skills, links. Section order (`sectionIds`) numbers the eyebrows and the frame index. |
| `src/widgets/*` | Server-rendered sections (hero, statement, experience, projects, stack, shipping, about, education, contact, footer, case study, frame). |
| `src/features/*` | Small headless client roots bound to `data-*` hooks: theme, reveal, hero lens, frame runtime, menu, experience gallery and sheet, statement scrub, smooth scroll, clipboard. |
| `src/shared/styles/` | One CSS entry (`index.css`). `core/01-tokens.css` is the only file with colour values; sections read the `--t-*` tone tokens. |
| `resume/` | Source of `public/resume.pdf` — see `resume/README.md`. Never print the PDF by hand. |

## Design rules

- Two themes (bone + cobalt, black + signal red), chosen before first paint from the saved choice or the OS. Sections set `data-tone="base | inverse | accent"`.
- Archivo (variable width) for display and body, Bodoni Moda italic for accent words, JetBrains Mono for labels.
- Nothing moves on its own. Motion happens only on scroll, pointer, opening something, or an element entering — and never under `prefers-reduced-motion`.
- All content is server-rendered and readable with JavaScript off. Hidden-before-reveal states exist only under `html[data-js]`, with a watchdog if hydration fails.
- Full motion (hero lens, sticky gallery, scrubbed statement) is desktop + fine pointer only; touch and small screens get a static layout.
