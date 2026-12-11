/**
 * bandeau.js
 * ---------------------------------------------------------------------
 * Bouton « — / + » en haut à droite du bandeau d'accueil (.tssr-home-hero) :
 *   —  replie le bandeau en une fine barre (seule la salutation reste) ;
 *   +  le rouvre en entier.
 * Le choix est mémorisé dans le navigateur (clé « tssr-bandeau-reduit »).
 * Styles : fin de home.css (« Bandeau réductible »).
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  var CLE = "tssr-bandeau-reduit";

  function lire() { try { return localStorage.getItem(CLE) === "1"; } catch (e) { return false; } }
  function sauver(oui) { try { localStorage.setItem(CLE, oui ? "1" : "0"); } catch (e) {} }

  function installer() {
    var hero = document.querySelector(".tssr-home-hero");
    if (!hero || hero.querySelector(".tssr-bandeau-btn")) return;

    var bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "tssr-bandeau-btn";

    function appliquer(reduit) {
      hero.classList.toggle("is-reduit", reduit);
      bouton.textContent = reduit ? "+" : "—";
      bouton.title = reduit ? "Agrandir le bandeau" : "Réduire le bandeau";
      bouton.setAttribute("aria-label", bouton.title);
      bouton.setAttribute("aria-expanded", String(!reduit));
    }

    bouton.addEventListener("click", function (e) {
      e.stopPropagation();
      var reduit = !hero.classList.contains("is-reduit");
      appliquer(reduit);
      sauver(reduit);
    });

    hero.appendChild(bouton);
    appliquer(lire());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installer);
  else installer();
})();
