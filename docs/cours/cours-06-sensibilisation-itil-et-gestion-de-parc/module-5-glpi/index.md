# Module 5 : GLPI

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Découvrir **GLPI**, l'outil libre de **gestion de parc** et de **centre de services**, ses deux interfaces et surtout ses **recherches**.

!!! abstract "En clair"
    GLPI, c'est **l'inventaire** de tout le matériel et les logiciels de l'entreprise **et** l'outil de **tickets** du support, dans une seule application web. Savoir y **chercher vite** (« tous les PC Windows 10 achetés avant 2020 ») est une compétence de tous les jours.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique** (outil de tickets, traçabilité) et **compétence 2 : Assurer le déploiement des équipements numériques** (inventaire et cycle de vie du matériel).

**① GLPI : deux interfaces, deux publics**

```mermaid
flowchart LR
    U["👤 Utilisateur"] --> S["Interface SIMPLIFIÉE<br/>créer et suivre ses tickets,<br/>réservations, FAQ"]
    T["🧑‍💻 Technicien, admin"] --> N["Interface STANDARD<br/>tous les modules selon les droits<br/>vues personnelle, groupe, globale"]
```

**② Ce que gère GLPI**

```mermaid
flowchart TD
    G["GLPI<br/>Gestion Libre de Parc Informatique<br/>libre (GPL), conforme ITIL"] --> P["Parc<br/>matériel, composants, réseau,<br/>logiciels, licences"]
    G --> A["Assistance<br/>tickets, SLA, base de connaissances"]
    G --> F["Administratif et financier<br/>contrats, garanties, cycle de vie"]
```

**③ Les caractères spéciaux de recherche**

```mermaid
flowchart LR
    A["^PC<br/>commence par PC"] --- B["2020$<br/>finit par 2020"]
    B --- C["^PC-COMPTA$<br/>valeur exacte"]
    C --- D["NULL<br/>champ vide"]
    D --- E["&lt;6 ou &gt;6<br/>dates : en mois"]
```

## 📖 Cours consolidé

### 1. GLPI en bref

- **GLPI** = *Gestion Libre de Parc Informatique* : logiciel **libre** (licence **GPL**), en plusieurs langues, avec des **plugins**, installable sous **Linux ou Windows**.
- C'est un outil **ITSM** (*IT Service Management*) **conforme à ITIL** : **gestion de parc** + **centre de services**.
- Pour les petits comme les grands systèmes d'information.

### 2. Ce que contient le parc

Inventaire **matériel** (vue détaillée, connexions), **composants** internes, **réseau** (cartographie), **systèmes d'exploitation**, **logiciels et licences**, **cycle de vie** et **historique** de chaque élément, **réservation** de matériel, informations **administratives et financières**.

### 3. Les deux interfaces

| Interface | Pour qui ? | Ce qu'on y fait |
|---|---|---|
| **Simplifiée** | Les **utilisateurs** | Créer un ticket, suivre ses tickets, réservations, **FAQ** |
| **Standard** | **Techniciens et administrateurs** | Tous les modules selon les droits · 3 vues : **personnelle**, **groupe**, **globale** |

### 4. Chercher dans GLPI

| Recherche | Principe |
|---|---|
| **Rapide** | Sur les champs **affichés** |
| **Multicritère** | Plusieurs critères reliés par **ET / OU / ET PAS / OU PAS** · opérateurs : *contient, est, n'est pas, sous, avant, après…* |
| **Avancée** | Avec des **caractères spéciaux** (ci-dessous) |
| **Sauvegardée** | Un nom, une visibilité, une entité : on la relance en un clic |

| Caractère | Effet | Exemple |
|---|---|---|
| `^` | **Commence** par | `^PC` |
| `$` | **Finit** par | `2020$` |
| `^…$` | Valeur **exacte** | `^PC-COMPTA$` |
| `NULL` | Champ **vide** | numéro de série manquant |
| `<6` / `>6` | Dates : il y a **moins / plus de 6 mois** | garanties qui expirent |
| `AAAA-MM-JJ` | Une date précise | `2026-11-20` |

### 5. Travailler sur une liste

