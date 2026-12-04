/**
 * maestro.js : Maestro, le vieux sage de la page « Les conseils de Maestro ».
 * Chargé seulement sur cette page. Les conseils sont lus dans la page
 * (chaque titre ### et sa liste) : pour en ajouter, il suffit d'écrire
 * une ligne de plus dans conseils-de-maestro.md.
 */
(function () {
  var scene = document.querySelector("[data-maestro]");
  if (!scene) return;
  var maestro = scene.querySelector(".tssr-maestro");
  var bulle = scene.querySelector(".tssr-maestro-bulle");
  var theme = bulle.querySelector(".m-theme");
  var texte = bulle.querySelector(".m-texte");
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Conseils : [{ theme: "🔧 Le dépannage…", texte: "…" }]
  var conseils = [];
  document.querySelectorAll(".tssr-maestro-conseils h3").forEach(function (h3) {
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
    maestro.classList.remove("is-" + nom);
    void maestro.offsetWidth;            // relance l'animation
    maestro.classList.add("is-" + nom);
    setTimeout(function () { maestro.classList.remove("is-" + nom); }, duree);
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
  }

  maestro.addEventListener("click", conseil);
  bulle.querySelector(".m-suivant").addEventListener("click", conseil);

  // Clignement des yeux, de temps en temps (parfois deux fois)
  function cligner() {
    geste("cligne", 140);
    if (Math.random() < .25) setTimeout(function () { geste("cligne", 140); }, 260);
    setTimeout(cligner, 2500 + Math.random() * 3500);
  }

  // Il salue de temps en temps pour inviter à cliquer
  function saluer() {
    if (!document.hidden) geste("salue", 1300);
    setTimeout(saluer, 9000 + Math.random() * 6000);
  }

  setTimeout(cligner, 1500);
  if (!reduit) {
    geste("arrive", 900);
    setTimeout(function () { geste("salue", 1300); }, 1000);
    setTimeout(saluer, 9000);
  }
})();
