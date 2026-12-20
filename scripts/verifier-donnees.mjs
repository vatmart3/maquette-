#!/usr/bin/env node
/*
 * Couvreur Proximité 34 — vérification des données de chaque page générée.
 *   node scripts/verifier-donnees.mjs      (ou : npm run verifier --prefix scripts)
 * Échoue (code 1) si :
 *  - une page a plus d'une balise JSON-LD, ou un JSON-LD illisible ;
 *  - une page indexable (hors accueil) n'a pas de BreadcrumbList ;
 *  - l'accueil n'a pas l'entreprise (#entreprise) et le site (#site) ; une page déclare une note
 *    moyenne ou des avis (aggregateRating, Review) ;
 *  - une page service n'a pas de Service relié à l'entreprise ; une page commune n'a pas de Service
 *    « Couverture et réparation de toiture à {Commune} » ; un conseil n'a pas d'Article daté ;
 *  - une page commune indique une autre commune (ou Frontignan) dans geo.placename ;
 *  - une image a un alt vide sans être décorative (aria-hidden ou role="presentation") ;
 *  - le téléphone apparaît dans un autre format que celui de config.js.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(RACINE, "config.js"), "utf8"), ctx);
const S = ctx.window.SITE;
const SITE_URL = "https://couvreurproximite34.fr";
const chiffres = S.telephone.replace(/\D/g, "");
const TEL_NATIONAL = chiffres.replace(/(\d{2})(?=\d)/g, "$1 ");
const TEL_INTER = "+33" + chiffres.slice(1);

const EXCLUS = new Set([".git", "node_modules", "scripts", "docs", "api"]);
const pages = [];
(function parcourir(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (EXCLUS.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) parcourir(p);
    else if (e.name.endsWith(".html")) pages.push(p);
  }
})(RACINE);

const erreurs = [];
const err = (f, m) => erreurs.push(`${f} : ${m}`);
const dec = (t) => t.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

// Tous les objets d'un graphe JSON-LD (à plat).
function objets(x, acc = []) {
  if (Array.isArray(x)) x.forEach((y) => objets(y, acc));
  else if (x && typeof x === "object") {
    acc.push(x);
    Object.values(x).forEach((y) => objets(y, acc));
  }
  return acc;
}

// Images : alt vide accepté seulement si l'image ou un parent est masqué (aria-hidden) ou décoratif.
const VIDES = new Set(["img", "source", "br", "hr", "input", "meta", "link", "area", "base", "col", "embed", "param", "track", "wbr", "path"]);
function imagesSansAlt(html) {
  const pile = [];
  const fautes = [];
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g)) {
    const [, ferme, nomBrut, attrs] = m;
    const nom = nomBrut.toLowerCase();
    if (nom === "script" || nom === "style") continue;
    if (ferme) {
      const i = pile.map((x) => x.nom).lastIndexOf(nom);
      if (i >= 0) pile.length = i;
      continue;
    }
    const cache = /aria-hidden="true"/.test(attrs) || /role="presentation"/.test(attrs);
    if (nom === "img") {
      const alt = attrs.match(/\salt="([^"]*)"/);
      const masque = cache || pile.some((x) => x.cache);
      if (!alt) fautes.push(`image sans attribut alt : ${attrs.match(/src="([^"]+)"/)?.[1]}`);
      else if (!alt[1].trim() && !masque) fautes.push(`image non décorative avec alt vide : ${attrs.match(/src="([^"]+)"/)?.[1]}`);
      continue;
    }
    if (VIDES.has(nom) || attrs.trim().endsWith("/")) continue;
    pile.push({ nom, cache });
  }
  return fautes;
}

for (const f of pages) {
  const rel = path.relative(RACINE, f).replace(/\\/g, "/");
  const chemin = rel === "index.html" ? "/" : "/" + rel.replace(/\.html$/, "").replace(/\/index$/, "");
  const html = fs.readFileSync(f, "utf8");
  const noindex = /<meta name="robots" content="noindex/.test(html);

  // JSON-LD
  const blocs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocs.length > 1) err(rel, `${blocs.length} balises JSON-LD (une seule attendue)`);
  let tout = [];
  for (const b of blocs) {
    try {
      tout = objets(JSON.parse(b[1]));
    } catch (e) {
      err(rel, "JSON-LD illisible : " + e.message);
    }
  }
  const types = (t) => tout.filter((o) => o["@type"] === t);
  if (tout.some((o) => o.aggregateRating || o["@type"] === "Review" || o["@type"] === "AggregateRating")) err(rel, "aggregateRating ou Review présent");
  if (!noindex && chemin !== "/" && !types("BreadcrumbList").length) err(rel, "BreadcrumbList absent");
  if (chemin === "/") {
    if (!types("RoofingContractor").some((o) => o["@id"] === `${SITE_URL}/#entreprise`)) err(rel, "RoofingContractor #entreprise absent");
    if (!types("WebSite").some((o) => o["@id"] === `${SITE_URL}/#site`)) err(rel, "WebSite #site absent");
  }
  if (chemin.startsWith("/services/") && !types("Service").some((o) => o.provider?.["@id"] === `${SITE_URL}/#entreprise`)) err(rel, "Service relié à #entreprise absent");
  if (chemin.startsWith("/conseils/") && !types("Article").some((o) => o.datePublished && o.dateModified)) err(rel, "Article daté absent");

  // Pages commune : Service et balises géo de la commune
  if (chemin.startsWith("/couvreur/")) {
    const h1 = dec((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "").replace(/<[^>]+>/g, "").trim();
    const commune = h1.replace(/^Couvreur à\s+/, "");
    if (!types("Service").some((o) => o.name === `Couverture et réparation de toiture à ${commune}` && o.areaServed?.name === commune)) err(rel, `Service « Couverture et réparation de toiture à ${commune} » absent`);
    const lieu = dec((html.match(/<meta name="geo.placename" content="([^"]*)"/) || [])[1] || "");
    if (lieu !== commune) err(rel, `geo.placename = « ${lieu} » au lieu de « ${commune} »`);
  }

  // Images
  for (const faute of imagesSansAlt(html)) err(rel, faute);

  // Téléphone : un seul format visible, un seul format international
  const texte = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const variantes = new Set();
  for (const m of texte.matchAll(/(?:\+33|0033|\b0)[\s.\-]?[1-9](?:[\s.\-]?\d{2}){4}/g)) {
    const v = m[0];
    if (v.replace(/\D/g, "").slice(-9) !== chiffres.slice(-9)) continue; // autre numéro (exemple de formulaire…)
    if (v !== TEL_NATIONAL && v !== TEL_INTER) variantes.add(v);
  }
  for (const b of blocs) for (const m of b[1].matchAll(/"telephone":"([^"]+)"/g)) if (m[1] !== TEL_INTER) variantes.add(m[1]);
  if (variantes.size) err(rel, `téléphone dans un autre format : ${[...variantes].join(", ")}`);
}

console.log(`Pages vérifiées : ${pages.length}`);
if (erreurs.length) {
  console.error(`${erreurs.length} erreur(s) :\n- ` + erreurs.slice(0, 200).join("\n- "));
  process.exit(1);
}
console.log("Données conformes : JSON-LD, fils d'Ariane, géo des communes, images, téléphone.");
