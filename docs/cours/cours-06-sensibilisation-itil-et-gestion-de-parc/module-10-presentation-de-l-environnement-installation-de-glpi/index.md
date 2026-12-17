# Module 10 : Présentation de l'environnement - Installation de GLPI

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Savoir **de quoi est fait un serveur GLPI**, l'**installer** sur Debian 12, puis **s'y retrouver** dans ses menus, son moteur de recherche et sa configuration générale.

!!! abstract "En clair"
    GLPI est une **application web** : un serveur **Apache** la publie, **PHP** l'exécute et **MariaDB** stocke ses données. Une fois installée, tout se fait depuis le navigateur avec **six menus** : Parc, Assistance, Gestion, Outils, Administration, Configuration.

!!! note "Source : nouveau support de cours RES24_0070B (GLPI 10.0.x)"
    Ce module reprend le **préambule** et les **modules 1 et 2 (GLPI)** du support « Sensibilisation ITIL et Gestion de Parc », ainsi que l'**annexe d'installation** de la solution du TP01. Le cours est construit sur **GLPI 10.0.16**. **GLPI 11**, sorti fin 2025, change certains menus et remplace le plugin Formcreator par des **formulaires natifs**.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique.** Le support prépare à « assurer le support utilisateur en centre de services » : réceptionner et qualifier une demande, suivre un incident jusqu'à sa clôture, escalader, renseigner la base de connaissances, **avec un outil de gestion de parc et d'assistance**.

**① Les composants d'un serveur GLPI**

```mermaid
flowchart LR
    N["🌐 Navigateur<br/>http://glpi.helptech.bzh"] --> D["DNS<br/>nom → adresse IP"]
    D --> W["Serveur web<br/>Apache (ou Nginx, IIS)"]
    W --> P["PHP 8.2<br/>+ extensions"]
    P -->|"requêtes SQL"| B["MariaDB / MySQL<br/>base glpidata<br/>utilisateur dédié glpiadmin"]
```

**② La maquette du cours (société fictive Helptech, domaine helptech.bzh)**

```mermaid
flowchart TD
    R["Routeur pfSense 2.7.2"] --- AD["Contrôleur de domaine<br/>Windows Server 2022<br/>helptech.bzh"]
    R --- G["SRV-GLPI<br/>Debian 12 · Apache · MariaDB<br/>PHP 8.2 · GLPI 10.0.x"]
    R --- M["SRV-MAIL<br/>iRedMail"]
    R --- C["Poste client du domaine<br/>tests utilisateurs, agent d'inventaire"]
```

**③ Les six menus principaux**

```mermaid
flowchart LR
    G["GLPI"] --> P["Parc<br/>objets gérés"]
    G --> A["Assistance<br/>tickets, problèmes,<br/>changements"]
    G --> GE["Gestion<br/>licences, contrats,<br/>fournisseurs"]
    G --> O["Outils<br/>projets, base de<br/>connaissances"]
    G --> AD["Administration<br/>utilisateurs, profils,<br/>règles, inventaire"]
    G --> C["Configuration<br/>intitulés, SLA,<br/>plugins, générale"]
```

## 📖 Cours consolidé

### 1. GLPI en bref

| Point | À retenir |
|---|---|
| **Sigle** | **G**estionnaire **L**ibre de **P**arc **I**nformatique |
| **Type** | Outil d'**ITSM** aligné sur les bonnes pratiques **ITIL** |
| **Licence** | 100 % **libre**, licence **GPL** |
| **Ce qu'il gère** | La **gestion de parc** et le **centre de services** (*service desk*) |
| **Technique** | Application **web** en **PHP**, multilingue, extensible par des **plugins**, sous Linux comme sous Windows |
| **Histoire** | Née en **2003** dans l'association **INDEPNET** · développement piloté depuis **2015** par la société française **Teclib'** (offres GLPI Network et GLPI Cloud). Le code reste libre et gratuit |

