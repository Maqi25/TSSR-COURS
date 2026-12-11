/* ==========================================================================
   feux-artifice.js — feux d'artifice animés dans le bandeau d'accueil,
   seulement avec l'habillage « Nouvel an 2027 » (bouton Personnaliser).

   Un <canvas> est posé au fond du bandeau (derrière le texte, transparent
   aux clics). Des fusées montent, explosent en gerbes de couleurs qui
   retombent doucement en scintillant. L'animation se met en pause quand le
   bandeau n'est pas visible ou que l'onglet est caché, et s'arrête dès
   qu'on change d'habillage, sans recharger la page.
   ========================================================================== */
(function () {
  "use strict";

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var COULEURS = ["#facc15", "#fde68a", "#f472b6", "#67e8f9", "#c084fc", "#fff7d6", "#fb923c"];
  var canvas, ctx, hero, largeur, hauteur, ratio;
  var fusees = [], etincelles = [], prochaine = 0, image = 0;
  var actif = false, visible = true, observateur = null;

  function habillageAn2027() {
    return document.documentElement.getAttribute("data-tssr-habillage") === "an2027";
  }

  function dimensionner() {
    if (!canvas || !hero) return;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    largeur = hero.clientWidth;
    hauteur = hero.clientHeight;
    canvas.width = Math.round(largeur * ratio);
    canvas.height = Math.round(hauteur * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function lancerFusee() {
    // les fusées partent surtout de la moitié droite (le texte est à gauche)
    var x = largeur * (0.35 + Math.random() * 0.62);
    fusees.push({
      x: x,
      y: hauteur + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(hauteur / 95) * (0.85 + Math.random() * 0.3),
      cible: hauteur * (0.12 + Math.random() * 0.38),
      couleur: COULEURS[Math.floor(Math.random() * COULEURS.length)]
    });
  }

  function exploser(f) {
    var n = 46 + Math.floor(Math.random() * 30);
    var force = 1.6 + Math.random() * 1.6;
    var deuxieme = Math.random() < 0.35 ? COULEURS[Math.floor(Math.random() * COULEURS.length)] : null;
    for (var i = 0; i < n; i++) {
      var ang = (Math.PI * 2 * i) / n + Math.random() * 0.1;
      var v = force * (0.55 + Math.random() * 0.45);
      etincelles.push({
        x: f.x, y: f.y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v,
        vie: 1,
        usure: 0.008 + Math.random() * 0.01,
        couleur: deuxieme && i % 2 ? deuxieme : f.couleur,
        r: 1.2 + Math.random() * 1.2
      });
    }
  }

  function boucle() {
    if (!actif) return;
    requestAnimationFrame(boucle);
    if (!visible || document.hidden) return;
    image++;

    // traînées : on efface en partie l'image précédente
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
    ctx.fillRect(0, 0, largeur, hauteur);
    ctx.globalCompositeOperation = "lighter";

    if (image >= prochaine) {
      lancerFusee();
      if (Math.random() < 0.3) lancerFusee();
      prochaine = image + 35 + Math.floor(Math.random() * 55);
    }

    for (var i = fusees.length - 1; i >= 0; i--) {
      var f = fusees[i];
      f.x += f.vx; f.y += f.vy; f.vy *= 0.985;
      ctx.fillStyle = f.couleur;
      ctx.beginPath(); ctx.arc(f.x, f.y, 1.8, 0, Math.PI * 2); ctx.fill();
      if (f.y <= f.cible || f.vy > -1) { exploser(f); fusees.splice(i, 1); }
    }

    for (var j = etincelles.length - 1; j >= 0; j--) {
      var e = etincelles[j];
      e.vx *= 0.975; e.vy = e.vy * 0.975 + 0.035;   // freinage + gravité
      e.x += e.vx; e.y += e.vy;
      e.vie -= e.usure;
      if (e.vie <= 0) { etincelles.splice(j, 1); continue; }
      var scintille = e.vie < 0.4 ? (Math.random() < 0.5 ? 0.3 : 1) : 1;
      ctx.globalAlpha = Math.max(0, e.vie) * scintille;
      ctx.fillStyle = e.couleur;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function demarrer() {
    hero = document.querySelector(".tssr-home-hero");
    if (!hero || actif) return;
    canvas = document.createElement("canvas");
    canvas.className = "tssr-feux";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.firstChild);
    ctx = canvas.getContext("2d");
    dimensionner();
    window.addEventListener("resize", dimensionner);
    if ("IntersectionObserver" in window) {
      observateur = new IntersectionObserver(function (entrees) { visible = entrees[0].isIntersecting; });
      observateur.observe(hero);
    }
    actif = true;
    prochaine = 10;
    boucle();
  }

  function arreter() {
    actif = false;
    fusees = []; etincelles = [];
    window.removeEventListener("resize", dimensionner);
    if (observateur) { observateur.disconnect(); observateur = null; }
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
  }

  function verifier() {
    if (habillageAn2027()) demarrer(); else arreter();
  }

  document.addEventListener("tssr-habillage", verifier);
  // le bandeau qu'on réduit ou agrandit change de taille
  document.addEventListener("click", function (ev) {
    if (actif && ev.target.closest && ev.target.closest(".tssr-bandeau-btn")) setTimeout(dimensionner, 50);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", verifier);
  else verifier();
})();
