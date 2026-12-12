/**
 * tableau-de-bord.js
 * ---------------------------------------------------------------------
 * « Mon tableau de bord » : grand panneau ouvert depuis la carte du compte 👤
 * (ou l'adresse #tableau-de-bord). Styles : tableau-de-bord.css
 *
 * Tableau de bord personnel calculé DANS LE NAVIGATEUR, à partir des
 * données déjà enregistrées par le site (et synchronisées avec le compte) :
 *   - QCM examen : tentatives du profil actif (tssr-qcm-examen-profils) ;
 *   - quiz des modules / fiches / cours : tssr-quiz-suivi ;
 *   - TP refaits : tssr-suivi-tp ;
 *   - pages ouvertes : tssr-visited-pages ;
 *   - temps d'étude : tssr-activite (activite.js) ;
 *   - cartes de révision : tssr-cartes (cartes.js) + la liste assets/cartes.json ;
 *   - réglages et historique du score : tssr-tableau-reglages, tssr-tableau-historique.
 * Le programme (cours, modules, TP) est lu dans le menu du site : rien à
 * maintenir à la main quand on ajoute un module ou un TP.
 *
 * Score de préparation = pondération réglable de 4 indicateurs :
 *   résultats (QCM + quiz) · TP maîtrisés · couverture du programme · régularité.
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  // Le tableau de bord vit dans le compte : un grand panneau (dialog) ouvert
  // depuis la carte 👤 (bouton « Mon tableau de bord ») ou via l'adresse #tableau-de-bord.
  var racine = null, modal = null;

  var JOUR = 86400000;
  var DEBUT_FORMATION = "2026-10-12";
  var REGLAGES_DEFAUT = {
    examen: "2027-06-14",       // évaluations finales à Rennes (14 au 18/06/2027)
    objectif: 85,               // score de préparation visé le jour de l'examen
    seuil: 70,                  // en dessous : point à revoir
    heures: 6,                  // heures d'étude disponibles par semaine
    joursVises: 4,              // jours d'étude visés par semaine (régularité)
    poids: { resultats: 40, tp: 30, couverture: 20, regularite: 10 },
  };
  var COMPETENCES = {
    1: "IA et encadrement de son usage", 2: "Déploiement, outils collaboratifs", 3: "Assistance technique",
    4: "Réseau IP", 5: "Serveurs Windows et Linux", 6: "Infrastructure virtualisée",
    7: "Accès et sécurité hybride", 8: "Scripts avec l'IA", 9: "Continuité et reprise", 10: "Mises à jour et supervision",
  };
  var CLES_DONNEES = ["tssr-qcm-examen-profils", "tssr-qcm-examen-meilleurs", "tssr-qcm-examen-vues", "tssr-quiz-suivi",
    "tssr-suivi-tp", "tssr-visited-pages", "tssr-recent-pages", "tssr-activite", "tssr-planning-revision",
    "tssr-tableau-reglages", "tssr-tableau-historique", "tssr-tableau-reco", "tssr-avatar", "tssr-theme", "tssr-cartes"];

  /* ------------------------------------------------------------------
   * Outils
   * ------------------------------------------------------------------ */
  function lire(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function ecrire(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* plein */ } }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dateDe(s) { var p = String(s).slice(0, 10).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function auj() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function fmtDate(d) { return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" }); }
  function fmtCourt(d) { return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }); }
  function fmtDuree(s) { var h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return h ? h + " h " + String(m).padStart(2, "0") : m + " min"; }
  function moyenne(t) { return t.length ? t.reduce(function (a, b) { return a + b; }, 0) / t.length : null; }
  function borne(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function pctEssai(e) { return Math.round((e.score / e.total) * 100); }
  function base() {
    var b = ".";
    try { b = JSON.parse(document.getElementById("__config").textContent).base || "."; } catch (e) { /* défaut */ }
    return b.replace(/\/$/, "") + "/";
  }
  function nomCours(slug) {
    var m = slug.match(/^cours-(\d+)/);
    return m ? "Cours " + Number(m[1]) : slug === "bonus-microsoft-365" ? "Bonus M365" : slug;
  }

  function reglages() {
    var r = Object.assign({}, REGLAGES_DEFAUT, lire("tssr-tableau-reglages", {}));
    r.poids = Object.assign({}, REGLAGES_DEFAUT.poids, r.poids || {});
    return r;
  }

  /* ------------------------------------------------------------------
   * Collecte : le programme (lu dans le menu) et les activités
   * ------------------------------------------------------------------ */
  function programme() {
    var modules = {}, tps = {};
    document.querySelectorAll(".md-nav--primary a.md-nav__link[href]").forEach(function (a) {
      var p = decodeURI(a.pathname);
      var m = p.match(/\/cours\/([^/]+)\/(module-[^/]+)\/$/);
      if (m && !modules[p]) {
        var st = window.TSSRStatuts ? window.TSSRStatuts.get(a.getAttribute("href")) : null;
        modules[p] = { page: p, cours: m[1], titre: a.textContent.replace(/[✓🔒]/g, "").trim(), statut: st ? st.statut : null };
      }
      var t = p.match(/\/travaux-pratiques\/([^/]+)\/(tp-[^/]+)\/$/);
      if (t && !tps[p]) tps[p] = { page: p, id: t[1] + "/" + t[2] + "/", cours: t[1], titre: a.textContent.trim().replace(/^TP - /, "") };
    });
    return { modules: Object.keys(modules).map(function (k) { return modules[k]; }), tps: Object.keys(tps).map(function (k) { return tps[k]; }) };
  }

  function activites() {
    var b = lire("tssr-qcm-examen-profils", {});
    var profils = b.profils || {};
    var profil = profils[b.actif] || profils[Object.keys(profils)[0]] || null;
    var idProfil = profil ? profil.id : "local";
    var quizBrut = lire("tssr-quiz-suivi", {})[idProfil] || {};
    var quiz = Object.keys(quizBrut).map(function (k) {
      var q = quizBrut[k];
      return { id: k, titre: q.titre || k, page: q.page || "", essais: (q.essais || []).filter(function (e) { return e.total; }) };
    }).filter(function (q) { return q.essais.length; });
    return {
      profil: profil,
      qcm: (profil && profil.tentatives || []).filter(function (t) { return t.date && typeof t.pct === "number"; }),
      quiz: quiz,
      tp: lire("tssr-suivi-tp", {}),
      vues: lire("tssr-visited-pages", []).map(function (u) { try { return decodeURI(u); } catch (e) { return u; } }),
      activite: lire("tssr-activite", {}),
      cartes: lire("tssr-cartes", {}),
    };
  }

  /* ------------------------------------------------------------------
   * Cartes de révision (page Révisions > Cartes, cartes.js)
   * La liste des cartes (pour les paquets et le total) est chargée une
   * fois depuis assets/cartes.json ; en attendant, on compte ce qui est
   * déjà enregistré.
   * ------------------------------------------------------------------ */
  var LISTE_CARTES = null, chargementCartes = false;
  function chargerCartes() {
    if (LISTE_CARTES || chargementCartes || !window.fetch) return;
    chargementCartes = true;
    fetch(base() + "assets/cartes.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (l) { if (l) { LISTE_CARTES = l; if (modal && modal.open) rendre(); } })
      .catch(function () { /* hors ligne : on garde les chiffres enregistrés */ });
  }
  function statsCartes(etat, aujourd) {
    var c = (etat && etat.c) || {}, j = (etat && etat.j) || {};
    var d = new Date(), jourNum = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / JOUR);
    var ids = Object.keys(c);
    var st = {
      total: LISTE_CARTES ? LISTE_CARTES.length : (etat && etat.total) || null,
      vues: ids.length, dues: 0, maitrisees: 0, ratees: 0, semaine: 0, jours: j, paquets: [],
    };
    ids.forEach(function (id) {
      var s = c[id];
      if (s[1] <= jourNum) st.dues++;
      if (s[0] >= 4) st.maitrisees++;
      if (s[0] === 0) st.ratees++;
    });
    for (var k = 0; k < 7; k++) st.semaine += j[iso(new Date(aujourd - k * JOUR))] || 0;
    if (LISTE_CARTES) {
      var parPaquet = {};
      LISTE_CARTES.forEach(function (x) {
        var p = parPaquet[x.p] || (parPaquet[x.p] = { nom: x.p, groupe: x.g, page: x.u, total: 0, vues: 0, maitrisees: 0, dues: 0, ratees: 0 });
        p.total++;
        var s = c[x.id];
        if (s) {
          p.vues++;
          if (s[0] >= 4) p.maitrisees++;
          if (s[0] === 0) p.ratees++;
          if (s[1] <= jourNum) p.dues++;
        }
      });
      st.paquets = Object.keys(parPaquet).map(function (k) { return parPaquet[k]; });
    }
    return st;
  }

  /* ------------------------------------------------------------------
   * Calculs : indicateurs, score de préparation, trajectoire
   * ------------------------------------------------------------------ */
  function calculer() {
    var r = reglages(), prog = programme(), a = activites();
    var aujourd = auj(), examen = dateDe(r.examen), debut = dateDe(DEBUT_FORMATION);
    var joursRestants = Math.max(0, Math.round((examen - aujourd) / JOUR));

    // jours actifs : temps mesuré (≥ 5 min) ou une activité ce jour-là
    var actifs = {};
    Object.keys(a.activite).forEach(function (j) { if (a.activite[j] >= 300) actifs[j] = true; });
    a.qcm.forEach(function (t) { actifs[iso(new Date(t.date))] = true; });
    a.quiz.forEach(function (q) { q.essais.forEach(function (e) { actifs[iso(new Date(e.d))] = true; }); });
    Object.keys(a.tp).forEach(function (id) { (a.tp[id] || []).forEach(function (h) { actifs[iso(new Date(h.d))] = true; }); });
    Object.keys((a.cartes && a.cartes.j) || {}).forEach(function (j) { if (a.cartes.j[j] > 0) actifs[j] = true; });   // une séance de cartes

    var serie = 0, d = new Date(aujourd);
    if (!actifs[iso(d)]) d = new Date(d - JOUR);           // la série tient encore si on a étudié hier
    while (actifs[iso(d)]) { serie++; d = new Date(d - JOUR); }
    var actifs28 = 0;
    for (var i = 0; i < 28; i++) if (actifs[iso(new Date(aujourd - i * JOUR))]) actifs28++;
    var joursParSemaine = actifs28 / 4;

    var tempsTotal = Object.keys(a.activite).reduce(function (s, k) { return s + a.activite[k]; }, 0);
    var temps7 = 0;
    for (var k = 0; k < 7; k++) temps7 += a.activite[iso(new Date(aujourd - k * JOUR))] || 0;

    // résultats : 5 derniers QCM et dernier essai de chaque quiz
    var qcmTri = a.qcm.slice().sort(function (x, y) { return x.date < y.date ? -1 : 1; });
    var moyQcm = moyenne(qcmTri.slice(-5).map(function (t) { return t.pct; }));
    var moyQuiz = moyenne(a.quiz.map(function (q) { return pctEssai(q.essais[q.essais.length - 1]); }));
    var resultats = moyQcm != null && moyQuiz != null ? (moyQcm + moyQuiz) / 2 : moyQcm != null ? moyQcm : moyQuiz;

    // TP
    var tpEtat = prog.tps.map(function (t) {
      var h = a.tp[t.id] || [];
      return Object.assign({}, t, { histo: h, dernier: h[0] || null });
    });
    var tpFaits = tpEtat.filter(function (t) { return t.dernier; }).length;
    var tpMaitrises = tpEtat.filter(function (t) { return t.dernier && t.dernier.r === "ok"; }).length;

    // couverture : module ouvert ou quiz du module fait
    var quizParPage = {};
    a.quiz.forEach(function (q) { quizParPage[q.page] = q; });
    var modules = prog.modules.map(function (m) {
      var q = quizParPage[m.page];
      var dernierQuiz = q ? q.essais[q.essais.length - 1] : null;
      return Object.assign({}, m, {
        vu: a.vues.indexOf(m.page) >= 0 || !!q,
        quiz: q || null,
        scoreQuiz: dernierQuiz ? pctEssai(dernierQuiz) : null,
        revuLe: dernierQuiz ? new Date(dernierQuiz.d) : null,
      });
    });
    var travailles = modules.filter(function (m) { return m.vu; }).length;
    var couverture = modules.length ? travailles / modules.length * 100 : 0;
    var attendusModules = modules.filter(function (m) { return m.statut === "termine" || m.statut === "en-cours"; });

    // compétences du QCM (cumul de toutes les tentatives)
    var comps = {};
    a.qcm.forEach(function (t) {
      Object.keys(t.comps || {}).forEach(function (c) {
        comps[c] = comps[c] || { ok: 0, total: 0 };
        comps[c].ok += t.comps[c].ok || 0;
        comps[c].total += t.comps[c].total || 0;
      });
    });

    // score de préparation
    var reg = borne(joursParSemaine / r.joursVises, 0, 1) * 100;
    var tpPct = prog.tps.length ? tpMaitrises / prog.tps.length * 100 : 0;
    var p = r.poids, somme = p.resultats + p.tp + p.couverture + p.regularite || 1;
    var composantes = { resultats: resultats || 0, tp: tpPct, couverture: couverture, regularite: reg };
    var preparation = Math.round((composantes.resultats * p.resultats + tpPct * p.tp + couverture * p.couverture + reg * p.regularite) / somme);

    // trajectoire cible : linéaire de 0 (début de formation) à l'objectif (jour de l'examen)
    function attendu(date) { return borne((date - debut) / (examen - debut), 0, 1) * r.objectif; }
    var attenduAuj = Math.round(attendu(aujourd));

    // historique du score (1 point par jour, mis à jour à chaque visite)
    var hist = lire("tssr-tableau-historique", {});
    hist[iso(aujourd)] = preparation;
    ecrire("tssr-tableau-historique", hist);

    return {
      r: r, prog: prog, a: a, aujourd: aujourd, examen: examen, debut: debut, joursRestants: joursRestants,
      actifs: actifs, serie: serie, joursParSemaine: joursParSemaine, tempsTotal: tempsTotal, temps7: temps7,
      moyQcm: moyQcm, moyQuiz: moyQuiz, tpEtat: tpEtat, tpFaits: tpFaits, tpMaitrises: tpMaitrises,
      modules: modules, travailles: travailles, couverture: couverture, attendusModules: attendusModules,
      comps: comps, composantes: composantes, preparation: preparation, attenduAuj: attenduAuj, attendu: attendu, hist: hist,
      cartes: statsCartes(a.cartes, aujourd),
    };
  }

  /* ------------------------------------------------------------------
   * Points à revoir et recommandations (moteur de règles V1)
   * ------------------------------------------------------------------ */
  function pointsARevoir(c) {
    var r = c.r, liste = [], B = base();
    c.a.quiz.forEach(function (q) {
      var s = pctEssai(q.essais[q.essais.length - 1]);
      if (s < r.seuil) liste.push({ score: s, icone: "🧠", titre: q.titre, raison: "dernier quiz " + s + " %", lien: q.page });
    });
    Object.keys(c.comps).forEach(function (n) {
      var x = c.comps[n];
      if (x.total >= 3) {
        var s = Math.round(x.ok / x.total * 100);
        if (s < r.seuil) liste.push({ score: s, icone: "🎯", titre: "Compétence " + n + " · " + COMPETENCES[n], raison: s + " % au QCM (" + x.total + " questions)", lien: B + "qcm-examen/" });
      }
    });
    c.tpEtat.forEach(function (t) {
      if (t.dernier && t.dernier.r !== "ok") liste.push({ score: t.dernier.r === "echec" ? 20 : 50, icone: "🛠️", titre: "TP · " + t.titre, raison: t.dernier.r === "echec" ? "pas réussi" : "réussi avec le corrigé", lien: t.page });
    });
    var limite = new Date(c.aujourd - 30 * JOUR);
    c.modules.forEach(function (m) {
      if (m.revuLe && m.revuLe < limite && (m.scoreQuiz == null || m.scoreQuiz >= r.seuil)) {
        var j = Math.round((c.aujourd - m.revuLe) / JOUR);
        liste.push({ score: 75, icone: "⏳", titre: nomCours(m.cours) + " · " + m.titre, raison: "pas révisé depuis " + j + " jours", lien: m.page });
      }
    });
    (c.cartes.paquets || []).forEach(function (p) {
      if (p.ratees >= 3) liste.push({ score: 40, icone: "🃏", titre: "Cartes · " + p.nom, raison: p.ratees + " carte" + (p.ratees > 1 ? "s" : "") + " ratée" + (p.ratees > 1 ? "s" : "") + " à la dernière révision", lien: B + "revisions/cartes/?paquet=" + encodeURIComponent(p.nom) });
    });
    return liste.sort(function (x, y) { return x.score - y.score; });
  }

  /* ------------------------------------------------------------------
   * Priorités pour l'examen : les notions les plus évaluées, rangées par
   * compétence du REAC TSSR 2026 (même correspondance que la page Référentiel).
   * cibles : [dossier du cours, [préfixes de modules] ou null = tout le cours]
   * ------------------------------------------------------------------ */
  var PRIORITES = [
    { id: "depannage", ccp: 1, comp: 3, titre: "Méthode de dépannage et outils de diagnostic", cibles: [["cours-01-bases-des-reseaux", ["module-5"]], ["cours-02-systeme-client-microsoft", ["module-9", "module-10"]]] },
    { id: "itil-glpi", ccp: 1, comp: 3, titre: "ITIL et traitement des tickets avec GLPI", cibles: [["cours-06-sensibilisation-itil-et-gestion-de-parc", ["module-1", "module-5", "module-9"]]] },
    { id: "deploiement", ccp: 1, comp: 2, titre: "Installer et déployer des postes (images, sysprep, PXE)", cibles: [["cours-02-systeme-client-microsoft", ["module-2", "module-12"]]] },
    { id: "ia", ccp: 1, comp: 1, titre: "IA : usages et encadrement", pages: ["revisions/fiche-ia/"] },
    { id: "ipv4", ccp: 2, comp: 4, titre: "Adressage IPv4, sous-réseaux et communication", cibles: [["cours-01-bases-des-reseaux", ["module-3", "module-4"]]] },
    { id: "vlan-routage", ccp: 2, comp: 4, titre: "Commutation, VLAN et routage", cibles: [["cours-07-les-infrastructures-reseau", ["module-2", "module-3"]]] },
    { id: "acl-nat", ccp: 2, comp: 4, titre: "Listes de contrôle d'accès et NAT", cibles: [["cours-07-les-infrastructures-reseau", ["module-5", "module-6"]]] },
    { id: "ad-gpo", ccp: 2, comp: 5, titre: "Active Directory et stratégies de groupe", cibles: [["cours-08-les-services-reseau-en-environnement-microsoft", ["module-2", "module-3"]]] },
    { id: "dhcp-dns", ccp: 2, comp: 5, titre: "Services DHCP et DNS", cibles: [["cours-08-les-services-reseau-en-environnement-microsoft", ["module-5", "module-6"]]] },
    { id: "linux-admin", ccp: 2, comp: 5, titre: "Linux : comptes, droits, maintenance", cibles: [["cours-04-administration-d-une-distribution-gnu-linux", ["module-10", "module-11", "module-12"]]] },
    { id: "vsphere", ccp: 2, comp: 6, titre: "Virtualisation vSphere (réseau, stockage)", cibles: [["cours-13-virtualisation-de-serveurs", ["module-3", "module-4", "module-5"]]] },
    { id: "ntfs", ccp: 2, comp: 7, titre: "Droits NTFS et partages", cibles: [["cours-02-systeme-client-microsoft", ["module-6", "module-8"]]] },
    { id: "securite", ccp: 2, comp: 7, titre: "Sécurité : pare-feu, VPN, certificats", cibles: [["cours-16-reseau-et-securite", ["module-1", "module-2", "module-3", "module-4", "module-5"]]] },
    { id: "bash", ccp: 3, comp: 8, titre: "Scripts Bash", cibles: [["cours-10-initiation-au-scripting-bash", null]] },
    { id: "powershell", ccp: 3, comp: 8, titre: "Scripts PowerShell", cibles: [["cours-11-initiation-a-powershell", null]] },
    { id: "sauvegarde", ccp: 3, comp: 9, titre: "Sauvegarde, restauration et reprise", cibles: [["cours-15-sauvegarde-et-restauration", null]] },
    { id: "supervision", ccp: 3, comp: 10, titre: "Supervision, journaux et mises à jour", cibles: [["cours-16-reseau-et-securite", ["module-6"]], ["cours-04-administration-d-une-distribution-gnu-linux", ["module-12"]]] },
  ];

  function prioritesExamen(c) {
    var B = base();
    var quizParPage = {};
    c.a.quiz.forEach(function (q) { quizParPage[q.page] = q; });
    var liste = PRIORITES.map(function (pr) {
      // éléments concernés : modules du menu, ou pages précises (fiche IA)
      var elements = [];
      (pr.cibles || []).forEach(function (cb) {
        c.modules.forEach(function (m) {
          var nomModule = m.page.split("/").filter(Boolean).pop();
          if (m.cours === cb[0] && (!cb[1] || cb[1].some(function (pre) { return nomModule === pre || nomModule.indexOf(pre + "-") === 0; }))) elements.push(m);
        });
      });
      (pr.pages || []).forEach(function (chemin) {
        var abs = new URL(B + chemin, location.href).pathname;
        var q = quizParPage[abs];
        elements.push({ page: abs, titre: chemin, vu: c.a.vues.indexOf(abs) >= 0 || !!q, scoreQuiz: q ? pctEssai(q.essais[q.essais.length - 1]) : null, statut: null });
      });
      var dispo = elements.filter(function (m) { return m.statut !== "verrouille"; });
      // progression d'un élément : 40 % s'il est ouvert, + 60 % selon le score de quiz (80 % = maximum)
      var prog = dispo.length ? Math.round(moyenne(dispo.map(function (m) {
        return (m.vu ? 40 : 0) + (m.scoreQuiz != null ? Math.min(1, m.scoreQuiz / 80) * 60 : 0);
      }))) : 0;
      var vus = dispo.filter(function (m) { return m.vu; }).length;
      var scores = dispo.filter(function (m) { return m.scoreQuiz != null; }).map(function (m) { return m.scoreQuiz; });
      var cible = dispo.filter(function (m) { return !m.vu; })[0] ||
        dispo.slice().sort(function (x, y) { return (x.scoreQuiz == null ? -1 : x.scoreQuiz) - (y.scoreQuiz == null ? -1 : y.scoreQuiz); })[0];
      var aVenir = !dispo.length;
      return {
        id: "exam:" + pr.id,
        icone: aVenir ? "🔒" : prog >= 80 ? "🟢" : prog >= 40 ? "🟠" : "🔴",
        badge: "CCP " + pr.ccp + " · C" + pr.comp,
        texte: pr.titre + " ",
        lien: cible ? cible.page : null,
        progression: aVenir ? null : prog,
        detail: aVenir ? "" : vus + "/" + dispo.length + " ouvert" + (vus > 1 ? "s" : "") + (scores.length ? " · quiz " + Math.round(moyenne(scores)) + " %" : " · pas encore de quiz"),
        aVenir: aVenir,
      };
    });
    // les moins avancées d'abord, les cours à venir à la fin
    return liste.sort(function (x, y) {
      if (x.aVenir !== y.aVenir) return x.aVenir ? 1 : -1;
      return (x.progression || 0) - (y.progression || 0);
    });
  }

  function recommandations(c, points) {
    var reco = [], r = c.r, B = base();
    // 1. TP des cours passés jamais refaits ou à reprendre
    var tpAFaire = c.tpEtat.filter(function (t) { return !t.dernier; });
    if (tpAFaire.length) reco.push({ id: "tp:" + tpAFaire[0].id, icone: "🛠️", texte: "Refais en VM le TP « " + tpAFaire[0].titre + " » : " + c.tpMaitrises + " TP maîtrisé" + (c.tpMaitrises > 1 ? "s" : "") + " sur " + c.prog.tps.length + ".", lien: tpAFaire[0].page });
    // 2. le point le plus faible
    if (points.length) reco.push({ id: "point:" + points[0].titre, icone: points[0].icone, texte: "Priorité : « " + points[0].titre + " » (" + points[0].raison + "). Relis la fiche du cours avant de le refaire.", lien: points[0].lien });
    // 3. modules des cours passés jamais ouverts
    var oublies = c.attendusModules.filter(function (m) { return !m.vu; });
    if (oublies.length) reco.push({ id: "module:" + oublies[0].page, icone: "📖", texte: oublies.length + " module" + (oublies.length > 1 ? "s" : "") + " des cours déjà vus jamais ouvert" + (oublies.length > 1 ? "s" : "") + " ici, dont « " + oublies[0].titre + " ».", lien: oublies[0].page });
    // 4. projection de couverture avant l'examen
    var semainesRestantes = Math.max(1, c.joursRestants / 7);
    var restants = c.modules.length - c.travailles;
    var rythme = 0;   // modules travaillés sur les 4 dernières semaines (via les quiz)
    var il28 = new Date(c.aujourd - 28 * JOUR);
    c.modules.forEach(function (m) { if (m.revuLe && m.revuLe >= il28) rythme++; });
    var projection = Math.min(100, Math.round((c.travailles + rythme / 4 * semainesRestantes) / (c.modules.length || 1) * 100));
    // repère : environ 1 h 30 de révision par module (cours relu + quiz + fiche)
    var parSemaine = Math.ceil(restants / semainesRestantes);
    var heuresNecessaires = Math.ceil(parSemaine * 1.5);
    if (restants > 0 && projection < 100) {
      reco.push({ id: "rythme", icone: "📈", texte: "À ce rythme (" + rythme + " module" + (rythme > 1 ? "s" : "") + " révisé" + (rythme > 1 ? "s" : "") + " en 4 semaines), tu couvriras environ " + projection +
        " % du programme avant le " + fmtDate(c.examen) + ". Pour tout couvrir, vise " + parSemaine + " module" + (parSemaine > 1 ? "s" : "") + " par semaine, soit environ " + heuresNecessaires + " h" +
        (heuresNecessaires > r.heures ? " (tu en prévois " + r.heures + " : augmente un peu ou concentre-toi sur les points faibles)." : " : c'est faisable avec tes " + r.heures + " h prévues."), lien: null });
    }
    // 5. régularité
    if (c.joursParSemaine < r.joursVises) reco.push({ id: "regularite", icone: "📅", texte: "Régularité : " + c.joursParSemaine.toFixed(1).replace(".", ",") + " jour(s) d'étude par semaine sur le dernier mois. Vise " + r.joursVises + " jours, même 30 minutes.", lien: null });
    // 6. examen blanc récent ?
    var dernierQcm = c.a.qcm.map(function (t) { return t.date; }).sort().pop();
    if (!dernierQcm || (c.aujourd - new Date(dernierQcm)) / JOUR > 14) reco.push({ id: "examen-blanc", icone: "🎯", texte: dernierQcm ? "Pas d'examen blanc depuis plus de 2 semaines : passe une épreuve CCP chronométrée." : "Passe un premier examen blanc pour mesurer ton niveau par compétence.", lien: B + "qcm-examen/" });
    // 7. cartes de révision : celles du jour, ou les découvrir
    var K = c.cartes;
    if (K.dues > 0) reco.splice(1, 0, { id: "cartes-jour", icone: "🃏", texte: K.dues + " carte" + (K.dues > 1 ? "s" : "") + " de révision à revoir aujourd'hui (environ " + Math.max(2, Math.ceil(K.dues / 4)) + " min) : c'est le meilleur moment pour les fixer dans ta mémoire.", lien: B + "revisions/cartes/" });
    else if (!K.vues) reco.push({ id: "cartes-decouvrir", icone: "🃏", texte: "Essaie les cartes de révision : 10 minutes par jour, et le site te repropose chaque notion juste avant que tu l'oublies.", lien: B + "revisions/cartes/" });
    // compléments pour en avoir au moins 3
    if (reco.length < 3) reco.push({ id: "quiz-cours", icone: "🧠", texte: "Fais le quiz du cours en niveau Intermédiaire pour le cours en cours.", lien: B + "cours/" });
    if (reco.length < 3) reco.push({ id: "fiche", icone: "📝", texte: "Relis la fiche de révision d'un cours terminé (révision espacée J+7 / J+30).", lien: B + "revisions/" });
    return reco.slice(0, 6);
  }

  function planning(c, points) {
    var B = base(), semaines = [];
    var tpAFaire = c.tpEtat.filter(function (t) { return !t.dernier || t.dernier.r !== "ok"; });
    var faibles = points.slice(0, 4);
    for (var i = 0; i < 4; i++) {
      var debut = new Date(c.aujourd.getTime() + i * 7 * JOUR);
      if (debut > c.examen) break;
      var taches = [];
      if (faibles[i]) taches.push({ t: faibles[i].icone + " " + faibles[i].titre, l: faibles[i].lien });
      if (tpAFaire[i]) taches.push({ t: "🛠️ Refaire le TP « " + tpAFaire[i].titre + " »", l: tpAFaire[i].page });
      taches.push(i % 2 ? { t: "🎯 Examen blanc CCP (QCM examen)", l: B + "qcm-examen/" } : { t: "🧠 Quiz du cours en cours (niveau Intermédiaire)", l: B + "cours/" });
      semaines.push({ debut: debut, taches: taches });
    }
    return semaines;
  }

  /* ------------------------------------------------------------------
   * Graphiques SVG (accessibles : titre, survol, focus clavier, tableau)
   * ------------------------------------------------------------------ */
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) { var n = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); return n; }

  function infobulle(carte) {
    var tip = el("div", "tdb-tip");
    tip.setAttribute("role", "status");
    carte.appendChild(tip);
    return {
      montrer: function (txt, x, y) {
        tip.textContent = txt;
        tip.classList.add("is-visible");
        var w = carte.clientWidth;
        tip.style.left = Math.min(Math.max(x, 60), w - 60) + "px";
        tip.style.top = y + "px";
      },
      cacher: function () { tip.classList.remove("is-visible"); },
    };
  }

  function survolable(noeud, txt, tip, carte) {
    noeud.setAttribute("tabindex", "0");
    noeud.setAttribute("aria-label", txt);
    function montrer() {
      var r = noeud.getBoundingClientRect(), rc = carte.getBoundingClientRect();
      tip.montrer(txt, r.left - rc.left + r.width / 2, r.top - rc.top);
    }
    noeud.addEventListener("mouseenter", montrer);
    noeud.addEventListener("focus", montrer);
    noeud.addEventListener("mouseleave", tip.cacher);
    noeud.addEventListener("blur", tip.cacher);
  }

  // calendrier d'activité : 26 semaines, une case par jour
  function calendrier(carte, c) {
    var semaines = 26, case_ = 13, pas = 15, gauche = 26, haut = 16;
    var W = gauche + semaines * pas + 4, H = haut + 7 * pas + 4;
    var svg = svgEl("svg", { viewBox: "0 0 " + W + " " + H, class: "tdb-svg tdb-calendrier", role: "img", "aria-label": "Calendrier d'activité des 26 dernières semaines" });
    var fin = new Date(c.aujourd);
    var lundi = new Date(fin - ((fin.getDay() + 6) % 7) * JOUR);
    var depart = new Date(lundi - (semaines - 1) * 7 * JOUR);
    ["L", "", "M", "", "V", "", "D"].forEach(function (j, i) {
      if (!j) return;
      var t = svgEl("text", { x: 0, y: haut + i * pas + 10, class: "tdb-graduation" });
      t.textContent = j;
      svg.appendChild(t);
    });
    var tip = infobulle(carte), moisPrec = -1;
    for (var s = 0; s < semaines; s++) {
      for (var j = 0; j < 7; j++) {
        var d = new Date(depart.getTime() + (s * 7 + j) * JOUR);
        if (d > fin) continue;
        if (j === 0 && d.getMonth() !== moisPrec) {
          moisPrec = d.getMonth();
          var m = svgEl("text", { x: gauche + s * pas, y: 10, class: "tdb-graduation" });
          m.textContent = d.toLocaleDateString("fr-FR", { month: "short" });
          svg.appendChild(m);
        }
        var sec = c.a.activite[iso(d)] || 0, actif = !!c.actifs[iso(d)];
        var niveau = sec >= 3600 ? 4 : sec >= 1800 ? 3 : sec >= 900 ? 2 : sec > 0 || actif ? 1 : 0;
        var rect = svgEl("rect", { x: gauche + s * pas, y: haut + j * pas, width: case_, height: case_, rx: 3, class: "tdb-jour n" + niveau, style: "--d:" + (s * 18 + j * 6) + "ms" });   // vague d'apparition
        survolable(rect, fmtDate(d) + " · " + (sec ? fmtDuree(sec) + " d'étude" : actif ? "activité enregistrée" : "aucune activité"), tip, carte);
        svg.appendChild(rect);
      }
    }
    return svg;
  }

  function tableau(entetes, lignes) {
    var det = el("details", "tdb-donnees");
    det.appendChild(el("summary", null, "Voir les données"));
    var t = el("table");
    var tr = el("tr");
    entetes.forEach(function (h) { tr.appendChild(el("th", null, h)); });
    var th = el("thead"); th.appendChild(tr); t.appendChild(th);
    var tb = el("tbody");
    lignes.forEach(function (l) { var r = el("tr"); l.forEach(function (v) { r.appendChild(el("td", null, v)); }); tb.appendChild(r); });
    t.appendChild(tb);
    det.appendChild(t);
    return det;
  }

  function carte(titre, sous) {
    var c = el("section", "tdb-carte");
    c.appendChild(el("h3", null, titre));
    if (sous) c.appendChild(el("p", "tdb-sous", sous));
    return c;
  }

  function vide(texte) { return el("p", "tdb-vide", texte); }

  // « 📌 Mes post-its » : tous les post-its collés, avec ✕ et « Tout supprimer »
  function blocPostits() {
    var P = window.TSSRPostit;
    var liste = P ? P.liste() : lire("tssr-postits", []);
    var c = carte("📌 Mes post-its", "Les endroits où tu as collé un post-it pour reprendre plus tard. ✕ pour en supprimer un.");
    if (!liste.length) { c.appendChild(vide("Aucun post-it. Sur une page de cours, le bouton 📝 en bas à droite en colle un.")); return c; }
    var ul = el("ul", "tdb-postits");
    liste.forEach(function (p) {
      var li = el("li", "tdb-postit is-" + (p.couleur || "jaune"));
      var a = el("a", null, p.titre || p.url);
      a.href = P ? P.lien(p) : p.url;
      li.appendChild(a);
      var detail = (p.note ? "« " + p.note + " »" : p.section || "") + (p.date ? (p.note || p.section ? " · " : "") + "collé le " + (P && P.date ? P.date(p.date) : fmtDate(new Date(p.date))) : "");
      if (detail) li.appendChild(el("span", "tdb-postit-detail", detail));
      var x = el("button", "tdb-postit-suppr", "✕");
      x.type = "button";
      x.title = "Supprimer ce post-it";
      x.setAttribute("aria-label", "Supprimer le post-it de « " + (p.titre || p.url) + " »");
      x.addEventListener("click", function () {
        if (P && P.supprimer) P.supprimer(p.url);
        else localStorage.setItem("tssr-postits", JSON.stringify(liste.filter(function (q) { return q.url !== p.url; })));
        rendre();
      });
      li.appendChild(x);
      ul.appendChild(li);
    });
    c.appendChild(ul);
    if (liste.length > 1) {
      var tout = el("button", "md-button tdb-postits-tout", "🗑️ Tout supprimer (" + liste.length + ")");
      tout.type = "button";
      tout.addEventListener("click", function () {
        if (!confirm("Supprimer tes " + liste.length + " post-its ?")) return;
        if (P && P.toutSupprimer) P.toutSupprimer(); else localStorage.setItem("tssr-postits", "[]");
        rendre();
      });
      c.appendChild(tout);
    }
    return c;
  }

  /* ------------------------------------------------------------------
   * Rendu de la page
   * ------------------------------------------------------------------ */
  var periode = "4";        // en semaines : "4", "12" ou "tout"

  function rendre() {
    chargerCartes();
    var c = calculer(), r = c.r, B = base();
    var points = pointsARevoir(c), reco = recommandations(c, points);
    racine.innerHTML = "";
    racine.classList.add("tdb");

    var entete = el("p", "tdb-intro");
    entete.textContent = (c.a.profil ? "Profil « " + (c.a.profil.nom || "sans nom") + " »" : "Aucun profil QCM : les quiz sont comptés pour ce navigateur") +
      " · calculé à partir de tes QCM, quiz, TP et de ton temps d'étude" + (window.TSSRCompte && window.TSSRCompte.connecte() ? ", synchronisé avec ton compte." : ", enregistrés dans ce navigateur.");
    racine.appendChild(entete);

    /* --- 1. indicateurs clés --- */
    var kpi = el("div", "tdb-kpi");
    function tuile(titre, valeur, detail, extra) {
      var t = el("div", "tdb-tuile");
      t.appendChild(el("span", "tdb-tuile-titre", titre));
      t.appendChild(el("strong", "tdb-tuile-valeur", valeur));
      if (detail) t.appendChild(el("span", "tdb-tuile-detail", detail));
      if (extra) t.appendChild(extra);
      t.style.setProperty("--i", kpi.children.length);   // apparition en cascade
      kpi.appendChild(t);
    }
    // jauge de préparation : barre + repère de la progression attendue aujourd'hui
    var jauge = el("div", "tdb-jauge");
    jauge.setAttribute("role", "meter");
    jauge.setAttribute("aria-valuemin", "0"); jauge.setAttribute("aria-valuemax", "100"); jauge.setAttribute("aria-valuenow", String(c.preparation));
    jauge.setAttribute("aria-label", "Préparation " + c.preparation + " %, attendu aujourd'hui " + c.attenduAuj + " %");
    var rempli = el("span", "tdb-jauge-rempli"); rempli.style.width = c.preparation + "%"; jauge.appendChild(rempli);
    var repere = el("span", "tdb-jauge-repere"); repere.style.left = c.attenduAuj + "%"; repere.title = "Attendu aujourd'hui : " + c.attenduAuj + " %"; jauge.appendChild(repere);
    var ecart = c.preparation - c.attenduAuj;
    tuile("Préparation à l'examen", c.preparation + " %",
      (ecart >= 0 ? "✅ En avance de " + ecart + " pts" : "⚠️ " + (-ecart) + " pts sous la trajectoire") + " (attendu " + c.attenduAuj + " %)", jauge);
    tuile("Examen", "J-" + c.joursRestants, fmtDate(c.examen) + " · " + Math.ceil(c.joursRestants / 7) + " semaines");
    tuile("QCM examen", c.moyQcm == null ? "-" : Math.round(c.moyQcm) + " %", c.a.qcm.length + " épreuve" + (c.a.qcm.length > 1 ? "s" : "") + " · moyenne des 5 dernières");
    tuile("Quiz", c.moyQuiz == null ? "-" : Math.round(c.moyQuiz) + " %", c.a.quiz.length + " quiz fait" + (c.a.quiz.length > 1 ? "s" : "") + " (modules, fiches, cours)");
    tuile("TP maîtrisés", c.tpMaitrises + " / " + c.prog.tps.length, c.tpFaits + " refait" + (c.tpFaits > 1 ? "s" : "") + " au moins une fois");
    tuile("Cartes maîtrisées", c.cartes.maitrisees + (c.cartes.total ? " / " + c.cartes.total : ""),
      c.cartes.dues + " à revoir aujourd'hui · " + c.cartes.semaine + " révisée" + (c.cartes.semaine > 1 ? "s" : "") + " en 7 jours");
    tuile("Couverture", Math.round(c.couverture) + " %", c.travailles + " module" + (c.travailles > 1 ? "s" : "") + " sur " + c.modules.length + " ouvert" + (c.travailles > 1 ? "s" : "") + " ou testé" + (c.travailles > 1 ? "s" : ""));
    tuile("Temps d'étude", fmtDuree(c.tempsTotal), fmtDuree(c.temps7) + " ces 7 derniers jours");
    tuile("Régularité", c.serie + " j", "jours d'affilée · " + c.joursParSemaine.toFixed(1).replace(".", ",") + " j/semaine (objectif " + r.joursVises + ")");
    racine.appendChild(kpi);

    var compo = el("p", "tdb-meta");
    compo.textContent = "Score de préparation = " + r.poids.resultats + " % résultats (" + Math.round(c.composantes.resultats) + ") + " + r.poids.tp + " % TP maîtrisés (" + Math.round(c.composantes.tp) + ") + " +
      r.poids.couverture + " % couverture (" + Math.round(c.composantes.couverture) + ") + " + r.poids.regularite + " % régularité (" + Math.round(c.composantes.regularite) + "). Pondérations réglables en bas de page.";
    racine.appendChild(compo);

    /* --- 1 bis. mon plan pour être prêt (fiche conseil + simulateur) --- */
    racine.appendChild(blocPlan(c));

    /* --- 2. recommandations --- */
    racine.appendChild(blocRecommandations(prioritesExamen(c), {
      examen: true,
      titre: "🎓 Priorités pour l'examen",
      sous: "Les notions qui comptent le plus aux épreuves, rangées par compétence du référentiel. Le taux combine modules ouverts et scores de quiz. Coche quand tu te sens prêt.",
    }));
    racine.appendChild(blocRecommandations(reco));

    /* --- 3. filtres + scores semaine par semaine --- */
    var filtres = el("div", "tdb-filtres");
    filtres.appendChild(el("span", null, "Période :"));
    [["4", "4 semaines"], ["12", "12 semaines"], ["tout", "Tout"]].forEach(function (f) {
      var b = el("button", "tdb-filtre", f[1]);
      b.type = "button";
      b.setAttribute("aria-pressed", String(periode === f[0]));
      b.addEventListener("click", function () { periode = f[0]; rendre(); });
      filtres.appendChild(b);
    });
    racine.appendChild(filtres);
    racine.appendChild(blocSemaines(c));

    /* --- 3 bis. où j'en suis (préparation, attendu, plan, objectif) --- */
    racine.appendChild(blocOuJenSuis(c));

    /* --- 4. compétences et cours --- */
    racine.appendChild(blocCompetences(c));
    racine.appendChild(blocCours(c));

    /* --- 5. calendrier d'activité --- */
    var cCal = carte("🗓️ Mon activité", "Temps d'étude mesuré par jour (page ouverte et active). " + c.serie + " jour" + (c.serie > 1 ? "s" : "") + " d'affilée en ce moment.");
    cCal.appendChild(calendrier(cCal, c));
    var legC = el("p", "tdb-legende tdb-echelle");
    legC.innerHTML = 'Moins <span class="tdb-jour-leg n0"></span><span class="tdb-jour-leg n1"></span><span class="tdb-jour-leg n2"></span><span class="tdb-jour-leg n3"></span><span class="tdb-jour-leg n4"></span> Plus (0 · &lt;15 min · 15-30 min · 30-60 min · 1 h et +)';
    cCal.appendChild(legC);
    var jours = Object.keys(c.a.activite).sort().reverse().slice(0, 60);
    cCal.appendChild(tableau(["Jour", "Temps d'étude"], jours.map(function (j) { return [fmtDate(dateDe(j)), fmtDuree(c.a.activite[j])]; })));
    racine.appendChild(cCal);

    /* --- 6. points à revoir --- */
    var cPts = carte("🔁 Points à revoir", "Du plus urgent au moins urgent : scores sous " + r.seuil + " %, TP à reprendre, modules non révisés depuis 30 jours.");
    if (!points.length) cPts.appendChild(vide(c.a.qcm.length || c.a.quiz.length ? "Rien sous le seuil pour l'instant 👌" : "Fais quelques quiz ou un QCM pour repérer tes points faibles."));
    else {
      var ol = el("ol", "tdb-points");
      points.slice(0, 12).forEach(function (p) {
        var li = el("li");
        li.appendChild(el("span", "tdb-reco-icone", p.icone));
        var a = el("a", null, p.titre); a.href = p.lien;
        li.appendChild(a);
        li.appendChild(el("span", "tdb-point-raison", " · " + p.raison));
        ol.appendChild(li);
      });
      cPts.appendChild(ol);
    }
    racine.appendChild(cPts);

    /* --- 6 ter. mes post-its (postit.js) : liste complète, suppression --- */
    racine.appendChild(blocPostits());

    /* --- 6 bis. cartes de révision --- */
    racine.appendChild(blocCartes(c));

    /* --- 7. planning suggéré --- */
    var cPlan = carte("📅 Planning suggéré (4 prochaines semaines)", "Avec " + r.heures + " h par semaine. Le planning détaillé jour par jour est dans la page Méthodologie.");
    var grillePlan = el("div", "tdb-planning");
    planning(c, points).forEach(function (s, i) {
      var col = el("div", "tdb-semaine");
      col.appendChild(el("strong", null, "Semaine " + (i + 1) + " · " + fmtCourt(s.debut)));
      var u = el("ul");
      s.taches.forEach(function (t) { var li = el("li"); var a = el("a", null, t.t); a.href = t.l; li.appendChild(a); u.appendChild(li); });
      col.appendChild(u);
      grillePlan.appendChild(col);
    });
    cPlan.appendChild(grillePlan);
    racine.appendChild(cPlan);

    /* --- 8. réglages et données --- */
    racine.appendChild(blocReglages(r));
    racine.appendChild(blocDonnees());
    animerNombres(racine);
  }

  function blocCartes(c) {
    var K = c.cartes, B = base();
    var cK = carte("🃏 Mes cartes de révision", "Révision espacée : une carte maîtrisée est sue plusieurs fois de suite (elle revient dans 30 jours ou plus). " +
      K.vues + " carte" + (K.vues > 1 ? "s" : "") + " déjà vue" + (K.vues > 1 ? "s" : "") + (K.total ? " sur " + K.total : "") + ", " + K.semaine + " révisée" + (K.semaine > 1 ? "s" : "") + " ces 7 derniers jours.");
    var lien = el("p");
    var a = el("a", "md-button md-button--primary", K.dues ? "▶ Réviser mes " + K.dues + " carte" + (K.dues > 1 ? "s" : "") + " du jour" : "🃏 Ouvrir les cartes");
    a.href = B + "revisions/cartes/";
    lien.appendChild(a);
    cK.appendChild(lien);
    if (!K.paquets.length) {
      cK.appendChild(vide(K.vues ? "Chargement du détail par paquet…" : "Aucune carte révisée pour l'instant : commence par un paquet du cours en cours."));
      chargerCartes();
      return cK;
    }
    var commences = K.paquets.filter(function (p) { return p.vues; })
      .sort(function (x, y) { return y.dues - x.dues || y.ratees - x.ratees || x.maitrisees / x.total - y.maitrisees / y.total; });
    if (!commences.length) { cK.appendChild(vide("Aucun paquet commencé : choisis-en un sur la page des cartes.")); return cK; }
    var ul = el("ul", "tdb-points");
    commences.slice(0, 10).forEach(function (p) {
      var li = el("li");
      var pct = Math.round(p.maitrisees * 100 / p.total);
      li.appendChild(el("span", "tdb-reco-icone", pct >= 80 ? "🏆" : p.dues ? "📅" : "🃏"));
      var x = el("a", null, p.nom); x.href = B + "revisions/cartes/?paquet=" + encodeURIComponent(p.nom);
      li.appendChild(x);
      li.appendChild(el("span", "tdb-point-raison", " · " + pct + " % maîtrisées · " + p.vues + "/" + p.total + " vues" +
        (p.dues ? " · " + p.dues + " à revoir" : "") + (p.ratees ? " · " + p.ratees + " ratée" + (p.ratees > 1 ? "s" : "") : "")));
      ul.appendChild(li);
    });
    cK.appendChild(ul);
    cK.appendChild(tableau(["Paquet", "Thème", "Vues", "Maîtrisées", "À revoir", "Ratées"],
      K.paquets.map(function (p) { return [p.nom, p.groupe, p.vues + " / " + p.total, String(p.maitrisees), String(p.dues), String(p.ratees)]; })));
    return cK;
  }

  /* ------------------------------------------------------------------
   * Mon plan pour être prêt : simulateur « si chaque semaine je fais…,
   * je serai prêt à N % le jour de l'examen ».
   * Le plan (modules, TP, QCM, score visé, jours) est gardé dans
   * tssr-tableau-reglages.plan (synchronisé avec le compte).
   * ------------------------------------------------------------------ */
  var COUT = { module: 1.5, tp: 1.5, qcm: 0.75 };   // heures estimées par module révisé, TP refait, QCM passé

  // rythme réel des 4 dernières semaines
  function rythmeActuel(c) {
    var il28 = new Date(c.aujourd - 28 * JOUR);
    var modules = c.modules.filter(function (m) { return m.revuLe && m.revuLe >= il28; }).length;
    var tp = c.tpEtat.filter(function (t) { return t.histo.some(function (h) { return h.r === "ok" && new Date(h.d) >= il28; }); }).length;
    var qcm = c.a.qcm.filter(function (t) { return new Date(t.date) >= il28; });
    var demi = function (x) { return Math.round(x * 2) / 2; };   // même pas que les curseurs
    return {
      modules: demi(modules / 4),
      tp: demi(tp / 4),
      qcm: demi(qcm.length / 4),
      score: c.moyQcm != null ? Math.min(100, Math.max(50, Math.round(c.moyQcm / 5) * 5)) : 70,
      jours: Math.max(1, Math.round(c.joursParSemaine)),
    };
  }

  // préparation projetée à une date donnée, si l'on suit le plan chaque semaine d'ici là
  function projeter(c, plan, date) {
    var r = c.r, p = r.poids, somme = p.resultats + p.tp + p.couverture + p.regularite || 1;
    var W = Math.max(0, (date - c.aujourd) / (7 * JOUR));
    var nbModules = c.modules.length || 1, nbTp = c.prog.tps.length || 1;
    var couv = Math.min(100, (c.travailles + plan.modules * W) / nbModules * 100);
    var tp = Math.min(100, (c.tpMaitrises + plan.tp * W) / nbTp * 100);
    // résultats : on se rapproche du score visé à mesure qu'on s'entraîne
    var R0 = c.composantes.resultats || 0;
    // progression vers le score visé : rapide au début, puis de plus en plus lente (0,5 QCM/sem ≈ moitié du chemin, 2/sem ≈ 94 %)
    var f = 1 - Math.exp(-plan.qcm * W / 20);
    // le score visé est un minimum : s'entraîner ne fait jamais baisser un niveau déjà plus haut
    var cibleScore = Math.max(plan.score, R0);
    var res = R0 + (cibleScore - R0) * f;
    var reg = Math.min(100, plan.jours / r.joursVises * 100);
    var comp = { resultats: res, tp: tp, couverture: couv, regularite: reg };
    return {
      preparation: Math.round((res * p.resultats + tp * p.tp + couv * p.couverture + reg * p.regularite) / somme),
      composantes: comp,
    };
  }

  // plan recommandé : tout couvrir avant l'examen, en restant raisonnable
  function planRecommande(c) {
    var W = Math.max(1, c.joursRestants / 7);
    var plan = {
      modules: Math.max(1, Math.ceil((c.modules.length - c.travailles) / W)),
      tp: Math.min(3, Math.max(1, Math.ceil((c.prog.tps.length - c.tpMaitrises) / W))),
      qcm: 2,
      score: Math.max(75, c.r.objectif - 5),
      jours: Math.max(c.r.joursVises, 4),
    };
    // si l'objectif n'est pas atteint, on renforce un peu le plan
    for (var i = 0; i < 6 && projeter(c, plan, c.examen).preparation < c.r.objectif; i++) {
      if (plan.score < 90) plan.score += 5;
      else if (plan.tp < 3) plan.tp++;
      else plan.modules++;
    }
    return plan;
  }

  function heuresPlan(plan) { return plan.modules * COUT.module + plan.tp * COUT.tp + plan.qcm * COUT.qcm; }
  function fmtNb(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }

  function blocPlan(c) {
    var r = c.r;
    var actuel = rythmeActuel(c), reco = planRecommande(c);
    var plan = Object.assign({}, reco, r.plan || {});
    var projActuel = projeter(c, actuel, c.examen).preparation;
    var cPlan = carte("🧭 Mon plan pour être prêt", "Ta fiche conseil : règle ce que tu fais chaque semaine, le tableau calcule ton niveau de préparation le jour de l'examen (" + fmtDate(c.examen) + ", objectif " + r.objectif + " %).");
    cPlan.classList.add("tdb-carte-plan");

    // 1. comparaison rythme actuel / plan
    var bandeau = el("div", "tdb-plan-bandeau");
    bandeau.innerHTML =
      '<div class="tdb-plan-cas"><span>À ton rythme actuel</span><strong></strong><small></small></div>' +
      '<div class="tdb-plan-fleche" aria-hidden="true">→</div>' +
      '<div class="tdb-plan-cas is-plan"><span>Avec ce plan</span><strong></strong><small></small></div>';
    var cas = bandeau.querySelectorAll(".tdb-plan-cas");
    cas[0].querySelector("strong").textContent = projActuel + " %";
    cas[0].querySelector("small").textContent = fmtNb(actuel.modules) + " module(s) · " + fmtNb(actuel.tp) + " TP · " + fmtNb(actuel.qcm) + " QCM par semaine (4 dernières semaines)";
    cPlan.appendChild(bandeau);

    // 2. curseurs
    var curseurs = el("div", "tdb-plan-curseurs");
    var DEF = [
      ["modules", "📖 Modules révisés / semaine", 0, 10, 0.5, ""],
      ["tp", "🛠️ TP refaits sans aide / semaine", 0, 5, 0.5, ""],
      ["qcm", "🎯 QCM ou quiz / semaine", 0, 7, 0.5, ""],
      ["score", "📊 Score visé aux QCM", 50, 100, 5, " %"],
      ["jours", "📅 Jours d'étude / semaine", 1, 7, 1, " j"],
    ];
    var champs = {};
    DEF.forEach(function (d) {
      var l = el("label", "tdb-curseur");
      var tete = el("span", "tdb-curseur-tete");
      tete.appendChild(el("span", null, d[1]));
      var val = el("output");
      tete.appendChild(val);
      l.appendChild(tete);
      var i = el("input");
      i.type = "range"; i.min = d[2]; i.max = d[3]; i.step = d[4];
      i.value = plan[d[0]];
      l.appendChild(i);
      curseurs.appendChild(l);
      champs[d[0]] = { input: i, out: val, suffixe: d[5] };
      i.addEventListener("input", majPlan);
    });
    cPlan.appendChild(curseurs);

    // 3. résultat : jauge, verdict, conseil, jalons
    var resultat = el("div", "tdb-plan-resultat");
    cPlan.appendChild(resultat);

    var actions = el("div", "tdb-actions");
    var bReco = el("button", "md-button", "✨ Plan recommandé"); bReco.type = "button";
    var bActuel = el("button", "md-button", "📉 Mon rythme actuel"); bActuel.type = "button";
    var bGarder = el("button", "md-button md-button--primary", "💾 Garder ce plan"); bGarder.type = "button";
    var msg = el("span", "tdb-reco-ok");
    actions.appendChild(bReco); actions.appendChild(bActuel); actions.appendChild(bGarder); actions.appendChild(msg);
    cPlan.appendChild(actions);

    function appliquer(p) {
      Object.keys(champs).forEach(function (k) { champs[k].input.value = p[k]; });
      majPlan();
    }
    bReco.addEventListener("click", function () { appliquer(reco); });
    bActuel.addEventListener("click", function () { appliquer(actuel); });
    bGarder.addEventListener("click", function () {
      var reg = lire("tssr-tableau-reglages", {});
      reg.plan = lirePlan();
      ecrire("tssr-tableau-reglages", reg);
      msg.textContent = "✓ plan enregistré";
      msg.classList.remove("is-visible"); void msg.offsetWidth; msg.classList.add("is-visible");
    });

    function lirePlan() {
      var p = {};
      Object.keys(champs).forEach(function (k) { p[k] = Number(champs[k].input.value); });
      return p;
    }

    function majPlan() {
      var p = lirePlan();
      Object.keys(champs).forEach(function (k) {
        champs[k].out.textContent = fmtNb(p[k]) + champs[k].suffixe;
        var i = champs[k].input;
        i.style.setProperty("--pct", (p[k] - i.min) / (i.max - i.min) * 100 + "%");
      });
      var proj = projeter(c, p, c.examen);
      var h = heuresPlan(p);
      cas[1].querySelector("strong").textContent = proj.preparation + " %";
      cas[1].querySelector("small").textContent = fmtNb(p.modules) + " module(s) · " + fmtNb(p.tp) + " TP · " + fmtNb(p.qcm) + " QCM par semaine · ≈ " + fmtNb(h) + " h";
      cas[1].classList.toggle("is-ok", proj.preparation >= r.objectif);

      resultat.innerHTML = "";
      // jauge
      var ok = proj.preparation >= r.objectif;
      var jauge = el("div", "tdb-plan-jauge" + (ok ? " is-ok" : ""));
      jauge.setAttribute("role", "meter");
      jauge.setAttribute("aria-valuemin", "0"); jauge.setAttribute("aria-valuemax", "100"); jauge.setAttribute("aria-valuenow", String(proj.preparation));
      jauge.setAttribute("aria-label", "Préparation projetée le jour de l'examen : " + proj.preparation + " %");
      var rempli = el("span", "tdb-jauge-rempli"); rempli.style.width = proj.preparation + "%"; jauge.appendChild(rempli);
      var obj = el("span", "tdb-jauge-repere"); obj.style.left = r.objectif + "%"; obj.title = "Objectif " + r.objectif + " %"; jauge.appendChild(obj);
      resultat.appendChild(jauge);

      // le détail des 4 composantes : on voit quel levier est déjà au maximum
      var cp = proj.composantes, poids = r.poids;
      var detail = el("div", "tdb-plan-composantes");
      [["couverture", "📖 Couverture", poids.couverture], ["tp", "🛠️ TP maîtrisés", poids.tp], ["resultats", "📊 Résultats", poids.resultats], ["regularite", "📅 Régularité", poids.regularite]].forEach(function (k) {
        var v = Math.round(cp[k[0]]);
        var d = el("div", "tdb-composante" + (v >= 100 ? " is-max" : ""));
        d.appendChild(el("span", null, k[1] + " · " + k[2] + " %"));
        var b = el("span", "tdb-composante-barre"); var i = el("i"); i.style.width = v + "%"; b.appendChild(i);
        d.appendChild(b);
        d.appendChild(el("b", null, v + " %" + (v >= 100 ? " · max" : "")));
        if (k[0] === "resultats" && p.score <= Math.round(c.composantes.resultats) && c.composantes.resultats > 0) {
          d.appendChild(el("small", "tdb-composante-aide", "Ton niveau actuel dépasse déjà le score visé : monte le curseur « Score visé » pour que les QCM comptent."));
        }
        detail.appendChild(d);
      });
      resultat.appendChild(detail);

      // la date où l'objectif est atteint : bouge toujours quand on étudie plus
      var semaine = 7 * JOUR, dateObj = null;
      for (var t = c.aujourd.getTime(); t <= c.examen.getTime(); t += semaine) {
        if (projeter(c, p, new Date(t)).preparation >= r.objectif) { dateObj = new Date(t); break; }
      }
      var quand = el("p", "tdb-plan-date" + (dateObj ? " is-ok" : ""));
      if (dateObj) {
        var avance = Math.round((c.examen - dateObj) / semaine);
        quand.innerHTML = "🎯 Objectif " + r.objectif + " % atteint dès le <b>" + fmtDate(dateObj) + "</b>" + (avance > 0 ? ", soit <b>" + avance + " semaine" + (avance > 1 ? "s" : "") + " d'avance</b> sur l'examen pour réviser sereinement." : ", juste à temps pour l'examen.");
      } else {
        quand.innerHTML = "🎯 À ce plan, l'objectif de " + r.objectif + " % n'est <b>pas atteint</b> avant l'examen.";
      }
      resultat.appendChild(quand);

      // verdict + conseil
      var verdict = el("p", "tdb-plan-verdict " + (ok ? "is-ok" : "is-ko"));
      if (ok) verdict.textContent = "✅ Avec ce plan, tu seras prêt à " + proj.preparation + " % le " + fmtDate(c.examen) + " : objectif " + r.objectif + " % atteint.";
      else {
        var manque = r.objectif - proj.preparation, leviers = [];
        if (cp.couverture < 95) leviers.push("réviser plus de modules (couverture " + Math.round(cp.couverture) + " %)");
        if (cp.tp < 80) leviers.push("refaire plus de TP (" + Math.round(cp.tp) + " % maîtrisés)");
        if (cp.resultats < r.objectif) leviers.push("viser un meilleur score aux QCM");
        if (cp.regularite < 100) leviers.push("étudier plus de jours par semaine");
        verdict.textContent = "⚠️ Il manque " + manque + " point" + (manque > 1 ? "s" : "") + " pour l'objectif. Leviers : " + (leviers.join(", ") || "augmente un peu chaque curseur") + ".";
      }
      resultat.appendChild(verdict);

      var conseil = el("div", "tdb-plan-conseil");
      conseil.innerHTML = "<strong>📋 Ma fiche conseil</strong>";
      var ul = el("ul");
      [
        "Chaque semaine : <b>" + fmtNb(p.modules) + " module" + (p.modules > 1 ? "s" : "") + "</b> révisé" + (p.modules > 1 ? "s" : "") + " (cours relu + quiz du module), <b>" + fmtNb(p.tp) + " TP</b> refait" + (p.tp > 1 ? "s" : "") + " en VM sans le corrigé, <b>" + fmtNb(p.qcm) + " QCM ou quiz</b>, sur <b>" + p.jours + " jour" + (p.jours > 1 ? "s" : "") + "</b>" + (p.tp && p.tp < 1 ? " (0,5 TP = un TP toutes les 2 semaines)" : "") + ".",
        "Temps à prévoir : environ <b>" + fmtNb(h) + " h par semaine</b>" + (h > r.heures ? " (tu en as prévu " + r.heures + " h dans les réglages : c'est serré)" : " (tu en as prévu " + r.heures + " h : c'est tenable)") + ".",
        "Le jour de l'examen : couverture <b>" + Math.round(cp.couverture) + " %</b> · TP maîtrisés <b>" + Math.round(cp.tp) + " %</b> · résultats <b>" + Math.round(cp.resultats) + " %</b> · régularité <b>" + Math.round(cp.regularite) + " %</b>.",
        "Commence par les <b>priorités examen</b> en rouge ci-dessous : ce sont celles qui rapportent le plus.",
      ].forEach(function (t) { var li = el("li"); li.innerHTML = t; ul.appendChild(li); });
      conseil.appendChild(ul);
      resultat.appendChild(conseil);

      // jalons mensuels : où je dois en être pour rester sur la trajectoire
      var jalons = el("div", "tdb-plan-jalons");
      jalons.appendChild(el("strong", null, "🏁 Mes jalons"));
      var grille = el("div", "tdb-jalons");
      var d = new Date(c.aujourd.getFullYear(), c.aujourd.getMonth() + 1, 1);
      var dates = [];
      while (d < c.examen) { dates.push(new Date(d)); d = new Date(d.getFullYear(), d.getMonth() + 1, 1); }
      dates.push(c.examen);
      dates.forEach(function (dt, k) {
        var pr = projeter(c, p, dt).preparation, att = Math.round(c.attendu(dt));
        var j = el("div", "tdb-jalon" + (pr >= att ? " is-ok" : " is-ko"));
        j.style.setProperty("--i", k);
        j.appendChild(el("span", "tdb-jalon-date", dt === c.examen ? "🎓 Examen" : dt.toLocaleDateString("fr-FR", { month: "short", year: "2-digit" })));
        j.appendChild(el("b", null, pr + " %"));
        j.appendChild(el("small", null, (pr >= att ? "✓ " : "⚠ ") + "attendu " + att + " %"));
        j.title = fmtDate(dt) + " : préparation projetée " + pr + " %, trajectoire attendue " + att + " %";
        grille.appendChild(j);
      });
      jalons.appendChild(grille);
      resultat.appendChild(jalons);
    }
    majPlan();
    return cPlan;
  }

  /* ------------------------------------------------------------------
   * Graphiques lisibles (HTML) : semaines, où j'en suis, compétences, cours
   * ------------------------------------------------------------------ */
  function niveau(v, seuil) { return v == null ? "vide" : v >= seuil ? "bon" : v >= 50 ? "moyen" : "faible"; }
  var ICONE_NIVEAU = { bon: "✅", moyen: "⚠️", faible: "❌", vide: "" };

  // une ligne « libellé · barre colorée · valeur » (compétences, cours)
  function ligneBarre(label, valeur, seuil, detail, lien) {
    var n = niveau(valeur, seuil);
    var li = el("li", "tdb-ligne-barre is-" + n);
    var tete = el("div", "tdb-ligne-tete");
    if (lien) { var a = el("a", "tdb-ligne-nom", label); a.href = lien; tete.appendChild(a); }
    else tete.appendChild(el("span", "tdb-ligne-nom", label));
    tete.appendChild(el("span", "tdb-ligne-valeur", valeur == null ? "pas encore évalué" : ICONE_NIVEAU[n] + " " + valeur + " %"));
    li.appendChild(tete);
    var piste = el("div", "tdb-piste");
    piste.setAttribute("role", "img");
    piste.setAttribute("aria-label", label + " : " + (valeur == null ? "pas encore évalué" : valeur + " %, seuil " + seuil + " %"));
    var rempli = el("span", "tdb-piste-rempli");
    rempli.style.width = (valeur || 0) + "%";
    piste.appendChild(rempli);
    var trait = el("span", "tdb-piste-seuil");
    trait.style.left = seuil + "%";
    trait.title = "Seuil " + seuil + " %";
    piste.appendChild(trait);
    li.appendChild(piste);
    if (detail) li.appendChild(el("small", "tdb-ligne-detail", detail));
    return li;
  }

  function lundi(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
  function numSemaine(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var j = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - j);
    return Math.ceil(((t - new Date(Date.UTC(t.getUTCFullYear(), 0, 1))) / JOUR + 1) / 7);
  }

  // 1. scores semaine par semaine : une barre QCM et une barre quiz par semaine, moyenne écrite au-dessus
  function blocSemaines(c) {
    var r = c.r;
    var cS = carte("📈 Mes scores semaine par semaine", "Moyenne de tes QCM examen (bleu) et de tes quiz (orange) chaque semaine. La ligne marque ton objectif de " + r.seuil + " %.");
    var essais = [];
    c.a.qcm.forEach(function (t) { essais.push({ d: new Date(t.date), type: "qcm", pct: t.pct }); });
    c.a.quiz.forEach(function (q) { q.essais.forEach(function (e) { essais.push({ d: new Date(e.d), type: "quiz", pct: pctEssai(e) }); }); });
    if (!essais.length) { cS.appendChild(vide("Pas encore de QCM ni de quiz : ton premier résultat apparaîtra ici.")); return cS; }

    var finSem = lundi(c.aujourd);
    var premier = lundi(new Date(Math.min.apply(null, essais.map(function (e) { return +e.d; }))));
    var nb = periode === "tout" ? Math.round((finSem - premier) / (7 * JOUR)) + 1 : Number(periode);
    nb = Math.max(1, Math.min(nb, 26));
    var semaines = [];
    for (var i = nb - 1; i >= 0; i--) {
      var deb = new Date(finSem.getTime() - i * 7 * JOUR), fin = new Date(deb.getTime() + 7 * JOUR);
      var dedans = essais.filter(function (e) { return e.d >= deb && e.d < fin; });
      var q = dedans.filter(function (e) { return e.type === "qcm"; }).map(function (e) { return e.pct; });
      var z = dedans.filter(function (e) { return e.type === "quiz"; }).map(function (e) { return e.pct; });
      semaines.push({ deb: deb, qcm: q.length ? Math.round(moyenne(q)) : null, nq: q.length, quiz: z.length ? Math.round(moyenne(z)) : null, nz: z.length });
    }

    // phrase de synthèse : dernière semaine active comparée à la précédente
    var actives = semaines.filter(function (s) { return s.nq || s.nz; });
    if (actives.length) {
      var der = actives[actives.length - 1], prec = actives[actives.length - 2];
      var evol = function (k) {
        if (der[k] == null) return "";
        var t = (k === "qcm" ? "QCM " : "Quiz ") + der[k] + " %";
        if (prec && prec[k] != null) { var dlt = der[k] - prec[k]; t += dlt > 0 ? " (↗ +" + dlt + " pts)" : dlt < 0 ? " (↘ " + dlt + " pts)" : " (→ stable)"; }
        return t;
      };
      var synth = el("p", "tdb-synthese");
      synth.textContent = "Semaine du " + fmtCourt(der.deb) + " : " + [evol("qcm"), evol("quiz")].filter(Boolean).join(" · ");
      cS.appendChild(synth);
    }

    var leg = el("p", "tdb-legende");
    leg.innerHTML = '<span class="tdb-pastille s1"></span>QCM examen <span class="tdb-pastille s2"></span>Quiz (modules, fiches, cours)';
    cS.appendChild(leg);

    var zone = el("div", "tdb-colonnes");
    zone.setAttribute("role", "img");
    zone.setAttribute("aria-label", "Scores moyens par semaine : " + semaines.map(function (s) {
      return "semaine du " + fmtCourt(s.deb) + " QCM " + (s.qcm == null ? "aucun" : s.qcm + " %") + ", quiz " + (s.quiz == null ? "aucun" : s.quiz + " %");
    }).join(" ; "));
    var axe = el("div", "tdb-colonnes-axe");
    ["100 %", "50 %", "0"].forEach(function (t) { axe.appendChild(el("span", null, t)); });
    zone.appendChild(axe);
    var plot = el("div", "tdb-colonnes-plot");
    var obj = el("span", "tdb-colonnes-objectif");
    obj.style.setProperty("--o", r.seuil / 100);
    obj.appendChild(el("em", null, "objectif " + r.seuil + " %"));
    plot.appendChild(obj);
    semaines.forEach(function (s, k) {
      var g = el("div", "tdb-groupe");
      g.style.setProperty("--i", k);
      var barres = el("div", "tdb-groupe-barres");
      [["qcm", "s1", s.qcm, s.nq, "QCM"], ["quiz", "s2", s.quiz, s.nz, "quiz"]].forEach(function (b) {
        var col = el("div", "tdb-col " + b[1] + (b[2] == null ? " is-vide" : ""));
        col.style.height = (b[2] || 0) + "%";
        col.title = "Semaine du " + fmtCourt(s.deb) + " · " + (b[2] == null ? "aucun " + b[4] : b[4] + " " + b[2] + " % (" + b[3] + " essai" + (b[3] > 1 ? "s" : "") + ")");
        if (b[2] != null) col.appendChild(el("span", "tdb-col-val", b[2] + "%"));
        barres.appendChild(col);
      });
      g.appendChild(barres);
      g.appendChild(el("span", "tdb-groupe-nom", "S" + numSemaine(s.deb) + " · " + fmtCourt(s.deb)));
      g.appendChild(el("span", "tdb-groupe-nb", s.nq || s.nz ? s.nq + " QCM · " + s.nz + " quiz" : "—"));
      plot.appendChild(g);
    });
    zone.appendChild(plot);
    cS.appendChild(zone);
    cS.appendChild(tableau(["Semaine du", "QCM (moyenne)", "Nb QCM", "Quiz (moyenne)", "Nb quiz"], semaines.map(function (s) {
      return [fmtDate(s.deb), s.qcm == null ? "-" : s.qcm + " %", String(s.nq), s.quiz == null ? "-" : s.quiz + " %", String(s.nz)];
    })));
    return cS;
  }

  // 2. où j'en suis : une seule barre, avec « attendu aujourd'hui », « avec ton plan » et « objectif »
  function blocOuJenSuis(c) {
    var r = c.r;
    var plan = Object.assign({}, planRecommande(c), r.plan || {});
    var proj = projeter(c, plan, c.examen).preparation;
    var cO = carte("🧭 Où j'en suis", "Ta préparation aujourd'hui, comparée à ce qui est attendu à cette date et à ce que donne ton plan le jour de l'examen.");
    var ecart = c.preparation - c.attenduAuj;
    var synth = el("p", "tdb-synthese");
    var h = Object.keys(c.hist).sort(), il7 = iso(new Date(c.aujourd - 7 * JOUR));
    var ancien = h.filter(function (j) { return j <= il7; }).pop();
    synth.textContent = "Tu es à " + c.preparation + " % (attendu aujourd'hui : " + c.attenduAuj + " %) : " +
      (ecart >= 0 ? "✅ en avance de " + ecart + " pts" : "⚠️ en retard de " + (-ecart) + " pts") +
      (ancien ? " · " + (c.preparation - c.hist[ancien] >= 0 ? "+" : "") + (c.preparation - c.hist[ancien]) + " pts en 7 jours" : "") +
      ". Avec ton plan : " + proj + " % le " + fmtDate(c.examen) + " (objectif " + r.objectif + " %).";
    cO.appendChild(synth);

    var piste = el("div", "tdb-repere-piste");
    piste.setAttribute("role", "img");
    piste.setAttribute("aria-label", synth.textContent);
    var rempli = el("span", "tdb-repere-rempli");
    rempli.style.width = c.preparation + "%";
    rempli.appendChild(el("b", null, "Aujourd'hui " + c.preparation + " %"));
    piste.appendChild(rempli);
    var plan_ = el("span", "tdb-repere-plan");
    plan_.style.width = Math.max(proj, c.preparation) + "%";
    piste.appendChild(plan_);
    // repères, étiquettes en dessous, sur deux rangs s'ils sont proches
    var reperes = [
      { v: c.attenduAuj, t: "Attendu aujourd'hui", cls: "attendu" },
      { v: proj, t: "Avec ton plan", cls: "plan" },
      { v: r.objectif, t: "Objectif examen", cls: "objectif" },
    ].sort(function (a, b) { return a.v - b.v; });
    var etiquettes = el("div", "tdb-repere-etiquettes");
    var dernierRang0 = -100;
    reperes.forEach(function (m) {
      var tr = el("span", "tdb-repere-trait is-" + m.cls);
      tr.style.left = m.v + "%";
      piste.appendChild(tr);
      var rang = m.v - dernierRang0 < 22 ? 1 : 0;
      if (rang === 0) dernierRang0 = m.v;
      var et = el("span", "tdb-repere-etiquette is-" + m.cls + " rang" + rang);
      et.style.left = m.v + "%";
      et.appendChild(el("b", null, m.v + " %"));
      et.appendChild(document.createTextNode(" " + m.t));
      etiquettes.appendChild(et);
    });
    cO.appendChild(piste);
    cO.appendChild(etiquettes);
    var hist = h.map(function (j) { return [fmtDate(dateDe(j)), c.hist[j] + " %", Math.round(c.attendu(dateDe(j))) + " %"]; });
    cO.appendChild(tableau(["Date", "Ma préparation", "Attendu"], hist));
    return cO;
  }

  // 3. compétences du référentiel, rangées par CCP
  function blocCompetences(c) {
    var r = c.r, B = base();
    var cC = carte("🧩 Mes compétences (QCM examen)", "Taux de bonnes réponses par compétence, sur toutes tes épreuves. Le trait marque le seuil de " + r.seuil + " %.");
    var CCP = { 1: [1, 2, 3], 2: [4, 5, 6, 7], 3: [8, 9, 10] };
    var lignes = [];
    Object.keys(CCP).forEach(function (n) {
      var bloc = el("div", "tdb-ccp");
      bloc.appendChild(el("h4", null, "CCP " + n));
      var ul = el("ul", "tdb-lignes");
      CCP[n].forEach(function (k) {
        var x = c.comps[k], v = x && x.total ? Math.round(x.ok / x.total * 100) : null;
        ul.appendChild(ligneBarre(k + " · " + COMPETENCES[k], v, r.seuil, x && x.total ? x.total + " question" + (x.total > 1 ? "s" : "") : "", B + "qcm-examen/"));
        lignes.push(["CCP " + n, k + " · " + COMPETENCES[k], v == null ? "-" : v + " %", x ? String(x.total) : "0"]);
      });
      bloc.appendChild(ul);
      cC.appendChild(bloc);
    });
    cC.appendChild(tableau(["CCP", "Compétence", "Score", "Questions"], lignes));
    return cC;
  }

  // 4. par cours : score moyen des quiz et modules ouverts
  function blocCours(c) {
    var r = c.r;
    var cR = carte("📚 Mes cours", "Score moyen des derniers essais de quiz de chaque cours, et modules déjà ouverts.");
    var parCours = {};
    c.modules.forEach(function (m) {
      parCours[m.cours] = parCours[m.cours] || { total: 0, vus: 0, scores: [] };
      parCours[m.cours].total++;
      if (m.vu) parCours[m.cours].vus++;
      if (m.scoreQuiz != null) parCours[m.cours].scores.push(m.scoreQuiz);
    });
    c.a.quiz.forEach(function (q) {
      var cle = Object.keys(parCours).filter(function (k) { return q.page.indexOf("/cours/" + k + "/") >= 0 && !/module-/.test(q.page); })[0];
      if (cle) parCours[cle].scores.push(pctEssai(q.essais[q.essais.length - 1]));
    });
    // nom complet du cours, lu dans le menu
    function titreCours(slug) {
      var a = Array.prototype.filter.call(document.querySelectorAll(".md-nav--primary a.md-nav__link[href]"), function (x) {
        try { return decodeURI(x.pathname).slice(-("/cours/" + slug + "/").length) === "/cours/" + slug + "/"; } catch (e) { return false; }
      })[0];
      return a ? a.textContent.replace(/[✓🔒]/g, "").replace(/\s+/g, " ").trim() : nomCours(slug);
    }
    var cles = Object.keys(parCours).sort().filter(function (k) { return parCours[k].vus || parCours[k].scores.length; });
    if (!cles.length) { cR.appendChild(vide("Ouvre un module ou fais un quiz pour voir tes résultats par cours.")); return cR; }
    var ul = el("ul", "tdb-lignes");
    var lignes = [];
    cles.forEach(function (k) {
      var x = parCours[k], moy = moyenne(x.scores), v = moy == null ? null : Math.round(moy);
      ul.appendChild(ligneBarre(titreCours(k), v, r.seuil, x.vus + "/" + x.total + " modules ouverts" + (x.scores.length ? " · " + x.scores.length + " quiz" : " · pas encore de quiz"), base() + "cours/" + k + "/"));
      lignes.push([titreCours(k), v == null ? "-" : v + " %", x.vus + "/" + x.total]);
    });
    cR.appendChild(ul);
    cR.appendChild(tableau(["Cours", "Score des quiz", "Modules ouverts"], lignes));
    return cR;
  }

  // les chiffres des tuiles « montent » jusqu'à leur valeur (38 %, J-200, 1 / 23, 11 h 33…)
  function animerNombres(zone) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    zone.querySelectorAll(".tdb-tuile-valeur").forEach(function (n, k) {
      var m = n.textContent.match(/^(\D*)(\d+)([\s\S]*)$/);
      if (!m || +m[2] === 0) return;
      var avant = m[1], cible = +m[2], apres = m[3], t0 = performance.now() + k * 70, duree = 900;
      n.textContent = avant + "0" + apres;
      (function pas(t) {
        var x = Math.max(0, Math.min(1, (t - t0) / duree));
        n.textContent = avant + Math.round(cible * (1 - Math.pow(1 - x, 3))) + apres;
        if (x < 1) requestAnimationFrame(pas);
      })(performance.now());
    });
  }

  /* ------------------------------------------------------------------
   * Recommandations : case « fait » + « ce que je fais » (tssr-tableau-reco)
   *   { id: { fait, faitLe, note, majLe, texte, icone, lien } }
   * ------------------------------------------------------------------ */
  function lireReco() { return lire("tssr-tableau-reco", {}); }
  function ecrireReco(r) { ecrire("tssr-tableau-reco", r); }

  // petite explosion de confettis depuis un élément
  function confettis(depuis) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = depuis.getBoundingClientRect();
    var couleurs = ["#22c55e", "#3b82f6", "#f59e0b", "#ec4899", "#8b5cf6", "#facc15"];
    for (var i = 0; i < 18; i++) {
      var c = el("span", "tdb-confetti");
      var angle = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 70;
      c.style.left = r.left + r.width / 2 + "px";
      c.style.top = r.top + r.height / 2 + "px";
      c.style.background = couleurs[i % couleurs.length];
      c.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      c.style.setProperty("--dy", Math.sin(angle) * dist - 30 + "px");
      c.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
      (modal || document.body).appendChild(c);
      setTimeout(function (n) { return function () { n.remove(); }; }(c), 1000);
    }
  }

  function ligneReco(x, etat, onChange) {
    var li = el("li", "tdb-reco-item" + (etat.fait ? " is-fait" : ""));
    var tete = el("div", "tdb-reco-tete");
    var lab = el("label", "tdb-coche");
    var cb = el("input");
    cb.type = "checkbox";
    cb.checked = !!etat.fait;
    cb.setAttribute("aria-label", "Marquer comme fait : " + x.texte);
    lab.appendChild(cb);
    lab.appendChild(el("span", "tdb-coche-case"));
    tete.appendChild(lab);
    tete.appendChild(el("span", "tdb-reco-icone", x.icone));
    var span = el("span", "tdb-reco-texte", x.texte + " ");
    if (x.lien) { var a = el("a", null, "Y aller →"); a.href = x.lien; span.appendChild(a); }
    if (etat.fait && etat.faitLe) span.appendChild(el("small", "tdb-reco-date", " · fait le " + fmtDate(new Date(etat.faitLe))));
    if (x.badge) span.insertBefore(el("span", "tdb-badge", x.badge), span.firstChild);
    tete.appendChild(span);
    li.appendChild(tete);
    if (x.progression != null) {
      var p = el("div", "tdb-reco-avancement" + (x.progression >= 80 ? " is-bon" : x.progression >= 40 ? " is-moyen" : " is-faible"));
      var barre = el("span", "tdb-reco-barre");
      var i = el("i"); i.style.setProperty("--v", x.progression + "%");
      barre.appendChild(i);
      p.appendChild(barre);
      p.appendChild(el("span", null, x.progression + " %" + (x.detail ? " · " + x.detail : "")));
      li.appendChild(p);
    }

    var note = el("textarea", "tdb-reco-note");
    note.rows = 1;
    note.maxLength = 500;
    note.placeholder = etat.fait ? "Ce que j'ai fait…" : x.id.indexOf("exam:") === 0 ? "Ce que je fais : « fiche relue, quiz refait à 85 %, TP en VM… »" : "Ce que je fais : « TP refait mardi en VM, bloqué sur… »";
    note.value = etat.note || "";
    note.setAttribute("aria-label", "Ce que je fais pour : " + x.texte);
    var ok = el("span", "tdb-reco-ok", "");
    var minuterie;
    function ajuster() { note.style.height = "auto"; note.style.height = Math.min(note.scrollHeight, 160) + "px"; }
    note.addEventListener("input", function () {
      ajuster();
      clearTimeout(minuterie);
      minuterie = setTimeout(function () {
        var r = lireReco();
        r[x.id] = Object.assign({}, r[x.id], { note: note.value.trim(), majLe: new Date().toISOString(), texte: x.texte, icone: x.icone, lien: x.lien || null });
        ecrireReco(r);
        ok.textContent = "✓ enregistré";
        ok.classList.remove("is-visible"); void ok.offsetWidth; ok.classList.add("is-visible");
      }, 600);
    });
    var pied = el("div", "tdb-reco-pied");
    pied.appendChild(note);
    pied.appendChild(ok);
    li.appendChild(pied);
    setTimeout(ajuster, 0);

    cb.addEventListener("change", function () {
      var r = lireReco();
      r[x.id] = Object.assign({}, r[x.id], {
        fait: cb.checked, faitLe: cb.checked ? new Date().toISOString() : null,
        note: note.value.trim(), majLe: new Date().toISOString(), texte: x.texte, icone: x.icone, lien: x.lien || null,
      });
      ecrireReco(r);
      if (cb.checked) {
        confettis(lab);
        li.classList.add("is-fait", "is-coche");
        setTimeout(onChange, 650);         // le temps de voir la case se cocher
      } else onChange();
    });
    return li;
  }

  // opt : { titre, sous, examen (true = priorités examen, identifiants « exam: ») }
  function blocRecommandations(reco, opt) {
    opt = opt || {};
    var etat = lireReco();
    var parId = {};
    reco.forEach(function (x) { parId[x.id] = x; });
    var duBloc = function (id) { return opt.examen ? id.indexOf("exam:") === 0 : id.indexOf("exam:") !== 0; };
    var cReco = carte(opt.titre || "💡 Mes recommandations", opt.sous || "Coche ce que tu as fait et note en dessous ce que tu fais : tout est enregistré sur ton compte.");
    if (opt.examen) cReco.classList.add("tdb-carte-examen");
    var zone = el("div");
    cReco.appendChild(zone);
    function dessiner() {
      etat = lireReco();
      zone.innerHTML = "";
      // priorités des cours pas encore ouverts : à part, hors du compteur
      var aVenir = reco.filter(function (x) { return x.aVenir && !(etat[x.id] && etat[x.id].fait); });
      var actives = reco.filter(function (x) { return !x.aVenir && !(etat[x.id] && etat[x.id].fait); });
      var faites = Object.keys(etat).filter(function (id) { return etat[id].fait && duBloc(id); })
        .sort(function (a, b) { return (etat[b].faitLe || "") < (etat[a].faitLe || "") ? -1 : 1; })
        .slice(0, 15)
        .map(function (id) { return parId[id] || { id: id, texte: etat[id].texte || id, icone: etat[id].icone || "✅", lien: etat[id].lien }; });

      var total = actives.length + faites.length;
      var prog = el("div", "tdb-reco-progression");
      var pct = total ? Math.round(faites.length / total * 100) : 0;
      prog.innerHTML = '<span class="tdb-reco-barre"><i style="--v:' + pct + '%"></i></span>';
      prog.appendChild(el("span", null, faites.length + " fait" + (faites.length > 1 ? "s" : "") + " · " + actives.length + " à faire" + (pct === 100 ? " 🎉" : "")));
      zone.appendChild(prog);

      if (!actives.length) zone.appendChild(el("p", "tdb-vide", opt.examen ? "Toutes les priorités sont cochées 🎉 Garde le rythme jusqu'à l'examen." : "Tout est fait pour l'instant 🎉 De nouvelles recommandations apparaîtront avec tes prochains résultats."));
      var ul = el("ul", "tdb-reco");
      actives.forEach(function (x) { ul.appendChild(ligneReco(x, etat[x.id] || {}, dessiner)); });
      zone.appendChild(ul);

      if (aVenir.length) {
        var dv = el("details", "tdb-reco-faites tdb-reco-avenir");
        dv.appendChild(el("summary", null, "🔒 À venir avec les prochains cours (" + aVenir.length + ")"));
        var ulv = el("ul", "tdb-reco tdb-reco-liste-avenir");
        aVenir.forEach(function (x) {
          var li = el("li");
          li.appendChild(el("span", "tdb-badge", x.badge));
          li.appendChild(document.createTextNode(x.texte.replace(" (cours à venir)", "")));
          ulv.appendChild(li);
        });
        dv.appendChild(ulv);
        zone.appendChild(dv);
      }

      if (faites.length) {
        var det = el("details", "tdb-reco-faites");
        det.open = true;
        det.appendChild(el("summary", null, "✅ Fait (" + faites.length + ")"));
        var ul2 = el("ul", "tdb-reco");
        faites.forEach(function (x) { ul2.appendChild(ligneReco(x, etat[x.id], dessiner)); });
        det.appendChild(ul2);
        zone.appendChild(det);
      }
    }
    dessiner();
    return cReco;
  }

  function blocReglages(r) {
    var det = el("details", "tdb-carte tdb-reglages");
    det.appendChild(el("summary", null, "⚙️ Réglages (date d'examen, objectifs, pondérations)"));
    var f = el("form");
    function champ(nom, label, type, valeur, attrs) {
      var l = el("label", null, label);
      var i = el("input"); i.type = type; i.name = nom; i.value = valeur;
      Object.keys(attrs || {}).forEach(function (k) { i.setAttribute(k, attrs[k]); });
      l.appendChild(i);
      f.appendChild(l);
    }
    champ("examen", "Date d'examen", "date", r.examen);
    champ("objectif", "Score visé le jour J (%)", "number", r.objectif, { min: 50, max: 100 });
    champ("seuil", "Seuil « à revoir » (%)", "number", r.seuil, { min: 30, max: 95 });
    champ("heures", "Heures d'étude par semaine", "number", r.heures, { min: 1, max: 40 });
    champ("joursVises", "Jours d'étude visés par semaine", "number", r.joursVises, { min: 1, max: 7 });
    f.appendChild(el("p", "tdb-meta", "Pondération du score de préparation (le total est ramené à 100) :"));
    champ("p_resultats", "Résultats QCM et quiz", "number", r.poids.resultats, { min: 0, max: 100 });
    champ("p_tp", "TP maîtrisés", "number", r.poids.tp, { min: 0, max: 100 });
    champ("p_couverture", "Couverture du programme", "number", r.poids.couverture, { min: 0, max: 100 });
    champ("p_regularite", "Régularité", "number", r.poids.regularite, { min: 0, max: 100 });
    var actions = el("div", "tdb-actions");
    var ok = el("button", "md-button md-button--primary", "Enregistrer"); ok.type = "submit";
    var raz = el("button", "md-button", "Valeurs par défaut"); raz.type = "button";
    actions.appendChild(ok); actions.appendChild(raz);
    f.appendChild(actions);
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (n) { return Number(f.elements[n].value); };
      ecrire("tssr-tableau-reglages", {
        examen: f.elements.examen.value || REGLAGES_DEFAUT.examen, objectif: v("objectif"), seuil: v("seuil"), heures: v("heures"), joursVises: v("joursVises"),
        poids: { resultats: v("p_resultats"), tp: v("p_tp"), couverture: v("p_couverture"), regularite: v("p_regularite") },
        plan: lire("tssr-tableau-reglages", {}).plan,   // on garde le plan enregistré
      });
      rendre();
    });
    raz.addEventListener("click", function () { localStorage.removeItem("tssr-tableau-reglages"); rendre(); });
    det.appendChild(f);
    return det;
  }

  function blocDonnees() {
    var det = el("details", "tdb-carte tdb-reglages");
    det.appendChild(el("summary", null, "🔐 Mes données (export et suppression, RGPD)"));
    det.appendChild(el("p", "tdb-meta", "Toutes tes données de révision : QCM, quiz, TP, temps d'étude, réglages. Elles restent dans ce navigateur et, si tu es connecté, sur ton compte (visible par toi seul)."));
    var actions = el("div", "tdb-actions");
    var exp = el("button", "md-button", "⬇️ Exporter mes données (JSON)");
    exp.type = "button";
    exp.addEventListener("click", function () {
      var data = { exporteLe: new Date().toISOString(), donnees: {} };
      CLES_DONNEES.forEach(function (k) { var v = localStorage.getItem(k); if (v != null) data.donnees[k] = lire(k, v); });
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mes-donnees-tssr-" + iso(new Date()) + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    var sup = el("button", "md-button qcm-danger", "🗑️ Supprimer toutes mes données");
    sup.type = "button";
    var msg = el("p", "tdb-meta");
    sup.addEventListener("click", function () {
      var compte = window.TSSRCompte && window.TSSRCompte.connecte();
      if (!confirm("Supprimer définitivement toutes tes données de révision" + (compte ? " (dans ce navigateur ET sur ton compte)" : " de ce navigateur") + " ? Exporte-les avant si tu veux les garder.")) return;
      if (compte) {
        // le compte supprime ses lignes puis efface ce navigateur, sans renvoyer de données vides
        window.TSSRCompte.supprimerDonnees().then(rendre).catch(function (e) { msg.textContent = "⚠️ Suppression sur le compte impossible : " + e.message; });
      } else {
        CLES_DONNEES.forEach(function (k) { localStorage.removeItem(k); });
        rendre();
      }
    });
    actions.appendChild(exp); actions.appendChild(sup);
    det.appendChild(actions);
    det.appendChild(msg);
    return det;
  }

  /* ------------------------------------------------------------------
   * Le panneau
   * ------------------------------------------------------------------ */
  function creerPanneau() {
    modal = document.createElement("dialog");
    modal.className = "tdb-modal";
    modal.setAttribute("aria-labelledby", "tdb-modal-titre");
    modal.innerHTML =
      '<div class="md-typeset tdb-modal-corps">' +
      '<div class="tdb-modal-tete"><h2 id="tdb-modal-titre">📊 Mon tableau de bord</h2>' +
      '<button type="button" class="tdb-fermer" aria-label="Fermer le tableau de bord">✕</button></div>' +
      '<div class="tdb-racine"></div>' +
      '<details class="tdb-carte tdb-reglages"><summary>ℹ️ D\'où viennent les chiffres ?</summary><ul class="tdb-meta">' +
      "<li><b>Résultats</b> : moyenne de tes 5 derniers QCM examen et du dernier essai de chaque quiz (modules, fiches, cours).</li>" +
      "<li><b>TP maîtrisés</b> : TP notés « ✅ refait sans aide » dans leur bloc de suivi.</li>" +
      "<li><b>Couverture</b> : modules ouverts sur ce site ou dont tu as fait le quiz.</li>" +
      "<li><b>Régularité</b> : jours d'étude par semaine sur les 4 dernières semaines (un jour compte dès 5 minutes d'activité, ou un QCM, quiz, TP ou une séance de cartes).</li>" +
      "<li><b>Cartes de révision</b> : ta progression sur la page Révisions › Cartes (une carte est maîtrisée quand elle revient dans 30 jours ou plus).</li>" +
      "<li><b>Temps d'étude</b> : mesuré quand une page du site est affichée et que tu es actif.</li>" +
      "<li>Les données restent dans ce navigateur et sur ton compte (visibles par toi seul) : connecte-toi pour retrouver le même tableau de bord partout.</li>" +
      "</ul></details></div>";
    document.body.appendChild(modal);
    racine = modal.querySelector(".tdb-racine");
    modal.querySelector(".tdb-fermer").addEventListener("click", fermer);
    modal.addEventListener("click", function (e) { if (e.target === modal) fermer(); });   // clic sur le fond
    modal.addEventListener("close", function () {
      document.documentElement.classList.remove("tdb-ouvert");
      if (location.hash === "#tableau-de-bord") history.replaceState(null, "", location.pathname + location.search);
    });
  }

  function ouvrir() {
    // réservé aux inscrits (acces.js) : un visiteur est invité à créer un compte
    if (window.TSSRAcces && !window.TSSRAcces.autorise()) { window.TSSRAcces.demander(); return; }
    if (!modal) creerPanneau();
    rendre();
    if (!modal.open) modal.showModal();
    document.documentElement.classList.add("tdb-ouvert");
    if (location.hash !== "#tableau-de-bord") history.replaceState(null, "", location.pathname + location.search + "#tableau-de-bord");
    modal.querySelector(".tdb-modal-corps").scrollTop = 0;
  }

  function fermer() { if (modal && modal.open) modal.close(); }

  window.TSSRTableauDeBord = { ouvrir: ouvrir, fermer: fermer };

  // ouverture directe par l'adresse …#tableau-de-bord (après l'initialisation des autres scripts)
  function auDemarrage() { if (location.hash === "#tableau-de-bord") ouvrir(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(auDemarrage, 0); });
  else setTimeout(auDemarrage, 0);
  addEventListener("hashchange", auDemarrage);
  // mise à jour si des données arrivent du compte ou d'un autre onglet
  addEventListener("storage", function (e) { if (modal && modal.open && e.key && CLES_DONNEES.indexOf(e.key) >= 0) rendre(); });
})();
