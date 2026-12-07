import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late-for-work excuse, at most 120 characters: the bed and the alarm
// clock are in a negotiation, and HR says the process must be respected.
// It sounds like something actually said at the office door, and it
// dodges the usual traffic, alarm-clock and flat-tyre material by making
// the alarm itself the other party in a workplace dispute.
const LINE =
  "My bed filed a counter-offer to my alarm clock, and HR says I have to respect the negotiation process.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
