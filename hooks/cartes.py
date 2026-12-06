"""
hooks/cartes.py : fabrique les cartes de révision (page Révisions > Cartes).

À chaque construction du site (mkdocs build / serve), ce script lit les
tableaux de certaines pages et en fait des cartes question → réponse,
écrites dans site/assets/cartes.json :

  - fiches de révision  (docs/revisions/fiche-*.md)  : section « 📝 L'essentiel » ;
  - mémos de commandes  (docs/revisions/memo-commandes-*.md) : tous les tableaux,
    la question est la colonne « Rôle » / « À quoi ça sert » ;
  - TP                  (docs/travaux-pratiques/**/tp-*.md) : onglet « 🧠 À retenir ».

Rien à faire pour ajouter des cartes : il suffit d'ajouter une ligne dans
un de ces tableaux. Une carte garde le même identifiant tant que sa page et
sa question ne changent pas, donc la progression est conservée.
"""
import hashlib
import html
import json
import os
import re

QUESTION_COL = re.compile(r"^(rôle|à quoi)", re.I)
CODE = re.compile(r"`([^`]+)`")
KEYS = re.compile(r"\+\+([^+ ]+(?:\+[^+ ]+)*)\+\+")


def _inline(txt):
    """Markdown d'une cellule → HTML sûr (code, gras, italique, liens, touches)."""
    morceaux = []

    def garde(m):
        morceaux.append("<code>" + html.escape(m.group(1)) + "</code>")
        return "\x00%d\x00" % (len(morceaux) - 1)

    txt = CODE.sub(garde, txt.replace("\\|", "|"))
    txt = html.escape(txt, quote=False)
    txt = KEYS.sub(lambda m: "+".join("<kbd>%s</kbd>" % k for k in m.group(1).split("+")), txt)
    txt = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", txt)
    txt = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", txt)
    txt = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", txt)
    txt = re.sub(r"\x00(\d+)\x00", lambda m: morceaux[int(m.group(1))], txt)
    return txt.strip()


def _texte(txt):
    """Version texte brut (pour l'identifiant et les tests de contenu)."""
    return re.sub(r"[*`]", "", txt).strip()


def _cellules(ligne):
    """Découpe une ligne de tableau ; les | entre accents graves restent dans la cellule."""
    ligne = ligne.strip()
    if ligne.startswith("|"):
        ligne = ligne[1:]
    if ligne.endswith("|") and not ligne.endswith("\\|"):
        ligne = ligne[:-1]
    cells, cur, code, i = [], "", False, 0
    while i < len(ligne):
        c = ligne[i]
        if c == "\\" and i + 1 < len(ligne) and ligne[i + 1] == "|":
            cur += "\\|"
            i += 2
            continue
        if c == "`":
            code = not code
        if c == "|" and not code:
            cells.append(cur.strip())
            cur = ""
        else:
            cur += c
        i += 1
    cells.append(cur.strip())
    return cells


def _tableaux(lignes, contexte=""):
    """Rend (contexte, en-têtes, lignes) pour chaque tableau des lignes données."""
    i, n = 0, len(lignes)
    while i < n:
        brut = lignes[i].strip()
        m = re.match(r"^#{2,4}\s+(.*)$", brut) or re.match(r'^===\s+"(.*)"$', brut) \
            or re.match(r"^\*\*([^*]+)\*\*\s*$", brut)
        if m:
            contexte = re.sub(r"\s*\{.*\}$", "", m.group(1)).strip()
        if brut.startswith("|") and i + 1 < n and re.match(r"^\|?\s*:?-{2,}", lignes[i + 1].strip()):
            entetes = [_texte(h) for h in _cellules(brut)]
            j, rangs = i + 2, []
            while j < n and lignes[j].strip().startswith("|"):
                rangs.append(_cellules(lignes[j]))
                j += 1
            yield contexte, entetes, rangs
            i = j
            continue
        i += 1


