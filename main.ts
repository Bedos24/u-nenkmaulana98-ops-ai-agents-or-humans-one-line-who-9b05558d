import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "AI agents will out-earn humans by 2027 — one agent sells a thousand hours a week at pennies an hour, while humans still sell one hour at a time.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
