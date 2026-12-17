# Module 12 : Gestion de parc - Inventaire informatique

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Saisir et suivre le **parc** dans GLPI : préparer des **conventions**, créer des objets à partir de **gabarits** avec un **numéro d'inventaire automatique**, gérer les **composants**, les **logiciels et licences**, les **cartouches**, et alimenter les **intitulés**.

!!! abstract "En clair"
    Le menu **Parc** de GLPI joue le rôle de **CMDB** : chaque ordinateur, écran, imprimante ou logiciel y a sa fiche. Avant de saisir quoi que ce soit, on fixe des **règles de nommage** ; ensuite, les **gabarits** font gagner du temps et gardent un parc propre.

!!! note "Source : nouveau support de cours RES24_0070B"
    Ce module reprend le **module 5 (GLPI) : découverte de la gestion de parc** et la fin du **module 7 (ITIL) : gestion des actifs et de la configuration**. Dans les fichiers de TP, ce module porte encore le numéro **04** (TP04, démonstration M04D01).

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 2 : Assurer le déploiement des équipements numériques** : inventaire, suivi et cycle de vie du matériel et des logiciels.

**① Deux pratiques ITIL 4 derrière la gestion de parc**

```mermaid
flowchart LR
    GA["Gestion des ACTIFS informatiques<br/>valeur financière et contractuelle<br/>achat, garantie, licences, fin de vie"] --> PC["Un même PC<br/>est un ACTIF<br/>ET un CI"]
    GC["Gestion de la CONFIGURATION des services<br/>les CI et leurs relations<br/>enregistrés dans la CMDB"] --> PC
    PC --> G["Dans GLPI : le menu Parc<br/>+ onglets Gestion, Contrats, Licences"]
```

**② Le cycle de saisie dans la maquette**

```mermaid
flowchart LR
    C["Cahier des charges<br/>nommage, n° d'inventaire,<br/>groupes, profils"] --> I["Intitulés<br/>lieux, statuts, types,<br/>fabricants, modèles"]
    I --> G["Gabarit<br/>avec motif &lt;PC-\y\m-####&gt;"]
    G --> O["Objet créé<br/>Lieu = stock<br/>Statut = En stock"]
    O --> S["Sortie du stock<br/>Utilisateur, Groupe,<br/>Réseau, Lieu"]
```

**③ Un logiciel en trois niveaux**

```mermaid
flowchart TD
    L["LOGICIEL<br/>ex. LibreOffice<br/>reste « en stock »"] --> V1["VERSION 7.6<br/>OS, statut"]
    L --> V2["VERSION 24.2"]
    V1 --> I1["INSTALLATION<br/>sur PC-2406-0001"]
    V1 --> I2["INSTALLATION<br/>sur PC-2406-0002"]
    V1 --> LI["LICENCE<br/>n° de série, nombre"]
```

## 📖 Cours consolidé

### 1. Avant de saisir : le cahier des charges

Un parc saisi **sans convention** devient vite inexploitable (doublons, noms incohérents, recherches impossibles). On fixe d'abord :

- une **convention de nommage** et une **convention de numéro d'inventaire** ;
- la **structure des groupes** ;
- les **rôles** de chaque technicien (profils) ;
- les **niveaux d'escalade** selon les SLA et les clients ;
- les **gabarits** et leur contenu ;
- les **catégories** et la **base de connaissances**.

Il faut aussi bien connaître les **objets**, leurs **composants** et les **modèles** associés.

### 2. Le menu Parc

| Entrée | Contenu |
|---|---|
| **Tableau de bord** | Synthèse du parc, personnalisable |
| **Ordinateurs, Moniteurs, Matériels réseau, Périphériques, Imprimantes, Téléphones** | Équipements identifiés et gérés par la DSI |
| **Logiciels** | Logiciels **autorisés** par la DSI |
| **Cartouches, Consommables** | Suivi et **stock** |
| **Baies, Châssis, PDU, Équipements passifs** | Salle serveur : armoires, châssis de serveurs lames, **PDU** (multiprises de baie, éventuellement pilotables), bandeaux de brassage |
| **Équipements non gérés** | Matériels présents sur le réseau, souvent découverts par l'inventaire, mais pas suivis comme des objets à part entière |
| **Câbles, Cartes SIM** | Câblage, torons, cartes SIM |
| **Global** | Tous les objets, tous types confondus |

