# Module 2 : La gestion des services

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Comprendre ce qu'est un **service**, qui sont ses **acteurs**, et ce que veulent dire **processus**, **fonction** et **rôle** (matrice **RACI**).

!!! abstract "En clair"
    Pour l'utilisateur, la messagerie n'est pas « un serveur Exchange » : c'est **un service** qui doit marcher, être sécurisé et dépanné vite. ITIL organise le travail de la DSI autour de ces services : **qui** les paie, **qui** les utilise, **qui** en est responsable, et **comment** on les fait tourner (les processus).

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique.** Savoir qui est le client, qui est l'utilisateur et qui décide, c'est savoir **à qui escalader** et **qui informer**.

**① Un service crée de la valeur s'il est utile ET garanti**

```mermaid
flowchart LR
    U["UTILITÉ<br/>améliore la performance<br/>ou supprime une contrainte"] --> V(("✅ Valeur<br/>créée"))
    G["GARANTIE<br/>disponibilité · capacité<br/>continuité · sécurité suffisantes"] --> V
```

**①bis Le schéma « portes logiques » du support : OU pour l'utilité, ET pour la garantie**

```mermaid
flowchart LR
    P["Améliore la performance"] --> OU{"OU"}
    K["Supprime des contraintes"] --> OU
    OU -->|"utile"| ET2{"ET"}
    CA["Capacité suffisante"] --> ET1{"ET"}
    DI["Disponibilité suffisante"] --> ET1
    CO["Continuité suffisante"] --> ET1
    SE["Sécurité suffisante"] --> ET1
    ET1 -->|"utilisable"| ET2
    ET2 --> V(("✅ Valeur créée"))
```

👉 Pour être **utile**, **une seule** des deux conditions suffit (OU). Pour être **utilisable**, il faut **les quatre** (ET). Et pour créer de la valeur, il faut **utile ET utilisable**.

**② Les 5 acteurs d'un service**

```mermaid
flowchart TD
    C["👔 Client<br/>signe le SLA, paie, valide"] --- U["👤 Utilisateur<br/>utilise, ne paie pas,<br/>appelle le centre de services"]
    F["🏢 Fournisseur de services<br/>type I interne · II partagé · III externe"] --> C
    P["📋 Propriétaire du service<br/>définit, fait évoluer, représente le service"] --> F
    G["🎯 Gestionnaire de service<br/>déploie la démarche ITIL"] --> P
```

**③ Le cycle de vie des services (ITIL v3)**

```mermaid
flowchart LR
    S["Stratégie<br/>un besoin, une idée"] --> D["Conception<br/>définir la solution"]
    D --> T["Transition<br/>mise en production"]
    T --> E["Exploitation<br/>faire tourner, dépanner"]
    E -->|"retours"| A["Amélioration continue"]
    A --> S
```

Dans le support, l'**amélioration continue** est dessinée comme une **barre verticale reliée aux 4 étapes** : elle agit partout, pas seulement à la fin. Et une flèche **FEEDBACK** repart de l'exploitation vers la conception.

| Étape | Ce qui s'y passe (support de cours) |
|---|---|
| **Stratégie** | Une **idée** exprimant un besoin |
| **Conception** | **Étude**, conception et définition des besoins |
| **Transition** | **Mise en place** du service, passage en production |
| **Exploitation** | Le service tourne ; ses retours sont **analysés** pour l'amélioration continue |

## 📖 Cours consolidé

### 1. Projet ou service ?

| | **Projet** | **Service** |
|---|---|---|
| But | **Mettre en place** quelque chose de nouveau | **Fournir** au quotidien ce qui a été promis |
| Déclencheur | Nouveau besoin, nouvelle loi, nouvelle technologie | Le client l'utilise tous les jours |
| Critères | Délais, budget | Coller aux **besoins du client**, **qualité**, **coûts maîtrisés** |

**Un service**, c'est apporter de la **valeur** au client **sans qu'il en porte les coûts ni les risques**. Concrètement : une application installée sur une infrastructure, **avec** sa documentation, la formation des utilisateurs, le support et l'assistance.