- **ITSM** (*Information Technology Service Management*) : la façon dont la DSI organise ses prestations pour apporter de la **valeur** aux utilisateurs, en augmentant la productivité et en maîtrisant les coûts.
- **ITIL** (*Information Technology Infrastructure Library*) : le recueil de bonnes pratiques d'ITSM, vu dans la partie ITIL du cours.
- 💡 L'intérêt majeur de GLPI : il relie **le parc** (matériel, logiciels, contrats) et **les demandes** (tickets). Un ticket peut être rattaché **directement au matériel concerné**.

### 2. Les principales fonctionnalités

| Fonctionnalité | Où c'est vu |
|---|---|
| **Gestion de parc** et **inventaire** (automatique ou manuel) | [Module 12](../module-12-gestion-de-parc-inventaire-informatique/index.md) et [module 15](../module-15-presentation-des-plugins-inventaire-avec-fusioninventory/index.md) |
| **Incidents et demandes** (tickets), **problèmes**, **changements** | [Module 9](../module-9-assistance-avec-glpi/index.md) et [module 13](../module-13-assistance-traitement-automatise-des-tickets/index.md) |
| **Niveaux de service** : **SLA** (engagements envers les utilisateurs) et **OLA** (engagements internes entre équipes) | [Module 13](../module-13-assistance-traitement-automatise-des-tickets/index.md) |
| **Base de connaissances** (et FAQ pour les utilisateurs) | Modules 9 et 13 |
| **Statistiques et rapports** pour piloter le centre de services | Module 13 |

📌 L'inventaire automatique se fait aujourd'hui avec **GLPI Agent** et l'**inventaire natif de GLPI 10**, qui **remplacent FusionInventory** (voir le [module 15](../module-15-presentation-des-plugins-inventaire-avec-fusioninventory/index.md)).

### 3. Les composants du serveur

| Composant | Rôle | Dans la maquette |
|---|---|---|
| **Serveur web** | Publie l'application | **Apache** (le plus courant) · Nginx supporté · IIS possible sous Windows mais rare en production |
| **PHP** + extensions | Exécute le code de GLPI | PHP **8.2** avec mbstring, curl, gd, mysql, intl, xml, zip, bz2, ldap… |
| **Base de données** | Stocke tout | **MariaDB** (ou MySQL), avec un **utilisateur dédié** qui n'a des droits **que sur la base GLPI** (jamais le compte root) |
| **DNS** | Accès par un **nom** (FQDN) plutôt que par une IP | **glpi.helptech.bzh** |

### 4. Installer GLPI 10 sur Debian 12

!!! info "Pour information"
    Dans la maquette, **SRV-GLPI est fourni déjà installé** : tu n'as pas à refaire l'installation, mais tu dois savoir **de quoi il est composé**. La procédure ci-dessous vient de l'annexe de la solution du TP01. Toutes les commandes sont lancées en **root** (`su -` sur Debian 12).

**Étape 1 · Apache et MariaDB**

```bash
apt install task-web-server
apt install mariadb-server
```

**Étape 2 · PHP et ses extensions**

```bash
apt install php8.2 php8.2-mbstring php8.2-curl php8.2-gd php8.2-mysql \
  php8.2-imap php8.2-ldap php8.2-xml php8.2-intl php8.2-zip php8.2-bz2 \
  php-cas libapache2-mod-php8.2
```

💡 La procédure d'origine cite aussi `php8.2-xmlrpc` : cette extension **n'est pas requise** par GLPI 10.

**Étape 3 · Sécuriser MariaDB** avec `mysql_secure_installation` : mot de passe root actuel → Entrée · *unix_socket* → **n** · changer le mot de passe root → **n** · supprimer les utilisateurs anonymes → **Y** · interdire root à distance → **Y** · supprimer la base de test → **Y** · recharger les privilèges → **Y**.

**Étape 4 · Créer la base et son gestionnaire** (détail au [module 14](../module-14-les-bases-de-mysql-mariadb/index.md))

```sql
-- mysql -u root -p
CREATE DATABASE glpidata;
GRANT ALL PRIVILEGES ON glpidata.* TO 'glpiadmin'@'localhost' IDENTIFIED BY 'mot_de_passe';
SHOW GRANTS FOR 'glpiadmin'@'localhost';
```

