/* ==========================================================================
   bonne-annee.js — écran « Bonne année 2027 » pendant le chargement des pages.
   Actif uniquement le 1er et le 2 janvier 2027 (de minuit le 1er à minuit
   le 3, heure de l'appareil). Ensuite le script ne fait plus rien (on peut
   alors le retirer de mkdocs.yml).

   L'écran couvre la page dès que le script s'exécute, puis s'efface quand la
   page a fini de charger (au moins 1,2 s pour avoir le temps de le lire,
   jamais plus de 4 s). Un clic ou une touche le ferme tout de suite.
   Pour le tester avant la date : ajouter ?bonne-annee à l'adresse d'une page.
   ========================================================================== */
(function () {
  "use strict";

  var maintenant = new Date();
  var periode = maintenant >= new Date(2027, 0, 1) && maintenant < new Date(2027, 0, 3);
  var test = /[?&]bonne-annee\b/.test(location.search);
  if (!periode && !test) return;

  var calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var debut = Date.now();

  var style = document.createElement("style");
  style.textContent =
    ".tssr-ba{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;" +
    "background:radial-gradient(ellipse at 50% 40%,#3b1d6e 0%,#140a2e 55%,#05030f 100%);color:#fff;text-align:center;" +
    "font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,Arial,sans-serif;cursor:pointer;overflow:hidden;transition:opacity .6s ease,visibility .6s}" +
    ".tssr-ba.is-fin{opacity:0;visibility:hidden}" +
    ".tssr-ba-petit{font-size:clamp(1rem,3.5vw,1.5rem);letter-spacing:.25em;text-transform:uppercase;color:#fde68a}" +
    ".tssr-ba-annee{font-size:clamp(4rem,20vw,10rem);font-weight:900;line-height:1;" +
    "background:linear-gradient(90deg,#facc15,#f472b6,#22d3ee,#facc15);background-size:300% 100%;" +
    "-webkit-background-clip:text;background-clip:text;color:transparent;animation:tssr-ba-or 3s linear infinite;" +
    "filter:drop-shadow(0 0 24px rgba(250,204,21,.45))}" +
    ".tssr-ba-voeu{font-size:clamp(.9rem,3vw,1.2rem);color:#e9d5ff;max-width:22rem;padding:0 1rem}" +
    ".tssr-ba-confetti{position:absolute;top:-5vh;width:.5rem;height:.9rem;border-radius:2px;animation:tssr-ba-chute linear forwards}" +
    "@keyframes tssr-ba-or{to{background-position:300% 0}}" +
    "@keyframes tssr-ba-chute{to{transform:translateY(115vh) rotate(720deg)}}" +
    "@media (prefers-reduced-motion:reduce){.tssr-ba-annee{animation:none}.tssr-ba{transition:none}}";
  document.head.appendChild(style);

  var ecran = document.createElement("div");
  ecran.className = "tssr-ba";
  ecran.setAttribute("role", "status");
  ecran.innerHTML =
    '<div class="tssr-ba-petit">🎉 Bonne année 🥂</div>' +
    '<div class="tssr-ba-annee">2027</div>' +
    '<div class="tssr-ba-voeu">Que cette année t’apporte le titre TSSR, une belle alternance et plein de réussite !</div>';

  // confettis (pas d'animation si « réduire les animations »)
  if (!calme) {
    var couleurs = ["#facc15", "#f472b6", "#22d3ee", "#a78bfa", "#34d399", "#fb923c"];
    for (var i = 0; i < 70; i++) {
      var c = document.createElement("span");
      c.className = "tssr-ba-confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = couleurs[i % couleurs.length];
      c.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      c.style.animationDelay = Math.random() * 0.8 + "s";
      c.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      ecran.appendChild(c);
    }
  }

  function afficher() { (document.body || document.documentElement).appendChild(ecran); }
  if (document.body) afficher(); else document.addEventListener("DOMContentLoaded", afficher);

  var parti = false;
  function fermer() {
    if (parti) return;
    parti = true;
    ecran.classList.add("is-fin");
    setTimeout(function () { ecran.remove(); style.remove(); }, 700);
  }
  function quandCharge() { setTimeout(fermer, Math.max(0, (test ? 3500 : 1200) - (Date.now() - debut))); }

  if (document.readyState === "complete") quandCharge();
  else window.addEventListener("load", quandCharge);
  setTimeout(fermer, test ? 6000 : 4000);         // filet de sécurité (plus long en mode test)
  ecran.addEventListener("click", fermer);
  document.addEventListener("keydown", fermer, { once: true });
})();
