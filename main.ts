// Construction notes
// Voice: a quietly betrayed subscriber reviewing a product they never
//        actually ordered, not a philosopher reviewing existence.
// Detail: three escalating product complaints — the free trial ends,
//        the hardware starts making update noises, and there is no
//        cancel button anywhere in the settings.
// Landing: the star rating does the final shrug, so the sentence itself
//        stays deadpan and lets the two stars deliver the verdict.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Loved the free childhood trial, but then everything cost money, my knees started making update noises, and there's no cancel button. ★★☆☆☆";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");

console.log(`Wrote ${REVIEW.length} characters to ${join(outputDir, "entry.txt")}`);