- **Colonnes personnalisables**, nombre d'éléments par page, **export** (CSV, PDF…), **corbeille**.
- **Modification massive** : on cherche, on coche les résultats, on applique **la même action** à tous (changer le lieu, le statut, l'utilisateur…).
- **Fiche d'un élément** : tous ses onglets (composants, logiciels, réseau, historique, tickets liés…).

### 6. 📚 Le détail du support de cours

**Les 10 fonctionnalités de gestion de parc** citées par le support :

| | |
|---|---|
| Inventaire **matériel** | **Composants internes** |
| **Vue détaillée**, connexions… | Composants et **cartographie réseau** |
| **Historique** sur les éléments | **Cycle de vie** des matériels |
| **Systèmes d'exploitation** | **Réservation** de matériel |
| Informations **administratives et financières** | **Logiciels et licences** |

**Les interfaces, précisions :**

- **Simplifiée** : l'interface **la plus restrictive**, pour les **utilisateurs finaux** (créer un ticket, suivre ses tickets, réservations, FAQ).
- **Standard** : l'**interface principale**. Tous les modules selon **les droits de chacun**. Elle sert aux tâches des **techniciens**, à l'**administration** et à la **configuration**. Elle a **3 vues de travail** : **personnelle**, **groupe** et **globale**.

**La recherche rapide** (champ « Rechercher » en haut à droite) :

- ne cherche **que sur les champs affichés** ;
- s'étend aux **champs affichés par défaut de tous les éléments d'inventaire** (ordinateurs, imprimantes, logiciels… en même temps) ;
- accepte `^`, `$`, `NULL` et `^…$`, comme la recherche avancée.

**Le menu Parc :**

- affiche **les ordinateurs par défaut** ;
- **🔧 clé** : choisir les **colonnes affichées** ;
- **💾 disquette** : **exporter** (ex. « page courante en PDF paysage », CSV…) ;
- choisir le **nombre d'éléments par page** (20 par défaut), **naviguer** entre les pages ;
- **🗑️ interrupteur** : afficher la **corbeille**.

**La recherche multicritère : l'exemple du support**

```
        Fabricant  est   Dell
ET      Lieu       sous  … > RENNES > BAT1 > SERVICE-INFO
ET      Statut     est   Déployé
ET  ┌─ Téléphone : Modèle  est  7811     ← critère global (sur un autre type d'objet)
```

👉 « Les ordinateurs **Dell**, **déployés**, situés **dans** le service informatique du bâtiment 1 de Rennes (ou un de ses sous-lieux, grâce à **sous**), **et** qui ont un **téléphone** de modèle 7811. »

- Opérateurs logiques : **ET / OU / ET PAS / OU PAS**.
- Critères selon le champ : *contient, est, n'est pas, **sous**, **pas sous**, avant, après…*
- **Critères globaux** : on peut ajouter un critère sur **un autre type d'élément** lié (ici, le téléphone).

**La recherche sauvegardée :**

- se crée avec l'**étoile ☆** à côté de « Rechercher » ;
- on lui donne : un **nom**, une **visibilité** (privée ou publique), une **entité** de rattachement **avec ou sans récursivité** (sous-entités), un **comptage** (auto…) ;
- on la retrouve avec l'**étoile ★** du menu (« Recherches sauvegardées »).

**La modification massive** s'utilise **avec la recherche avancée**, en général sur **tous les éléments retournés**. Les actions du support :

- **Modifier** ;
- **activer les informations financières et administratives** ;
- **mettre à la corbeille** ;
- ajouter ou supprimer **un document** ;
- ajouter ou supprimer **un contrat** ;
- **déverrouiller** les objets ;
- ajouter à la **liste de transfert** (vers une autre entité).

**La fiche d'un élément :**

- s'ouvre **en cliquant** sur l'élément et contient **toutes ses informations** ;
- a un **menu de navigation vertical à gauche** (Systèmes d'exploitation, Composants, Volumes, Logiciels, Connexions, Ports réseau, Gestion, Contrat, Documents, Virtualisation…) ;
- certains onglets sont **communs à tous les éléments** (Historique, Documents…) ;
- l'onglet **« Tous »** affiche **tous les onglets sur la même page** ;
- les flèches **« 1/20 > »** permettent de passer **d'une fiche à la suivante** dans les résultats de la page.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **GLPI** | Gestion Libre de Parc Informatique, libre (GPL), ITSM conforme ITIL |
| **Interface simplifiée** | Utilisateurs : tickets, réservations, FAQ |
| **Interface standard** | Techniciens et admins : tous les modules |
| **`^` / `$` / `^…$`** | Commence / finit / exact |
| **`NULL`** | Champ vide |
| **`<6` sur une date** | Moins de 6 mois |
| **Modification massive** | Même action sur tous les résultats d'une recherche |

### ⚠️ Les pièges

- La recherche **rapide** ne porte que sur les champs **affichés**.
- `^PC$` cherche **exactement** « PC », pas « PC-01 ».
- Une modification massive s'applique à **tous** les résultats : vérifie la recherche avant.
- **Est** = exactement ce lieu · **sous** = ce lieu **et tous ses sous-lieux**.
- `<6` sur une date compte en **mois**, pas en jours.
- La vue **globale** de l'interface standard n'est visible que si tes **droits** le permettent.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Trouve tous les ordinateurs dont le numéro de série n'a jamais été saisi."
    Parc → Ordinateurs → critère **Numéro de série** → valeur **`NULL`**.

??? question "2. 40 PC déménagent du site de Lyon à celui de Nantes. Comment changer leur lieu sans ouvrir 40 fiches ?"
    Recherche **Lieu = Lyon**, coche les résultats, puis **Actions → Modifier** (modification massive) → Lieu = **Nantes**.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-5-glpi"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-5-glpi-data">
[
  {
    "question": "Que signifie GLPI ?",
    "options": [
      "Gestion Libre de Parc Informatique",
      "Gestion Logicielle des Processus Internes",
      "Gestionnaire de Licences et de Produits Informatiques",
      "Guide Libre des Pratiques ITIL"
    ],
    "correctIndex": 0,
    "explanation": "GLPI = Gestion Libre de Parc Informatique, un logiciel libre sous licence GPL."
  },
  {
    "question": "Quelle interface de GLPI est destinée aux utilisateurs finaux ?",
    "options": [
      "L'interface standard",
      "L'interface simplifiée",
      "La console d'administration",
      "Aucune, ils appellent par téléphone"
    ],
    "correctIndex": 1,
    "explanation": "L'interface simplifiée permet de créer et suivre ses tickets, réserver du matériel et consulter la FAQ."
  },
  {
    "question": "Dans une recherche GLPI, que signifie ^PC ?",
    "options": [
      "Le champ finit par PC",
      "Le champ commence par PC",
      "Le champ est vide",
      "Le champ ne contient pas PC"
    ],
    "correctIndex": 1,
    "explanation": "^ = début du champ, $ = fin du champ, ^…$ = valeur exacte."
  },
  {
    "question": "Comment chercher les éléments dont un champ est vide ?",
    "options": [
      "Avec la valeur NULL",
      "Avec la valeur 0",
      "Avec *",
      "Avec ^$ seul"
    ],
    "correctIndex": 0,
    "explanation": "NULL permet de trouver les champs non renseignés."
  },
  {
    "question": "Quel outil permet de changer le lieu de 40 ordinateurs d'un seul coup ?",
    "options": [
      "La recherche sauvegardée",
      "La modification massive",
      "L'interface simplifiée",
      "La corbeille"
    ],
    "correctIndex": 1,
    "explanation": "On sélectionne les résultats d'une recherche puis on applique la même modification à tous."
  },
  {
    "question": "Sous quelle licence GLPI est-il distribué ?",
    "options": [
      "Propriétaire",
      "GPL (libre)",
      "Freeware sans sources",
      "Licence Microsoft"
    ],
    "correctIndex": 1,
    "explanation": "GLPI est un logiciel 100 % libre, sous licence GPL."
  },
  {
    "question": "Quelles sont les 3 vues de travail de l'interface standard ?",
    "options": [
      "Personnelle, groupe et globale",
      "Utilisateur, technicien et admin",
      "Jour, semaine et mois",
      "Parc, assistance et outils"
    ],
    "correctIndex": 0,
    "explanation": "L'interface standard propose une vue personnelle, une vue groupe et une vue globale."
  },
  {
    "question": "Dans une recherche, quelle différence entre « Lieu est Rennes » et « Lieu sous Rennes » ?",
    "options": [
      "Aucune",
      "« sous » inclut aussi tous les sous-lieux de Rennes",
      "« sous » exclut Rennes",
      "« est » inclut les sous-lieux"
    ],
    "correctIndex": 1,
    "explanation": "« sous » parcourt l'arborescence : Rennes, ses bâtiments, ses services…"
  },
  {
    "question": "Quel menu GLPI affiche par défaut la liste des ordinateurs ?",
    "options": [
      "Assistance",
      "Parc",
      "Outils",
      "Configuration"
    ],
    "correctIndex": 1,
    "explanation": "Le menu Parc affiche par défaut les ordinateurs, avec colonnes personnalisables, export et corbeille."
  },
  {
    "question": "Lors de la création d'une recherche sauvegardée, que précise-t-on ?",
    "options": [
      "Un nom, une visibilité, une entité (avec ou sans récursivité) et un comptage",
      "Seulement un mot de passe",
      "Le SLA du ticket",
      "La couleur de l'étoile"
    ],
    "correctIndex": 0,
    "explanation": "Ce sont les 4 réglages d'une recherche sauvegardée dans le support."
  },
  {
    "question": "Quelle action de modification massive permet d'envoyer des éléments vers une autre entité ?",
    "options": [
      "Mettre à la corbeille",
      "Ajouter à la liste de transfert",
      "Déverrouiller les objets",
      "Ajouter un document"
    ],
    "correctIndex": 1,
    "explanation": "La liste de transfert sert à déplacer des éléments d'une entité à une autre."
  },
  {
    "question": "In GLPI's advanced search, which character matches the end of a field?",
    "options": [
      "^",
      "$",
      "*",
      "#"
    ],
    "correctIndex": 1,
    "explanation": "$ marks the end of the field, ^ the beginning."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-5-glpi",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-5-glpi-data",
    });
  });
</script>
