# Module 7 : Les publications centrales - Amélioration continue des services

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Comprendre l'**amélioration continue des services** et la **roue de Deming** (PDCA).

!!! abstract "En clair"
    Un service n'est jamais « fini » : on **mesure** ce qu'il donne, on **compare** avec ce qu'on a promis (SLA), on **corrige**, puis on recommence. C'est la **roue de Deming** : **P**lanifier, **D**éployer, **C**ontrôler, **A**juster.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 3 · compétence 10 : Superviser** (les mesures et indicateurs) et **CCP 1 · compétence 3** (enquêtes de satisfaction, amélioration du support).

**① La roue de Deming (PDCA)**

```mermaid
flowchart LR
    P["PLAN<br/>planifier :<br/>objectif, actions"] --> D["DO<br/>faire :<br/>mettre en œuvre"]
    D --> C["CHECK<br/>vérifier :<br/>mesurer les résultats"]
    C --> A["ACT<br/>ajuster :<br/>corriger, standardiser"]
    A --> P
```

**② Quelles mesures, pour qui ?**

```mermaid
flowchart LR
    T["Métriques techniques<br/>CPU, disque, temps de réponse"] --> I["Interne à la DSI<br/>(pas pour le client)"]
    PR["Métriques de processus<br/>délai de traitement des tickets"] --> I
    S["Métriques de service<br/>disponibilité, respect du SLA"] --> C["Communiquées au client"]
```

## 📖 Cours consolidé

### 1. Les objectifs

- **Analyser** les résultats des contrats (**SLA**, **OLA**, **UC**).
- Trouver et mettre en œuvre les actions qui **améliorent** les services.
- Améliorer la **rentabilité sans baisser la qualité** (efficience) et la **relation client**.
- Vérifier que les méthodes de gestion sont **efficaces**.

### 2. Les missions

Analyser les **tendances**, mener des **enquêtes de satisfaction** et des **audits internes**, faire des **recommandations**, conduire des **revues** d'amélioration.

### 3. Les indicateurs

| Sigle | Sens |
|---|---|
| **KPI** (*Key Performance Indicator*) | Indicateur **chiffré** de performance (ex. % de tickets résolus en moins de 8 h) |
| **CSF** (*Critical Success Factor*) | Facteur **clé de succès** : ce qui doit absolument réussir (ex. « un support réactif ») |
| **Base de référence** (*baseline*) | Le **point de départ** mesuré, pour comparer ensuite |

| Type de mesure | Exemple | Pour qui ? |
|---|---|---|
| **Technique** | Charge CPU, espace disque | DSI seulement |
| **De processus** | Temps moyen de traitement d'un ticket | DSI |
| **De service** | Disponibilité de la messagerie sur le mois | **Le client** |

### 4. La roue de Deming

| Étape | En clair | Exemple au support |
|---|---|---|
| **Plan** | Fixer un objectif et un plan | « Résoudre 80 % des tickets en N1 » |
| **Do** | Agir | Rédiger 20 articles de base de connaissances |
| **Check** | Mesurer | Taux de résolution en N1 le mois suivant |
| **Act** | Corriger, généraliser | Ajouter les articles manquants, former l'équipe |

### 5. 📚 Le détail du support de cours : la cale sous la roue

Dans le schéma du support, la roue de Deming **monte une pente** : chaque tour fait progresser la qualité. Sous la roue, il y a une **cale**.

```mermaid
flowchart LR
    R["🔄 Roue PDCA<br/>(un tour = une amélioration)"] -->|"monte la pente"| Q["📈 Qualité plus élevée"]
    CALE["🧱 Cale = système qualité<br/>procédures, standards,<br/>documentation, base de connaissances"] -.->|"empêche de redescendre"| R
```

- La **cale** représente le **système qualité** : ce que l'on a **standardisé** à l'étape **Act** (procédures écrites, modèles, articles de la base de connaissances, formations).
- Son rôle : **empêcher la roue de reculer**. Sans elle, l'amélioration se perd dès que la personne qui l'a portée change de poste.
- 👉 Au support, c'est concret : une solution trouvée une fois et **non documentée** sera recherchée de nouveau la prochaine fois. Écrire l'article dans GLPI, c'est **poser la cale**.

!!! tip "À retenir"
    **Roue** = l'amélioration qui avance · **pente** = la qualité qui monte · **cale** = le système qualité qui **garde l'acquis**.

### 6. 📚 ITIL 4 : le modèle d'amélioration continue (nouveau support RES24_0070B)

