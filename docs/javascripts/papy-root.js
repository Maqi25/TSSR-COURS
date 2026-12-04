/**
 * papy-root.js : Papy Root, le vieux technicien de la page
 * « Les conseils de Papy Root ». Chargé seulement sur cette page.
 * Les conseils sont lus dans la page (chaque titre ### et sa liste) :
 * pour en ajouter, il suffit d'écrire une ligne dans conseils-de-papy-root.md.
 */
(function () {
  var scene = document.querySelector("[data-papy]");
  if (!scene) return;
  var papy = scene.querySelector(".tssr-papy");
  var bulle = scene.querySelector(".tssr-papy-bulle");
  var theme = bulle.querySelector(".p-theme");
  var texte = bulle.querySelector(".p-texte");
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Conseils : [{ theme: "🔧 Le dépannage…", texte: "…" }]
  var conseils = [];
  document.querySelectorAll(".tssr-papy-conseils h3").forEach(function (h3) {
    var liste = h3.nextElementSibling;
    while (liste && liste.tagName !== "UL" && liste.tagName !== "H3") liste = liste.nextElementSibling;
    if (!liste || liste.tagName !== "UL") return;
    var titre = h3.cloneNode(true);
    titre.querySelectorAll(".headerlink").forEach(function (a) { a.remove(); });   // le ¶ de l'ancre
    liste.querySelectorAll(":scope > li").forEach(function (li) {
      conseils.push({ theme: titre.textContent.trim(), texte: li.textContent.trim() });
    });
  });

  // Tirage sans répétition tant que tous n'ont pas été dits
  var pioche = [];
  function prochain() {
    if (!pioche.length) {
      pioche = conseils.map(function (_, i) { return i; });
      for (var i = pioche.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pioche[i]; pioche[i] = pioche[j]; pioche[j] = t;
      }
    }
    return conseils[pioche.pop()];
  }

  // Un geste = une classe CSS posée le temps de l'animation
  function geste(nom, duree) {
    papy.classList.remove("is-" + nom);
    void papy.getBoundingClientRect();     // relance l'animation
    papy.classList.add("is-" + nom);
    setTimeout(function () { papy.classList.remove("is-" + nom); }, duree);
  }

  // Il « parle » : la bouche s'ouvre et se ferme quelques fois
  function parler() {
    var n = 0;
    (function tour() {
      papy.classList.toggle("is-parle");
      if (++n < 6) setTimeout(tour, 160);
      else papy.classList.remove("is-parle");
    })();
  }

  function conseil() {
    if (!conseils.length) return;
    var c = prochain();
    theme.textContent = c.theme;
    texte.textContent = c.texte;
    bulle.classList.remove("is-change");
    void bulle.offsetWidth;
    bulle.classList.add("is-change");
    geste("hop", 600);
    geste("salue", 1300);
    parler();
  }

  papy.addEventListener("click", conseil);
  bulle.querySelector(".p-suivant").addEventListener("click", conseil);

  // Clignement des yeux de temps en temps (parfois deux fois)
  function cligner() {
    geste("cligne", 150);
    if (Math.random() < .25) setTimeout(function () { geste("cligne", 150); }, 280);
    setTimeout(cligner, 2500 + Math.random() * 3500);
  }

  // De temps en temps : il salue, hoche la tête ou boit une gorgée de café
  var GESTES = [["salue", 1300], ["hoche", 1400], ["sirote", 1800]];
  function vivre() {
    if (!document.hidden) {
      var g = GESTES[Math.floor(Math.random() * GESTES.length)];
      geste(g[0], g[1]);
    }
    setTimeout(vivre, 7000 + Math.random() * 6000);
  }

  setTimeout(cligner, 1500);
  if (!reduit) {
    geste("arrive", 900);
    setTimeout(function () { geste("salue", 1300); parler(); }, 1000);
    setTimeout(vivre, 7000);
  }
})();
