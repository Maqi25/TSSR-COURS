# Module 1 : Présentation d'ITIL et gestion de parc

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Savoir **ce qu'est ITIL**, d'où il vient et **qui** le fait vivre.

!!! abstract "En clair"
    **ITIL** est un **recueil de bonnes pratiques** pour gérer l'informatique d'une entreprise **comme un service** rendu à des clients. Ce n'est ni un logiciel ni une loi : c'est une **méthode** et un **vocabulaire commun** (incident, changement, SLA…) que tu retrouveras dans tous les outils de ticketing comme **GLPI**.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique.** Le référentiel demande de « qualifier et traiter les demandes et incidents », d'appliquer les procédures d'**escalade** et d'assurer la **traçabilité** : c'est exactement le vocabulaire ITIL.

**① ITIL en quelques dates**

```mermaid
flowchart TD
    A["Fin des années 80<br/>Le gouvernement britannique recense<br/>les meilleures pratiques → 42 livres"] --> B["1991<br/>Forum d'utilisateurs<br/>→ l'itSMF"]
    B --> C["2004 · ITIL v2<br/>9 livres · sécurité, SLA<br/>la DSI fournit des SERVICES"]
    C --> D["2007 · ITIL v3<br/>5 livres · cycle de vie des services"]
    D --> E["Janvier 2020 · ITIL 4<br/>dépoussiérage de la v3<br/>Agile, Lean, Cloud"]
```

**② ITIL et les normes**

```mermaid
flowchart LR
    I9["ISO 9001<br/>qualité, tous secteurs"] --> I20["ISO 20000<br/>gestion des services informatiques<br/>13 processus"]
    IT["ITIL<br/>bonnes pratiques"] --> I20
    I20 --> C["Certification de l'entreprise<br/>facilitée par ISO 9001 + ITIL"]
```

**③ Qui fait vivre ITIL ?**

```mermaid
flowchart LR
    O["OGC<br/>propriétaire du référentiel"] --> AX["Axelos (2014)<br/>gère ITIL"]
    AX --> CE["Organismes de certification<br/>APM Group, EXIN, ISEB…"]
    U["itSMF<br/>association d'utilisateurs"]
    F["Formateurs et consultants<br/>certifiés"]
```

## 📖 Cours consolidé

### 1. ITIL, c'est quoi ?

- **ITIL** = *Information Technology Infrastructure Library*, la « bibliothèque pour l'infrastructure informatique ».
- Des **bonnes pratiques** pour un système d'information **efficace** (il atteint ses objectifs) et **efficient** (sans gaspiller de ressources).
- Il apporte : les **bonnes pratiques** de gestion des services, un **langage commun** et un **cadre de travail**.
- L'idée clé de la v3 : passer d'une informatique gérée **en projets** à une informatique gérée **en services**, tournée vers le client.
- Aujourd'hui, ITIL est **le référentiel international** de gestion des services informatiques.

### 2. L'historique

| Date | Étape | Ce qui change |
|---|---|---|
| Fin des années 80 | Étude nationale du gouvernement britannique sur les pratiques de son administration | On garde les meilleures pour **homogénéiser** le traitement des informations → 42 livres baptisés « ITIL » · l'informatique **fournit des moyens** |
| 1991 | Création d'un forum où les utilisateurs d'ITIL échangent idées et expériences | Devient l'**itSMF** |
| 2004 | **ITIL v2** (9 livres) | Processus de **sécurité**, **SLA** · l'informatique **fournit des services** |
| 2007 | **ITIL v3** (5 livres) | Le **cycle de vie des services** (module 2) : *Service Strategy*, *Service Design*, *Service Transition*, *Service Operation*, *Continual Service Improvement* |
| Janvier 2020 · **ITIL 4** | 4ᵉ génération industrielle | Pas une nouvelle version : un **dépoussiérage** de la v3 avec l'**Agile**, le **Lean** et le **Cloud** |