Les définitions du support, mot pour mot :

- **Projet** : la capacité à **implémenter de nouvelles fonctionnalités** face à de nouveaux besoins, une nouvelle législation ou une avancée technologique.
- **Service** : la capacité à **produire le service demandé** en respectant **3 critères** :
    1. **aligner** les services informatiques sur les besoins des clients ;
    2. **améliorer la qualité** des services informatiques ;
    3. **maîtriser les coûts** de fourniture.
- Un service est aussi un **engagement sur le résultat** : face au client, face au risque, **en assumant les risques**.
- 📌 La phrase à retenir : **« Un service doit fournir de la valeur. »**
- ITIL v3 fait passer la DSI de la **gestion de projet** à la **gestion de service**, **plus orientée client**.

### 2. Utilité + garantie = valeur

- **Utilité** : la raison d'être du service (il améliore la performance et/ou supprime une contrainte).
- **Garantie** : l'assurance qu'il sera là **comme promis** : heures d'ouverture, **disponibilité**, performance, **continuité**, **sécurité**.
- Il faut **les deux** : un service utile mais toujours en panne ne vaut rien.
- **Utilité** = la *dimension de la prestation* (le service est **utile**). Elle vient de l'amélioration des performances, **ou** du dépassement des contraintes, **ou** des deux.
- **Garantie** = l'*utilisabilité* (le service est **utilisable**). C'est l'assurance, pour le client, que le service remplira le **niveau de qualité contractualisé** : condition, résultats, lieu, délais et moment. C'est le **niveau d'usage** dont le client et ses utilisateurs ont besoin.

!!! note "Deux listes de la garantie dans le support : elles disent la même chose"
    - La diapo **« Les 2 conditions »** cite **5** exigences : **heures d'ouverture**, **disponibilité**, **performance**, **continuité de service**, **sécurité**.
    - Le **schéma des portes logiques** n'en cite que **4** : **capacité**, **disponibilité**, **continuité**, **sécurité** (toutes « suffisantes »).
    - Le lien : la **capacité** suffisante, c'est ce qui garantit la **performance** (assez de ressources pour tenir la charge) ; les **heures d'ouverture** font partie de la **disponibilité** promise (le service est disponible *pendant* les heures convenues).
    - Et le **OU** de l'utilité est un **OU inclusif** : performance, **ou** contraintes, **ou les deux** (« ou les deux » est écrit sur la diapo).

### 3. Les 5 acteurs

| Acteur | Ce qu'il fait |
|---|---|
| **Fournisseur de services** | Met les services à disposition · **type I** : interne à un département · **type II** : partagé, la DSI sert tous les services de l'entreprise · **type III** : externe |
| **Client** | Le **donneur d'ordre** : exprime le besoin, **négocie et signe le SLA**, valide, **paie** |
| **Utilisateur** | Utilise le service au quotidien, **ne paie pas**, contacte la DSI par le **centre de services** |
| **Propriétaire du service** | Responsable d'**un** service : définition, évolutions, tableaux de bord, négociation des SLA/OLA, destinataire des **incidents majeurs** |
| **Gestionnaire de service** | Responsable de la **démarche ITIL** dans l'entreprise, coordonne les propriétaires |

Le détail du support pour chaque acteur :

??? info "🏢 Le fournisseur de services informatiques (*IT Service Provider*)"
    Entité **responsable de la mise à disposition** des services informatiques.

    - **Type I · interne** : par exemple, la direction marketing d'une entreprise monte **chez elle** une équipe informatique qui gère l'informatique qu'elle utilise.
    - **Type II · services partagés** : une direction informatique dont les clients sont les **différentes organisations de l'entreprise** (y compris elle-même).
    - **Type III · externe** : propose ses services à **toutes les entreprises** intéressées.

??? info "👔 Le client"
    Personne ou organisation **bénéficiaire finale** d'un service, **comptable des résultats**.

    - C'est le **donneur d'ordre**.
    - Il est **autorisé à signer** un contrat (**SLA**) sur la fourniture du service.
    - Il **exprime les besoins métiers** : il négocie le service, **valide** la solution, **paie** la solution et le service.
    - Il est le **représentant des utilisateurs**.
    - Il a une **relation particulière avec la DSI**.

