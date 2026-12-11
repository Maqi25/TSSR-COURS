/**
 * habillage.js
 * ---------------------------------------------------------------------
 * HABILLAGE du site (ambiance complète : fond, décor, effets ;
 * styles : habillage.css). La palette 🎨 (theme.js), elle, ne règle que
 * la couleur principale.
 *
 * C'EST L'ADMINISTRATEUR QUI CHOISIT, POUR TOUT LE SITE :
 *   - le bouton « Personnaliser » n'apparaît que pour le compte admin
 *     (table public.admins, voir supabase/admin.sql) ;
 *   - son choix est enregistré dans Supabase (table public.site_reglages,
 *     voir supabase/reglages.sql) : tous les visiteurs le reçoivent ;
 *   - chaque navigateur garde une copie du dernier habillage reçu
 *     (« tssr-habillage-site ») pour l'afficher tout de suite au
 *     chargement suivant, puis vérifie auprès de Supabase.
 *
 * Même principe que theme.js : on pose data-tssr-habillage="…" sur <html>.
 * POUR AJOUTER UN HABILLAGE : une ligne dans HABILLAGES ci-dessous
 * (pret: true quand il est terminé), puis ses règles dans habillage.css.
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  var CLE = "tssr-habillage";              // nom du réglage dans Supabase
  var COPIE = "tssr-habillage-site";       // copie locale du dernier habillage reçu
  var CFG = window.TSSR_SUPABASE || {};

  var HABILLAGES = [
    {
      id: "retro", nom: "Néon rétro", desc: "L'habillage actuel : grille 80's, néons et coucher de soleil",
      apercu: "linear-gradient(180deg, #1a0b3d 0%, #3b0f5c 55%, #ff2e88 56%, #2a0a4a 57%, #120626 100%)",
      pret: true,
    },
    {
      id: "noel", nom: "Noël", desc: "Forêt de sapins enneigés, neige qui tombe et lumières de fête",
      apercu: "url({base}/assets/images/montagnes-enneigees.svg) center 70% / cover, #0e1f45",
      pret: true,
    },
    {
      id: "plage", nom: "Coucher de soleil", desc: "Plage au soleil couchant, avec un promeneur animé",
      apercu: "url({base}/assets/images/plage-coucher-soleil.gif) center 35% / cover, #e0735f",
      pret: true,
    },
    {
      id: "an2027", nom: "Nouvel an 2027", desc: "Nuit dorée, feux d'artifice et paillettes",
      apercu: "url({base}/assets/images/nouvel-an-2027.svg) center 30% / cover, #05041a",
      pret: true,
    },
  ];
  var DEFAUT = "retro";

  function valide(id) {
    return HABILLAGES.some(function (h) { return h.id === id && h.pret; }) ? id : DEFAUT;
  }
  function copieLocale() {
    try { return valide(localStorage.getItem(COPIE)); } catch (e) { return DEFAUT; }
  }
  function garderCopie(id) { try { localStorage.setItem(COPIE, id); } catch (e) {} }

  var actuel = null;
  function appliquer(id) {
    id = valide(id);
    if (id === actuel) return;
    actuel = id;
    document.documentElement.setAttribute("data-tssr-habillage", id);
    // prévient les autres scripts (la neige de flocons.js démarre ou s'arrête)
    document.dispatchEvent(new CustomEvent("tssr-habillage", { detail: id }));
    if (majMenu) majMenu();
    videoNoel();
  }

  // Habillage Noël : vidéo en fond du bandeau d'accueil (muette, en boucle).
  // Fichier : docs/assets/videos/noel.mp4 (vidéo libre de droits, quelques Mo).
  // S'il n'existe pas, ou si « réduire les animations » / « économie de
  // données » est activé, on garde simplement la forêt dessinée.
  function videoNoel() {
    var hero = document.querySelector(".tssr-home-hero");
    if (!hero) {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", videoNoel, { once: true });
      return;
    }
    var deja = hero.querySelector(".tssr-hab-video");
    if (actuel !== "noel") { if (deja) deja.remove(); return; }
    if (deja) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.connection && navigator.connection.saveData) return;

    var boite = document.createElement("div");
    boite.className = "tssr-hab-video";
    boite.setAttribute("aria-hidden", "true");
    var v = document.createElement("video");
    v.muted = true; v.defaultMuted = true;
    v.autoplay = true; v.loop = true; v.playsInline = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.preload = "auto";
    v.src = base() + "/assets/videos/noel.mp4";
    v.addEventListener("error", function () { boite.remove(); });          // pas de fichier : la forêt reste
    v.addEventListener("playing", function () { boite.classList.add("is-lancee"); });
    boite.appendChild(v);
    boite.appendChild(document.createElement("span"));                    // voile pour la lisibilité du texte
    hero.insertBefore(boite, hero.firstChild);
    var p = v.play();
    if (p && p.catch) p.catch(function () { /* lecture auto refusée : la forêt reste visible */ });
  }

  // 1. tout de suite, avant l'affichage : le dernier habillage connu
  appliquer(copieLocale());

  // 2. puis l'habillage choisi par l'admin, lu dans Supabase (lecture publique)
  function lireSite() {
    if (!CFG.url || !CFG.anonKey || !window.fetch) return;
    fetch(CFG.url.replace(/\/+$/, "") + "/rest/v1/site_reglages?select=valeur&cle=eq." + CLE, {
      headers: { apikey: CFG.anonKey },
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (lignes) {
        if (!lignes || !lignes.length) return;
        var id = valide(lignes[0].valeur);
        garderCopie(id);
        appliquer(id);
      })
      .catch(function () { /* hors ligne : on garde la copie locale */ });
  }
  lireSite();

  // 3. l'admin enregistre son choix pour tout le site
  function enregistrer(id) {
    return window.TSSRCompte.requete("/rest/v1/site_reglages?on_conflict=cle", {
      method: "POST",
      body: [{ cle: CLE, valeur: id, maj: new Date().toISOString() }],
      prefer: "resolution=merge-duplicates,return=minimal",
    });
  }

  // adresse de la racine du site (pour les images des aperçus, valable sur toutes les pages)
  function base() {
    try { return (JSON.parse(document.getElementById("__config").textContent).base || ".").replace(/\/$/, ""); } catch (e) { return "."; }
  }

  var ICONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
  var majMenu = null;

  // Le bouton « Personnaliser » : seulement pour l'administrateur
  function installer() {
    var header = document.querySelector(".md-header__inner");
    if (!header || header.querySelector(".tssr-hab")) return;

    var wrap = document.createElement("div");
    wrap.className = "tssr-hab";
    wrap.innerHTML =
      '<button type="button" class="tssr-hab-btn" aria-expanded="false" aria-haspopup="true" title="Personnaliser le site (admin)">' +
      ICONE + '<span class="tssr-hab-btn-txt">Personnaliser</span></button>' +
      '<div class="tssr-hab-menu" role="dialog" aria-label="Personnaliser le site">' +
      '<p class="tssr-hab-titre">Habillage du site · admin</p><div class="tssr-hab-liste"></div>' +
      '<p class="tssr-hab-note">🛡️ Ton choix s\'applique à <b>tous les visiteurs</b> du site.</p>' +
      '<p class="tssr-hab-msg" aria-live="polite"></p></div>';

    var bouton = wrap.querySelector(".tssr-hab-btn");
    var menu = wrap.querySelector(".tssr-hab-menu");
    var liste = wrap.querySelector(".tssr-hab-liste");
    var msg = wrap.querySelector(".tssr-hab-msg");

    var cartes = HABILLAGES.map(function (h) {
      var c = document.createElement("button");
      c.type = "button";
      c.className = "tssr-hab-carte";
      c.disabled = !h.pret;
      c.innerHTML =
        '<span class="tssr-hab-apercu" style="background:' + h.apercu.replace("{base}", base()) + '"></span>' +
        '<span class="tssr-hab-texte"><b></b><small></small></span>' +
        (h.pret ? '<span class="tssr-hab-coche" aria-hidden="true">✓</span>' : '<span class="tssr-hab-bientot">bientôt</span>');
      c.querySelector("b").textContent = h.nom;
      c.querySelector("small").textContent = h.desc;
      c.addEventListener("click", function () {
        if (!h.pret || h.id === actuel) return;
        var avant = actuel;
        appliquer(h.id);                       // aperçu immédiat
        msg.className = "tssr-hab-msg";
        msg.textContent = "Enregistrement pour tout le site…";
        enregistrer(h.id).then(function () {
          garderCopie(h.id);
          msg.className = "tssr-hab-msg is-ok";
          msg.textContent = "✅ « " + h.nom + " » est maintenant l'habillage de tout le site.";
        }).catch(function (e) {
          appliquer(avant);                    // on revient en arrière
          msg.className = "tssr-hab-msg is-erreur";
          msg.textContent = "⚠️ Non enregistré : " + e.message +
            (/site_reglages|relation|schema cache|404/i.test(e.message) ? " (as-tu lancé supabase/reglages.sql ?)" : "");
        });
      });
      liste.appendChild(c);
      return { el: c, id: h.id };
    });

    majMenu = function () {
      cartes.forEach(function (c) { c.el.setAttribute("aria-pressed", String(c.id === actuel)); });
    };
    function ouvrir(oui) {
      menu.classList.toggle("is-open", oui);
      bouton.setAttribute("aria-expanded", String(oui));
      if (oui) msg.textContent = "";
    }

    bouton.addEventListener("click", function (e) { e.stopPropagation(); ouvrir(!menu.classList.contains("is-open")); });
    menu.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", function () { ouvrir(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") ouvrir(false); });
    majMenu();

    // juste avant la palette 🎨 (sinon avant le bouton clair / sombre)
    var repere = header.querySelector(".tssr-theme-picker") || header.querySelector('[data-md-component="palette"]') || header.querySelector(".md-search");
    header.insertBefore(wrap, repere);
  }

  function demarrer() {
    var compte = window.TSSRCompte;
    if (!compte || !compte.connecte()) return;
    compte.estAdmin().then(function (oui) { if (oui) installer(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
