/**
 * admin.js : page « Espace admin » (docs/admin/index.md, styles : admin.css).
 * ---------------------------------------------------------------------
 * Réservée au compte inscrit dans public.admins (supabase/admin.sql).
 * Lecture seule : la liste des comptes (fonction admin_comptes) et un
 * résumé de leur progression, calculé à partir de leurs données
 * (table user_data). La sécurité est assurée par Supabase (RLS) : pour
 * un autre compte, les requêtes ne renvoient rien.
 * ---------------------------------------------------------------------
 */
(function () {
  "use strict";

  var racine = document.getElementById("tssr-admin");
  if (!racine) return;
  var JOUR = 86400000;
  var CLES = ["tssr-suivi-tp", "tssr-cartes", "tssr-qcm-examen-profils", "tssr-activite"];

  function msg(html) { racine.innerHTML = '<p class="adm-msg">' + html + "</p>"; }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function json(v, d) { try { var x = JSON.parse(v); return x == null ? d : x; } catch (e) { return d; } }
  function date(d) { return d ? new Date(d).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" }) : "—"; }
  function depuis(d) {
    if (!d) return "jamais";
    var j = Math.floor((Date.now() - new Date(d)) / JOUR);
    return j <= 0 ? "aujourd'hui" : j === 1 ? "hier" : "il y a " + j + " j";
  }
  function duree(s) { var h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return h ? h + " h " + String(m).padStart(2, "0") : m + " min"; }

  // résumé de la progression d'un compte à partir de ses lignes user_data
  function resume(lignes) {
    var d = {}, maj = null;
    lignes.forEach(function (l) {
      d[l.key] = json(l.value, null);
      if (!maj || l.updated_at > maj) maj = l.updated_at;
    });
    var tp = d["tssr-suivi-tp"] || {}, tpFaits = 0, tpOk = 0;
    Object.keys(tp).forEach(function (k) {
      var h = tp[k] || [];
      if (h.length) { tpFaits++; if (h[h.length - 1].r === "ok") tpOk++; }
    });
    var cartes = (d["tssr-cartes"] || {}).c || {}, vues = 0, maitrisees = 0;
    Object.keys(cartes).forEach(function (k) { vues++; if (cartes[k][0] >= 4) maitrisees++; });
    var profils = (d["tssr-qcm-examen-profils"] || {}).profils || {}, qcm = [];
    Object.keys(profils).forEach(function (k) { (profils[k].tentatives || []).forEach(function (t) { if (typeof t.pct === "number") qcm.push(t); }); });
    qcm.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var der = qcm.slice(-5), moy = der.length ? Math.round(der.reduce(function (s, t) { return s + t.pct; }, 0) / der.length) : null;
    var act = d["tssr-activite"] || {}, temps = 0, temps7 = 0, il7 = new Date(Date.now() - 7 * JOUR).toISOString().slice(0, 10);
    Object.keys(act).forEach(function (j) { temps += act[j] || 0; if (j >= il7) temps7 += act[j] || 0; });
    return { maj: maj, tpFaits: tpFaits, tpOk: tpOk, vues: vues, maitrisees: maitrisees, qcm: qcm.length, moyQcm: moy, temps: temps, temps7: temps7 };
  }

  function afficher(comptes, lignes) {
    var parCompte = {};
    lignes.forEach(function (l) { (parCompte[l.user_id] = parCompte[l.user_id] || []).push(l); });
    var il7 = Date.now() - 7 * JOUR, actifs = 0;
    var rangs = comptes.map(function (c) {
      var r = resume(parCompte[c.user_id] || []);
      var derniere = [r.maj, c.derniere_connexion].filter(Boolean).sort().pop() || null;
      if (derniere && new Date(derniere) >= il7) actifs++;
      return { c: c, r: r, derniere: derniere };
    }).sort(function (a, b) { return (b.derniere || "") < (a.derniere || "") ? -1 : 1; });

    function tuile(ico, val, txt) { return '<div class="adm-tuile"><span>' + ico + "</span><b>" + val + "</b><small>" + txt + "</small></div>"; }
    var h = '<div class="adm-tuiles">' +
      tuile("👥", comptes.length, "compte" + (comptes.length > 1 ? "s" : "")) +
      tuile("🟢", actifs, "actif" + (actifs > 1 ? "s" : "") + " ces 7 jours") +
      tuile("✉️", comptes.filter(function (c) { return !c.confirme; }).length, "e-mail non confirmé") +
      "</div>";
    h += '<div class="adm-table"><table><thead><tr>' +
      "<th>Compte</th><th>Inscrit le</th><th>Dernière activité</th><th>TP refaits / maîtrisés</th><th>Cartes vues / maîtrisées</th><th>QCM examen</th><th>Temps d'étude</th>" +
      "</tr></thead><tbody>";
    rangs.forEach(function (x) {
      var c = x.c, r = x.r;
      h += "<tr>" +
        "<td><b>" + esc(c.email) + "</b>" + (c.admin ? ' <span class="adm-badge">admin 🔒</span>' : "") + (c.confirme ? "" : ' <span class="adm-badge is-gris">non confirmé</span>') + "</td>" +
        "<td>" + date(c.cree_le) + "</td>" +
        '<td title="' + esc(x.derniere ? new Date(x.derniere).toLocaleString("fr-FR") : "") + '">' + depuis(x.derniere) + "</td>" +
        "<td>" + r.tpFaits + " / " + r.tpOk + "</td>" +
        "<td>" + r.vues + " / " + r.maitrisees + "</td>" +
        "<td>" + (r.qcm ? r.qcm + " épreuve" + (r.qcm > 1 ? "s" : "") + " · " + r.moyQcm + " %" : "—") + "</td>" +
        "<td>" + duree(r.temps) + (r.temps7 ? " <small>(" + duree(r.temps7) + " / 7 j)</small>" : "") + "</td>" +
        "</tr>";
    });
    h += "</tbody></table></div>" +
      '<p class="adm-note">QCM : nombre d\'épreuves et moyenne des 5 dernières. Une carte est maîtrisée quand elle revient dans 30 jours ou plus. ' +
      "Le compte marqué 🔒 ne peut pas être supprimé (voir <code>supabase/admin.sql</code>).</p>" +
      '<p><button type="button" class="md-button" data-a="maj">🔄 Actualiser</button></p>';
    racine.innerHTML = h;
    racine.querySelector('[data-a="maj"]').addEventListener("click", charger);
  }

  function charger() {
    var C = window.TSSRCompte;
    if (!C) { msg("Les comptes ne sont pas activés sur ce site."); return; }
    if (!C.connecte()) { msg("🔒 Connecte-toi avec le compte administrateur (bouton 👤 en haut)."); return; }
    msg("Chargement…");
    C.estAdmin().then(function (oui) {
      if (!oui) { msg("⛔ Accès réservé à l'administrateur du site."); return null; }
      return Promise.all([
        C.requete("/rest/v1/rpc/admin_comptes", { method: "POST", body: {} }),
        C.requete("/rest/v1/user_data?select=user_id,key,value,updated_at&key=in.(" + CLES.join(",") + ")"),
      ]).then(function (res) { afficher(res[0] || [], res[1] || []); });
    }).catch(function (e) {
      msg("⚠️ Impossible de charger les comptes : " + esc(e.message));
    });
  }

  // compte.js est chargé en fin de page : on attend qu'il soit prêt
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", charger);
  else charger();
})();