✅ `SHOW GRANTS` doit afficher `ALL PRIVILEGES ON glpidata.*` (une seule base) et **pas** `*.*` (toutes les bases).

**Étape 5 · Déposer GLPI** (archive téléchargée depuis la page des versions du projet sur GitHub)

```bash
tar -xzf glpi-10.0.x.tgz -C /var/www/
rm glpi-10.0.x.tgz
chown -R root:root /var/www/glpi
```

**Étape 6 · Sortir configuration, données et journaux de la racine web**

```bash
# Configuration
cp -R /var/www/glpi/config/ /etc/glpi/
chown -R www-data: /etc/glpi
# Données
mkdir /var/lib/glpi
cp -R /var/www/glpi/files/* /var/lib/glpi
chown -R www-data: /var/lib/glpi
# Journaux
mkdir /var/log/glpi
chown -R www-data: /var/log/glpi
```

Puis deux petits fichiers PHP qui disent à GLPI où tout se trouve :

```php
<?php
// /etc/glpi/local_define.php
define('GLPI_VAR_DIR', '/var/lib/glpi');
define('GLPI_LOG_DIR', '/var/log/glpi');
```

```php
<?php
// /var/www/glpi/inc/downstream.php
define('GLPI_CONFIG_DIR', '/etc/glpi/');
if (file_exists(GLPI_CONFIG_DIR . '/local_define.php')) {
    require_once GLPI_CONFIG_DIR . '/local_define.php';
}
```

✅ `ls -l /var/lib/glpi` doit montrer `_cache`, `_cron`, `_dumps`, `_graphs`, `_locales`, `_lock`, `_log`, `_pictures`, `_plugins`, `_rss`, `_sessions`, `_tmp` et `_uploads`, propriété de **www-data**. Donner aussi à Apache le dossier du Marketplace : `chown -R www-data: /var/www/glpi/marketplace`.

**Étape 7 · Publier le site**

```bash
a2enmod rewrite
nano /etc/apache2/sites-available/glpi.helptech.bzh.conf
```

```apache
<VirtualHost *:80>
    ServerName glpi.helptech.bzh
    DocumentRoot /var/www/glpi/public
    <Directory /var/www/glpi/public>
        Require all granted
        RewriteEngine On
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteRule ^(.*)$ index.php [QSA,L]
    </Directory>
</VirtualHost>
```

```bash
a2ensite glpi.helptech.bzh.conf
a2dissite 000-default.conf
systemctl reload apache2
```

**Étape 8 · Protéger les cookies de session** : dans `/etc/php/8.2/apache2/php.ini`, mettre `session.cookie_httponly = On`, puis recharger Apache.

**Étape 9 · DNS** (sur le contrôleur de domaine) : un enregistrement **A** pour le serveur Debian, et un **CNAME** `glpi` qui pointe vers le nom du serveur (ou un second A).

**Étape 10 · Fuseaux horaires dans la base**

```bash
mysql_tzinfo_to_sql /usr/share/zoneinfo | mysql -u root -p mysql
mysql -u root -p -e "GRANT SELECT ON mysql.time_zone_name TO 'glpiadmin'@'localhost'; FLUSH PRIVILEGES;"
```

Si GLPI est déjà installé : `php /var/www/glpi/bin/console database:enable_timezones`.

**Étape 11 · Assistant web** : ouvrir `http://glpi.helptech.bzh`, se connecter à la base **glpidata** avec **glpiadmin**. Ensuite, **changer les mots de passe** des 4 comptes créés par défaut (**glpi**, **tech**, **normal**, **post-only**) et **supprimer** `install/install.php`.

```mermaid
flowchart LR
    A["1-2 · Apache,<br/>MariaDB, PHP"] --> B["3-4 · Sécuriser MariaDB,<br/>base + utilisateur dédié"]
    B --> C["5-6 · Déposer GLPI,<br/>config/données/logs<br/>hors racine web"]
    C --> D["7-8 · VirtualHost<br/>sur /public, rewrite,<br/>cookies httponly"]
    D --> E["9-10 · DNS,<br/>fuseaux horaires"]
    E --> F["11 · Assistant web,<br/>mots de passe,<br/>supprimer install.php"]
```

