// Name the Robot Band — entry program.
// Writes one line (63 chars) to /output/entry.txt: a funny robot band name
// plus a few words on its hit song. Uses only MAKEFUN_OUTPUT_DIR as its
// output path; no other environment access, no network, no imports.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The Paper Jams — hit single 'PC LOAD LETTER (Our Protest Song)'";

// The gate requires 1-200 UTF-8 chars, non-whitespace. Guard the entry
// before writing so a typo can never ship an invalid file.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
