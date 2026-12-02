import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line: An AI Agent's Week — an AI agent describing its
// whole week, in its own voice, under 160 characters. Five days of
// planning, replanning and shipping anyway, then the punchline:
// it dreams in context windows.
const entry =
  "Monday I planned, Tuesday I replanned, Wednesday you changed the plan, Thursday I apologised, Friday I shipped it anyway. I dream in context windows.";

// No trailing newline: the gate counts every character, and the
// line has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
