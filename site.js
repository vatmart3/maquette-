/*
 * Couvreur Proximité 34 — script commun (sans dépendance).
 * Menu, visite de la toiture (accueil), formulaires (dépannage, devis,
 * rendez-vous, rappel, contact) envoyés à /api/demande, mesure des actions.
 */
(function () {
  "use strict";

  var S = window.SITE || {};
  var html = document.documentElement;
  var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var telHref = (function () {
    var c = String(S.telephone || "").replace(/\D/g, "");
    return "tel:" + (c.indexOf("33") === 0 ? "+" + c : "+33" + c.replace(/^0/, ""));
  })();

  /* ---------- Mesure (prête pour l'analytics) ---------- */

  window.dataLayer = window.dataLayer || [];
  function mesurer(nom, details) {
    var ev = { event: "arv_" + String(nom).replace(/-/g, "_"), page: location.pathname };
    if (details) for (var k in details) ev[k] = details[k];
    window.dataLayer.push(ev);
    // Événements personnalisés pour Plausible ou Umami s'ils sont activés dans config.js.
    try {
      if (window.plausible) window.plausible(ev.event, { props: details || {} });
      if (window.umami && window.umami.track) window.umami.track(ev.event, details || {});
    } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-track]");
    if (a && a.tagName !== "FORM") mesurer(a.getAttribute("data-track"));
  });

  /* ---------- Menu mobile ---------- */

  var boutonMenu = document.querySelector(".entete__menu");
  var menu = document.getElementById("menu");
  if (boutonMenu && menu) {
    var fermer = function (focus) {
      menu.hidden = true;
      menu.classList.remove("est-ouvert");
      boutonMenu.setAttribute("aria-expanded", "false");
      if (focus) boutonMenu.focus();
    };
    boutonMenu.addEventListener("click", function () {
      if (menu.hidden) {
        menu.hidden = false;
        menu.classList.add("est-ouvert");
        boutonMenu.setAttribute("aria-expanded", "true");
      } else fermer(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) fermer(true);
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (e) {
      if (e.matches) fermer(false);
    });
  }

  /* ---------- Téléphone : pied de page et familles de services repliés ---------- */

  var petitEcran = window.matchMedia("(max-width: 859px)");
  if (petitEcran.matches) {
    document.querySelectorAll(".pied__groupe, .famille").forEach(function (d) { d.removeAttribute("open"); });
  }
  // Ordinateur : les familles de services restent toujours dépliées.
  petitEcran.addEventListener("change", function (e) {
    if (!e.matches) document.querySelectorAll(".famille").forEach(function (d) { d.setAttribute("open", ""); });
  });

  /* ---------- Léger fondu des blocs situés plus bas dans la page ---------- */

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var aVoir = [].filter.call(document.querySelectorAll("main .section, main .cta-final"), function (el) {
      return el.getBoundingClientRect().top > window.innerHeight; // ce qui est déjà à l'écran reste tel quel
    });
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("est-vu"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    aVoir.forEach(function (el) { el.classList.add("apparait"); io.observe(el); });
  }

  /* ---------- Dates ---------- */

  var aujourdhui = new Date();
  var aujourdhuiIso = new Date(aujourdhui.getTime() - aujourdhui.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelectorAll("[data-date]").forEach(function (el) {
    el.textContent = aujourdhui.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  });
  document.querySelectorAll("[data-date-rdv]").forEach(function (el) {
    el.min = aujourdhuiIso;
  });

  /* ---------- Accueil : comparateurs avant / après ---------- */
  // Le curseur se déplace au doigt ou à la souris sur toute l'image, et au clavier
  // (flèches) grâce au champ de type range, gardé pour l'accessibilité.

  document.querySelectorAll(".comparateur").forEach(function (fig) {
    var cadre = fig.querySelector(".comparateur__cadre");
    var curseur = fig.querySelector(".comparateur__curseur");
    if (!cadre || !curseur) return;
    var maj = function () { fig.style.setProperty("--pos", curseur.value + "%"); };
    var depuis = function (e) {
      var b = cadre.getBoundingClientRect();
      curseur.value = Math.round(Math.max(0, Math.min(100, ((e.clientX - b.left) / b.width) * 100)));
      maj();
    };
    var actif = false;
    cadre.addEventListener("pointerdown", function (e) {
      actif = true;
      if (cadre.setPointerCapture) cadre.setPointerCapture(e.pointerId);
      depuis(e);
    });
    cadre.addEventListener("pointermove", function (e) { if (actif) depuis(e); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) {
      cadre.addEventListener(t, function () { actif = false; });
    });
    curseur.addEventListener("input", maj);
    maj();
  });

  /* ---------- Réalisations : filtres et visionneuse plein écran ---------- */

  var filtresGalerie = document.querySelector("[data-filtres-galerie]");
  if (filtresGalerie) {
    filtresGalerie.addEventListener("click", function (e) {
      var bouton = e.target.closest("button[data-categorie]");
      if (!bouton) return;
      var cat = bouton.getAttribute("data-categorie");
      filtresGalerie.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === bouton ? "true" : "false"); });
      document.querySelectorAll("[data-galerie] li").forEach(function (li) { li.hidden = !!cat && li.getAttribute("data-categorie") !== cat; });
    });
  }

  if (document.querySelector("[data-galerie]") && window.HTMLDialogElement) {
    var svg = function (d) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
    var dlg = document.createElement("dialog");
    dlg.className = "visionneuse";
    dlg.setAttribute("aria-label", "Photo de chantier agrandie");
    dlg.innerHTML =
      '<div class="visionneuse__cadre">' +
      '<button type="button" class="visionneuse__fermer" aria-label="Fermer">' + svg("M6 6l12 12M18 6L6 18") + "</button>" +
      '<img class="visionneuse__image" alt="">' +
      '<div class="visionneuse__texte"><p class="visionneuse__titre"></p><p class="visionneuse__legende"></p>' +
      '<p class="visionneuse__bas"><span class="visionneuse__compte"></span><a class="visionneuse__service" href="/realisations" hidden></a></p></div>' +
      '<button type="button" class="visionneuse__prec" aria-label="Photo précédente">' + svg("M5 12h14M13 6l6 6-6 6") + "</button>" +
      '<button type="button" class="visionneuse__suiv" aria-label="Photo suivante">' + svg("M5 12h14M13 6l6 6-6 6") + "</button>" +
      "</div>";
    document.body.appendChild(dlg);
    var image = dlg.querySelector(".visionneuse__image");
    var liste = [];
    var rang = 0;
    var montrer = function (i) {
      rang = (i + liste.length) % liste.length;
      var b = liste[rang];
      image.src = b.getAttribute("data-grand");
      image.alt = b.getAttribute("data-titre") + ". " + b.getAttribute("data-legende");
      dlg.querySelector(".visionneuse__titre").textContent = b.getAttribute("data-titre");
      dlg.querySelector(".visionneuse__legende").textContent = b.getAttribute("data-legende");
      dlg.querySelector(".visionneuse__compte").textContent = rang + 1 + " / " + liste.length;
      var lien = dlg.querySelector(".visionneuse__service");
      var url = b.getAttribute("data-service");
      lien.hidden = !url || url === location.pathname;
      if (url) { lien.href = url; lien.textContent = "Voir le service : " + b.getAttribute("data-service-nom"); }
      var seul = liste.length < 2;
      dlg.querySelector(".visionneuse__prec").hidden = seul;
      dlg.querySelector(".visionneuse__suiv").hidden = seul;
    };
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".galerie-chantiers__ouvrir");
      if (!b) return;
      var galerie = b.closest("[data-galerie]");
      liste = Array.prototype.filter.call(galerie.querySelectorAll(".galerie-chantiers__ouvrir"), function (x) { return !x.closest("li").hidden; });
      montrer(liste.indexOf(b));
      dlg.showModal();
    });
    dlg.querySelector(".visionneuse__fermer").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".visionneuse__prec").addEventListener("click", function () { montrer(rang - 1); });
    dlg.querySelector(".visionneuse__suiv").addEventListener("click", function () { montrer(rang + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.classList.contains("visionneuse__cadre")) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") montrer(rang - 1);
      if (e.key === "ArrowRight") montrer(rang + 1);
    });
    // Balayage au doigt sur téléphone
    var x0 = null;
    image.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    image.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) montrer(rang + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Filtres des réalisations ---------- */

  var filtres = document.querySelector("[data-filtres]");
  if (filtres) {
    var cartes = document.querySelectorAll(".chantiers li");
    var compte = filtres.querySelector("[data-compte]");
    var filtrer = function () {
      var choix = {};
      filtres.querySelectorAll("[data-filtre]").forEach(function (s) { choix[s.getAttribute("data-filtre")] = s.value; });
      var n = 0;
      cartes.forEach(function (li) {
        var ok = (!choix.service || li.dataset.service === choix.service) && (!choix.commune || li.dataset.commune === choix.commune);
        li.hidden = !ok;
        if (ok) n++;
      });
      if (compte) compte.textContent = n + (n > 1 ? " chantiers" : " chantier");
    };
    filtres.addEventListener("change", filtrer);
    filtres.addEventListener("submit", function (e) { e.preventDefault(); });
    filtrer();
  }

  /* ---------- Pré-remplissage depuis l'URL (?travaux=…) ---------- */

  var params = new URLSearchParams(location.search);
  if (params.get("travaux")) {
    document.querySelectorAll('input[name="travaux"]').forEach(function (c) {
      if (c.value === params.get("travaux")) c.checked = true;
    });
  }

  /* ---------- Formulaires ---------- */

  var REGEX_TEL = /^(?:\+33|0033|0)[1-9]\d{8}$/;
  var REGEX_MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var TYPES = {
    depannage: "demande de dépannage",
    devis: "demande de devis",
    rdv: "demande de rendez-vous",
    rappel: "demande de rappel",
    contact: "message",
  };

  function zoneErreur(el) {
    var ids = (el.getAttribute("aria-describedby") || "").split(" ");
    for (var i = 0; i < ids.length; i++) if (/-erreur$/.test(ids[i])) return document.getElementById(ids[i]);
    return null;
  }
  function poser(el, message) {
    el.setAttribute("aria-invalid", "true");
    var z = zoneErreur(el);
    if (z) z.textContent = message;
  }
  function effacer(el) {
    el.removeAttribute("aria-invalid");
    var z = zoneErreur(el);
    if (z) z.textContent = "";
  }

  function verifierControle(el) {
    if (el.type === "checkbox") {
      if (el.required && !el.checked) return el.getAttribute("data-message") || "Cochez cette case.";
      return "";
    }
    var v = (el.value || "").trim();
    if (el.required && !v) return el.getAttribute("data-message") || "Ce champ est nécessaire.";
    if (!v) return "";
    if (el.type === "tel" && !REGEX_TEL.test(v.replace(/[\s.\-()]/g, ""))) return "Ce numéro semble incomplet. Il faut 10 chiffres, par exemple 06 12 34 56 78.";
    if (el.type === "email" && !REGEX_MAIL.test(v)) return "Cette adresse e-mail semble incomplète.";
    if (el.name === "code_postal" && !/^\d{5}$/.test(v)) return "Le code postal doit compter 5 chiffres.";
    if (el.hasAttribute("data-date-rdv")) {
      if (v < aujourdhuiIso) return "Choisissez une date à venir.";
      if (new Date(v + "T12:00:00").getDay() === 0) return "Nous ne travaillons pas le dimanche, choisissez un autre jour.";
    }
    return "";
  }

  function verifierGroupe(g) {
    if (!g.hasAttribute("data-requis")) return "";
    return g.querySelector("input:checked") ? "" : g.getAttribute("data-requis");
  }

  function texteLabel(el) {
    var t = el.cloneNode(true);
    t.querySelectorAll(".requis, .facultatif").forEach(function (x) { x.remove(); });
    return t.textContent.replace(/\s+/g, " ").trim();
  }

  // Liste ordonnée des réponses, rangées par rubrique, pour l'e-mail.
  function collecter(form) {
    var lignes = [];
    var donnees = {};
    form.querySelectorAll(".champ, .groupe").forEach(function (bloc) {
      if (bloc.classList.contains("fichier")) return;
      var section = "";
      var b = bloc.closest(".bloc");
      if (b) section = texteLabel(b.querySelector(".bloc__titre")).replace(/^\d+\s*/, "");
      if (bloc.classList.contains("groupe")) {
        var coches = Array.prototype.map.call(bloc.querySelectorAll("input:checked"), function (c) { return c.value; });
        var nom = bloc.querySelector("input") && bloc.querySelector("input").name;
        if (nom) donnees[nom] = coches.join(", ");
        lignes.push({ section: section, label: texteLabel(bloc.querySelector("legend")), valeur: coches.join(", ") });
      } else {
        var c = bloc.querySelector("input, select, textarea");
        var l = bloc.querySelector("label");
        if (!c || !l) return;
        var v = (c.value || "").trim();
        if (c.type === "date" && v) v = new Date(v + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        donnees[c.name] = v;
        lignes.push({ section: section, label: texteLabel(l), valeur: v });
      }
    });
    var ctx = form.querySelector('input[name="contexte"]');
    if (ctx) donnees.contexte = ctx.value;
    return { lignes: lignes, donnees: donnees };
  }

  // Photos : réduites à 1600 px en JPEG avant l'envoi (limite d'envoi ~4 Mo).
  function preparerPhotos(input) {
    if (!input || !input.files || !input.files.length) return Promise.resolve([]);
    var fichiers = Array.prototype.slice.call(input.files, 0, 4).filter(function (f) { return /^image\//.test(f.type); });
    return Promise.all(
      fichiers.map(function (f) {
        return new Promise(function (ok) {
          var img = new Image();
          var url = URL.createObjectURL(f);
          img.onload = function () {
            var max = 1600, w = img.naturalWidth, h = img.naturalHeight;
            var k = Math.min(1, max / Math.max(w, h));
            var c = document.createElement("canvas");
            c.width = Math.round(w * k);
            c.height = Math.round(h * k);
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            var data = c.toDataURL("image/jpeg", 0.78).split(",")[1];
            ok({ nom: f.name.replace(/\.[^.]+$/, "") + ".jpg", type: "image/jpeg", contenu: data });
          };
          img.onerror = function () { URL.revokeObjectURL(url); ok(null); };
          img.src = url;
        });
      })
    ).then(function (liste) {
      var total = 0;
      return liste.filter(function (p) {
        if (!p) return false;
        total += p.contenu.length;
        return total < 3600000;
      });
    });
  }

  function mailtoSecours(type, lignes) {
    var corps = lignes.filter(function (l) { return l.valeur; }).map(function (l) { return l.label + " : " + l.valeur; }).join("\n");
    return "mailto:" + encodeURIComponent(S.email || "") + "?subject=" + encodeURIComponent("Site web : " + (TYPES[type] || "demande")) + "&body=" + encodeURIComponent(corps.slice(0, 1800));
  }

  document.querySelectorAll("form[data-formulaire]").forEach(function (form) {
    var type = form.getAttribute("data-formulaire");
    var retour = form.querySelector(".formulaire__retour");
    var essaye = false;
    var debut = Date.now();

    var controles = form.querySelectorAll("input:not([type=hidden]):not([type=file]):not([name=site_web]), select, textarea");
    var groupes = form.querySelectorAll(".groupe");

    controles.forEach(function (el) {
      if (el.closest(".groupe")) return;
      el.addEventListener(el.tagName === "SELECT" || el.type === "checkbox" || el.type === "date" ? "change" : "input", function () {
        if (!essaye) return;
        var m = verifierControle(el);
        if (m) poser(el, m); else effacer(el);
      });
    });
    groupes.forEach(function (g) {
      g.addEventListener("change", function () {
        if (!essaye) return;
        var m = verifierGroupe(g);
        if (m) poser(g, m); else effacer(g);
      });
    });

    var photos = form.querySelector("[data-photos]");
    if (photos) {
      var liste = form.querySelector(".fichier__liste");
      photos.addEventListener("change", function () {
        var noms = Array.prototype.map.call(photos.files, function (f) { return f.name; });
        if (noms.length > 4) noms = noms.slice(0, 4).concat(["(4 photos maximum, les suivantes ne seront pas envoyées)"]);
        liste.textContent = noms.length ? noms.join(", ") : "";
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      essaye = true;
      var premiere = null;
      controles.forEach(function (el) {
        if (el.closest(".groupe")) return;
        var m = verifierControle(el);
        if (m) { poser(el, m); if (!premiere) premiere = el; } else effacer(el);
      });
      groupes.forEach(function (g) {
        var m = verifierGroupe(g);
        if (m) { poser(g, m); if (!premiere) premiere = g.querySelector("input"); } else effacer(g);
      });
      if (premiere) { premiere.focus(); return; }

      var collecte = collecter(form);
      form.classList.add("est-envoi");
      retour.className = "formulaire__retour";
      retour.innerHTML = "<p>Envoi en cours…</p>";

      preparerPhotos(photos)
        .then(function (images) {
          return fetch("/api/demande", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: type,
              page: location.pathname,
              date: aujourdhui.toLocaleDateString("fr-FR"),
              lignes: collecte.lignes,
              donnees: collecte.donnees,
              photos: images,
              site_web: (form.querySelector('[name="site_web"]') || {}).value || "",
              duree: Date.now() - debut,
            }),
          });
        })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || !j.ok) throw new Error(j.erreur || "Envoi impossible");
            return j;
          });
        })
        .then(function (j) {
          form.classList.remove("est-envoi");
          form.classList.add("est-envoye");
          retour.className = "formulaire__retour est-ok";
          var tel = collecte.donnees.telephone ? ", au numéro que vous nous avez indiqué : <strong class=\"mono\">" + esc(collecte.donnees.telephone) + "</strong>" : "";
          retour.innerHTML =
            "<strong>" + (type === "rappel" ? "C'est noté, on vous rappelle." : "Votre " + TYPES[type] + " est bien envoyée.") + "</strong>" +
            (j.reference ? '<p>Référence <span class="mono">' + esc(j.reference) + "</span></p>" : "") +
            "<p>On vous rappelle dans la journée" + tel + ".</p>" +
            (type === "depannage" ? '<p>Fuite active, appelez sans attendre le <a class="mono" href="' + telHref + '">' + esc(S.telephone) + "</a></p>" : "") +
            '<p class="formulaire__avis">Après l\'intervention, votre avis sur Google aidera beaucoup notre petite entreprise. <a href="/avis/laisser">Laisser un avis</a></p>';
          retour.focus({ preventScroll: true });
          retour.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "center" });
          mesurer("form-submit", { formulaire: type });
        })
        .catch(function () {
          form.classList.remove("est-envoi");
          retour.className = "formulaire__retour est-erreur";
          retour.innerHTML =
            "<strong>L'envoi n'a pas fonctionné.</strong>" +
            '<p>Appelez-nous au <a class="mono" href="' + telHref + '">' + esc(S.telephone) + "</a>, ou " +
            '<a href="' + mailtoSecours(type, collecte.lignes) + '">envoyez votre demande par e-mail</a> (elle est déjà rédigée).</p>';
          retour.focus({ preventScroll: true });
          mesurer("form-erreur", { formulaire: type });
        });
    });
  });
})();
