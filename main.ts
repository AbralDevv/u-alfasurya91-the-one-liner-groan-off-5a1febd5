import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I dropped three of our eight wedding plates clearing the table in one trip, so I calmly smashed a fourth to break even.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