??? info "👤 L'utilisateur (collaborateur du client)"
    Personne qui **utilise** un système informatique.

    - Il utilise les services au **quotidien** pour son activité professionnelle.
    - Il **remonte ses exigences auprès du client** (pas directement à la DSI).
    - Il **ne paie pas** l'utilisation du service.
    - Il contacte la DSI via le **centre de services** (*helpdesk*).

??? info "📋 Le propriétaire de service (*Service Owner*, côté marketing)"
    Entité responsable qui **suit** le service informatique.

    - Responsable de la **définition** du service et de sa **mise en œuvre**.
    - **Participe aux propositions d'amélioration**, et est responsable de la bonne mise en œuvre des améliorations **validées**.
    - **Représente le service** auprès des clients.
    - Participe à la négociation des **SLA** (*Service Level Agreement*) et des **OLA** (*Operational Level Agreement*).
    - Un des destinataires des **incidents majeurs** lors des escalades.
    - Responsable de la **vie du service** : évolution, **fin** du service, tableaux de bord.
    - S'assure que le service **atteint ses objectifs**.

??? info "🎯 Le gestionnaire de service"
    Personne responsable de la **mise en place de la démarche ITIL** dans l'entreprise et de la vie du service.

    - Il a une **position hiérarchique élevée**, pour être légitime.
    - Il **coordonne** les propriétaires de **processus** et les propriétaires de **services**.
    - Il travaille avec le **gestionnaire de l'amélioration continue** des services.

### 4. Processus, fonction, rôle

| Notion | Définition | Exemple |
|---|---|---|
| **Processus** | Suite d'**activités** structurées vers un **objectif**, avec entrées, sorties, déclencheur, client, **mesures**, documenté et contrôlé | La gestion des incidents |
| **Fonction** | Une **équipe** avec ses outils, qui réalise des activités de plusieurs processus | Le centre de services |
| **Rôle** | **Qui fait quoi** à un moment donné | Le technicien qui traite le ticket |

- On mesure un processus avec deux indicateurs : l'**efficacité** (objectif atteint ?) et l'**efficience** (sans gaspiller argent, temps, personnes ?).
- **Les 4 fonctions ITIL** : le **centre de services**, la gestion des **opérations**, la gestion **technique**, la gestion des **applications**.

**Les 2 dispositions au cœur d'ITIL.** La gestion de service couvre la **planification**, la **mise en œuvre**, l'**optimisation** de la fourniture et le **support** des services. Pour cela, ITIL s'appuie sur **2 dispositions spécialisées** : **des fonctions** et **des processus**.

**Les caractéristiques d'un processus** (liste complète du support). Un processus :

1. a un ou des éléments **en entrée**, définis ;
2. a un ou des éléments **en sortie**, qui peuvent être **l'entrée d'un autre processus** ;
3. est **mesurable** : coûts, qualité, gain de productivité, délais de production ;
4. a un ou des **résultats attendus** ;
5. a un ou des **clients** ;
6. a un ou des **déclencheurs** ;
7. définit les **rôles et responsabilités** des acteurs ;
8. définit les **besoins en outils** et les **contrôles de gestion** ;
9. doit être **documenté** ;
10. doit être **contrôlé**.

**La modélisation d'un processus :**

```mermaid
flowchart LR
    F["Fournisseur<br/>données, informations,<br/>connaissances"] -->|"déclencheur"| A1["Action"]
    A1 --> A2["Action"]
    A2 --> Q{"Conforme ?"}
    Q -->|"non"| A1
    Q -->|"oui"| A3["Action"]
    A3 --> C["Client<br/>sortie attendue :<br/>délai, résultat, qualité"]
    C -.->|"service contrôle et qualité"| A1
    A1 & A2 & A3 -.-> S["Suivi, pilotage et<br/>contrôles internes"]
```

**Les mesures d'un processus** (ses résultats, ses activités, ses livrables…) servent à améliorer :

