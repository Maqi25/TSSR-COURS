# Module 15 : Présentation des plugins - Inventaire avec FusionInventory

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Étendre GLPI avec des **plugins** (Marketplace ou installation manuelle), importer des données **en lot** avec **Data Injection**, puis mettre en place l'**inventaire automatique** : activer l'**inventaire natif** de GLPI et déployer **GLPI Agent** sur les postes Windows et Linux. Découvrir enfin quelques **plugins complémentaires** (VIP, Arborescence, Plus de satisfaction).

!!! abstract "En clair"
    Saisir le parc à la main est long et vite faux. Avec l'**inventaire automatique**, un petit programme installé sur chaque poste (l'**agent**) envoie **lui-même** à GLPI la liste du matériel et des logiciels. Les **plugins** ajoutent des fonctions que GLPI n'a pas de base, comme l'**import d'un fichier CSV**.

!!! warning "FusionInventory est obsolète"
    Le titre du module vient de l'ancien programme. **Depuis GLPI 10**, l'inventaire est **intégré** (« **GLPI Native Inventory** ») et l'agent s'appelle **GLPI Agent**, un **fork** de l'agent FusionInventory. Le **plugin FusionInventory** n'est **plus maintenu** pour les versions récentes de GLPI : on ne l'installe plus.

!!! note "Source : nouveau support de cours RES24_0070B"
    Ce module reprend le **module 6 (GLPI) : gestion de parc avancée et inventaire** et la partie **plugins complémentaires** du **module 12 (GLPI)**, dont les diapositives ont été **reconstituées par les auteurs du support et sont à valider par un formateur**. TP associés : [TP 05 - Gestion de parc avancée et inventaire](../../../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-05-gestion-de-parc-avancee-inventaire.md) et [TP 09 - Création de nouvelles entités](../../../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-09-entites-plugins.md).

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 2 : Assurer le déploiement des équipements numériques** : inventaire, suivi et mise à jour du parc matériel et logiciel.

**① L'inventaire automatique, de l'agent à la fiche ordinateur**

```mermaid
flowchart LR
    A["GLPI Agent<br/>sur le poste<br/>Windows / Linux / macOS"] -->|"HTTP(S)<br/>/front/inventory.php<br/>+ TAG"| S["Serveur GLPI<br/>Administration > Inventaire<br/>(activé)"]
    S --> R["Règles<br/>import et liaison<br/>entité · lieu"]
    R -->|nouveau| C["Fiche ordinateur créée<br/>statut par défaut"]
    R -->|déjà connu| M["Fiche existante<br/>mise à jour"]
```

**② Installer un plugin : deux chemins**

```mermaid
flowchart TB
    P["Besoin d'une fonction"] --> Q{"Plugin sur le<br/>Marketplace ?"}
    Q -->|Oui| MK["Configuration > Plugins<br/>onglet Découvrir → Installer<br/>fichiers dans /var/www/glpi/marketplace"]
    Q -->|Non| MA["Archive décompressée<br/>dans /var/www/glpi/plugins<br/>propriétaire root"]
    MK --> ACT["Installer → Activer → Configurer"]
    MA --> ACT
```

**③ Data Injection : importer un fichier CSV**

```mermaid
flowchart LR
    F["Fichier CSV<br/>en-tête, délimiteur ;<br/>encodage UTF-8"] --> MO["Modèle d'injection<br/>type de données,<br/>création / mise à jour"]
    MO --> CO["Correspondances<br/>colonne → champ GLPI"]
    CO --> IN["Injection<br/>+ rapport"]
```

## 📖 Cours consolidé

### 1. Les plugins

**Où :** **Configuration > Plugins**.

| Méthode | Comment | Où sont les fichiers |
|---|---|---|
| **Marketplace** (conseillée) | onglet **Découvrir** : catalogue filtré selon la version de GLPI → **Installer** ; onglet **Installé** : mises à jour, activation, configuration, désinstallation | `/var/www/glpi/marketplace` |
| **Manuelle** (plugin absent du Marketplace) | télécharger l'archive, la décompresser **sans renommer le dossier**, la déplacer dans le dossier `plugins`, puis **Installer** et **Activer** dans GLPI | `/var/www/glpi/plugins` |

```bash
# Installation manuelle sur le serveur Debian 12 (en root : su -)
cd /tmp
tar -xjf glpi-<plugin>-<version>.tar.bz2      # tar -xzf pour un .tar.gz
mv <plugin> /var/www/glpi/plugins/
chown -R root:root /var/www/glpi/plugins/<plugin>
```

