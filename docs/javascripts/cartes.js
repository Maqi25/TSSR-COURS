/**
 * cartes.js : page « Révisions > Cartes de révision » (styles : stylesheets/cartes.css).
 * ---------------------------------------------------------------------
 * Les cartes sont fabriquées à chaque construction du site par
 * hooks/cartes.py (assets/cartes.json) à partir des tableaux des fiches,
 * des mémos de commandes et des onglets « 🧠 À retenir » des TP.
 *
 * RÉVISION ESPACÉE (une « boîte » par carte, de 0 à 5) :
 *   ❌ Raté      → boîte 0, revient demain (et une fois en fin de séance) ;
 *   🟠 Difficile → même boîte, revient dans 2 jours ;
 *   ✅ Su        → boîte suivante, revient dans 3, 7, 15, 30 puis 60 jours.
 * Une carte en boîte 4 ou 5 est « maîtrisée ».
 *
 * La progression est dans le navigateur (clé tssr-cartes) et suit le
 * compte si l'on est connecté (compte.js) :
 *   c     : { id: [boîte, échéance (n° de jour), nombre de vues] }
 *   j     : { "AAAA-MM-JJ": cartes révisées ce jour-là }  (tableau de bord : régularité)
 *   total : nombre de cartes du site lors de la dernière visite
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  var racine = document.getElementById("tssr-cartes");
  if (!racine) return;

  var KEY = "tssr-cartes";
  var JOUR = 86400000;
  var DELAIS = [1, 3, 7, 15, 30, 60];     // jours, selon la boîte atteinte
  var MAITRISE = 4;

  var toutes = [];            // les cartes du site
  var etat = lire();          // { c: { id: [boite, echeance, vues] } }
  var seance = null;          // { file: [...], i, rates: {}, bilan: {ok, aide, echec} }

  // ------------------------------------------------------------ données
  function aujourdhui() {
    var d = new Date();
    return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / JOUR);
  }
  function lire() {
    try {
      var e = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (!e || typeof e !== "object") e = {};
      if (!e.c || typeof e.c !== "object") e.c = {};
      if (!e.j || typeof e.j !== "object") e.j = {};
      return e;
    } catch (err) { return { c: {}, j: {} }; }
  }
  function jourIso() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function ecrire() {
    etat.maj = Date.now();
    localStorage.setItem(KEY, JSON.stringify(etat));
  }
  // les données ont pu changer ailleurs (autre onglet, compte synchronisé)
  window.addEventListener("storage", function (ev) {
    if (ev.key === KEY) { etat = lire(); if (!seance) tableau(); }
  });

  function statut(c) {
    var s = etat.c[c.id];
    if (!s) return "nouvelle";
    if (s[1] <= aujourdhui()) return "due";
    return s[0] >= MAITRISE ? "maitrisee" : "attente";
  }

  // ------------------------------------------------------------ outils
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function melange(l) {
    for (var i = l.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = l[i]; l[i] = l[j]; l[j] = t;
    }
    return l;
  }
  function dans(n) {
    return n <= 1 ? "demain" : "dans " + n + " j";
  }

  // ------------------------------------------------------------ interface
  var ui = {};
  function construire() {
    racine.innerHTML =
      '<div class="tc-reglages">' +
      '  <label>Thème <select data-r="groupe"></select></label>' +
      '  <label>Paquet <select data-r="paquet"></select></label>' +
      '  <label>Séance <select data-r="taille">' +
      '    <option value="10">10 cartes</option><option value="20" selected>20 cartes</option>' +
      '    <option value="50">50 cartes</option><option value="0">toutes</option></select></label>' +
      '  <label>Mode <select data-r="mode">' +
      '    <option value="revision">📅 À réviser (compte pour le planning)</option>' +
      '    <option value="libre">🎲 Entraînement libre (ne change pas le planning)</option></select></label>' +
      "</div>" +
      '<div class="tc-tuiles"></div>' +
      '<div class="tc-actions">' +
      '  <button type="button" class="md-button md-button--primary" data-a="go">▶ Commencer la séance</button>' +
      '  <button type="button" class="md-button" data-a="raz">↺ Remettre ce paquet à zéro</button>' +
      "</div>" +
      '<div class="tc-zone" hidden></div>';
    ui.groupe = racine.querySelector('[data-r="groupe"]');
    ui.paquet = racine.querySelector('[data-r="paquet"]');
    ui.taille = racine.querySelector('[data-r="taille"]');
    ui.mode = racine.querySelector('[data-r="mode"]');
    ui.tuiles = racine.querySelector(".tc-tuiles");
    ui.actions = racine.querySelector(".tc-actions");
    ui.zone = racine.querySelector(".tc-zone");

    var groupes = [];
    toutes.forEach(function (c) { if (groupes.indexOf(c.g) < 0) groupes.push(c.g); });
    ui.groupe.innerHTML = '<option value="">Tous les thèmes</option>' +
      groupes.map(function (g) { return '<option>' + esc(g) + "</option>"; }).join("");
    remplirPaquets();

    ui.groupe.addEventListener("change", function () { remplirPaquets(); tableau(); });
    ui.paquet.addEventListener("change", tableau);
    ui.mode.addEventListener("change", tableau);
    racine.querySelector('[data-a="go"]').addEventListener("click", demarrer);
    racine.querySelector('[data-a="raz"]').addEventListener("click", remettreAZero);
    document.addEventListener("keydown", clavier);

    // ?paquet=… dans l'adresse : ouvre directement ce paquet
    var q = new URLSearchParams(location.search).get("paquet");
    if (q) {
      var c = toutes.find(function (x) { return x.p === q; });
      if (c) { ui.groupe.value = c.g; remplirPaquets(); ui.paquet.value = q; }
    }
    tableau();
  }

  function remplirPaquets() {
    var g = ui.groupe.value, paquets = [];
    toutes.forEach(function (c) {
      if ((!g || c.g === g) && paquets.indexOf(c.p) < 0) paquets.push(c.p);
    });
    ui.paquet.innerHTML = '<option value="">Tous les paquets</option>' +
      paquets.map(function (p) { return '<option>' + esc(p) + "</option>"; }).join("");
  }

  function selection() {
    var g = ui.groupe.value, p = ui.paquet.value;
    return toutes.filter(function (c) { return (!g || c.g === g) && (!p || c.p === p); });
  }

  function tableau() {
    var l = selection(), n = { nouvelle: 0, due: 0, attente: 0, maitrisee: 0 };
    l.forEach(function (c) { n[statut(c)]++; });
    var vues = l.length - n.nouvelle;
    var pct = l.length ? Math.round(n.maitrisee * 100 / l.length) : 0;
    function tuile(cls, ico, val, txt) {
      return '<div class="tc-tuile ' + cls + '"><span>' + ico + "</span><b>" + val + "</b><small>" + txt + "</small></div>";
    }
    ui.tuiles.innerHTML =
      tuile("is-due", "📅", n.due, "à réviser aujourd'hui") +
      tuile("is-new", "✨", n.nouvelle, "nouvelles") +
      tuile("is-vue", "👀", vues, "déjà vues") +
      tuile("is-ok", "🏆", n.maitrisee, "maîtrisées (" + pct + " %)") +
      '<div class="tc-barre" title="' + pct + ' % maîtrisées"><i style="width:' + pct + '%"></i></div>';
    var rien = ui.mode.value === "revision" && !n.due && !n.nouvelle;
    var go = racine.querySelector('[data-a="go"]');
    go.disabled = !l.length || rien;
    go.textContent = rien ? "✅ Rien à réviser aujourd'hui ici" : "▶ Commencer la séance";
  }

  // ------------------------------------------------------------ séance
  function demarrer() {
    var l = selection(), taille = +ui.taille.value || Infinity, file;
    if (ui.mode.value === "libre") {
      file = melange(l.slice());
    } else {
      var dues = l.filter(function (c) { return statut(c) === "due"; })
        .sort(function (a, b) { return etat.c[a.id][1] - etat.c[b.id][1] || Math.random() - .5; });
      var nouvelles = l.filter(function (c) { return statut(c) === "nouvelle"; });
      file = dues.concat(melange(nouvelles));
    }
    file = file.slice(0, taille);
    if (!file.length) return;
    seance = { file: file, i: 0, total: file.length, rates: {}, bilan: { ok: 0, aide: 0, echec: 0 },
               libre: ui.mode.value === "libre" };
    racine.classList.add("is-seance");
    ui.zone.hidden = false;
    afficher();
    ui.zone.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function prochainDelai(c, res) {
    var s = etat.c[c.id] || [0, 0, 0];
    if (res === "echec") return 1;
    if (res === "aide") return 2;
    return DELAIS[Math.min(s[0] + 1, DELAIS.length - 1)];
  }

  function afficher() {
    var c = seance.file[seance.i];
    if (!c) return fin();
    var fait = Math.min(seance.i, seance.total);
    ui.zone.innerHTML =
      '<div class="tc-progression"><span>Carte ' + (fait + 1) + " / " + seance.file.length + "</span>" +
      '<div class="tc-barre"><i style="width:' + Math.round(fait * 100 / seance.file.length) + '%"></i></div>' +
      '<button type="button" class="tc-lien" data-a="stop">✕ Arrêter</button></div>' +
      '<div class="tc-carte" tabindex="-1">' +
      '  <p class="tc-source">' + esc(c.p) + (c.c ? " · " + esc(c.c) : "") +
      (statut(c) === "nouvelle" ? ' <span class="tc-badge">nouvelle</span>' : "") + "</p>" +
      '  <div class="tc-question">' + c.q + "</div>" +
      '  <div class="tc-reponse" hidden><hr>' + c.r +
      '    <p class="tc-voir"><a href="../../' + c.u + '">📖 Voir la page d\'origine</a></p></div>' +
      "</div>" +
      '<div class="tc-boutons">' +
      '  <button type="button" class="md-button md-button--primary" data-a="voir">Voir la réponse <kbd>Espace</kbd></button>' +
      "</div>";
    ui.zone.querySelector('[data-a="voir"]').addEventListener("click", retourner);
    ui.zone.querySelector('[data-a="stop"]').addEventListener("click", fin);
    ui.zone.querySelector(".tc-carte").focus({ preventScroll: true });
  }

  function retourner() {
    var c = seance.file[seance.i];
    var carte = ui.zone.querySelector(".tc-carte");
    if (!carte || carte.classList.contains("is-retournee")) return;
    carte.classList.add("is-retournee");
    carte.querySelector(".tc-reponse").hidden = false;
    function b(res, cls, txt, k) {
      var quand = seance.libre ? "" : "<small>" + dans(prochainDelai(c, res)) + "</small>";
      return '<button type="button" class="tc-note ' + cls + '" data-res="' + res + '">' + txt + " <kbd>" + k + "</kbd>" + quand + "</button>";
    }
    var zone = ui.zone.querySelector(".tc-boutons");
    zone.innerHTML = b("echec", "is-echec", "❌ Raté", "1") + b("aide", "is-aide", "🟠 Difficile", "2") + b("ok", "is-ok", "✅ Su", "3");
    zone.querySelectorAll("[data-res]").forEach(function (btn) {
      btn.addEventListener("click", function () { noter(btn.getAttribute("data-res")); });
    });
  }

  function noter(res) {
    var c = seance.file[seance.i];
    seance.bilan[res]++;
    var j = jourIso();
    etat.j[j] = (etat.j[j] || 0) + 1;          // compte aussi en entraînement libre : c'est du travail !
    if (seance.libre) ecrire();
    if (!seance.libre) {
      var s = etat.c[c.id] || [0, 0, 0];
      var boite = res === "ok" ? Math.min(s[0] + 1, DELAIS.length - 1) : res === "echec" ? 0 : Math.max(s[0], 1);
      etat.c[c.id] = [boite, aujourdhui() + prochainDelai(c, res), (s[2] || 0) + 1];
      ecrire();
    }
    // une carte ratée revient une fois en fin de séance
    if (res === "echec" && !seance.rates[c.id]) {
      seance.rates[c.id] = true;
      seance.file.push(c);
    }
    seance.i++;
    afficher();
  }

  function fin() {
    var b = seance.bilan, total = b.ok + b.aide + b.echec;
    ui.zone.innerHTML =
      '<div class="tc-fin">' +
      "<p class=\"tc-fin-titre\">" + (total ? "🎉 Séance terminée !" : "Séance arrêtée") + "</p>" +
      (total ? "<p>✅ " + b.ok + " sues · 🟠 " + b.aide + " difficiles · ❌ " + b.echec + " ratées</p>" : "") +
      (seance.libre ? "<p><small>Mode entraînement libre : le planning n'a pas changé.</small></p>"
                    : "<p><small>Les cartes ratées reviennent demain, les autres plus tard. Reviens chaque jour, même 5 minutes.</small></p>") +
      '<button type="button" class="md-button md-button--primary" data-a="retour">↩ Retour aux paquets</button>' +
      "</div>";
    ui.zone.querySelector('[data-a="retour"]').addEventListener("click", function () {
      seance = null;
      racine.classList.remove("is-seance");
      ui.zone.hidden = true;
      tableau();
      racine.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    seance.i = seance.file.length;
  }

  function clavier(ev) {
    if (!seance || seance.i >= seance.file.length) return;
    if (ev.target.closest && ev.target.closest("input, select, textarea")) return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var carte = ui.zone.querySelector(".tc-carte");
    if (!carte) return;
    if (!carte.classList.contains("is-retournee")) {
      if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); retourner(); }
    } else {
      var res = { "1": "echec", "2": "aide", "3": "ok" }[ev.key];
      if (res) { ev.preventDefault(); noter(res); }
    }
  }

  function remettreAZero() {
    var l = selection();
    var vues = l.filter(function (c) { return etat.c[c.id]; });
    if (!vues.length) { alert("Aucune progression à effacer pour cette sélection."); return; }
    if (!confirm("Effacer la progression de " + vues.length + " carte(s) de cette sélection ?\nElles redeviendront « nouvelles ».")) return;
    vues.forEach(function (c) { delete etat.c[c.id]; });
    ecrire();
    tableau();
  }

  // ------------------------------------------------------------ départ
  fetch(new URL("../../assets/cartes.json", location.href))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      toutes = data;
      if (etat.total !== data.length) { etat.total = data.length; ecrire(); }
      construire();
    })
    .catch(function () {
      racine.innerHTML = '<p class="tc-erreur">Impossible de charger les cartes. Recharge la page.</p>';
    });
})();
