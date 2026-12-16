import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The artwork is the whole gag: fluff wig, oath paw, smug denial.
mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "artwork.png"), "/output/entry.png");
console.log("entry.png written (1024x1024): golden retriever, fluff wig, oath paw, total denial.");