Dans ITIL 4, l'amélioration continue est à la fois un **composant du système de valeur** (présent à **tous** les niveaux) et une **activité de la chaîne de valeur**, « **Améliorer** » (voir le [module 1](../module-1-presentation-d-itil-et-gestion-de-parc/index.md)). Le référentiel la décrit avec un **modèle officiel en sept étapes** :

```mermaid
flowchart TD
    E1["1 · Quelle est la vision ?<br/>vision, mission, buts métier"] --> E2["2 · Où sommes-nous actuellement ?<br/>évaluer le point de départ"]
    E2 --> E3["3 · Où voulons-nous être ?<br/>cibles mesurables"]
    E3 --> E4["4 · Comment y parvenir ?<br/>plan d'amélioration"]
    E4 --> E5["5 · Agir<br/>exécuter les actions"]
    E5 --> E6["6 · Y sommes-nous parvenus ?<br/>métriques et KPI"]
    E6 --> E7["7 · Comment maintenir l'élan ?"]
    E7 -->|"nouveau cycle"| E1
```

| Étape du modèle ITIL 4 | Équivalent PDCA | Exemple au support |
|---|---|---|
| 1 · **Quelle est la vision ?** | Plan | « Un support que les utilisateurs recommandent » |
| 2 · **Où sommes-nous actuellement ?** | Plan (la **baseline**) | 55 % des tickets résolus en N1, satisfaction 6/10 |
| 3 · **Où voulons-nous être ?** | Plan (cibles **mesurables**) | 75 % en N1 et 8/10 dans six mois |
| 4 · **Comment y parvenir ?** | Plan | Base de connaissances, gabarits, formation |
| 5 · **Agir** | Do | Rédiger les articles, former l'équipe |
| 6 · **Y sommes-nous parvenus ?** | Check (**KPI**) | Mesurer le taux N1 et refaire l'enquête |
| 7 · **Comment maintenir l'élan ?** | Act | Standardiser, puis repartir sur une nouvelle vision |

💡 Le support le dit : on peut **préférer la roue de Deming**, plus simple à saisir, dont le fonctionnement est **exactement le même** sur le fond.

**La roue de Deming, définitions du nouveau support** :

- **Plan** : établir les **objectifs** et les processus nécessaires pour produire la valeur attendue ;
- **Do** : réaliser les actions, **créer** le produit ou le service ;
- **Check** : analyser les **retours** et les **métriques**, rechercher les **écarts** avec l'objectif ;
- **Act** : **corriger** les écarts significatifs en cherchant leur **cause première** (*root cause*), et **standardiser**.

👉 La cale « **Standard** » sous la roue : les acquis formalisés à chaque tour (procédures, référentiels) pour empêcher la roue de redescendre.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Amélioration continue** | Mesurer → comparer aux SLA → améliorer |
| **PDCA** | Plan, Do, Check, Act |
| **KPI** | Indicateur chiffré de performance |
| **CSF** | Facteur clé de succès |
| **Baseline** | Point de départ mesuré |
| **Métriques de service** | Les seules communiquées au client |
| **Modèle ITIL 4** | 7 étapes : vision → où sommes-nous → où voulons-nous être → comment → agir → y sommes-nous → maintenir l'élan |
| **Root cause** | Cause première d'un écart, recherchée à l'étape Act |

### ⚠️ Les pièges

- **KPI** = un **chiffre** · **CSF** = un **objectif qualitatif** à atteindre.
- On ne montre **pas** les métriques **techniques** au client : il veut savoir si **son service** marche.
- La **cale** sous la roue n'est pas un frein à l'amélioration : c'est le **système qualité** qui empêche de **revenir en arrière**.
- Le PDCA **ne s'arrête jamais** : après **Act**, on repart sur un nouveau **Plan**.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Les utilisateurs se plaignent du support. Applique le PDCA."
    **Plan** : mesurer la satisfaction actuelle (baseline) et viser un objectif · **Do** : actions (base de connaissances, formation, horaires) · **Check** : nouvelle enquête, KPI de délai · **Act** : garder ce qui marche, corriger le reste, et recommencer.