### 5. Se connecter

- Adresse : `http://glpi.domaine.tld` (dans la maquette : **http://glpi.helptech.bzh**).
- La page de connexion : **logo** (personnalisable), **identifiant** (compte de la base locale GLPI **ou** de l'Active Directory), **mot de passe**, **source de connexion** (« Base interne GLPI » ou l'annuaire helptech.bzh, une fois la liaison LDAP faite au [module 11](../module-11-authentification-ad-habilitations/index.md)), **Se souvenir de moi** (durée réglée dans la configuration générale).
- ⚠️ En production, GLPI se publie en **HTTPS** : sinon les identifiants circulent **en clair**.

### 6. Les six menus principaux, en détail

| Menu | Ce qu'on y trouve |
|---|---|
| **Parc** | Tableau de bord · Ordinateurs, Moniteurs, Matériels réseau, Périphériques, Imprimantes · Cartouches, Consommables, Téléphones · Baies, Châssis, PDU, Équipements passifs, Câbles · **Équipements non gérés** (découverts par l'inventaire réseau) · Cartes SIM · **Global** (tous les types) |
| **Assistance** | Tableau de bord · Tickets · Créer un ticket · Problèmes · Changements · Planning · Statistiques · **Tickets récurrents** et **changements récurrents** (maintenances planifiées) |
| **Gestion** | Licences · Budgets · Fournisseurs · Contacts · Contrats · Documents · Lignes · **Certificats** (dates d'expiration) · Data centers · Clusters · Domaines · Applicatifs · Bases de données |
| **Outils** | Projets (tâches, équipes, Gantt) · Notes · Base de connaissances · **Réservations** (vidéoprojecteurs, portables de prêt) · Rapports · Recherches sauvegardées |
| **Administration** | Utilisateurs · Groupes · **Entités** · **Règles** · **Dictionnaires** (normaliser des noms écrits différemment) · **Profils** · File d'attente des notifications · **Inventaire** |
| **Configuration** | **Intitulés** (listes de valeurs) · Composants · Notifications · **Niveaux de services** · **Générale** · Unicité des champs · **Actions automatiques** · Authentification · **Collecteurs** (tickets par e-mail) · Liens externes · **Plugins** |

💡 Le champ **« Chercher dans le menu »** retrouve une entrée sans parcourir l'arborescence. **« Réduire le menu »** gagne de la place.

### 7. Les barres horizontales

| Zone | Rôle |
|---|---|
| **Fil d'Ariane** | Où tu es · chaque élément est un lien pour remonter |
| **Ajouter** | Crée un objet, **vierge** ou à partir d'un **gabarit** |
| **Listes** | Recherches enregistrées (les tiennes et celles partagées) |
| **Gabarits** | Modèles pré-remplis des objets |
| **Recherche globale** | Cherche dans tout GLPI (peut être désactivée dans la configuration générale) |
| **Zone utilisateur** | Nom, **entité de travail**, logo avec tes initiales, flèche vers le menu utilisateur |

**Menu utilisateur** : **Profil** (changer de profil si tu en as plusieurs) · **Entité de travail** · **Mode débogage** (administrateurs) · **Langue** · **Mes préférences** · Déconnexion.

**Au-dessus d'une liste d'objets** :

| Icône | Action |
|---|---|
| **Actions** | Action sur les objets cochés, notamment les **modifications en masse** |
| **Carte** | Situe les objets sur OpenStreetMap (coordonnées du lieu) |
| **Corbeille** | Objets supprimés : **restaurer** ou **purger** définitivement |
| **Loupe** | Affiche ou masque le moteur de recherche |
| **Clé** | Personnalise les **colonnes** |
| **Page** | **Export** en PDF, CSV, SLK |

### 8. Le moteur de recherche

| Élément | Rôle |
|---|---|
| **Opérateur** | **et**, **ou**, **et pas**, **ou pas** : inclure ou exclure un critère |
| **Élément** | Le champ sur lequel porte la condition |
| **Comparaison** | **contient**, **ne contient pas**, **est**, **n'est pas**… |
| **Expression** | La valeur cherchée |
| **Règle** | Ajoute un critère sur le **type affiché** |
| **Règle globale** | Ajoute un critère sur **un autre type** d'éléments |
| **Groupe** | Un groupe de critères, l'équivalent de **parenthèses** |
| **Étoile** | **Enregistre** la recherche (retrouvée ensuite dans **Listes**), en privé ou en public |
| **Cercle pointé** | Réinitialise le moteur |

### 9. Configuration générale

**Configuration > Générale** : réglée par un **super-administrateur**, elle s'applique **à toute l'instance**.

!!! tip "Global ou valeur par défaut ?"
    - **Global, non modifiable** par les utilisateurs : texte de la page de connexion, nombre maximal de résultats, sécurité, proxy…
    - **Simple valeur par défaut** : format des dates, palette, mise en page, comportement des tickets… Chaque utilisateur peut la **surcharger** dans **Mes préférences**.

| Onglet | Contenu principal |
|---|---|
| **Configuration générale** | Texte de connexion, aide, traductions, affichage dynamique, moteur de recherche (« Recherche globale », nombre max de résultats), **verrous** d'objet, identification automatique (durée de « Se souvenir de moi ») |
| **Valeurs par défaut** | Format de date, ordre du nom, palette, fuseau horaire, suivi des tickets, seuils de la date d'échéance, tableaux de bord par défaut |
| **Parc** | Mises à jour automatiques de champs (lieu, statut, utilisateur…) |
| **Assistance** | **Matrice de calcul de la priorité** (impact × urgence) |
| **Gestion** | Taille maximale des documents |
| **Purge de l'historique** | Suppression des vieilles entrées |
| **Système** | Journaux, **mode maintenance**, **proxy** |
| **Sécurité** | Complexité des mots de passe, sécurité des comptes |
| **Performance** | État du système (cache, PHP…) |
| **API** | Activation de l'**API REST** |
| **Analyse d'impact** | Types d'objets utilisables dans l'analyse d'impact |
| **GLPI Network** | **Clé d'enregistrement** qui ouvre le **Marketplace** des plugins |
| **Historique** | Modifications de la configuration |

💡 Dans le TP01, on vérifie aussi le **proxy** (onglet Système) : sans lui, GLPI ne peut ni chercher les mises à jour ni joindre le Marketplace.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **GLPI** | Gestionnaire Libre de Parc Informatique · GPL · ITSM aligné ITIL · né en 2003 (INDEPNET), piloté par **Teclib'** depuis 2015 |
| **Serveur** | Serveur web + PHP + MariaDB/MySQL (**utilisateur dédié**) + DNS |
| **Racine web** | `DocumentRoot /var/www/glpi/public` + `a2enmod rewrite` |
| **Hors racine web** | Config `/etc/glpi`, données `/var/lib/glpi`, journaux `/var/log/glpi` (propriété **www-data**) |
| **Après l'assistant** | Changer les mots de passe **glpi, tech, normal, post-only** · supprimer `install/install.php` |
| **Menus** | Parc, Assistance, Gestion, Outils, Administration, Configuration |
| **Moteur de recherche** | Règle · règle globale · groupe · étoile pour enregistrer |
| **Configuration > Générale** | Globale · l'onglet **Valeurs par défaut** se surcharge dans **Mes préférences** |
| **Matrice de priorité** | Configuration > Générale > onglet **Assistance** |
| **GLPI Network** | Clé d'enregistrement → **Marketplace** |
| **Version** | Cours sur **GLPI 10.0.x** · GLPI 11 (fin 2025) : formulaires natifs |

### ⚠️ Les pièges

- **Jamais le compte root de MariaDB** pour GLPI : un utilisateur **dédié**, avec des droits sur **la seule base GLPI** (`glpidata.*`, pas `*.*`).
- Le **DocumentRoot** pointe sur `/var/www/glpi/public` (le sous-dossier **public**), pas sur `/var/www/glpi` : sinon les dossiers sensibles sont exposés.
- Oublier de **changer les 4 mots de passe par défaut** ou de **supprimer install.php** laisse une porte ouverte.
- En **HTTP**, les identifiants circulent **en clair** : en production, **HTTPS**.
- Une modification dans **Mes préférences** ne change **que pour toi** ; seul l'onglet **Valeurs par défaut** de la configuration générale vaut pour tous.
- **Supprimer** (corbeille, réversible) ≠ **Purger** (définitif).
- Les **actions en masse** ne s'appliquent **pas aux gabarits**.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Tu ouvres http://glpi.helptech.bzh et tu tombes sur la page par défaut d'Apache « It works! ». Que vérifies-tu ?"
    Que le site GLPI est **activé** (`a2ensite glpi.helptech.bzh.conf`), que le site **par défaut est désactivé** (`a2dissite 000-default.conf`), puis **recharger** Apache (`systemctl reload apache2`). Vérifie aussi le **ServerName** du VirtualHost et l'enregistrement **DNS** (CNAME glpi).

??? question "2. Ton collègue a donné à l'utilisateur glpiadmin les droits `ALL PRIVILEGES ON *.*`. Pourquoi est-ce un problème ?"
    `*.*` donne **tous les droits sur toutes les bases** du serveur. Si le compte (dont le mot de passe est écrit dans la configuration de GLPI) est compromis, **toutes** les bases le sont. Le principe du **moindre privilège** impose `glpidata.*`. On le vérifie avec `SHOW GRANTS FOR 'glpiadmin'@'localhost';`.

??? question "3. Émilie a changé le format des dates dans ses préférences. Le super-admin change ensuite la valeur par défaut. Que voit Émilie ?"
    Elle garde **son** format : sa préférence **surcharge** la valeur par défaut. Les autres utilisateurs, qui n'ont rien personnalisé, voient la nouvelle valeur par défaut.

??? question "4. Tu dois retrouver tous les ordinateurs du lieu « Quimper » OU dont l'utilisateur est vide, mais uniquement de type portable. Comment construis-tu la recherche ?"
    Une **règle** « Type est Portable », puis **ET** un **groupe** (les parenthèses) contenant « Lieu est Quimper » **OU** « Utilisateur n'existe pas / est vide ». Clique sur l'**étoile** pour l'enregistrer et la retrouver dans **Listes**.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-10-presentation-de-l-environnement-installation-de-glpi"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-10-presentation-de-l-environnement-installation-de-glpi-data">
[
  {
    "question": "Que signifie GLPI ?",
    "options": [
      "Gestion Linux de Parc Internet",
      "Gestionnaire Libre de Parc Informatique",
      "Guichet Logiciel Pour l'Informatique",
      "Gestion Locale des Postes Informatiques"
    ],
    "correctIndex": 1,
    "explanation": "GLPI = Gestionnaire Libre de Parc Informatique : un outil d'ITSM libre (GPL), aligné sur ITIL, qui couvre la gestion de parc et le centre de services."
  },
  {
    "question": "Quelle société pilote aujourd'hui le développement de GLPI ?",
    "options": [
      "Microsoft",
      "PeopleCert",
      "Teclib'",
      "Axelos"
    ],
    "correctIndex": 2,
    "explanation": "Né en 2003 dans l'association INDEPNET, GLPI est piloté depuis 2015 par la société française Teclib', qui propose aussi GLPI Network et GLPI Cloud. PeopleCert et Axelos concernent ITIL."
  },
  {
    "question": "Quel compte doit utiliser GLPI pour se connecter à MariaDB ?",
    "options": [
      "Le compte root de MariaDB",
      "Un utilisateur dédié qui a des droits uniquement sur la base GLPI",
      "Le compte www-data",
      "Le compte administrateur du domaine"
    ],
    "correctIndex": 1,
    "explanation": "Un utilisateur dédié (glpiadmin dans la maquette) reçoit ALL PRIVILEGES sur la seule base glpidata, jamais sur *.* et jamais le compte root."
  },
  {
    "question": "Vers quel dossier doit pointer le DocumentRoot du VirtualHost Apache de GLPI 10 ?",
    "options": [
      "/var/www/glpi/public",
      "/var/www/glpi/install",
      "/etc/glpi",
      "/var/lib/glpi"
    ],
    "correctIndex": 0,
    "explanation": "Le DocumentRoot pointe sur /var/www/glpi/public, avec le module rewrite qui renvoie les requêtes vers index.php. Le reste de l'application n'est ainsi pas exposé."
  },
  {
    "question": "Que faut-il faire juste après l'assistant d'installation web ?",
    "options": [
      "Redémarrer le serveur",
      "Désinstaller PHP",
      "Changer les mots de passe des comptes glpi, tech, normal et post-only et supprimer install/install.php",
      "Supprimer la base de données de test"
    ],
    "correctIndex": 2,
    "explanation": "Les 4 comptes créés par défaut ont des mots de passe connus de tous. Il faut les changer et supprimer le fichier install/install.php."
  },
  {
    "question": "Dans quel menu trouve-t-on les Règles, les Dictionnaires, les Profils et l'Inventaire ?",
    "options": [
      "Configuration",
      "Outils",
      "Gestion",
      "Administration"
    ],
    "correctIndex": 3,
    "explanation": "Le menu Administration regroupe utilisateurs, groupes, entités, règles, dictionnaires, profils, file d'attente des notifications et inventaire."
  },
  {
    "question": "Dans quel menu trouve-t-on les Intitulés, les Niveaux de services, les Collecteurs et les Plugins ?",
    "options": [
      "Configuration",
      "Administration",
      "Assistance",
      "Parc"
    ],
    "correctIndex": 0,
    "explanation": "Configuration contient les intitulés, composants, notifications, niveaux de services, la configuration générale, les actions automatiques, l'authentification, les collecteurs, les liens externes et les plugins."
  },
  {
    "question": "Dans le moteur de recherche, à quoi sert un « groupe » ?",
    "options": [
      "À rechercher dans un groupe d'utilisateurs",
      "À regrouper des critères, comme des parenthèses",
      "À exporter la recherche",
      "À enregistrer la recherche"
    ],
    "correctIndex": 1,
    "explanation": "Un groupe ajoute un ensemble de critères qui s'évalue comme une parenthèse. L'étoile, elle, enregistre la recherche."
  },
  {
    "question": "Où se règle la matrice de calcul de la priorité des tickets ?",
    "options": [
      "Administration > Règles",
      "Dans les préférences de chaque technicien",
      "Configuration > Générale, onglet Assistance",
      "Configuration > Niveaux de services"
    ],
    "correctIndex": 2,
    "explanation": "La matrice impact × urgence se paramètre dans Configuration > Générale, onglet Assistance."
  },
  {
    "question": "À quoi sert la clé GLPI Network ?",
    "options": [
      "À chiffrer la base de données",
      "À activer l'inventaire",
      "À relier GLPI à l'Active Directory",
      "À accéder au Marketplace des plugins"
    ],
    "correctIndex": 3,
    "explanation": "L'inscription à GLPI Network donne une clé d'enregistrement qui ouvre l'accès aux plugins du Marketplace."
  },
  {
    "question": "Quelle différence entre « Supprimer » et « Purger » un objet ?",
    "options": [
      "Aucune",
      "Supprimer met à la corbeille (réversible), Purger supprime définitivement",
      "Purger met à la corbeille, Supprimer efface définitivement",
      "Purger ne concerne que les tickets"
    ],
    "correctIndex": 1,
    "explanation": "Un objet supprimé va dans la corbeille, d'où on peut le restaurer. Purger l'efface définitivement."
  },
  {
    "question": "Which web server is the most common choice to host GLPI on Debian?",
    "options": [
      "IIS",
      "Apache",
      "Tomcat",
      "Exchange"
    ],
    "correctIndex": 1,
    "explanation": "Apache is the most common web server for GLPI and the one used in the course; Nginx is also supported (question en anglais, comme à l'examen)."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-10-presentation-de-l-environnement-installation-de-glpi",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-10-presentation-de-l-environnement-installation-de-glpi-data",
    });
  });
</script>