💡 ITIL appartient aujourd'hui à **PeopleCert**, qui a racheté Axelos en 2021 : c'est elle qui délivre les certifications ITIL 4.

### 3. Les normes à connaître

| Norme | Pour qui ? | Lien avec ITIL |
|---|---|---|
| **ISO 9001** | Tous les secteurs | Système de gestion de la **qualité** par les processus |
| **ISO 20000** | L'informatique | **13 processus** de gestion des services, tous décrits dans ITIL · certification facilitée si l'on a déjà **ISO 9001** et **ITIL v2 minimum** |

📌 ITIL **n'est pas une norme** : on ne « certifie » pas une entreprise ITIL. On certifie des **personnes** (ITIL Foundation…) et des **entreprises ISO 20000**.

### 4. Les acteurs

| Acteur | Rôle |
|---|---|
| **OGC** (*Office of Government Commerce*) | Office public britannique du commerce, **propriétaire** du référentiel : il **initialise et contrôle les publications** |
| **Axelos** | Société créée en 2014 **par l'OGC** pour **gérer ITIL** |
| **Organismes de certification** | Gèrent les certifications et les examens, et **définissent un langage commun** : APM Group, EXIN, ISEB, Loyalist College, Dansk IT, DF Certifiering |
| **itSMF** | Association d'**utilisateurs** qui partagent leurs expériences |
| **Formateurs et consultants** | Accrédités, certifiés ITIL |

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **ITIL** | Bonnes pratiques de gestion des services informatiques |
| **Apport** | Bonnes pratiques + langage commun + cadre de travail |
| **v2 (2004)** | 9 livres, sécurité, SLA |
| **v3 (2007)** | 5 livres, cycle de vie des services |
| **ITIL 4** | Dépoussiérage de la v3 : Agile, Lean, Cloud |
| **ISO 20000** | Norme des services informatiques, 13 processus |
| **itSMF** | Association des utilisateurs d'ITIL |
| **Fin des années 80** | 42 livres · l'informatique fournit des **moyens** |
| **OGC** | Propriétaire d'ITIL · **Axelos** (2014) le gère |

### ⚠️ Les pièges

- ITIL est un **référentiel de bonnes pratiques**, **pas une norme** ni une obligation.
- **ISO 9001** = qualité en général · **ISO 20000** = services **informatiques**.
- ITIL 4 n'**efface** pas la v3 : il la modernise.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Ton responsable dit « on applique ITIL ». Qu'est-ce que ça change pour toi, technicien support ?"
    Tu utilises un **vocabulaire commun** (incident, demande, changement, problème), tu **enregistres** chaque demande dans l'outil de tickets, tu respectes les **délais** promis et les **procédures d'escalade**. C'est ce que demande le référentiel TSSR : qualifier, traiter, tracer.

??? question "2. Une entreprise veut prouver à ses clients la qualité de sa gestion informatique. Peut-elle être « certifiée ITIL » ?"
    **Non** : ITIL n'est pas une norme. Elle peut viser la certification **ISO 20000**, facilitée si elle applique déjà ITIL (et ISO 9001). Les **personnes**, elles, peuvent passer une certification ITIL.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc-data">