??? question "2. Même situation, mais avec le modèle d'amélioration continue d'ITIL 4. Déroule les 7 étapes."
    1 · **Vision** : un support réactif et apprécié · 2 · **Où sommes-nous ?** satisfaction actuelle, délais moyens (baseline) · 3 · **Où voulons-nous être ?** une cible chiffrée et datée · 4 · **Comment ?** plan d'actions · 5 · **Agir** · 6 · **Y sommes-nous parvenus ?** mesurer les KPI et refaire l'enquête · 7 · **Maintenir l'élan** : standardiser ce qui marche, puis un nouveau cycle. C'est le PDCA en plus détaillé.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-7-les-publications-centrales-amelioration-continue-des-services"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-7-les-publications-centrales-amelioration-continue-des-services-data">
[
  {
    "question": "Que signifie PDCA ?",
    "options": [
      "Plan, Do, Check, Act",
      "Prepare, Deploy, Control, Audit",
      "Process, Data, Change, Action",
      "Plan, Design, Create, Apply"
    ],
    "correctIndex": 0,
    "explanation": "La roue de Deming : planifier, faire, vérifier, ajuster, puis recommencer."
  },
  {
    "question": "Quelles métriques communique-t-on au client ?",
    "options": [
      "Les métriques techniques",
      "Les métriques de service",
      "Les métriques de processus internes",
      "Aucune"
    ],
    "correctIndex": 1,
    "explanation": "Le client s'intéresse à son service (disponibilité, respect du SLA), pas à la charge CPU."
  },
  {
    "question": "Qu'est-ce qu'un KPI ?",
    "options": [
      "Un contrat avec un fournisseur",
      "Un indicateur clé de performance chiffré",
      "Un type de changement",
      "Une base de connaissances"
    ],
    "correctIndex": 1,
    "explanation": "Key Performance Indicator : par exemple le pourcentage de tickets résolus dans les délais."
  },
  {
    "question": "Dans le PDCA, à quelle étape mesure-t-on les résultats ?",
    "options": [
      "Plan",
      "Do",
      "Check",
      "Act"
    ],
    "correctIndex": 2,
    "explanation": "Check = vérifier, mesurer. Act = corriger et généraliser."
  },
  {
    "question": "Quels contrats l'amélioration continue analyse-t-elle ?",
    "options": [
      "SLA, OLA et UC",
      "Seulement les licences",
      "Les contrats de travail",
      "Les RFC"
    ],
    "correctIndex": 0,
    "explanation": "Elle compare les résultats aux engagements pris avec le client (SLA), en interne (OLA) et avec les prestataires (UC)."
  },
  {
    "question": "Sur le schéma de la roue de Deming, que représente la cale placée sous la roue ?",
    "options": [
      "Le budget de la DSI",
      "Le système qualité, qui empêche la roue de reculer",
      "Le CAB, qui bloque les changements",
      "Les incidents qui freinent l'amélioration"
    ],
    "correctIndex": 1,
    "explanation": "La cale = procédures, standards, documentation : ce qui a été standardisé à l'étape Act garde l'acquis."
  },
  {
    "question": "Un technicien trouve la solution d'une panne récurrente et rédige un article dans la base de connaissances. Dans l'image de la roue, que fait-il ?",
    "options": [
      "Il fait tourner la roue à l'envers",
      "Il pose la cale : l'amélioration ne sera pas perdue",
      "Il saute l'étape Check",
      "Il ouvre un changement d'urgence"
    ],
    "correctIndex": 1,
    "explanation": "Documenter, c'est standardiser (Act) : la solution reste disponible même si le technicien part."
  },
  {
    "question": "In the Deming cycle, what comes after Check?",
    "options": [
      "Plan",
      "Do",
      "Act",
      "Close"
    ],
    "correctIndex": 2,
    "explanation": "Plan → Do → Check → Act, then the cycle starts again."
  },
  {
    "question": "Combien d'étapes compte le modèle d'amélioration continue d'ITIL 4 ?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Sept étapes, de « Quelle est la vision ? » à « Comment maintenir l'élan ? ». Sur le fond, il fonctionne comme le PDCA."
  },
  {
    "question": "Dans le modèle ITIL 4, à quelle étape mesure-t-on les KPI pour vérifier l'atteinte des cibles ?",
    "options": [
      "Où sommes-nous actuellement ?",
      "Y sommes-nous parvenus ?",
      "Quelle est la vision ?",
      "Agir"
    ],
    "correctIndex": 1,
    "explanation": "« Y sommes-nous parvenus ? » évalue les métriques et les KPI. « Où sommes-nous actuellement ? » mesure le point de départ (baseline)."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-7-les-publications-centrales-amelioration-continue-des-services",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-7-les-publications-centrales-amelioration-continue-des-services-data",
    });
  });
</script>