- son **efficacité** : les **objectifs** du processus, du service ou de l'activité sont-ils **atteints** ?
- son **efficience** : la quantité de **ressources** attribuée (argent, personnes, temps) a-t-elle été **suffisante et bien utilisée** ?

**La fonction** (définition du support) : un **groupe de personnes** (unité, équipe) qui dispose d'**outils et de ressources spécifiques** pour un certain type de travaux, et qui est **responsable de résultats spécifiques**. Elle assure une ou plusieurs activités pour un ou plusieurs processus, et elle est **responsable de ses outils** (définition et utilisation).

**Fonctions × processus : l'exemple du recrutement.** Un **processus** traverse plusieurs **fonctions** (les équipes) :

| Processus | Commerciaux | Ressources humaines | Informatique · niveau 1 | Niv. 2 Réseau | Niv. 2 Systèmes | Niv. 2 Serveurs |
|---|---|---|---|---|---|---|
| Recrutement d'une nouvelle personne | | **1** et **4** | **2** | | | **3** |

1. **Accueil** par les ressources humaines.
2. **Appel au helpdesk** (niveau 1) pour créer le nouveau compte.
3. **Escalade** vers l'équipe « Serveurs » (niveau 2).
4. **Retour** de l'information aux RH, qui **testent**.

**Le rôle** se définit **à un instant T** : qui fait quoi **à ce moment-là**. Une même personne peut avoir plusieurs rôles.

### 5. La matrice RACI

Pour chaque activité, on dit qui est :

| Lettre | Signifie | Combien ? |
|---|---|---|
| **R** · *Responsible* | **Réalise** l'action | Au moins 1 |
| **A** · *Accountable* | **Assume** et valide, rend des comptes | **Un seul** |
| **C** · *Consulted* | **Consulté**, donne son avis | 0 ou plus |
| **I** · *Informed* | **Informé** du déroulement et du résultat | 0 ou plus |

