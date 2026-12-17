# Module 9 : Assistance avec GLPI

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Savoir **créer**, **traiter** et **clôturer** un ticket dans **GLPI**, et utiliser la **base de connaissances**.

!!! abstract "En clair"
    Tout passe par un **ticket** : il garde la **trace** de la demande, de ce qui a été fait, et de qui l'a fait. Un bon ticket permet à n'importe quel collègue de reprendre le dossier, et donne des **statistiques** pour améliorer le service.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique** : « qualifier et traiter les demandes et incidents, appliquer les procédures de résolution et d'escalade, assurer la traçabilité ».

**① Le cycle de vie d'un ticket GLPI**

```mermaid
flowchart LR
    N["Nouveau<br/>personne d'attribué"] --> A["En cours (attribué)<br/>un technicien ou un groupe"]
    A --> P["En cours (planifié)<br/>une tâche est planifiée"]
    A --> W["En attente<br/>il manque une information"]
    W --> A
    P --> R["Résolu<br/>une solution est donnée"]
    A --> R
    R --> C["Clos<br/>le demandeur approuve"]
    R -->|"refus (commentaire obligatoire)"| A
```

**② Trois façons de créer un ticket**

```mermaid
flowchart LR
    G["🌐 Interface GLPI<br/>simplifiée, standard,<br/>ou anonyme"] --> T["🎫 Ticket"]
    M["✉️ Mail vers la boîte support<br/>(collecteur)"] --> T
    P["📞 Téléphone<br/>le technicien le saisit"] --> T
```

**③ Qui voit le ticket ?**

```mermaid
flowchart LR
    T["🎫 Ticket"] --> D["Demandeur<br/>a ouvert la demande"]
    T --> AT["Attribué à<br/>techniciens, groupes, fournisseurs<br/>(escalade fonctionnelle)"]
    T --> O["Observateurs<br/>suivent sans traiter<br/>(escalade hiérarchique)"]
```

## 📖 Cours consolidé

### 1. Pourquoi des tickets ?

Un ticket est soit un **incident**, soit une **demande** (module 6). Il apporte : **traçabilité**, **détection des problèmes** (incidents qui se répètent), **répartition des tâches**, **communication** avec l'utilisateur, et des **statistiques**.

Un ticket doit contenir au minimum : le **demandeur**, la **description** claire, la **catégorie**, l'**urgence**, et si possible l'**élément concerné** (son PC, son imprimante).

### 2. Le cycle de vie