- Cycle de vie d'un plugin : **à installer → installé (désactivé) → activé** ; après désinstallation, **supprimer le dossier** à la main.
- Le Marketplace demande une **clé GLPI Network** (gratuite avec un compte) et, sur certains sites, un **proxy** ([TP 02](../../../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-02-decouverte-configuration-generale-glpi.md)). Certains plugins sont réservés aux **abonnés**.
- Un plugin doit être **compatible avec la version exacte** de GLPI : **avant toute mise à jour** (notamment vers **GLPI 11**), vérifier les plugins utilisés.

### 2. Data Injection : l'import en lot

**Où :** **Outils > Data Injection** (une fois le plugin activé).

**Créer un modèle d'injection**

| Élément | Rôle |
|---|---|
| Nom, visibilité | **Privé** (son créateur seulement) ou **Public** |
| Entité, sous-entités | où le modèle est utilisable |
| **Type de données à importer** | la table alimentée : lieux, ordinateurs, moniteurs… |
| Création des lignes / Mise à jour des lignes | autoriser la **création** de nouveaux éléments, la **mise à jour** des existants |
| Options avancées | **ajouter les intitulés manquants**, format des dates et des nombres, mise à jour des champs déjà remplis |
| Format du fichier | ligne d'**en-tête**, **délimiteur** (souvent `;` pour un CSV Excel en français), **encodage** (UTF-8, ISO-8859-1) |
| **Correspondances** | chaque **colonne** du fichier → un **champ** GLPI |

**Utiliser le modèle** : choisir le modèle, le fichier, le **champ de liaison** (pour rapprocher des éléments déjà présents), lancer l'import et **lire le rapport**.

!!! tip "Bonnes pratiques"
    - Nommer les colonnes du CSV **comme les champs GLPI** : les correspondances se font toutes seules.
    - Un nom complet `Parent > Enfant` crée l'**arborescence** des lieux.
    - « Ajouter des intitulés » crée des **valeurs parasites** à la moindre faute de frappe (« Service Comptabilite » sans accent = un **deuxième** lieu).
    - Le motif `<UC-\y\m-####>` **n'est pas interprété** à l'import : numéros d'inventaire uniques à fournir dans le fichier.
    - Garder un **fichier d'exemple** dans la base de connaissances.
    - Alternatives : import **natif** de certains objets, **API REST** pour les gros volumes. Compatibilité de Data Injection avec GLPI 11 **à vérifier**.

### 3. L'inventaire natif de GLPI

**Où :** **Administration > Inventaire**.

| Réglage | Rôle |
|---|---|
| **Activer l'inventaire** | le serveur **accepte** les remontées des agents |
| Éléments à importer | logiciels, volumes, antivirus, machines virtuelles, moniteurs, imprimantes… |
| **Statut par défaut** | statut donné aux objets créés par l'inventaire |
| Fréquence de l'inventaire | sert à repérer les agents qui **ne remontent plus** |

- Le **TAG** est une chaîne libre envoyée par l'agent (onglet **Informations avancées** de l'**entité**) : les **règles d'affectation d'un élément à une entité** s'en servent pour ranger les postes au bon endroit.
- Les **règles** (**Administration > Règles**) pilotent l'intégration : **import et liaison des équipements** (créer un nouvel objet ou **rapprocher** d'un objet existant, par numéro de série ou nom), affectation à une **entité**, à un **lieu**.
- Les **listes noires** écartent les valeurs non significatives (numéros de série génériques comme « To be filled by O.E.M. »).
- Source de mise à jour visible sur la fiche : **« GLPI Native Inventory »**.

!!! warning "Ce que l'inventaire ne fait pas"
    L'inventaire crée et met à jour les **fiches**, mais **pas les connexions** entre objets (PC ↔ écran ↔ téléphone) : elles restent **manuelles**. Un poste saisi à la main puis inventorié peut être **dupliqué** si les règles ne le rapprochent pas.

### 4. GLPI Agent

- **Fork** de l'agent FusionInventory, nouveau protocole, toujours compatible avec un vieux serveur FusionInventory.
- Téléchargement : page des **versions de GLPI Agent sur GitHub** · documentation : `glpi-agent.readthedocs.io`.
- Disponible pour **Windows** (MSI), **Linux** (paquets Debian / RHEL, **installeur Perl** générique), **macOS**, FreeBSD, Solaris.
- **Cible** du serveur : `http://<serveur GLPI>/front/inventory.php`.