**Exemple (arrivée d'un salarié)** : les RH accueillent (R) · le centre de services crée le compte (R) · l'équipe serveurs intervient si besoin (C) · les RH testent et sont informées (I).

!!! warning "Ce que dit précisément le support de cours (à retenir pour l'examen)"
    | Lettre | Traduction du support | Détail | Combien ? |
    |---|---|---|---|
    | **R** · *Responsible* | **Réalise et reporte**, chargé de faire | En charge de la réalisation (il peut y en avoir **plusieurs**), **sous-traitant de A** | **Au moins 1** par action |
    | **A** · *Accountable* | **Autorise et assume**, responsable | **Rend des comptes** sur l'avancement, **assume** la responsabilité | **1 seul** par action |
    | **C** · *Consulted* | **Est consulté** | Fournit un **avis**, qui **doit être pris en compte** par celui qui l'a demandé | **Au moins 1** par action |
    | **I** · *Informed* | **Est informé** | Prend connaissance de l'action, de son avancement et de son **résultat** | **Au moins 1** par action |

    Le tableau plus haut indique « 0 ou plus » pour C et I : c'est l'usage courant en entreprise. **Le support de cours demande au moins 1 C et au moins 1 I par action** : à l'examen, réponds avec la règle du support.

**La matrice RACI du support** (4 activités, 3 processus, 3 services) :

| | Gest. processus 1 | Resp. service 1 | Gest. processus 2 | Resp. service 2 | Gest. processus 3 | Resp. service 3 |
|---|---|---|---|---|---|---|
| **Activité 1** | I | R | **A** | C | C | R |
| **Activité 2** | C | I | R | C | **A** | I |
| **Activité 3** | **A** | | C | R | I | |
| **Activité 4** | | I | **A** | R | C | |

👉 Lis-la **ligne par ligne** : chaque activité a **exactement un A**, au moins un R, au moins un C et au moins un I. Une case vide = la personne n'est pas concernée par cette activité.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Service** | Apporter de la valeur sans les coûts ni les risques pour le client |
| **Valeur** | Utilité **ET** garantie |
| **Client / utilisateur** | Le client **signe et paie** · l'utilisateur **utilise** |
| **Fournisseur type I / II / III** | Interne · partagé (DSI) · externe |
| **Processus** | Activités + objectif + mesures |
| **Efficacité / efficience** | Objectif atteint / sans gaspillage |
| **4 fonctions** | Centre de services, opérations, technique, applications |
| **RACI** | Réalise, **Assume (un seul)**, Consulté, Informé |
| **Cycle de vie** | Stratégie → Conception → Transition → Exploitation → Amélioration continue |

### ⚠️ Les pièges

- **Client ≠ utilisateur** : l'utilisateur ne signe pas le SLA.
- Dans une RACI, **un seul A** par activité.
- **Efficace** (le but est atteint) ≠ **efficient** (sans gaspiller).
- Une **fonction** est une équipe ; un **processus** est une suite d'activités.
- Utilité = **OU** (performance **ou** contraintes) · garantie = **ET** (capacité **et** disponibilité **et** continuité **et** sécurité).
- L'utilisateur **remonte ses exigences au client**, pas au propriétaire du service.
- Selon le support de cours : **au moins 1 R, 1 C et 1 I**, et **un seul A** par action.
- Le **propriétaire de service** suit **un** service ; le **gestionnaire de service** pilote **toute la démarche ITIL** (position hiérarchique élevée).

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. La DSI d'un groupe fournit la messagerie à toutes ses filiales. Quel type de fournisseur est-elle ?"
    **Type II**, fournisseur de **services partagés** : une direction informatique au service de toutes les entités de l'entreprise.

??? question "2. Remplis la RACI : « installer un nouveau logiciel de paie ». Le DSI valide, le technicien installe, le service paie donne ses exigences, la direction est tenue au courant."
    DSI = **A** · technicien = **R** · service paie = **C** · direction = **I**.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-2-la-gestion-des-services"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-2-la-gestion-des-services-data">
[
  {
    "question": "Selon ITIL, qu'est-ce qu'un service ?",
    "options": [
      "Un serveur installé dans une salle",
      "Un moyen d'apporter de la valeur au client sans qu'il en supporte les coûts ni les risques",
      "Un projet avec une date de fin",
      "Un contrat de maintenance"
    ],
    "correctIndex": 1,
    "explanation": "C'est la définition ITIL : la valeur pour le client, sans qu'il en porte les coûts ni les risques."
  },
  {
    "question": "Pour créer de la valeur, un service doit être…",
    "options": [
      "Gratuit et rapide",
      "Utile ET garanti",
      "Externalisé",
      "Certifié ISO 9001"
    ],
    "correctIndex": 1,
    "explanation": "L'utilité (ce qu'il apporte) et la garantie (disponibilité, capacité, continuité, sécurité) sont toutes les deux nécessaires."
  },
  {
    "question": "Qui signe le SLA et paie le service ?",
    "options": [
      "L'utilisateur",
      "Le client",
      "Le technicien",
      "Le centre de services"
    ],
    "correctIndex": 1,
    "explanation": "Le client est le donneur d'ordre : il négocie, signe et paie. L'utilisateur utilise le service sans le payer."
  },
  {
    "question": "Une DSI qui sert toutes les directions de son entreprise est un fournisseur de type…",
    "options": [
      "I",
      "II",
      "III",
      "IV"
    ],
    "correctIndex": 1,
    "explanation": "Type I = interne à un département, type II = services partagés, type III = externe."
  },
  {
    "question": "Dans une matrice RACI, combien de « A » par activité ?",
    "options": [
      "Aucun",
      "Un seul",
      "Au moins deux",
      "Autant que de R"
    ],
    "correctIndex": 1,
    "explanation": "Le A (Accountable) assume et valide : il y en a un seul par activité."
  },
  {
    "question": "Que mesure l'efficience d'un processus ?",
    "options": [
      "Si l'objectif est atteint",
      "Si les ressources ont été suffisantes et bien utilisées",
      "Le nombre d'utilisateurs",
      "La date de fin du projet"
    ],
    "correctIndex": 1,
    "explanation": "Efficacité = objectif atteint ; efficience = sans gaspiller argent, temps ni personnes."
  },
  {
    "question": "Lequel de ces éléments est une fonction ITIL ?",
    "options": [
      "La gestion des incidents",
      "Le centre de services",
      "La gestion des changements",
      "La gestion des problèmes"
    ],
    "correctIndex": 1,
    "explanation": "Les 4 fonctions sont le centre de services, la gestion des opérations, la gestion technique et la gestion des applications. Les autres réponses sont des processus."
  },
  {
    "question": "Quelle est la bonne suite du cycle de vie des services ?",
    "options": [
      "Conception → Stratégie → Exploitation → Transition",
      "Stratégie → Conception → Transition → Exploitation → Amélioration continue",
      "Transition → Stratégie → Conception → Exploitation",
      "Exploitation → Conception → Stratégie"
    ],
    "correctIndex": 1,
    "explanation": "On part du besoin (stratégie), on conçoit, on met en production (transition), on exploite, et on améliore en continu."
  },
  {
    "question": "Dans le schéma de création de valeur, quelle « porte logique » relie capacité, disponibilité, continuité et sécurité ?",
    "options": [
      "OU : une seule suffit",
      "ET : il les faut toutes",
      "Aucune : elles sont facultatives",
      "OU exclusif"
    ],
    "correctIndex": 1,
    "explanation": "La garantie (service utilisable) exige les 4 critères (ET). L'utilité, elle, est un OU : améliorer la performance ou supprimer des contraintes."
  },
  {
    "question": "Quels sont les 3 critères d'un service selon le support ?",
    "options": [
      "Rapidité, gratuité, nouveauté",
      "Aligner sur les besoins clients, améliorer la qualité, maîtriser les coûts",
      "Nouveaux besoins, nouvelle législation, avancée technologique",
      "Planifier, réaliser, clôturer"
    ],
    "correctIndex": 1,
    "explanation": "Un service doit être aligné sur les besoins des clients, de qualité et à coût maîtrisé. Nouveaux besoins / législation / technologie sont les déclencheurs d'un PROJET."
  },
  {
    "question": "À qui l'utilisateur remonte-t-il ses exigences sur un service ?",
    "options": [
      "Au gestionnaire de service",
      "Au client",
      "Au fournisseur externe",
      "À personne"
    ],
    "correctIndex": 1,
    "explanation": "Le client est le représentant des utilisateurs : l'utilisateur lui remonte ses exigences. Pour un incident, il contacte le centre de services."
  },
  {
    "question": "Qui coordonne les propriétaires de processus et les propriétaires de services ?",
    "options": [
      "Le gestionnaire de service",
      "L'utilisateur",
      "Le technicien de niveau 1",
      "Le client"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire de service met en place la démarche ITIL ; il a une position hiérarchique élevée pour être légitime."
  },
  {
    "question": "Selon le support de cours, combien de « C » (Consulted) faut-il au minimum par action dans une RACI ?",
    "options": [
      "Aucun",
      "Au moins 1",
      "Exactement 1",
      "Autant que de A"
    ],
    "correctIndex": 1,
    "explanation": "Le support indique au moins 1 R, au moins 1 C, au moins 1 I et un seul A par action."
  },
  {
    "question": "Une sortie de processus peut-elle servir d'entrée à un autre processus ?",
    "options": [
      "Non, jamais",
      "Oui",
      "Seulement pour la gestion des incidents",
      "Seulement si le client l'autorise"
    ],
    "correctIndex": 1,
    "explanation": "C'est une des caractéristiques d'un processus : ses éléments en sortie peuvent être en entrée d'un autre processus (ex. un incident récurrent alimente la gestion des problèmes)."
  },
  {
    "question": "In a RACI matrix, what does the letter C stand for?",
    "options": [
      "Controlled",
      "Consulted",
      "Charged",
      "Closed"
    ],
    "correctIndex": 1,
    "explanation": "C = Consulted : la personne donne son avis avant ou pendant l'action."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-2-la-gestion-des-services",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-2-la-gestion-des-services-data",
    });
  });
</script>