def _cartes_du_tableau(entetes, rangs, memo):
    if not entetes or entetes[0] in ("#", "") or len(entetes) < 2:
        return
    qi = next((k for k, h in enumerate(entetes) if k and QUESTION_COL.match(h)), None)
    if qi is None:
        if memo and len(entetes) > 2:
            return                      # tableau de mémo sans colonne « rôle » : on ignore
        qi = 0
    for r in rangs:
        r = (r + [""] * len(entetes))[: len(entetes)]
        q = r[qi]
        if not _texte(q) or re.fullmatch(r"\d+", _texte(q)):
            continue
        autres = [(entetes[k], r[k]) for k in range(len(entetes)) if k != qi and _texte(r[k]) not in ("", "—", "-")]
        if not autres:
            continue
        hq = entetes[qi]
        question = (hq + " " if hq.endswith(("…", "...")) else "") + q
        if len(autres) == 1 and len(entetes) == 2:
            reponse = _inline(autres[0][1])
        else:
            reponse = "<br>".join("<b>%s</b> : %s" % (html.escape(h), _inline(v)) for h, v in autres)
        yield _texte(question), _inline(question), reponse


def _region(texte, debut, fin):
    """Les lignes entre une ligne qui commence par `debut` et la prochaine qui correspond à `fin`."""
    lignes, dedans, out = texte.splitlines(), False, []
    for l in lignes:
        if not dedans:
            if l.startswith(debut):
                dedans = True
            continue
        if re.match(fin, l):
            break
        out.append(l)
    return out


def _titre(texte, chemin):
    m = re.search(r"^#\s+(.+)$", texte, re.M)
    t = m.group(1).strip() if m else os.path.basename(chemin)
    return re.sub(r"^(Fiche|Mémo)\s*·\s*", "", t)


def _url(rel):
    rel = rel.replace("\\", "/")[:-3]
    return (rel[: -len("index")] if rel.endswith("index") else rel + "/")


def construire(docs_dir):
    sources = []
    rev = os.path.join(docs_dir, "revisions")
    for f in sorted(os.listdir(rev)):
        if f.startswith("fiche-") and f.endswith(".md"):
            sources.append(("Fiches de révision", os.path.join(rev, f), "fiche"))
    for f in sorted(os.listdir(rev)):
        if f.startswith("memo-commandes-") and f.endswith(".md"):
            sources.append(("Mémos de commandes", os.path.join(rev, f), "memo"))
    tp = os.path.join(docs_dir, "travaux-pratiques")
    for racine, _, fichiers in sorted(os.walk(tp)):
        for f in sorted(fichiers):
            if f.startswith("tp-") and f.endswith(".md"):
                sources.append(("Travaux pratiques", os.path.join(racine, f), "tp"))

    cartes, vus = [], set()
    for groupe, chemin, sorte in sources:
        with open(chemin, encoding="utf-8") as fh:
            texte = fh.read()
        if sorte == "fiche":
            lignes = _region(texte, "## 📝", r"^##\s")
        elif sorte == "tp":
            lignes = _region(texte, '=== "🧠 À retenir"', r"^(===\s|#{1,2}\s)")
        else:
            lignes = texte.splitlines()
        if not lignes:
            continue
        rel = os.path.relpath(chemin, docs_dir)
        paquet = _titre(texte, chemin)
        depart = {"fiche": "📝 L'essentiel", "tp": "🧠 À retenir"}.get(sorte, "")
        for contexte, entetes, rangs in _tableaux(lignes, depart):
            for brut, question, reponse in _cartes_du_tableau(entetes, rangs, sorte == "memo"):
                ident = hashlib.sha1((rel.replace("\\", "/") + "|" + brut).encode("utf-8")).hexdigest()[:10]
                if ident in vus:
                    continue
                vus.add(ident)
                cartes.append({
                    "id": ident, "g": groupe, "p": paquet, "c": contexte,
                    "q": question, "r": reponse, "u": _url(rel),
                })
    return cartes


def on_post_build(config, **kwargs):
    cartes = construire(config["docs_dir"])
    dossier = os.path.join(config["site_dir"], "assets")
    os.makedirs(dossier, exist_ok=True)
    with open(os.path.join(dossier, "cartes.json"), "w", encoding="utf-8") as fh:
        json.dump(cartes, fh, ensure_ascii=False, separators=(",", ":"))