**Sous Windows**

1. Lancer le **MSI**, type d'installation **Typical**.
2. Indiquer la cible : `http://glpi.helptech.bzh/front/inventory.php`.
3. **Quick Install** pour les options par défaut, ou personnaliser : **TAG** (Miscellaneous Options), SSL et proxy, adresses autorisées sur le serveur HTTP de l'agent.
4. Installer **en tant que service Windows** et lancer l'inventaire **immédiatement**.

- État de l'agent et inventaire forcé : `http://localhost:62354` sur le poste (port **62354**).
- Déploiement en masse : installation **silencieuse** par script ou **GPO**, avec les propriétés `SERVER`, `TAG`, `RUNNOW`.

```bat
msiexec /i GLPI-Agent-<version>-x64.msi /quiet SERVER="http://glpi.helptech.bzh/front/inventory.php" TAG="Commercial" RUNNOW=1
```

**Sous Linux (Debian 12)**

```bash
su -
perl glpi-agent-<version>-linux-installer.pl      # pose des questions : serveur, TAG…
nano /etc/glpi-agent/agent.cfg                    # configuration durable
systemctl restart glpi-agent
glpi-agent --force                                # inventaire immédiat
```

Dans `/etc/glpi-agent/agent.cfg` :

```ini
server = http://glpi.helptech.bzh/front/inventory.php
tasks = inventory
tag = Commercial
```

- Les réponses de l'installeur vont dans `/etc/glpi-agent/conf.d/00-install.cfg`, **réécrit à chaque mise à jour** : faire les réglages durables dans **`agent.cfg`**.

### 5. Plugins complémentaires

| Plugin | Rôle |
|---|---|
| **VIP** | les tickets des membres d'un **groupe déclaré VIP** (par exemple la direction) ressortent avec une **couleur** et une **icône** (`fa-crown`) |
| **Arborescence** (*Tree view*) | affiche le parc en **arbre des lieux** et des matériels, pratique pour retrouver un équipement |
| **Plus de satisfaction** | remplace l'enquête de satisfaction standard par un **questionnaire personnalisé** (questions notées, commentaire) |
| **Data Injection** | import CSV en lot (voir plus haut) |
| **Formcreator** | formulaires et catalogue de services ([module 13](../module-13-assistance-traitement-automatise-des-tickets/index.md)) ; **natif** en GLPI 11 |

💡 Lien ITIL 4 : l'inventaire automatique alimente la **gestion des actifs informatiques** et la **gestion de la configuration** ([module 12](../module-12-gestion-de-parc-inventaire-informatique/index.md)) : une **CMDB** n'a de valeur que si elle est **à jour**.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Plugin** | Configuration > Plugins · **Installer → Activer → Configurer** |
| **Marketplace** | méthode conseillée · fichiers dans `/var/www/glpi/marketplace` · clé GLPI Network |
| **Installation manuelle** | archive dans `/var/www/glpi/plugins`, propriétaire **root** |
| **Compatibilité** | vérifier **chaque plugin** avant une mise à jour de GLPI |
| **Data Injection** | **modèle** (type de données, options, format) → **correspondances** → **injection** + rapport |
| **Inventaire natif** | Administration > Inventaire → **Activer** ; statut par défaut ; **TAG** de l'entité |
| **FusionInventory** | plugin **obsolète** ; remplacé par l'inventaire natif + **GLPI Agent** |
| **Cible de l'agent** | `http://<serveur>/front/inventory.php` |
| **Agent Windows** | MSI · service Windows · `http://localhost:62354` · GPO avec `SERVER`, `TAG`, `RUNNOW` |
| **Agent Linux** | installeur Perl · `/etc/glpi-agent/agent.cfg` · `glpi-agent --force` |
| **Règles d'inventaire** | import et liaison (rapprochement), entité (TAG), lieu ; listes noires |
| **Plugins bonus** | VIP · Arborescence · Plus de satisfaction |

### ⚠️ Les pièges