| Statut | Signification |
|---|---|
| **Nouveau** | Aucun technicien ni groupe attribué |
| **En cours (attribué)** | Au moins un technicien ou un groupe s'en occupe |
| **En cours (planifié)** | Une **tâche** a été planifiée |
| **En attente** | Il manque un élément (réponse de l'utilisateur, pièce…) : statut mis **à la main** |
| **Résolu** | Une **solution** a été apportée |
| **Clos** | Le demandeur a **approuvé** la solution |

### 3. Traiter un ticket

| Élément | Rôle |
|---|---|
| **Attribution** | Techniciens, **groupes** ou **fournisseurs** chargés du ticket · sert à l'**escalade fonctionnelle** · peut être **automatique** selon des règles |
| **Observateurs** | Reçoivent les notifications **sans traiter** · servent à l'**escalade hiérarchique** |
| **SLA** | Temps de résolution maximum, avec des **niveaux d'escalade** · dépasser l'échéance n'est **pas bloquant**, seulement **signalé** |
| **Validation** | Accord **hiérarchique** demandé (ex. achat), manuel ou automatique, **non bloquant** |
| **Onglet Traitement** | **Suivi** (échanges), **Tâche** (travail réalisé, avec durée), **Solution**, **Document** |
| **Éléments liés** | Le **CI** concerné (PC, imprimante) : aide au diagnostic et aux statistiques, si la **CMDB** est à jour |

**Clôture** : le ticket est **clos** quand le **demandeur approuve** la solution (par le mail ou l'interface simplifiée). En cas de **refus**, un **commentaire est obligatoire** et le ticket repart en traitement.

### 4. La base de connaissances

- Centralise les **solutions** des techniciens et propose une **FAQ** aux utilisateurs.
- Dans GLPI : **Outils → Base de connaissances**.
- Un article a des **cibles** (entité, profil, groupe, utilisateur). **Sans cible, il n'est pas publié** : seul son créateur le voit.
- Gestion des **révisions**, **validation** avant publication, liens avec les **tickets** et le **parc**.
- La **FAQ** (publique) évite la création de tickets : l'utilisateur trouve la réponse seul.

### 5. 📚 Le détail du support de cours

#### Les 3 flux d'entrée, en détail

| Flux | Comment ça marche |
|---|---|
| **Depuis GLPI** | **Anonyme** : un formulaire **sans compte** (si l'administrateur l'autorise) · **Interface simplifiée** (*self-service*) : l'utilisateur remplit un formulaire réduit, il est automatiquement **demandeur** · **Interface standard** : le technicien crée le ticket avec **tous les champs** (demandeur, catégorie, attribution, éléments liés…) |
| **Par mail** | L'utilisateur écrit à la **boîte du support** · un **collecteur** (Configuration → Collecteurs) relève la boîte et **crée le ticket** automatiquement · l'expéditeur devient le **demandeur** · une **réponse** au mail de notification devient un **suivi** du ticket |
| **Par téléphone** | Le technicien **saisit le ticket** pour l'appelant dans l'interface standard · source de la demande = **Téléphone** · le technicien est le **rédacteur**, l'appelant est le **demandeur** |

#### Attribution et observateurs

- **S'attribuer un ticket** : un **raccourci** à côté du champ « Attribué à » permet au technicien de **s'ajouter lui-même** en un clic.
- Un ticket est **visible** par les personnes et groupes **attribués** (en plus du demandeur et des observateurs, selon les droits du profil).
- Les **observateurs** peuvent être ajoutés **à la main** ou **automatiquement** (par exemple par une **règle métier** : le responsable du service est ajouté sur tous les tickets de son équipe).

#### Le SLA dans GLPI

- Un SLA GLPI est de **type « temps de résolution »** (TTR) ou « temps de prise en charge » (TTO).
- On y définit une **durée maximale** : GLPI calcule la **date d'échéance** du ticket, en tenant compte du **calendrier** (heures ouvrées).
- Des **niveaux d'escalade** déclenchent des actions avant ou après l'échéance (prévenir un responsable, changer l'attribution…).

#### La validation, en détail

- Seuls les utilisateurs ayant le **droit de valider** (dans leur **profil**) peuvent être choisis comme **valideurs**.
- On peut faire **plusieurs demandes** de validation sur le même ticket (plusieurs valideurs).
- Un **seuil minimal** de validation (par exemple **50 %**) fixe le pourcentage d'accords nécessaire pour que le ticket soit **validé**.
- Le valideur retrouve ses demandes dans sa **vue personnelle**, dans le bloc **« Vos tickets à valider »**.
- La validation **ne bloque pas** le traitement du ticket.

#### La clôture, en détail

- C'est le **demandeur** qui approuve la solution, ce qui **clôt** le ticket.
- Pour un ticket **créé par téléphone**, c'est le **rédacteur** (le technicien qui l'a saisi) qui peut approuver.
- La clôture peut être :
    - **immédiate** : le ticket passe en **Clos** dès que la solution est approuvée ;
    - **planifiée** : le ticket **résolu** passe **automatiquement** en Clos après un **délai** fixé dans la configuration de l'entité (par exemple 7 jours sans réponse du demandeur).

#### La base de connaissances, en détail

| Option | Effet |
|---|---|
| **Restrictions temporelles** | Un article peut être **visible à partir de** et **jusqu'à** une date (par exemple une procédure valable pendant une migration) |
| **Catégories** | Les articles sont **classés** en catégories (et sous-catégories) pour être retrouvés facilement |
| **Cibles** | **Entité**, **profil**, **groupe** ou **utilisateur** : qui peut lire l'article · sans cible, il n'est pas publié |
| **Mettre en FAQ** | L'article devient visible depuis l'**interface simplifiée** |
| **Gérer** | Le mode du technicien pour **créer, modifier, cibler** les articles (à côté du mode **Rechercher**) |

- La **FAQ** est accessible depuis l'**interface simplifiée** : l'utilisateur voit les **sujets les plus récents** et les **plus populaires**, et peut faire une **recherche**.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Statuts** | Nouveau → En cours (attribué / planifié) → En attente → Résolu → Clos |
| **Résolu / clos** | Solution donnée / solution **approuvée** par le demandeur |
| **Attribué** | Traite le ticket (escalade fonctionnelle) |
| **Observateur** | Suit sans traiter (escalade hiérarchique) |
| **Suivi / tâche / solution** | Échange / travail réalisé / réponse finale |
| **SLA dans GLPI** | Échéance signalée, non bloquante |
| **Article sans cible** | Non publié |
| **FAQ** | Base de connaissances publique pour les utilisateurs |

### ⚠️ Les pièges

- **Résolu ≠ clos** : c'est le **demandeur** qui clôt en approuvant.
- Un **observateur** ne peut pas traiter le ticket.
- Un article **sans cible** reste invisible pour les autres.
- Un ticket mal rédigé = un collègue qui doit **tout redemander**.
- Ticket par **téléphone** : le **demandeur** est l'appelant, le **rédacteur** est le technicien (c'est lui qui peut approuver la solution).
- Le **collecteur** ne crée des tickets que s'il est **configuré** et **actif** : sans lui, les mails restent dans la boîte.
- **Validation** ≠ **clôture** : la validation est un accord **hiérarchique** (achat…), la clôture est l'accord du **demandeur** sur la solution.
- Un valideur doit avoir le **droit de valider** dans son profil, sinon il n'apparaît pas dans la liste.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Tu attends que l'utilisateur te rappelle avec le message d'erreur exact. Quel statut mets-tu ?"
    **En attente** (statut à mettre à la main). Ajoute un **suivi** qui explique ce que tu attends.

??? question "2. Le même problème d'imprimante revient chaque semaine et tu as trouvé la manipulation. Que fais-tu dans GLPI ?"
    Rédige un **article** dans la base de connaissances, donne-lui des **cibles** (le groupe support, voire la **FAQ** si l'utilisateur peut le faire seul), et **lie-le** au ticket. Si l'origine reste inconnue, signale-le pour l'ouverture d'un **problème**.

??? question "3. Un achat de PC demande l'accord de 2 responsables, avec un seuil minimal de 50 %. Un seul a validé. Le ticket est-il validé ?"
    **Oui** : 1 accord sur 2 = **50 %**, le seuil est atteint. Avec un seuil de 100 %, il faudrait les deux accords.

??? question "4. Mme Durand appelle le support : son imprimante ne marche plus. Qui est demandeur, qui est rédacteur, et qui pourra approuver la solution ?"
    **Demandeur** : Mme Durand · **rédacteur** : toi, le technicien qui saisis le ticket (source **Téléphone**) · pour un ticket créé par téléphone, le **rédacteur** peut approuver la solution, donc clore le ticket.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-9-assistance-avec-glpi"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-9-assistance-avec-glpi-data">
[
  {
    "question": "Quel statut GLPI indique qu'une solution a été apportée mais pas encore approuvée ?",
    "options": [
      "Nouveau",
      "En attente",
      "Résolu",
      "Clos"
    ],
    "correctIndex": 2,
    "explanation": "Résolu = solution donnée ; Clos = solution approuvée par le demandeur."
  },
  {
    "question": "Qui clôt normalement un ticket ?",
    "options": [
      "Le technicien seul",
      "Le demandeur, en approuvant la solution",
      "L'observateur",
      "Le fournisseur"
    ],
    "correctIndex": 1,
    "explanation": "La clôture se fait à l'approbation de la solution par le demandeur (ou le rédacteur pour un ticket créé par téléphone)."
  },
  {
    "question": "À quoi servent les observateurs d'un ticket ?",
    "options": [
      "À traiter le ticket",
      "À suivre le ticket sans le traiter, par exemple lors d'une escalade hiérarchique",
      "À valider les achats",
      "À fermer le ticket"
    ],
    "correctIndex": 1,
    "explanation": "Les observateurs reçoivent les notifications sans pouvoir traiter."
  },
  {
    "question": "Un utilisateur refuse la solution. Que se passe-t-il ?",
    "options": [
      "Le ticket est supprimé",
      "Il doit laisser un commentaire et le ticket repart en traitement",
      "Le ticket est clos quand même",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le commentaire est obligatoire en cas de refus."
  },
  {
    "question": "Que se passe-t-il quand l'échéance du SLA d'un ticket est dépassée dans GLPI ?",
    "options": [
      "Le ticket est bloqué",
      "C'est seulement signalé, ce n'est pas bloquant",
      "Le ticket est supprimé",
      "Il est réattribué au client"
    ],
    "correctIndex": 1,
    "explanation": "Le dépassement est informatif ; des niveaux d'escalade peuvent se déclencher."
  },
  {
    "question": "Un article de la base de connaissances sans cible…",
    "options": [
      "Est visible par tout le monde",
      "N'est pas publié : seul son créateur le voit",
      "Est supprimé",
      "Devient une FAQ"
    ],
    "correctIndex": 1,
    "explanation": "Il faut lui ajouter des cibles (entité, profil, groupe, utilisateur) pour le publier."
  },
  {
    "question": "Quelles sont les 3 grandes façons de créer un ticket dans GLPI ?",
    "options": [
      "Interface GLPI, mail, téléphone",
      "SMS, fax, courrier",
      "Uniquement l'interface standard",
      "Teams, Slack, SVI"
    ],
    "correctIndex": 0,
    "explanation": "Depuis GLPI (interfaces simplifiée, standard ou anonyme), par mail via un collecteur, ou par téléphone (le technicien saisit le ticket)."
  },
  {
    "question": "Quel élément de GLPI transforme les mails reçus sur la boîte du support en tickets ?",
    "options": [
      "Le collecteur",
      "Le SLA",
      "La FAQ",
      "Le plugin d'inventaire"
    ],
    "correctIndex": 0,
    "explanation": "Le collecteur relève la boîte mail et crée un ticket ; l'expéditeur devient demandeur."
  },
  {
    "question": "Un ticket a été créé par téléphone. Qui peut approuver la solution ?",
    "options": [
      "Seulement l'administrateur GLPI",
      "Le rédacteur, c'est-à-dire le technicien qui a saisi le ticket",
      "Personne",
      "L'observateur"
    ],
    "correctIndex": 1,
    "explanation": "L'appelant n'a pas forcément accès à GLPI : le rédacteur peut approuver à sa place."
  },
  {
    "question": "Où un valideur retrouve-t-il les demandes de validation qui l'attendent ?",
    "options": [
      "Dans Configuration → Collecteurs",
      "Dans sa vue personnelle, bloc « Vos tickets à valider »",
      "Dans la FAQ",
      "Dans Parc → Ordinateurs"
    ],
    "correctIndex": 1,
    "explanation": "La vue personnelle affiche les tickets à valider ; seul un profil avec le droit de valider peut être valideur."
  },
  {
    "question": "Deux valideurs, seuil minimal de 50 %, un seul a validé. Le ticket est-il validé ?",
    "options": [
      "Non, il faut l'unanimité",
      "Oui, 50 % des accords sont atteints",
      "Non, le ticket est refusé",
      "Le ticket est clos"
    ],
    "correctIndex": 1,
    "explanation": "Le seuil minimal fixe le pourcentage d'accords nécessaire : 1 sur 2 = 50 %."
  },
  {
    "question": "À quoi servent les restrictions temporelles d'un article de la base de connaissances ?",
    "options": [
      "À limiter sa longueur",
      "À le rendre visible seulement entre deux dates",
      "À le supprimer après lecture",
      "À le traduire"
    ],
    "correctIndex": 1,
    "explanation": "Pratique pour une procédure temporaire, par exemple pendant une migration."
  },
  {
    "question": "Que voit l'utilisateur dans la FAQ depuis l'interface simplifiée ?",
    "options": [
      "Tous les tickets des autres utilisateurs",
      "Les sujets les plus récents et les plus populaires, avec une recherche",
      "La CMDB complète",
      "Les SLA"
    ],
    "correctIndex": 1,
    "explanation": "La FAQ aide l'utilisateur à se dépanner seul, ce qui évite des tickets."
  },
  {
    "question": "In GLPI, which ticket status means the requester has approved the solution?",
    "options": [
      "New",
      "Pending",
      "Solved",
      "Closed"
    ],
    "correctIndex": 3,
    "explanation": "Closed (Clos) : la solution a été approuvée. Solved (Résolu) : elle a seulement été proposée."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-9-assistance-avec-glpi",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-9-assistance-avec-glpi-data",
    });
  });
</script>
