/**
 * habillage.js
 * ---------------------------------------------------------------------
 * Bouton « Personnaliser » dans l'en-tête (à côté de la palette 🎨) :
 * il permet de changer tout l'HABILLAGE du site (styles : habillage.css).
 *
 *   - la palette 🎨 (theme.js) choisit la COULEUR principale ;
 *   - l'habillage choisit l'AMBIANCE complète : fond, décor, effets.
 *
 * Même principe que theme.js : on pose data-tssr-habillage="…" sur <html>,
 * et chaque habillage a ses règles CSS. Le choix est gardé dans le
 * navigateur (clé « tssr-habillage », sauvegardée aussi sur le compte).
 *
 * POUR AJOUTER UN HABILLAGE : une ligne dans HABILLAGES ci-dessous
 * (pret: true quand il est terminé), puis ses règles dans habillage.css.
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  var CLE = "tssr-habillage";

  var HABILLAGES = [
    {
      id: "retro", nom: "Néon rétro", desc: "L'habillage actuel : grille 80's, néons et coucher de soleil",
      apercu: "linear-gradient(180deg, #1a0b3d 0%, #3b0f5c 55%, #ff2e88 56%, #2a0a4a 57%, #120626 100%)",
      pret: true,
    },
    {
      id: "noel", nom: "Noël", desc: "Neige, sapins et lumières de fête",
      apercu: "linear-gradient(160deg, #0b3d2e 0%, #14532d 50%, #b91c1c 100%)",
      pret: false,
    },
    {
      id: "an2027", nom: "Nouvel an 2027", desc: "Nuit dorée, feux d'artifice et paillettes",
      apercu: "linear-gradient(160deg, #0b0a1f 0%, #312e81 55%, #facc15 100%)",
      pret: false,
    },
  ];
  var DEFAUT = "retro";

  function lire() {
    var id;
    try { id = localStorage.getItem(CLE); } catch (e) {}
    var h = HABILLAGES.filter(function (x) { return x.id === id && x.pret; })[0];
    return h ? h.id : DEFAUT;
  }
  function appliquer(id) { document.documentElement.setAttribute("data-tssr-habillage", id); }
  function sauver(id) { try { localStorage.setItem(CLE, id); } catch (e) {} }

  // tout de suite, avant l'affichage de la page
  appliquer(lire());

  var ICONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';

  function installer() {
    var header = document.querySelector(".md-header__inner");
    if (!header || header.querySelector(".tssr-hab")) return;

    var wrap = document.createElement("div");
    wrap.className = "tssr-hab";
    wrap.innerHTML =
      '<button type="button" class="tssr-hab-btn" aria-expanded="false" aria-haspopup="true" title="Personnaliser le site">' +
      ICONE + '<span class="tssr-hab-btn-txt">Personnaliser</span></button>' +
      '<div class="tssr-hab-menu" role="dialog" aria-label="Personnaliser le site">' +
      '<p class="tssr-hab-titre">Habillage du site</p><div class="tssr-hab-liste"></div>' +
      '<p class="tssr-hab-note">La couleur se règle avec la palette 🎨 juste à côté.</p></div>';

    var bouton = wrap.querySelector(".tssr-hab-btn");
    var menu = wrap.querySelector(".tssr-hab-menu");
    var liste = wrap.querySelector(".tssr-hab-liste");

    var cartes = HABILLAGES.map(function (h) {
      var c = document.createElement("button");
      c.type = "button";
      c.className = "tssr-hab-carte";
      c.disabled = !h.pret;
      c.innerHTML =
        '<span class="tssr-hab-apercu" style="background:' + h.apercu + '"></span>' +
        '<span class="tssr-hab-texte"><b></b><small></small></span>' +
        (h.pret ? '<span class="tssr-hab-coche" aria-hidden="true">✓</span>' : '<span class="tssr-hab-bientot">bientôt</span>');
      c.querySelector("b").textContent = h.nom;
      c.querySelector("small").textContent = h.desc;
      c.addEventListener("click", function () {
        if (!h.pret) return;
        appliquer(h.id);
        sauver(h.id);
        maj();
      });
      liste.appendChild(c);
      return { el: c, id: h.id };
    });

    function maj() {
      var actuel = lire();
      cartes.forEach(function (c) { c.el.setAttribute("aria-pressed", String(c.id === actuel)); });
    }
    function ouvrir(oui) {
      menu.classList.toggle("is-open", oui);
      bouton.setAttribute("aria-expanded", String(oui));
    }

    bouton.addEventListener("click", function (e) { e.stopPropagation(); ouvrir(!menu.classList.contains("is-open")); });
    menu.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", function () { ouvrir(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") ouvrir(false); });
    maj();

    // juste avant la palette 🎨 (sinon avant le bouton clair / sombre)
    var repere = header.querySelector(".tssr-theme-picker") || header.querySelector('[data-md-component="palette"]') || header.querySelector(".md-search");
    header.insertBefore(wrap, repere);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installer);
  else installer();
})();