- Installer **FusionInventory** sur un GLPI 10 ou 11 : il est **obsolète**, l'inventaire est **natif**.
- Oublier `/front/inventory.php` dans la **cible** de l'agent : rien n'arrive.
- Oublier de **cocher « Activer l'inventaire »** côté serveur.
- Modifier `00-install.cfg` : ses réglages sont **écrasés** à la mise à jour de l'agent.
- Croire que l'inventaire crée les **connexions** (PC ↔ écran) : elles restent **manuelles**.
- Postes **en double** : revoir les **règles d'import et de liaison** (numéro de série, nom).
- Renommer le dossier d'un plugin installé à la main : GLPI ne le reconnaît plus.
- « Ajouter des intitulés » dans Data Injection + une faute dans le CSV = **intitulés parasites**.
- Mettre GLPI à jour **sans vérifier** la compatibilité des plugins.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Tu as installé GLPI Agent sur un poste, mais il n'apparaît pas dans GLPI. Que vérifies-tu ?"
    1. Côté serveur : **Administration > Inventaire** → « **Activer l'inventaire** » coché.
    2. Côté agent : la **cible** se termine bien par `/front/inventory.php` et le serveur est **joignable** (nom DNS, pare-feu).
    3. Forcer un inventaire : `http://localhost:62354` (Windows) ou `glpi-agent --force` (Linux), puis lire la réponse.
    4. Les **règles d'import** et l'**entité** (TAG) : le poste est peut-être arrivé dans une **autre entité**.

??? question "2. Tu dois déployer l'agent sur 200 postes Windows de l'entité Commercial. Comment ?"
    Par **GPO** ou script, en installation **silencieuse** du MSI avec `SERVER=http://glpi.helptech.bzh/front/inventory.php`, `TAG=Commercial` et `RUNNOW=1`. Une **règle d'affectation à une entité** basée sur le TAG range les postes dans **Service Commercial**.

??? question "3. Après l'import de ton CSV de lieux, tu trouves « Service Comptabilité » ET « Service Comptabilite ». Pourquoi, et comment l'éviter ?"
    L'option « **Ajouter des intitulés** » a créé un **nouveau lieu** à cause de la faute (accent manquant) dans le fichier. Corriger le CSV **avant** l'import, ou fusionner les deux lieux ensuite.

??? question "4. Ton responsable veut passer GLPI en version 11 le week-end prochain. Que fais-tu d'abord côté plugins ?"
    Lister les plugins utilisés et vérifier leur **compatibilité GLPI 11** sur le Marketplace ou le site de chaque plugin. Formcreator, par exemple, est **remplacé par les formulaires natifs**. Puis **sauvegarder** (base + fichiers, ou snapshot) avant la mise à jour.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-15-presentation-des-plugins-inventaire-avec-fusioninventory"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-15-presentation-des-plugins-inventaire-avec-fusioninventory-data">
