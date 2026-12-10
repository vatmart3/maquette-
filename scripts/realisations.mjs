/*
 * Couvreur Proximité 34 — galerie des réalisations (/realisations).
 * Photos réelles de chantiers : originaux dans photos/realisations/ (jamais mis en ligne),
 * versions web produites par `npm run realisations --prefix scripts`.
 * Les légendes décrivent seulement ce que montre la photo : ni commune, ni date, ni chiffre inventés.
 */

export const CATEGORIES = [
  { k: "couverture", nom: "Couverture et réfection" },
  { k: "faitage", nom: "Faîtage et arêtiers" },
  { k: "charpente", nom: "Charpente" },
  { k: "plaques", nom: "Plaques et étanchéité" },
  { k: "auvent", nom: "Auvent en bois" },
  { k: "entretien", nom: "Nettoyage et entretien" },
  { k: "urgence", nom: "Bâchage et mise hors d'eau" },
];

// fichier : nom dans photos/realisations/ sans extension ; service : page service liée.
export const REALISATIONS = [
  { fichier: "25-couverture-neuve-tuiles-anthracite-maison-neuve", categorie: "couverture", service: "refection-toiture", titre: "Couverture neuve en tuiles anthracite", legende: "Maison neuve en cours de couverture : tuiles anthracite posées, palettes de tuiles en attente sur le versant." },
  { fichier: "43-pose-faitage-sur-closoir-tuiles-neuves", categorie: "faitage", service: "faitage-rives", titre: "Pose du faîtage sur closoir", legende: "Tuiles neuves et faîtières posées sur un closoir ventilé, le long de la ligne de faîtage." },
  { fichier: "30-charpente-fermettes-maison-neuve", categorie: "charpente", service: "charpente", titre: "Charpente en fermettes", legende: "Charpente en fermettes bois posée sur une maison neuve en briques, avant la couverture." },
  { fichier: "36-auvent-bois-couvert-de-tuiles", categorie: "auvent", service: "refection-toiture", titre: "Auvent en bois couvert de tuiles", legende: "Auvent en bois neuf couvert de tuiles canal, avec sa gouttière, au-dessus d'une baie vitrée." },
  { fichier: "27-pose-tuiles-sur-liteaux-et-ecran-sous-toiture", categorie: "couverture", service: "refection-toiture", titre: "Tuiles posées sur écran sous-toiture", legende: "Liteaux fixés sur un écran sous-toiture, puis tuiles anthracite emboîtées rang par rang." },
  { fichier: "35-toiture-tuiles-canal-faitages-scelles", categorie: "faitage", service: "faitage-rives", titre: "Tuiles canal et faîtages scellés", legende: "Toiture en tuiles canal avec faîtage et arêtier scellés au mortier." },
  { fichier: "33-reprise-charpente-et-liteaux-apres-incendie", categorie: "charpente", service: "charpente", titre: "Charpente reprise après un incendie", legende: "Toiture en ardoise sinistrée : chevrons et liteaux neufs posés au-dessus des bois brûlés, bâche de protection en haut du toit." },
  { fichier: "28-remplacement-plaques-ondulees-et-solin", categorie: "plaques", service: "etancheite-toit-terrasse", titre: "Remplacement de plaques ondulées", legende: "Plaques ondulées neuves raccordées aux anciennes, solin refait le long du mur." },
  { fichier: "31-nettoyage-toiture-tuiles-en-cours", categorie: "entretien", service: "demoussage-toiture", titre: "Nettoyage de toiture en cours", legende: "À gauche, la partie déjà nettoyée ; à droite, les tuiles encore encrassées." },
  { fichier: "39-couverture-refaite-en-tuiles-neuves", categorie: "couverture", service: "refection-toiture", titre: "Couverture refaite en tuiles neuves", legende: "Versant recouvert de tuiles neuves, échelle encore en place en fin de chantier." },
  { fichier: "44-pose-closoir-faitage-tuiles-anthracite", categorie: "faitage", service: "faitage-rives", titre: "Closoir de faîtage", legende: "Closoir souple déroulé sur le faîtage d'une couverture en tuiles anthracite, avant la pose des faîtières." },
  { fichier: "41-auvent-termine-vue-de-la-rue", categorie: "auvent", service: "refection-toiture", titre: "L'auvent vu de la rue", legende: "L'auvent terminé, couvert de tuiles canal, devant la maison." },
  { fichier: "42-depose-couverture-liteaux-a-reprendre", categorie: "couverture", service: "refection-toiture", titre: "Couverture à reprendre", legende: "Tuiles déposées sur une partie du toit : liteaux abîmés mis à nu avant leur remplacement." },
  { fichier: "37-refection-arretier-au-mortier", categorie: "faitage", service: "faitage-rives", titre: "Réfection d'un arêtier", legende: "Arêtier rescellé au mortier sur une toiture en tuiles, fenêtre de toit en arrière-plan." },
  { fichier: "29-peinture-de-toiture-sur-plaques-ondulees", categorie: "plaques", service: "etancheite-toit-terrasse", titre: "Peinture de plaques ondulées", legende: "Plaques ondulées repeintes couleur terre cuite ; à gauche, la partie pas encore traitée." },
  { fichier: "40-auvent-sous-face-bois-et-gouttiere", categorie: "auvent", service: "zinguerie-gouttieres", titre: "Sous-face et gouttière de l'auvent", legende: "Sous-face en bois de l'auvent et gouttière posée sur toute la longueur." },
  { fichier: "38-reprise-etancheite-le-long-du-mur", categorie: "plaques", service: "etancheite-toit-terrasse", titre: "Solin repris le long d'un mur", legende: "Raccord entre le mur et la couverture en plaques ondulées, repris au mortier, chantier en cours." },
  { fichier: "32-tuiles-canal-anciennes-couvertes-de-lichens", categorie: "entretien", service: "demoussage-toiture", titre: "Tuiles canal à traiter", legende: "Vieilles tuiles canal couvertes de lichens, avant traitement." },
  { fichier: "34-auvent-tuiles-vu-de-face", categorie: "auvent", service: "refection-toiture", titre: "L'auvent vu de face", legende: "L'auvent couvert de tuiles canal et sa gouttière, vus depuis le portail." },
  { fichier: "49-maison-neuve-toiture-tuiles-anthracite-terminee", categorie: "couverture", service: "refection-toiture", titre: "Toiture en tuiles anthracite terminée", legende: "Maison neuve en briques avec sa toiture en tuiles anthracite terminée et ses débords de toit." },
  { fichier: "63-couverture-bac-acier-rouge", categorie: "plaques", service: "refection-toiture", titre: "Couverture en bac acier", legende: "Toiture neuve en bac acier rouge, avec son faîtage et ses rives." },
  { fichier: "64-bachage-toiture-ardoise", categorie: "urgence", service: "bachage-urgence", titre: "Bâche de protection sur ardoises", legende: "Bâche tendue et tenue par des liteaux sur une toiture en ardoise, en attendant les travaux." },
  { fichier: "60-voligeage-neuf-sur-toute-la-toiture", categorie: "couverture", service: "refection-toiture", titre: "Voligeage neuf", legende: "Voliges en bois neuves posées sur toute la toiture, avant la couverture." },
  { fichier: "53-charpente-fermettes-maison-neuve-exterieur", categorie: "charpente", service: "charpente", titre: "Fermettes posées, vues de l'extérieur", legende: "Charpente en fermettes posée sur une maison neuve en briques, avant la couverture." },
  { fichier: "61-bande-solin-entre-tuiles-canal-et-mur", categorie: "plaques", service: "zinguerie-gouttieres", titre: "Bande de solin contre un mur", legende: "Bande d'étanchéité posée entre les tuiles canal et le mur, avant la reprise de l'enduit." },
  { fichier: "50-ecran-sous-toiture-et-liteaux-avant-tuiles", categorie: "couverture", service: "refection-toiture", titre: "Écran sous-toiture et liteaux", legende: "Écran sous-toiture et liteaux posés, premières tuiles en rive, outils sur le versant." },
  { fichier: "59-chevrons-neufs-contre-cheminee-apres-incendie", categorie: "charpente", service: "charpente", titre: "Chevrons neufs après un incendie", legende: "Chevrons et liteaux neufs posés contre la cheminée, au-dessus des bois brûlés." },
  { fichier: "54-tuiles-canal-moussues-a-reprendre", categorie: "entretien", service: "demoussage-toiture", titre: "Tuiles canal à reprendre", legende: "Tuiles canal couvertes de mousses et de lichens, avec leurs chapeaux de ventilation, avant intervention." },
  { fichier: "52-pose-tuiles-sur-versant-en-cours", categorie: "couverture", service: "refection-toiture", titre: "Pose des tuiles sur un versant", legende: "Paquets de tuiles neuves sur les liteaux d'un versant, l'autre versant déjà couvert." },
  { fichier: "58-solin-le-long-du-mur-enduit-refait", categorie: "plaques", service: "zinguerie-gouttieres", titre: "Solin le long d'un mur", legende: "Bande de solin fixée contre le mur, l'enduit repris par-dessus pour fermer le raccord." },
  { fichier: "62-toiture-decouverte-voliges-neuves-en-pose", categorie: "charpente", service: "charpente", titre: "Toiture découverte, voliges en pose", legende: "Ancienne couverture déposée : vieux chevrons mis à nu d'un côté, voliges neuves en pose de l'autre." },
  { fichier: "48-liteaux-neufs-sous-tuiles-canal-deposees", categorie: "couverture", service: "refection-toiture", titre: "Liteaux neufs sous tuiles canal", legende: "Tuiles canal déposées et empilées, liteaux neufs posés sur le versant avant la repose." },
  { fichier: "56-maison-en-pierre-toiture-en-cours-de-reprise", categorie: "couverture", service: "refection-toiture", titre: "Toiture d'une maison en pierre en cours de reprise", legende: "Maison en pierre : une partie de la toiture découverte, tuiles empilées le long du faîtage, échelle en place." },
  { fichier: "57-toitures-tuiles-batiments-en-pierre", categorie: "couverture", service: "refection-toiture", titre: "Toitures en tuiles de bâtiments en pierre", legende: "Toitures en tuiles d'un ensemble de bâtiments en pierre, vues depuis le chantier." },
];
