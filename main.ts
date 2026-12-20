// Skyline Courier — Dawn Ridge Run: hand-in program.
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the kit's buildDossier, byte for byte.
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const part of ["game", "screenshots"]) {
  const src = join(root, part);
  if (!existsSync(src)) throw new Error(`missing ${part}/ in repository`);
  mkdirSync(join(out, part), { recursive: true });
  cpSync(src, join(out, part), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`Skyline Courier handed in: game + screenshots + dossier (${dossier.length} bytes) -> ${out}`);