[
  {
    "question": "Quelle est la méthode conseillée pour installer un plugin GLPI ?",
    "options": [
      "Le Marketplace, dans Configuration > Plugins",
      "Copier le plugin dans /etc/glpi",
      "L'installer avec apt",
      "Le compiler depuis les sources"
    ],
    "correctIndex": 0,
    "explanation": "Le Marketplace filtre les plugins compatibles et gère les mises à jour. L'installation manuelle dans /var/www/glpi/plugins est réservée aux plugins absents du Marketplace."
  },
  {
    "question": "Dans quel ordre rend-on un plugin utilisable ?",
    "options": [
      "Activer, puis installer",
      "Installer, puis activer, puis configurer",
      "Configurer, puis installer",
      "Il suffit de télécharger le fichier"
    ],
    "correctIndex": 1,
    "explanation": "Un plugin passe par les états : à installer, installé (désactivé), activé. Sa configuration se fait ensuite."
  },
  {
    "question": "Que permet le plugin Data Injection ?",
    "options": [
      "Inventorier automatiquement les postes",
      "Importer des données en lot depuis un fichier CSV",
      "Chiffrer la base de données",
      "Créer des formulaires"
    ],
    "correctIndex": 1,
    "explanation": "On crée un modèle (type de données, options, correspondances colonnes → champs), puis on injecte le fichier et on lit le rapport."
  },
  {
    "question": "Pourquoi ne faut-il plus installer le plugin FusionInventory ?",
    "options": [
      "Il est payant",
      "Depuis GLPI 10, l'inventaire est natif et FusionInventory n'est plus maintenu",
      "Il ne fonctionne que sous Windows",
      "Il supprime les tickets"
    ],
    "correctIndex": 1,
    "explanation": "GLPI 10 intègre l'inventaire (GLPI Native Inventory) ; l'agent à utiliser est GLPI Agent, un fork de l'agent FusionInventory."
  },
  {
    "question": "Quelle adresse donne-t-on comme cible à GLPI Agent ?",
    "options": [
      "http://glpi.helptech.bzh/front/inventory.php",
      "http://glpi.helptech.bzh/install/install.php",
      "http://localhost:3306",
      "ldap://glpi.helptech.bzh"
    ],
    "correctIndex": 0,
    "explanation": "L'URL du serveur GLPI suivie de /front/inventory.php : c'est le point d'entrée de l'inventaire natif."
  },
  {
    "question": "Où active-t-on l'inventaire côté serveur ?",
    "options": [
      "Administration > Inventaire, case Activer l'inventaire",
      "Configuration > Plugins > FusionInventory",
      "Outils > Data Injection",
      "Assistance > Tickets"
    ],
    "correctIndex": 0,
    "explanation": "Sans cette case, le serveur refuse les remontées. On y choisit aussi les éléments à importer et le statut par défaut."
  },
  {
    "question": "À quoi sert le TAG transmis par l'agent ?",
    "options": [
      "À chiffrer l'inventaire",
      "À ranger automatiquement le poste dans la bonne entité grâce aux règles",
      "À donner un mot de passe à l'agent",
      "À choisir la langue de GLPI"
    ],
    "correctIndex": 1,
    "explanation": "Le TAG se définit dans l'onglet Informations avancées de l'entité ; les règles d'affectation d'un élément à une entité s'en servent."
  },
  {
    "question": "Sur un poste Windows, comment voir l'état de GLPI Agent et forcer un inventaire ?",
    "options": [
      "En ouvrant http://localhost:62354",
      "Avec la commande ipconfig /all",
      "Dans le Panneau de configuration > Réseau",
      "Ce n'est pas possible"
    ],
    "correctIndex": 0,
    "explanation": "L'agent embarque un petit serveur HTTP sur le port 62354, qui affiche son état et permet de forcer un inventaire."
  },
  {
    "question": "Sous Linux, dans quel fichier faut-il mettre la configuration durable de GLPI Agent ?",
    "options": [
      "/etc/glpi-agent/conf.d/00-install.cfg",
      "/etc/glpi-agent/agent.cfg",
      "/var/www/glpi/config_db.php",
      "/etc/hosts"
    ],
    "correctIndex": 1,
    "explanation": "00-install.cfg contient les réponses de l'installeur et il est réécrit à chaque mise à jour. Les réglages durables (server, tasks, tag) vont dans agent.cfg."
  },
  {
    "question": "Quelle commande déclenche un inventaire immédiat sous Linux ?",
    "options": [
      "glpi-agent --force",
      "systemctl stop glpi-agent",
      "apt install glpi",
      "mysqldump glpidata"
    ],
    "correctIndex": 0,
    "explanation": "glpi-agent --force lance tout de suite l'inventaire au lieu d'attendre la prochaine exécution planifiée."
  },
  {
    "question": "Un poste créé à la main apparaît en double après l'inventaire. Que faut-il revoir ?",
    "options": [
      "Le mot de passe de l'agent",
      "Les règles d'import et de liaison des équipements (rapprochement par numéro de série ou nom)",
      "Le calendrier de l'entité",
      "La matrice de priorité"
    ],
    "correctIndex": 1,
    "explanation": "Ce sont ces règles qui décident si l'inventaire met à jour un objet existant ou en crée un nouveau."
  },
  {
    "question": "Que fait le plugin VIP ?",
    "options": [
      "Il réserve GLPI aux administrateurs",
      "Il met en évidence par une couleur et une icône les tickets des membres d'un groupe VIP",
      "Il accélère la base de données",
      "Il envoie des enquêtes de satisfaction"
    ],
    "correctIndex": 1,
    "explanation": "On déclare un groupe VIP (par exemple la direction) dans son onglet VIP ; ses tickets ressortent dans la liste pour être traités en priorité."
  },
  {
    "question": "Since GLPI 10, which component should be deployed on workstations for automatic inventory?",
    "options": [
      "The FusionInventory plugin",
      "GLPI Agent, which sends inventories to the native inventory of GLPI",
      "The Data Injection plugin",
      "An LDAP connector"
    ],
    "correctIndex": 1,
    "explanation": "GLPI Agent is installed on each computer and sends its inventory to /front/inventory.php; the FusionInventory plugin is obsolete."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-15-presentation-des-plugins-inventaire-avec-fusioninventory",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-15-presentation-des-plugins-inventaire-avec-fusioninventory-data",
    });
  });
</script>
