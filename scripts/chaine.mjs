// Recalcule les empreintes après une modification de fiches.json : SHA-256(empreinte précédente + fiche).
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const data = new URL("../src/data/", import.meta.url);
let precedente = "0".repeat(64);
const empreintes = JSON.parse(readFileSync(new URL("fiches.json", data), "utf8"))
  .map((fiche) => (precedente = createHash("sha256").update(precedente + JSON.stringify(fiche)).digest("hex")));
writeFileSync(new URL("empreintes.json", data), JSON.stringify(empreintes, null, 2) + "\n");
console.log(`${empreintes.length} blocs chaînés.`);
