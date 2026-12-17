import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One reply that ends a heated group chat: typing next carries a price
// nobody wants to pay, so the thread stops on its own.
const line =
  "Careful: whoever types next is hosting, paying, driving Grandma home, and explaining this to Mom on speakerphone.";

if (line.split(/\s+/).length > 25 || line.length > 280) {
  throw new Error("entry exceeds the 25-word / 280-character limit");
}

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
