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
];
