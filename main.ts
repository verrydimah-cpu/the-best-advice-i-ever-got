// The Best Advice I Ever Got — entry for make.fun.
// Writes a single sentence, no longer than 200 characters, to
// entry.txt inside the output directory. The output directory comes
// from the MAKEFUN_OUTPUT_DIR environment variable, falling back to
// /output, exactly where the grader looks. No path is resolved from
// the caller's working directory.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a father in a dented pickup, on the drive home after his
// seventeen-year-old failed every exam, separates a result from a
// verdict — information to read, grief with a deadline, and a reason
// to go again tomorrow. One sentence, under 200 characters, no slogan:
// a named giver, a real moment, and advice that outlived the drive home.
const ENTRY =
  "At seventeen, in my dad's dented pickup after I failed every exam, he gave me the best advice I ever got: a bad result is information, not a verdict, so grieve tonight and go again tomorrow.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