[
  {
    "question": "Que signifie ITIL ?",
    "options": [
      "Information Technology Infrastructure Library",
      "International Technology Internet Language",
      "IT Incident Library",
      "Information Technology Integrated Logistics"
    ],
    "correctIndex": 0,
    "explanation": "ITIL = Information Technology Infrastructure Library, une bibliothèque de bonnes pratiques."
  },
  {
    "question": "ITIL est…",
    "options": [
      "Une loi européenne",
      "Un logiciel de tickets",
      "Un référentiel de bonnes pratiques",
      "Une norme ISO obligatoire"
    ],
    "correctIndex": 2,
    "explanation": "ITIL décrit des bonnes pratiques et un vocabulaire commun. Ce n'est ni une loi, ni un logiciel, ni une norme."
  },
  {
    "question": "Quelle norme internationale est spécifique à la gestion des services informatiques ?",
    "options": [
      "ISO 9001",
      "ISO 20000",
      "ISO 14001",
      "ISO 27001"
    ],
    "correctIndex": 1,
    "explanation": "ISO 20000 définit 13 processus de gestion des services informatiques, tous décrits dans ITIL. ISO 9001 concerne la qualité en général."
  },
  {
    "question": "Quelle version d'ITIL introduit le cycle de vie des services ?",
    "options": [
      "ITIL v1",
      "ITIL v2",
      "ITIL v3",
      "ITIL 4"
    ],
    "correctIndex": 2,
    "explanation": "ITIL v3 (2007), avec ses 5 livres, organise tout autour du cycle de vie des services."
  },
  {
    "question": "Qu'apporte ITIL 4 par rapport à la v3 ?",
    "options": [
      "Il remplace tous les processus",
      "Il intègre l'Agile, le Lean et le Cloud",
      "Il supprime les SLA",
      "Il ne concerne que les serveurs"
    ],
    "correctIndex": 1,
    "explanation": "ITIL 4 dépoussière la v3 en gardant ses principes, et intègre l'Agile, le Lean et le Cloud."
  },
  {
    "question": "Qu'est-ce que l'itSMF ?",
    "options": [
      "Un organisme d'examen",
      "Une association d'utilisateurs d'ITIL",
      "Le propriétaire d'ITIL",
      "Un logiciel de CMDB"
    ],
    "correctIndex": 1,
    "explanation": "L'itSMF (IT Service Management Forum) est né du forum d'utilisateurs créé en 1991."
  },
  {
    "question": "Quelle version d'ITIL a introduit les SLA et les processus de sécurité ?",
    "options": [
      "ITIL v2 (2004)",
      "ITIL v3 (2007)",
      "ITIL 4",
      "La version de 1980"
    ],
    "correctIndex": 0,
    "explanation": "ITIL v2 (9 livres) ajoute la sécurité et les SLA : la DSI devient un fournisseur de services."
  },
  {
    "question": "À la fin des années 80, pourquoi le gouvernement britannique crée-t-il ITIL ?",
    "options": [
      "Pour vendre un logiciel de tickets",
      "Pour homogénéiser le traitement des informations en gardant les meilleures pratiques",
      "Pour créer une norme ISO obligatoire",
      "Pour remplacer les techniciens par des processus automatiques"
    ],
    "correctIndex": 1,
    "explanation": "Une étude nationale recense les pratiques de l'administration et garde les meilleures, pour homogénéiser le traitement des informations : 42 livres baptisés ITIL."
  },
  {
    "question": "Quel acteur initialise et contrôle les publications d'ITIL, dont il est propriétaire ?",
    "options": [
      "L'itSMF",
      "EXIN",
      "L'OGC (Office of Government Commerce)",
      "L'ISO"
    ],
    "correctIndex": 2,
    "explanation": "L'OGC, office public britannique du commerce, est propriétaire du référentiel. Il a créé Axelos en 2014 pour gérer ITIL."
  },
  {
    "question": "Qu'est-ce qui facilite la certification ISO 20000 d'une entreprise ?",
    "options": [
      "Avoir ISO 9001 et appliquer ITIL v2 minimum",
      "Avoir un serveur GLPI",
      "Avoir des techniciens certifiés EXIN uniquement",
      "Rien : elle est automatique"
    ],
    "correctIndex": 0,
    "explanation": "Selon le support de cours, la certification ISO 20000 est facilitée si l'on possède ISO 9001 et ITIL v2 minimum."
  },
  {
    "question": "Which statement about ITIL is correct?",
    "options": [
      "ITIL is a mandatory standard",
      "ITIL is a set of best practices for IT service management",
      "ITIL is a ticketing software",
      "ITIL only applies to networks"
    ],
    "correctIndex": 1,
    "explanation": "ITIL is a framework of best practices for IT service management (question en anglais, comme à l'examen)."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc-data",
    });
  });
</script>
