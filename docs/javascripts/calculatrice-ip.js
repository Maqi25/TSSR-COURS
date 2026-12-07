/**
 * calculatrice-ip.js
 * ---------------------------------------------------------------------
 * Calculatrice IPv4 interactive (cours 1, module 3).
 *
 * UTILISATION dans une page Markdown :
 *   <div class="tssr-calc" data-ip="192.168.10.77/26"></div>
 *   → le script trouve tous les .tssr-calc de la page et y construit
 *     un champ de saisie + les résultats, recalculés à chaque frappe.
 *
 * L'IDÉE CLÉ : une adresse IPv4 n'est qu'un nombre de 32 bits.
 *   192.168.1.10  =  11000000 10101000 00000001 00001010  =  3 232 235 786
 *   Une fois l'adresse transformée en nombre, le calcul du module 3
 *   (IP ET masque) se fait avec les opérateurs « bit à bit » de JavaScript :
 *     &   ET     (1 seulement si les deux bits valent 1)
 *     |   OU     (1 si au moins un des deux bits vaut 1)
 *     ~   NON    (inverse chaque bit : 0 ↔ 1)
 *     <<  décale les bits vers la gauche
 *   Piège JS : ces opérateurs renvoient un nombre SIGNÉ (négatif si le
 *   1er bit vaut 1). « >>> 0 » le remet en nombre positif de 32 bits.
 * ---------------------------------------------------------------------
 */

