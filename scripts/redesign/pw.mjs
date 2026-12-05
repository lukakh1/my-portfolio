// Shared Playwright launcher for the redesign verification scripts.
// Uses the Playwright copy bundled with the local playwright-skill and the
// system Chrome channel (the bundled Chromium revision does not match the cache).
// GPU flags give real 60fps compositing on macOS; without them animation
// timing in screenshots is meaningless.
import { createRequire } from "node:module";

const PW_DIR =
  process.env.PW_DIR ??
  "/Users/lukakhimshiashvili/.claude/plugins/cache/playwright-skill/playwright-skill/4.1.0/skills/playwright-skill/node_modules/playwright";

const require = createRequire(import.meta.url);
const { chromium } = require(PW_DIR);

export const BASE = process.argv[2] ?? process.env.BASE ?? "http://localhost:3000";

export async function launch() {
  return chromium.launch({
    channel: "chrome",
    args: ["--use-gl=angle", "--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
