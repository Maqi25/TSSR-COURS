/* ==========================================================================
   module-entete.js — en-tête des pages de module de cours (styles :
   stylesheets/module-entete.css).

   Sur chaque page « cours/cours-XX-…/module-…/ », sans toucher au Markdown :
     1. une carte d'en-tête sous le titre : « Cours XX · Module Y », puis des
        étiquettes calculées à partir de la page (durée de lecture estimée,
        nombre de schémas, d'exercices corrigés et de questions du quiz) ;
        chaque étiquette mène à sa section ;
     2. un bouton « Version PDF » : impression propre du module (menus
        masqués, corrections des exercices dépliées le temps de l'impression) ;
     3. les sections numérotées du cours (« 1. Le modèle OSI en bref »)
        reçoivent leur numéro dans une pastille.
   ========================================================================== */
(function () {
  "use strict";

  var m = location.pathname.match(/\/cours\/cours-(\d+)-[^/]+\/module-(\d+)-[^/]+\/?$/);
  if (!m) return;

  function texte(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }

  // première section h2 dont le titre contient un mot donné (pour les liens)
  function section(mot) {
    var h = [].find.call(document.querySelectorAll(".md-typeset h2[id]"), function (h2) {
      return texte(h2).toLowerCase().indexOf(mot) !== -1;
    });
    return h ? "#" + h.id : null;
  }

  function etiquette(classe, icone, libelle, lien) {
    var el = document.createElement(lien ? "a" : "span");
    el.className = "tssr-me-tag " + classe;
    if (lien) el.href = lien;
    el.innerHTML = '<span aria-hidden="true">' + icone + "</span> " + libelle;
    return el;
  }

  function construire() {
    var article = document.querySelector(".md-content .md-typeset");
    var h1 = article && article.querySelector("h1");
    if (!h1 || article.querySelector(".tssr-me")) return;

    // --- mesures -----------------------------------------------------------
    var mots = texte(article).split(" ").length;
    var minutes = Math.max(5, Math.round(mots / 180 / 5) * 5);          // ~180 mots/min, arrondi à 5
    var schemas = article.querySelectorAll(".mermaid, pre.mermaid, svg[id^='mermaid']").length;
    var exercices = article.querySelectorAll("details.question").length;
    var quiz = 0;
    var donnees = article.querySelector('script[type="application/json"][id^="quiz-"]');
    if (donnees) { try { quiz = JSON.parse(donnees.textContent).length; } catch (e) { quiz = 0; } }

    // --- carte ---------------------------------------------------------------
    var carte = document.createElement("div");
    carte.className = "tssr-me";

    var haut = document.createElement("div");
    haut.className = "tssr-me-haut";
    var surtitre = document.createElement("p");
    surtitre.className = "tssr-me-surtitre";
    surtitre.textContent = "Cours " + m[1] + " · Module " + parseInt(m[2], 10);
    haut.appendChild(surtitre);

    var pdf = document.createElement("button");
    pdf.type = "button";
    pdf.className = "tssr-me-pdf";
    pdf.title = "Imprimer ou enregistrer ce module en PDF";
    pdf.innerHTML = '<span aria-hidden="true">🖨️</span> Version PDF';
    pdf.addEventListener("click", function () { window.print(); });
    haut.appendChild(pdf);
    carte.appendChild(haut);

    var tags = document.createElement("div");
    tags.className = "tssr-me-tags";
    tags.appendChild(etiquette("is-duree", "⏱️", "≈ " + minutes + " min de lecture", section("cours consolidé")));
    tags.appendChild(etiquette("is-schemas", "🗺️", "", section("schéma")));
    if (exercices) tags.appendChild(etiquette("is-exos", "✏️", exercices + " exercice" + (exercices > 1 ? "s" : "") + " corrigé" + (exercices > 1 ? "s" : ""), section("fiche de révision")));
    if (quiz) tags.appendChild(etiquette("is-quiz", "🧠", "Quiz : " + quiz + " question" + (quiz > 1 ? "s" : ""), section("quiz")));
    carte.appendChild(tags);

    // la ligne « Cours : [Cours 1 - …] » qui suit le titre reste à sa place
    h1.insertAdjacentElement("afterend", carte);
    compterSchemas(schemas);
    // les schémas sont redessinés juste après le chargement : on recompte
    setTimeout(compterSchemas, 1200);
    window.addEventListener("load", function () { setTimeout(compterSchemas, 300); });

    // --- numéros des sections en pastille ---------------------------------
    [].forEach.call(article.querySelectorAll("h3[id]"), function (h3) {
      var t = h3.firstChild;
      if (!t || t.nodeType !== 3) return;
      var r = t.nodeValue.match(/^\s*(\d+)\.\s+/);
      if (!r) return;
      t.nodeValue = t.nodeValue.slice(r[0].length);
      var pastille = document.createElement("span");
      pastille.className = "tssr-me-num";
      pastille.setAttribute("aria-hidden", "true");
      pastille.textContent = r[1];
      h3.insertBefore(pastille, t);
      h3.classList.add("tssr-me-numerote");
      // le numéro reste lu par les lecteurs d'écran
      var lu = document.createElement("span");
      lu.className = "tssr-me-lu";
      lu.textContent = r[1] + ". ";
      h3.insertBefore(lu, t);
    });
  }

  // étiquette « N schémas » (masquée s'il n'y en a aucun)
  function compterSchemas(n) {
    var tag = document.querySelector(".tssr-me-tag.is-schemas");
    if (!tag) return;
    if (typeof n !== "number") {
      n = document.querySelectorAll(".md-content .md-typeset .mermaid").length;
    }
    if (!n) { tag.hidden = true; return; }
    tag.hidden = false;
    tag.innerHTML = '<span aria-hidden="true">🗺️</span> ' + n + " schéma" + (n > 1 ? "s" : "");
  }

  // --- impression : page claire sans habillage, corrections dépliées --------
  var ouverts = [], schemaAvant = null, habillageAvant = null;
  window.addEventListener("beforeprint", function () {
    schemaAvant = document.body.getAttribute("data-md-color-scheme");
    habillageAvant = document.documentElement.getAttribute("data-tssr-habillage");
    document.body.setAttribute("data-md-color-scheme", "default");
    document.documentElement.setAttribute("data-tssr-habillage", "retro");
    ouverts = [];
    [].forEach.call(document.querySelectorAll(".md-typeset details:not([open])"), function (d) {
      d.setAttribute("open", "");
      ouverts.push(d);
    });
  });
  window.addEventListener("afterprint", function () {
    if (schemaAvant) document.body.setAttribute("data-md-color-scheme", schemaAvant);
    if (habillageAvant) document.documentElement.setAttribute("data-tssr-habillage", habillageAvant);
    ouverts.forEach(function (d) { d.removeAttribute("open"); });
    ouverts = [];
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", construire);
  else construire();
})();
