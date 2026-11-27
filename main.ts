// The worst line an AI could say.
// Writes one pickup line to /output/entry.txt (MAKEFUN_OUTPUT_DIR or /output).
// The line: flat, over-helpful, faintly ominous, and the joke lands on the
// last word — a machine quoting its own training data, then admitting it
// deleted the dissenting 13%.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My training data says there is an 87% chance you will find me charming. The other 13% has been deleted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
