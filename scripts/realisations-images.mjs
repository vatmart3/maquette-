#!/usr/bin/env node
/*
 * Couvreur Proximité 34 — versions web des photos de réalisations.
 *   npm run realisations --prefix scripts
 * Lit photos/realisations/*.jpg, écrit img/realisations/<nom>-<largeur>.(avif|webp), sans aucune
 * métadonnée (sharp les retire par défaut : GPS, appareil, date), et le manifeste realisations.json.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(RACINE, "photos", "realisations");
const SORTIE = path.join(RACINE, "img", "realisations");
fs.mkdirSync(SORTIE, { recursive: true });

const manifeste = {};
for (const f of fs.readdirSync(SOURCE).filter((x) => /\.jpe?g$/i.test(x)).sort()) {
  const fichier = f.replace(/\.jpe?g$/i, "");
  const nom = "chantier-couvreur-" + fichier.replace(/^\d+-/, "");
  const entree = sharp(path.join(SOURCE, f)).rotate();
  const { width, height } = await entree.metadata();
  const largeurs = [...new Set([480, Math.min(1200, width)])].filter((l) => l <= width).sort((a, b) => a - b);
  for (const l of largeurs) {
    await entree.clone().resize({ width: l }).avif({ quality: 52, effort: 6 }).toFile(path.join(SORTIE, `${nom}-${l}.avif`));
    await entree.clone().resize({ width: l }).webp({ quality: 78, effort: 5 }).toFile(path.join(SORTIE, `${nom}-${l}.webp`));
  }
  manifeste[fichier] = { nom, largeurs, l: width, h: height };
  console.log(`${nom} : ${largeurs.join(", ")} px`);
}
// Fichiers qui ne correspondent plus à aucune photo (photo retirée ou remplacée) : supprimés.
const attendus = new Set(["realisations.json", ...Object.values(manifeste).flatMap((m) => m.largeurs.flatMap((l) => [`${m.nom}-${l}.avif`, `${m.nom}-${l}.webp`]))]);
for (const f of fs.readdirSync(SORTIE)) if (!attendus.has(f)) fs.rmSync(path.join(SORTIE, f));
fs.writeFileSync(path.join(SORTIE, "realisations.json"), JSON.stringify(manifeste, null, 1) + "\n");