💡 Le PowerPoint d'origine donnait l'**onduleur** comme exemple de PDU : c'est une erreur, un onduleur se gère plutôt comme un **périphérique**.

### 3. Créer un ordinateur

**Parc > Ordinateurs > + Ajouter**, puis choisir un **gabarit** : **vide** (tout remplir) ou **existant** (une partie est pré-remplie). Un gabarit se crée **exactement comme un objet**.

| Champ | Ce qu'on y met |
|---|---|
| **Nom** | Selon la **convention de nommage** |
| **Lieu** | Dans la maquette, un objet neuf est créé dans un **lieu de stock** (bouton **+** pour ajouter un lieu manquant) |
| **Technicien / groupe responsable** | Qui **gère** l'élément |
| **Usager numéro / Usager** | Champs libres pour identifier l'utilisateur |
| **Utilisateur** | Qui **utilise** l'élément · à remplir à la **sortie du stock** |
| **Groupe** | Le groupe qui l'utilise s'il est **partagé** · à la sortie du stock |
| **Statut** | **En stock** pour un objet neuf (les statuts sont des intitulés) |
| **Type** | Portable, bureau, serveur… |
| **Fabricant / Modèle** | Le **modèle** porte les caractéristiques physiques (dimensions, poids, consommation) et des **photos** utiles pour la connectique |
| **Numéro de série** | Celui du **constructeur** |
| **Numéro d'inventaire** | Attribué par la **DSI**, éventuellement **automatique** |
| **Réseau** | À la sortie du stock |
| **UUID** | Identifiant unique, renseigné par l'**inventaire** |
| **Source de mise à jour** | Saisie manuelle, inventaire… |

💡 Dans la plupart des listes déroulantes, le bouton **+** crée la valeur manquante sans quitter le formulaire.

### 4. Le numéro d'inventaire automatique

| Élément | Signification |
|---|---|
| `< … >` | Encadrent le motif (**obligatoire** pour la génération automatique) |
| `X` | Un caractère quelconque |
| `#` | Un chiffre du **compteur** |
| `\Y` / `\y` | Année sur **4** / sur **2** caractères |
| `\m` | Mois sur 2 caractères |
| `\d` | Jour sur 2 caractères |

!!! example "Exemple"
    `<PC-\y\m-####>` donne **PC-2406-0001** pour le premier ordinateur créé en **juin 2024**, puis PC-2406-0002… Motifs utilisés dans les TP : `<Portable-\y\m-####>`, `<LOG-\y\m-####>`, `<UC-\y\m-####>`.

⚠️ Le motif ne fonctionne **que dans un gabarit** : à la création d'un objet depuis ce gabarit, GLPI calcule la valeur et incrémente le compteur. Tapé directement dans un objet, il est enregistré **tel quel**.

### 5. Les onglets d'une fiche ordinateur

| Technique | Liens et suivi | Gestion |
|---|---|---|
| **Systèmes d'exploitation**, **Composants**, **Volumes**, **Logiciels**, **Virtualisation**, **Antivirus** | **Analyse d'impact**, **Connexions**, **Ports réseau**, **Connecteurs**, Contrôle à distance, Base de connaissances, **Tickets, Problèmes, Changements**, Liens, Notes, Réservations | **Gestion** (financier : achat, garantie, amortissement), **Contrats**, Documents, Certificats, Domaines, Applicatifs, Instances de base de données, Historique |

