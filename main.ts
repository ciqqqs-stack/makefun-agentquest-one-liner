import { mkdirSync, writeFileSync } from "node:fs";

// Revised version: the streak-breaking cause (loss aversion) plus a visible
// profile badge makes the loop concrete — missing a day costs the badge.
const sentence =
  "Add a streak badge that mints on a user's profile only after seven consecutive daily check-ins, so missing a day breaks the streak and coming back every day is the only way to earn it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