window.TSSRCalcIP = (function () {
  // "192.168.1.10" → 3232235786 (les 4 octets mis bout à bout)
  function ipToInt(octets) {
    return ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0;
  }

  // 3232235786 → "192.168.1.10" (on découpe le nombre en 4 paquets de 8 bits)
  function intToIp(n) {
    return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  }

  // /26 → 26 bits à 1 suivis de 6 bits à 0 → 255.255.255.192
  function cidrToMask(cidr) {
    if (cidr === 0) return 0; // cas particulier : un décalage de 32 ne fait rien en JS
    return (0xffffffff << (32 - cidr)) >>> 0;
  }

  // Lit "192.168.1.10/24" (ou "192.168.1.10 255.255.255.0") ; renvoie null si invalide
  function parse(text) {
    var m = text.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*(?:\/\s*(\d{1,2})|\s+([\d.]+))$/);
    if (!m) return null;

    var octets = m.slice(1, 5).map(Number);
    if (octets.some(function (o) { return o > 255; })) return null;

    var cidr;
    if (m[5] !== undefined) {
      cidr = Number(m[5]);
    } else {
      // Masque écrit en décimal : on compte ses bits à 1 et on vérifie
      // qu'il est bien de la forme 111…000 (sinon ce n'est pas un masque)
      var maskOctets = m[6].split(".").map(Number);
      if (maskOctets.length !== 4 || maskOctets.some(function (o) { return o > 255; })) return null;
      var maskBits = ipToInt(maskOctets).toString(2).padStart(32, "0");
      if (maskBits.indexOf("01") !== -1) return null;
      cidr = maskBits.indexOf("0") === -1 ? 32 : maskBits.indexOf("0");
    }
    if (cidr > 32) return null;

    return { ip: ipToInt(octets), cidr: cidr, firstOctet: octets[0] };
  }

  function classOf(first) {
    if (first === 127) return "Boucle locale (127)";
    if (first === 0) return "Réservée (0)";
    if (first <= 126) return "A";
    if (first <= 191) return "B";
    if (first <= 223) return "C";
    if (first <= 239) return "D (multicast)";
    return "E (expérimental)";
  }

  // Une adresse est dans une plage si (adresse ET masque de la plage) = réseau de la plage
  function inRange(ip, rangeIp, rangeCidr) {
    var mask = cidrToMask(rangeCidr);
    return ((ip & mask) >>> 0) === ((ipToInt(rangeIp) & mask) >>> 0);
  }

  function typeOf(ip) {
    if (inRange(ip, [10, 0, 0, 0], 8)) return "Privée (10.0.0.0/8)";
    if (inRange(ip, [172, 16, 0, 0], 12)) return "Privée (172.16.0.0/12)";
    if (inRange(ip, [192, 168, 0, 0], 16)) return "Privée (192.168.0.0/16)";
    if (inRange(ip, [169, 254, 0, 0], 16)) return "APIPA : pas de réponse DHCP";
    if (inRange(ip, [127, 0, 0, 0], 8)) return "Boucle locale";
    return "Publique";
  }

  // Les 32 bits de l'adresse, partie réseau en bleu et partie hôte en rose
  function binaryHtml(n, cidr) {
    var bits = n.toString(2).padStart(32, "0");
    var html = "";
    for (var i = 0; i < 32; i++) {
      if (i > 0 && i % 8 === 0) html += ".";
      html += '<span class="' + (i < cidr ? "is-net" : "is-host") + '">' + bits[i] + "</span>";
    }
    return html;
  }

  function compute(parsed) {
    var mask = cidrToMask(parsed.cidr);
    var network = (parsed.ip & mask) >>> 0;     // IP ET masque : on garde la partie réseau
    var broadcast = (network | ~mask) >>> 0;    // partie hôte forcée à 1
    var hostBits = 32 - parsed.cidr;

    var hosts, range;
    if (parsed.cidr === 32) {
      hosts = "1 (une seule machine)";
      range = intToIp(network);
    } else if (parsed.cidr === 31) {
      hosts = "2 (cas particulier : liaison point à point)";
      range = intToIp(network) + " → " + intToIp(broadcast);
    } else {
      hosts = (Math.pow(2, hostBits) - 2).toLocaleString("fr-FR") + "  (2" + toSup(hostBits) + " − 2)";
      range = intToIp(network + 1) + " → " + intToIp(broadcast - 1);
    }

    // Le « pas » se lit sur l'octet qui contient le dernier bit à 1 du masque
    // (/26 → 4ᵉ octet, 192 → pas de 64 ; /16 → 2ᵉ octet, 255 → pas de 1)
    var maskOctets = intToIp(mask).split(".").map(Number);
    var cut = Math.floor((parsed.cidr - 1) / 8);
    var step = parsed.cidr === 0 ? "—" :
      (256 - maskOctets[cut]) + " (sur le " + (cut + 1) + (cut === 0 ? "ᵉʳ" : "ᵉ") + " octet)";

    return [
      ["Masque", intToIp(mask) + "  (/" + parsed.cidr + ")"],
      ["Pas", step],
      ["Adresse réseau", intToIp(network)],
      ["Broadcast", intToIp(broadcast)],
      ["Plage d'hôtes", range],
      ["Hôtes utilisables", hosts],
      ["Classe", classOf(parsed.firstOctet)],
      ["Type", typeOf(parsed.ip)],
    ];
  }

  // Les bits d'un octet, séparés en réseau | hôte (nNet = nb de bits réseau)
  function octetBits(v, nNet) {
    var b = v.toString(2).padStart(8, "0");
    return '<span class="is-net">' + b.slice(0, nNet) + '</span><span class="tssr-calc-sep">|</span>' +
      '<span class="is-host">' + b.slice(nNet) + "</span>";
  }

  // Explication pas à pas : comment on trouve le broadcast pour CETTE adresse
  function broadcastSteps(parsed) {
    var cidr = parsed.cidr;
    var mask = cidrToMask(cidr);
    var network = (parsed.ip & mask) >>> 0;
    var broadcast = (network | ~mask) >>> 0;

    if (cidr === 32) {
      return "<p>/32 : aucun bit d'hôte, l'adresse désigne une seule machine. " +
        "Il n'y a pas de broadcast à calculer.</p>";
    }
    if (cidr === 0) {
      return "<p>/0 : les 32 bits sont des bits d'hôte, tous passés à 1 : <code>255.255.255.255</code>.</p>";
    }

    var ipO = intToIp(parsed.ip).split(".").map(Number);
    var maskO = intToIp(mask).split(".").map(Number);
    var netO = intToIp(network).split(".").map(Number);
    var bcO = intToIp(broadcast).split(".").map(Number);
    var k = Math.floor((cidr - 1) / 8);        // octet où se trouve la coupure (0 à 3)
    var rang = (k + 1) + (k === 0 ? "ᵉʳ" : "ᵉ");
    var pas = 256 - maskO[k];
    var nNet = cidr - 8 * k;                    // bits réseau dans cet octet (1 à 8)

    // Les octets écrits en clair, celui de la coupure en gras
    function ecrire(o, fin) {
      return o.map(function (v, i) {
        if (i === k) return "<b>" + v + "</b>";
        if (i > k && fin !== undefined) return "<b>" + fin + "</b>";
        return v;
      }).join(".");
    }

    var avant = k === 0 ? "" :
      "<li><b>Octets avant la coupure</b> (" + ipO.slice(0, k).join(".") +
      ") : masque à 255, on les recopie tels quels.</li>";
    var apres = k === 3 ? "" :
      "<li><b>Octets après la coupure</b> : ce sont des bits d'hôte, au broadcast ils passent tous à 1 → <b>255</b>.</li>";

    var etape2;
    if (pas === 1) {
      etape2 = "<li><b>" + rang + " octet</b> : masque 255, le pas vaut 1. La coupure tombe pile à la fin de l'octet : " +
        "on le recopie (" + ipO[k] + ").</li>";
    } else {
      var q = Math.floor(ipO[k] / pas);
      etape2 =
        "<li><b>Pas</b> : 256 − " + maskO[k] + " = <b>" + pas + "</b> (sur le " + rang + " octet). " +
        "Les réseaux vont de " + pas + " en " + pas + " : 0, " + pas + ", " + (2 * pas) +
        (3 * pas < 256 ? ", " + (3 * pas) : "") + "…</li>" +
        "<li><b>Réseau</b> : on cherche le multiple de " + pas + " juste en dessous de " + ipO[k] + " → " +
        ipO[k] + " ÷ " + pas + " = " + q + " (on garde la partie entière) → " + q + " × " + pas +
        " = <b>" + netO[k] + "</b>.</li>" +
        "<li><b>Broadcast</b> = réseau suivant − 1 → " + netO[k] + " + " + pas + " − 1 = <b>" + bcO[k] + "</b>." +
        (netO[k] + pas === 256 ? " (C'est le dernier bloc de l'octet, il finit à 255.)" : "") + "</li>";
    }

    // Coupure pile en fin d'octet (/8, /16, /24) : on vérifie sur l'octet suivant,
    // qui est entièrement en bits d'hôte
    var kv = k, nv = nNet;
    if (nNet === 8 && k < 3) { kv = k + 1; nv = 0; }
    var rangV = (kv + 1) + (kv === 0 ? "ᵉʳ" : "ᵉ");
    var verif =
      '<p class="tssr-calc-verif"><b>Vérif en binaire</b> (' + rangV + " octet, " + nv + " bit" + (nv > 1 ? "s" : "") +
      " réseau | " + (8 - nv) + " bit" + (8 - nv > 1 ? "s" : "") + " hôte) : on garde la partie réseau et on met " +
      "<b>tous les bits d'hôte à 1</b>.<br><code>" +
      octetBits(ipO[kv], nv) + " (" + ipO[kv] + ") → " + octetBits(bcO[kv], nv) + " (" + bcO[kv] + ")</code></p>";

    return "<ol>" + avant + etape2 + apres + "</ol>" +
      "<p><b>Résultat</b> : réseau " + ecrire(netO, 0) + " → broadcast <code>" + intToIp(broadcast) + "</code>" +
      " (le réseau suivant commence juste après).</p>" + verif;
  }

  function toSup(n) {
    var sup = "⁰¹²³⁴⁵⁶⁷⁸⁹";
    return String(n).split("").map(function (d) { return sup[d]; }).join("");
  }

  function render(root, text) {
    var out = root.querySelector(".tssr-calc-out");
    var parsed = parse(text);
    if (!parsed) {
      out.innerHTML = '<p class="tssr-calc-error">Format attendu : <code>192.168.1.10/24</code> ou <code>192.168.1.10 255.255.255.0</code></p>';
      return;
    }

    var rows = compute(parsed).map(function (row) {
      return "<dt>" + row[0] + "</dt><dd>" + row[1] + "</dd>";
    }).join("");

    // On garde l'explication ouverte ou fermée d'une frappe à l'autre
    var old = out.querySelector(".tssr-calc-steps");
    var ouvert = old ? old.open : true;

    out.innerHTML =
      '<div class="tssr-calc-bin"><small>En binaire (réseau | hôte)</small><code>' +
      binaryHtml(parsed.ip, parsed.cidr) + "</code></div>" +
      "<dl>" + rows + "</dl>" +
      '<details class="tssr-calc-steps"' + (ouvert ? " open" : "") + ">" +
      "<summary>🔎 Comment on trouve le broadcast, étape par étape</summary>" +
      broadcastSteps(parsed) + "</details>";
  }

  function init(root) {
    root.innerHTML =
      '<label class="tssr-calc-label">🧮 Tape une adresse et son masque' +
      '<input type="text" spellcheck="false" autocomplete="off"></label>' +
      '<div class="tssr-calc-out"></div>';

    var input = root.querySelector("input");
    input.value = root.dataset.ip || "192.168.1.10/24";
    // "input" se déclenche à chaque frappe : le résultat suit en direct
    input.addEventListener("input", function () { render(root, input.value); });
    render(root, input.value);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".tssr-calc").forEach(init);
  });

  return { parse: parse, compute: compute };
})();
