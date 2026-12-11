/* ==========================================================================
   flocons.js — il neige sur tout le site avec l'habillage « Noël ».
   La neige tombe seulement quand l'habillage Noël est choisi dans le
   bouton « Personnaliser » (habillage.js) ; elle s'arrête dès qu'on
   change d'habillage, sans recharger la page.

   Dessin sur un <canvas> plein écran, posé au-dessus de la page mais
   transparent aux clics. Effet de profondeur : les flocons lointains sont
   petits, flous et lents ; les proches sont gros, nets et rapides. Un vent
   léger fait dériver toute la neige, et chaque flocon oscille en tombant.
   ========================================================================== */
(function () {
  "use strict";

  function habillageNoel() {
    return document.documentElement.getAttribute("data-tssr-habillage") === "noel";
  }

  // Pas d'animation pour les personnes qui ont demandé moins de mouvements
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas, ctx, largeur, hauteur, ratio, flocons = [], temps = 0, actif = false;

  function themeClair() {
    return document.body.getAttribute("data-md-color-scheme") === "default";
  }

  function nouveauFlocon(partout) {
    var profondeur = Math.random();                 // 0 = loin, 1 = tout près
    var gros = profondeur > 0.93;                   // quelques flocons ❄ au premier plan
    return {
      x: Math.random() * largeur,
      y: partout ? Math.random() * hauteur : -20 - Math.random() * 60,
      r: gros ? 7 + Math.random() * 6 : 0.8 + profondeur * 2.6,
      vy: 0.35 + profondeur * 1.25 + (gros ? 0.3 : 0),  // vitesse de chute (px / image)
      amplitude: 0.3 + Math.random() * 0.9,          // largeur de l'oscillation
      phase: Math.random() * Math.PI * 2,
      frequence: 0.008 + Math.random() * 0.015,
      opacite: 0.35 + profondeur * 0.6,
      angle: Math.random() * Math.PI,
      rotation: (Math.random() - 0.5) * 0.02,
      gros: gros,
      profondeur: profondeur
    };
  }

  function redimensionner() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    largeur = window.innerWidth;
    hauteur = window.innerHeight;
    canvas.width = largeur * ratio;
    canvas.height = hauteur * ratio;
    canvas.style.width = largeur + "px";
    canvas.style.height = hauteur + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Densité selon la surface de l'écran (moins sur téléphone)
    var voulu = Math.round(Math.min(220, Math.max(60, largeur * hauteur / 9000)));
    while (flocons.length < voulu) flocons.push(nouveauFlocon(true));
    flocons.length = voulu;
  }

  function dessiner() {
    if (!actif) return;
    temps++;
    ctx.clearRect(0, 0, largeur, hauteur);

    var clair = themeClair();
    var couleur = clair ? "156, 195, 240" : "255, 255, 255";
    // vent qui forcit et faiblit doucement
    var vent = Math.sin(temps * 0.002) * 0.45 + 0.25;

    for (var i = 0; i < flocons.length; i++) {
      var f = flocons[i];
      f.y += f.vy;
      f.x += vent * (0.4 + f.profondeur) + Math.sin(temps * f.frequence + f.phase) * f.amplitude * 0.6;
      f.angle += f.rotation;

      // sorti de l'écran : il repart d'en haut
      if (f.y > hauteur + 20) { flocons[i] = nouveauFlocon(false); continue; }
      if (f.x > largeur + 20) f.x = -20;
      if (f.x < -20) f.x = largeur + 20;

      if (f.gros) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.globalAlpha = f.opacite;
        ctx.fillStyle = "rgb(" + couleur + ")";
        ctx.shadowColor = clair ? "rgba(60, 110, 180, 0.5)" : "rgba(170, 210, 255, 0.9)";
        ctx.shadowBlur = 8;
        ctx.font = (f.r * 2.2) + "px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("❄", 0, 0);
        ctx.restore();
      } else {
        // flocon rond au bord doux : plus il est loin, plus il est flou
        var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2);
        g.addColorStop(0, "rgba(" + couleur + "," + f.opacite + ")");
        g.addColorStop(0.45, "rgba(" + couleur + "," + (f.opacite * 0.6) + ")");
        g.addColorStop(1, "rgba(" + couleur + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(dessiner);
  }

  function lancer() {
    if (actif || document.querySelector(".tssr-neige")) return;
    canvas = document.createElement("canvas");
    canvas.className = "tssr-neige";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;z-index:3;pointer-events:none;";
    ctx = canvas.getContext("2d");
    if (!ctx) return;
    document.body.appendChild(canvas);
    actif = true;

    var style = document.createElement("style");
    style.textContent = "@media print { .tssr-neige { display: none !important; } }";
    document.head.appendChild(style);

    redimensionner();
    window.addEventListener("resize", redimensionner);
    requestAnimationFrame(dessiner);
  }

  function arreter() {
    actif = false;
    window.removeEventListener("resize", redimensionner);
    if (canvas) canvas.remove();
    canvas = null;
    flocons = [];
  }

  function demarrer() { if (habillageNoel()) lancer(); }

  // changement d'habillage dans le bouton « Personnaliser »
  document.addEventListener("tssr-habillage", function () {
    if (habillageNoel()) lancer(); else arreter();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }
})();
