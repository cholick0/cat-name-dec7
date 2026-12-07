// Your Cat's Name and Why It's Called That: One Line
// Writes one plain-text line to entry.txt in the output directory.
// Gate: UTF-8 text of 1 to 280 characters, not only white space.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Klepto — he stole only the neighbor's left sock, every morning for a week, before we gave up and named him for it.";

// Gate validation: fail loudly rather than write an entry the sealed
// scorer would refuse (1-280 UTF-8 characters, not only white space,
// and one line only per the task).
const charCount = [...line].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Write into the existing output directory; never delete or recreate it
// (the grader mounts it as a volume).
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
