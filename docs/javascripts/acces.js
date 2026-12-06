/**
 * acces.js : outils de révision réservés aux inscrits (styles : stylesheets/acces.css).
 * ---------------------------------------------------------------------
 * Tout le monde peut LIRE le site (cours, fiches, TP, mémos).
 * Pour FAIRE les QCM, les quiz, les cartes de révision, le suivi des TP,
 * le planning et le tableau de bord, il faut être connecté : un visiteur
 * voit à la place un encart « 🔒 Inscris-toi gratuitement » qui ouvre le
 * panneau du compte (bouton 👤).
 *
 * Pour réserver un nouvel outil : ajouter son sélecteur dans OUTILS
 * (et dans acces.css pour qu'il soit masqué dès le chargement).
 * Si les comptes sont désactivés (compte-config.js vide), tout reste ouvert.
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  var CFG = window.TSSR_SUPABASE || {};
  var actif = !!(CFG.url && CFG.anonKey);
  function autorise() { return !actif || !!(window.TSSRCompte && window.TSSRCompte.connecte()); }

  // sélecteur → ce qui est réservé (le texte de l'encart)
  var OUTILS = [
    ["#qcm-examen", "Le QCM examen"],
    ["#qcm-tableau-de-bord", "Le tableau de bord du QCM examen"],
    ["#tssr-cartes", "Les cartes de révision"],
    [".tssr-quiz-cours", "Le quiz du cours"],
    [".tssr-quiz", "Ce quiz"],
    [".tssr-suivi-tp", "Le suivi de tes TP"],
    ["#tssr-planning", "Le planning de révision"],
  ];

  function demander() {
    if (window.TSSRCompte && window.TSSRCompte.ouvrirPanneau) window.TSSRCompte.ouvrirPanneau();
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }
  window.TSSRAcces = { autorise: autorise, demander: demander };

  if (autorise()) return;
  document.documentElement.classList.add("tssr-invite");

  function encart(quoi) {
    var d = document.createElement("div");
    d.className = "tssr-verrou";
    d.innerHTML =
      '<p class="tssr-verrou-titre"><span aria-hidden="true">🔒</span> ' + quoi + (/^Les /.test(quoi) ? " sont réservées" : " est réservé") + " aux inscrits</p>" +
      "<p>L'inscription est <b>gratuite</b> et prend une minute : tes résultats sont sauvegardés et tu les retrouves sur tous tes appareils.</p>" +
      '<p class="tssr-verrou-actions"><button type="button" class="md-button md-button--primary">👤 Créer un compte ou se connecter</button></p>';
    d.querySelector("button").addEventListener("click", function (e) {
      e.stopPropagation();          // sinon le clic referme aussitôt le panneau du compte
      demander();
    });
    return d;
  }

  function verrouiller(racine) {
    OUTILS.forEach(function (o) {
      (racine.matches && racine.matches(o[0]) ? [racine] : []).concat(Array.prototype.slice.call(racine.querySelectorAll ? racine.querySelectorAll(o[0]) : []))
        .forEach(function (el) {
          if (el.dataset.tssrVerrou) return;
          el.dataset.tssrVerrou = "1";
          // un seul encart par outil, même si le quiz est dans le QCM, etc.
          if (el.parentNode && !el.parentNode.closest(".tssr-verrouille")) {
            el.classList.add("tssr-verrouille");
            el.parentNode.insertBefore(encart(o[1]), el);
          }
        });
    });
  }

  function demarrer() {
    verrouiller(document);
    // les outils sont souvent créés plus tard par leur script : on les guette
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && !n.classList.contains("tssr-verrou")) verrouiller(n); });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
