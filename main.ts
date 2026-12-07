// Your Cat's Name and Why It's Called That: One Line
// Writes one plain-text line to entry.txt in the output directory.
// Gate: UTF-8 text of 1 to 280 characters, not only white space.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Klepto — he stole only the neighbor's left sock, every morning for a week, before we gave up and named him for it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