- **Composants, Volumes, Logiciels, Virtualisation, Antivirus** : saisis **à la main** (seulement l'utile) **ou remontés par l'inventaire** (tout, y compris les composants de Windows).
- **Connexions** (moniteur, téléphone, imprimante reliés au PC) : **uniquement à la main**, l'inventaire **ne les crée pas**.
- **Ports réseau** : adresse IP, vitesse, prise murale, réseau, port et objet en face.
- **Analyse d'impact** : graphe des relations entre objets, pour voir les conséquences d'une modification.
- **Réservations** : rendre l'objet réservable et voir son calendrier.

**Les autres objets** se créent de la même façon. **Avec gabarits** : moniteurs, matériels réseau, périphériques, imprimantes, téléphones, baies, châssis, PDU, équipements passifs. **Sans gabarit** : consommables, équipements non gérés, câbles, cartes SIM.

### 6. Les composants

**Configuration > Composants > + Ajouter** : alimentations, batteries, boîtiers, caméras, capteurs, cartes SIM, cartes graphiques, cartes mères, cartes réseau, cartes son, composants génériques, contrôleurs, disques durs, firmware, lecteurs, mémoires, processeurs, périphériques PCI.

- Toujours : **nom**, **fabricant**, **commentaires**, **modèle**. Le reste dépend du type : processeur (fréquence, cœurs, threads), mémoire (fréquence, taille, type), disque (capacité, rotation, cache, interface), carte réseau (débit, MAC), contrôleur (RAID), firmware (version, date)…
- Un composant est une **définition réutilisable** : on le crée **une fois**, puis on l'ajoute autant de fois que nécessaire aux objets ou aux gabarits (onglet **Composants**).

### 7. Les logiciels et les licences

**Parc > Logiciels > + Ajouter** : nom, lieu, éditeur, catégorie, technicien et groupe responsables, image, **« Associable à un ticket »** (peut-on le choisir comme élément d'un ticket ?).

📌 Un logiciel n'est **jamais « déployé »** : l'objet reste en stock, ce sont ses **installations** qui sont liées aux ordinateurs.

| Onglet | Contenu |
|---|---|
| **Versions** | Chaque version (nom, OS, statut) et ses installations par entité |
| **Licences** | Numéro de série et **nombre** de licences, rattachés aux versions |
| **Installations** | Couples **version / ordinateur** |
| **Regroupement** | Fusion d'objets logiciels de plusieurs entités |

**La fiche licence** (**Gestion > Licences** ou onglet Licences du logiciel) :

- logiciel, nom, licence parente (**Comme enfant de**), **type** (boîte, volume, OEM, libre…), éditeur ;
- numéro de série, **version utilisée** et **version d'achat** (elles peuvent différer : droit de mise à niveau ou de rétrogradation), **nombre**, **expiration** ;
- statut, lieu, responsables, numéro d'inventaire ;
- **« Autoriser le dépassement de quota »** : affecter plus d'installations que de licences, **à éviter**.

✅ C'est la fiche licence qui suit la **conformité** : on compare le **nombre de licences** au **nombre d'éléments** affectés.

### 8. Les cartouches

**Parc > Cartouches > + Ajouter** : la fiche décrit un **modèle** de cartouche (nom, type toner/bande/cartouche, référence, fabricant, lieu de stockage, responsables).

- **Seuil d'alerte** : niveau de stock qui déclenche une **notification** pour commander. **Objectif de stock** : quantité à maintenir.
- Onglet **Cartouches** : neuves en stock et **usagées**, avec le nombre de pages imprimées.
- Onglet **Modèles d'imprimantes** : liaison **obligatoire** pour pouvoir installer la cartouche dans une imprimante.

```mermaid
flowchart LR
    A["Ajout de cartouches<br/>neuves au stock"] --> B["Installation dans une<br/>imprimante COMPATIBLE<br/>(modèle lié)"]
    B --> C["Passage en USAGÉE<br/>pages imprimées"]
```

### 9. Les intitulés

**Configuration > Intitulés** alimente **toutes les listes déroulantes** de GLPI. À renseigner **avant** la saisie massive : c'est l'application directe du cahier des charges.

| Catégorie | Exemples |
|---|---|
| **Général** | **Lieux** (et leurs prises murales, créées en lot), **statuts** des éléments, fabricants, **listes noires** (valeurs ignorées par l'inventaire), contenu de courriel interdit |
| **Systèmes d'exploitation** | OS, versions, architectures, éditions, noyaux |
| **Assistance** | **Catégories ITIL**, catégories et gabarits de tâches, types et gabarits de solutions, sources des demandes, gabarits de suivis, raisons d'attente (voir module 13) |
| **Gestion** | Rubriques et types de documents, criticité |
| **Réseau** | Interfaces, réseaux, types de ports, **VLAN**, types de fibre |
| **Types** et **Modèles** | Un type et un modèle par catégorie d'objet et de composant |
| **Outils** | Catégories de la **base de connaissances** |
| **Calendrier** | Calendriers et périodes de fermeture (pour les **SLA**) |
| **Internet** | Réseaux IP, domaines, réseaux wifi |
| **Autres** | Machines virtuelles, logiciel, authentifications externes, utilisateur, alimentation, câbles, règles d'habilitations (critères LDAP), applicatifs, unicité des champs, caméra |

### 10. Le point de vue ITIL 4 : actifs, configuration et CMDB

| Pratique ITIL 4 | Ce qu'elle suit |
|---|---|
| **Gestion des actifs informatiques** | La **valeur financière et contractuelle** : cycle de vie, coûts, contrats, **licences**, fin de vie |
| **Gestion de la configuration des services** | Les **éléments de configuration (CI)** et leurs **relations**, enregistrés dans la **CMDB** |

- **CMDB** (*Configuration Management Database*) : la base qui recense les CI et leurs liens. Indispensable pour analyser un incident ou évaluer l'**impact d'un changement**.
- L'**habilitation des changements** s'appuie sur la CMDB : toute modification d'un CI faite par un changement doit y être **enregistrée**.
- **Un CI peut être** : ordinateur, périphérique, composant de serveur, baie, NAS, commutateur, routeur, pare-feu, **licence**, base de données, **documentation**, **lieu** (salle serveur, stock)…

**Propriétés d'un CI** : communes à tous (identifiant, nom, description, localisation, **liaisons** avec d'autres CI), plus des propriétés propres au type :

| Type de CI | Propriétés |
|---|---|
| **Ordinateur** | Fabricant, utilisateur, type, modèle, numéro de série, adresse IP, système d'exploitation |
| **Périphérique** | Fabricant, modèle/type, numéro de série, adresse IP |
| **Application** | Éditeur, utilisateur clé, type, mainteneur, licences |

💡 Dans GLPI, le **menu Parc joue le rôle de CMDB**, complété par les onglets de gestion financière et contractuelle et par les liens entre éléments et tickets ou changements. L'**inventaire automatique** ([module 15](../module-15-presentation-des-plugins-inventaire-avec-fusioninventory/index.md)) la garde à jour.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Avant de saisir** | Conventions de nommage et de numéro d'inventaire, groupes, profils, escalades, gabarits, catégories |
| **Gabarit** | Modèle pré-rempli · se crée comme un objet · seul endroit où le motif `<…>` fonctionne |
| **Motif** | `#` compteur · `\Y`/`\y` année · `\m` mois · `\d` jour · `X` caractère |
| **Objet neuf (maquette)** | Lieu = stock · Statut = En stock · Utilisateur et Réseau à la sortie du stock |
| **Composant** | Défini une fois (Configuration > Composants), ajouté à volonté |
| **Logiciel** | Logiciel → versions → installations · licences sur les versions |
| **Conformité** | Nombre de licences vs éléments affectés · éviter le dépassement de quota |
| **Cartouche** | Doit être liée à un **modèle d'imprimante** · seuil d'alerte |
| **Intitulés** | Toutes les listes déroulantes · à remplir avant la saisie |
| **Actif / CI** | Actif = valeur financière · CI = élément et ses relations dans la CMDB |
| **CMDB dans GLPI** | Le menu Parc |

### ⚠️ Les pièges

- **Lieu ≠ entité** : le lieu est un **emplacement géographique** ; l'entité cloisonne les **droits**.
- Un motif `<PC-\y\m-####>` tapé **directement dans un objet** reste tel quel : il ne marche **que dans un gabarit**.
- Les **actions en masse ne s'appliquent pas aux gabarits**.
- Les **connexions** entre objets (PC ↔ écran) restent **manuelles** : l'inventaire ne les crée pas.
- **Numéro de série** (constructeur) ≠ **numéro d'inventaire** (DSI).
- Une cartouche non liée à un **modèle d'imprimante** ne peut pas être installée.
- **Utilisateur** (qui se sert de l'objet) ≠ **technicien responsable** (qui le gère).
- Un même PC est **à la fois un actif et un CI** : les deux pratiques ne s'excluent pas.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Écris le motif qui donnera « Portable-2612-0001 » pour le premier portable créé en décembre 2026. Où le mets-tu ?"
    `<Portable-\y\m-####>` : `\y` = 26, `\m` = 12, `####` = compteur sur 4 chiffres. Il va dans le champ **numéro d'inventaire** d'un **gabarit** de portable, pas directement dans un objet.

??? question "2. L'entreprise a acheté 50 licences d'un logiciel, et GLPI compte 57 installations. Que constates-tu, et où ?"
    Le parc **n'est pas conforme** : 7 installations de trop. On le voit sur la **fiche licence** (nombre de licences vs éléments affectés). Si « Autoriser le dépassement de quota » est coché, GLPI a laissé faire : c'est à éviter.

??? question "3. Ton imprimante HP n'accepte pas la cartouche que tu essaies d'installer dans GLPI. Pourquoi ?"
    La fiche de la cartouche n'est pas liée au **modèle de cette imprimante** (onglet **Modèles d'imprimantes**). Cette liaison est obligatoire.

??? question "4. Ton chef veut savoir quels services seront touchés si on redémarre le commutateur du 2ᵉ étage. Quel outil ITIL et quel onglet GLPI t'aident ?"
    La **CMDB** (gestion de la configuration) : elle connaît les **relations** entre CI. Dans GLPI, l'onglet **Analyse d'impact** de la fiche du commutateur affiche ces relations. Sans CMDB à jour, impossible d'évaluer l'impact d'un changement.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-12-gestion-de-parc-inventaire-informatique"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-12-gestion-de-parc-inventaire-informatique-data">
[
  {
    "question": "Que faut-il faire avant de saisir le parc dans GLPI ?",
    "options": [
      "Installer tous les plugins",
      "Rédiger un cahier des charges : conventions de nommage et de numéro d'inventaire, groupes, profils, gabarits",
      "Créer tous les tickets",
      "Rien, on corrige après"
    ],
    "correctIndex": 1,
    "explanation": "Un parc saisi sans convention devient inexploitable. Le temps passé sur les conventions est largement regagné ensuite."
  },
  {
    "question": "Que donne le motif <PC-\\y\\m-####> pour le premier ordinateur créé en juin 2024 ?",
    "options": [
      "PC-2024-06-1",
      "PC-0624-0001",
      "PC-2406-0001",
      "PC-\\y\\m-####"
    ],
    "correctIndex": 2,
    "explanation": "\\y = année sur 2 caractères (24), \\m = mois (06), #### = compteur sur 4 chiffres (0001)."
  },
  {
    "question": "Où le motif de numéro d'inventaire automatique fonctionne-t-il ?",
    "options": [
      "Uniquement dans un gabarit",
      "Dans n'importe quel objet",
      "Dans les intitulés",
      "Dans les règles"
    ],
    "correctIndex": 0,
    "explanation": "Le motif ne fonctionne que dans un gabarit. Saisi directement dans un objet, il est enregistré tel quel."
  },
  {
    "question": "Quel onglet d'une fiche ordinateur l'inventaire automatique NE remplit-il PAS ?",
    "options": [
      "Composants",
      "Logiciels",
      "Volumes",
      "Connexions"
    ],
    "correctIndex": 3,
    "explanation": "Les connexions (écran, téléphone, imprimante reliés au PC) se saisissent uniquement à la main."
  },
  {
    "question": "Comment GLPI organise-t-il un logiciel ?",
    "options": [
      "Un seul objet par ordinateur",
      "Logiciel → versions → installations sur les ordinateurs",
      "Une licence par logiciel, sans version",
      "Comme un composant"
    ],
    "correctIndex": 1,
    "explanation": "Structure à trois niveaux : le logiciel, ses versions, puis les installations de ces versions. Les licences sont rattachées aux versions."
  },
  {
    "question": "Où vérifie-t-on la conformité des licences ?",
    "options": [
      "Dans l'onglet Historique de l'ordinateur",
      "Dans Configuration > Générale",
      "Sur la fiche licence : nombre de licences comparé au nombre d'éléments affectés",
      "Dans les statistiques des tickets"
    ],
    "correctIndex": 2,
    "explanation": "La fiche licence compare le nombre de licences disponibles au nombre d'éléments qui en disposent. Le dépassement de quota est à éviter."
  },
  {
    "question": "Que faut-il pour pouvoir installer une cartouche dans une imprimante dans GLPI ?",
    "options": [
      "Que la cartouche soit liée au modèle de l'imprimante",
      "Que l'imprimante soit en stock",
      "Un ticket ouvert",
      "Un plugin"
    ],
    "correctIndex": 0,
    "explanation": "L'onglet Modèles d'imprimantes de la fiche cartouche doit contenir le modèle de l'imprimante : c'est obligatoire."
  },
  {
    "question": "Où créer un processeur réutilisable sur plusieurs ordinateurs ?",
    "options": [
      "Parc > Ordinateurs",
      "Configuration > Composants",
      "Gestion > Licences",
      "Administration > Dictionnaires"
    ],
    "correctIndex": 1,
    "explanation": "Un composant se définit une fois dans Configuration > Composants, puis s'ajoute aux objets ou aux gabarits."
  },
  {
    "question": "Quelle pratique ITIL 4 suit la valeur financière et contractuelle d'un ordinateur (achat, garantie, licences, fin de vie) ?",
    "options": [
      "La gestion de la configuration des services",
      "La gestion des incidents",
      "Le centre de services",
      "La gestion des actifs informatiques"
    ],
    "correctIndex": 3,
    "explanation": "La gestion des actifs suit la valeur financière et contractuelle ; la gestion de la configuration décrit les CI et leurs relations dans la CMDB."
  },
  {
    "question": "Que contient la CMDB ?",
    "options": [
      "Les éléments de configuration (CI) et leurs relations",
      "Les mots de passe des utilisateurs",
      "Uniquement les tickets",
      "Les sauvegardes"
    ],
    "correctIndex": 0,
    "explanation": "La CMDB recense les CI et leurs liens. Dans GLPI, le menu Parc joue ce rôle."
  },
  {
    "question": "Lequel de ces éléments peut être un CI ?",
    "options": [
      "Un lieu (salle serveur), une licence, une documentation, un routeur : tous",
      "Seulement un ordinateur",
      "Seulement le matériel réseau",
      "Seulement les logiciels"
    ],
    "correctIndex": 0,
    "explanation": "Un CI peut être de très nombreux types : matériel, réseau, licence, base de données, documentation, lieu…"
  },
  {
    "question": "Quelle est la différence entre un lieu et une entité ?",
    "options": [
      "Aucune",
      "Le lieu cloisonne les droits, l'entité est géographique",
      "Le lieu est un emplacement géographique, l'entité cloisonne les objets et les droits",
      "L'entité n'existe que pour les tickets"
    ],
    "correctIndex": 2,
    "explanation": "Le lieu situe un objet (bureau, stock, salle serveur). L'entité découpe GLPI (service, client) et détermine qui voit quoi."
  },
  {
    "question": "In GLPI, which menu plays the role of the CMDB?",
    "options": [
      "Assistance",
      "Outils",
      "Parc (Assets)",
      "Configuration"
    ],
    "correctIndex": 2,
    "explanation": "The Assets (Parc) menu records configuration items and their relationships (question en anglais, comme à l'examen)."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-12-gestion-de-parc-inventaire-informatique",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-12-gestion-de-parc-inventaire-informatique-data",
    });
  });
</script>
