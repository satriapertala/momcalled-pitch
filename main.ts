// One-line memecoin pitch — make.fun "One-Line Memecoin Pitch"
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "$MOMCALLED — the only memecoin whose utility actually ships: when you get liquidated, the contract texts your mom, and 1% of supply funds however long it takes her to reply.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, pitch, "utf8");
console.log(pitch);
