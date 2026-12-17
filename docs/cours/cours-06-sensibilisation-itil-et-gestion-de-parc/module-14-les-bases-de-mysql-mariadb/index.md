# Module 14 : Les bases de MySQL/MariaDB

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Comprendre le rôle de la **base de données** derrière GLPI, savoir **installer et sécuriser MariaDB** sur Debian 12, créer une **base** et un **compte dédiés** avec les **bons droits**, lire la base avec quelques requêtes **SQL** simples, et surtout la **sauvegarder** et la **restaurer**.

!!! abstract "En clair"
    GLPI n'est qu'une **application web** (PHP) : **tout** ce que tu saisis (ordinateurs, tickets, utilisateurs, paramètres) est stocké dans une **base MariaDB**. Si la base est perdue, GLPI est **vide**. Le technicien doit donc savoir la **créer**, lui donner un compte avec **juste les droits nécessaires**, la **consulter** et la **sauvegarder**.

!!! note "Complément : pas de module dédié dans le nouveau support de cours"
    Le support **RES24_0070B** n'a plus de module « MySQL/MariaDB » : les commandes de base de données apparaissent dans l'**annexe d'installation de GLPI 10 sous Debian 12** du [TP 01](../../../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-01-deploiement-infrastructure.md) et dans le paramétrage des **fuseaux horaires**. Ce module reprend ces éléments et les complète avec les **bases du SQL** et la **sauvegarde**, utiles en exploitation. Commandes testées pour **Debian 12** (MariaDB 10.11), en **root** (`su -`).

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 2 · compétence 5 : Exploiter des serveurs Linux** (installer et administrer un service, ici le serveur de base de données) et **CCP 3 · compétence 9 : Assurer la continuité et la reprise** (sauvegarder et restaurer la base).

**① Où est la base dans l'architecture de GLPI**

```mermaid
flowchart LR
    N["Navigateur<br/>technicien ou utilisateur"] -->|HTTP| A["Apache<br/>+ PHP 8.2"]
    A --> G["Application GLPI<br/>/var/www/glpi"]
    G -->|compte glpiadmin<br/>localhost:3306| M[("MariaDB<br/>base glpidata<br/>tables glpi_*")]
    AG["GLPI Agent<br/>(inventaire)"] -->|HTTP| A
```

**② Les étapes pour préparer la base de GLPI**

```mermaid
flowchart LR
    I["apt install<br/>mariadb-server"] --> S["mysql_secure_installation<br/>retirer anonymes,<br/>root distant, base test"]
    S --> D["CREATE DATABASE<br/>glpidata"]
    D --> U["GRANT ALL ON glpidata.*<br/>TO glpiadmin@localhost"]
    U --> T["Fuseaux horaires<br/>mysql_tzinfo_to_sql<br/>+ GRANT SELECT"]
    T --> W["Assistant web GLPI<br/>connexion avec glpiadmin"]
```

**③ Le vocabulaire d'une base relationnelle**

```mermaid
flowchart TB
    SRV["Serveur MariaDB<br/>(le service mariadb)"] --> DB1[("Base glpidata")]
    SRV --> DB2[("Base mysql<br/>comptes, droits,<br/>fuseaux horaires")]
    DB1 --> T1["Table glpi_computers<br/>une ligne = un ordinateur<br/>une colonne = un champ"]
    DB1 --> T2["Table glpi_tickets"]
    DB1 --> T3["Table glpi_users"]
```

## 📖 Cours consolidé

### 1. MySQL, MariaDB et SGBD

- Un **SGBD** (système de gestion de bases de données) stocke les données dans des **tables** (lignes et colonnes) et les interroge avec le langage **SQL**.
- **MySQL** appartient à Oracle. **MariaDB** est un **fork** libre de MySQL, créé par ses fondateurs, **compatible** à l'usage : mêmes commandes, même client `mysql`, même port **3306**.
- Sous **Debian**, le paquet `mariadb-server` est le SGBD par défaut ; la commande `mysql` reste disponible (alias du client `mariadb`).
- GLPI 10 accepte MySQL **5.7+** ou MariaDB **10.2+** ; Debian 12 fournit MariaDB **10.11**.

| Terme | Définition | Exemple GLPI |
|---|---|---|
| **Base** (*database*) | ensemble de tables d'une application | `glpidata` |
| **Table** | un type d'objet | `glpi_computers`, `glpi_tickets`, `glpi_users` |
| **Ligne** (enregistrement) | un objet | l'ordinateur « PC-2612-0001 » |
| **Colonne** (champ) | une propriété | `name`, `serial`, `locations_id` |
| **Clé primaire** | identifiant unique d'une ligne | `id` |
| **Clé étrangère** | référence vers une autre table | `locations_id` → `glpi_locations.id` |

### 2. Installer et sécuriser MariaDB

```bash
su -
apt update
apt install mariadb-server
systemctl status mariadb          # actif et démarré au boot ?
mysql_secure_installation
```

Réponses à `mysql_secure_installation` dans la procédure du support :

| Question | Réponse | Pourquoi |
|---|---|---|
| Enter current password for root | **Entrée** | pas encore de mot de passe |
| Switch to unix_socket authentication | **n** | root se connecte déjà par le socket Unix sur Debian |
| Change the root password | **n** | idem |
| Remove anonymous users | **Y** | personne ne doit se connecter sans compte |
| Disallow root login remotely | **Y** | root uniquement **en local** |
| Remove test database | **Y** | base de démonstration inutile |
| Reload privilege tables now | **Y** | appliquer tout de suite |

💡 Sur Debian, le compte **root de MariaDB** utilise l'authentification **unix_socket** : depuis le shell **root** du système, `mysql` suffit, **sans mot de passe**. Un utilisateur système ordinaire ne peut pas se connecter en root MariaDB.

### 3. Se connecter et se repérer

```bash
mysql -u root -p            # client en ligne de commande (ou simplement « mysql » en root)
```

```sql
SHOW DATABASES;                 -- lister les bases
USE glpidata;                   -- se placer dans une base
SHOW TABLES;                    -- lister ses tables (plus de 400 pour GLPI)
SHOW TABLES LIKE 'glpi_comp%';  -- filtrer
DESCRIBE glpi_computers;        -- colonnes d'une table
SELECT VERSION();               -- version du serveur
EXIT;
```

- Chaque instruction SQL se termine par un **point-virgule**.
- Les mots-clés SQL ne sont pas sensibles à la casse (`select` = `SELECT`), mais on les écrit en **majuscules** par convention.

### 4. Créer la base et le compte de GLPI

```sql
CREATE DATABASE glpidata;
CREATE USER 'glpiadmin'@'localhost' IDENTIFIED BY 'mot_de_passe';
GRANT ALL PRIVILEGES ON glpidata.* TO 'glpiadmin'@'localhost';
FLUSH PRIVILEGES;
SHOW GRANTS FOR 'glpiadmin'@'localhost';
```

La procédure du support regroupe création et droits en une ligne (syntaxe acceptée par MariaDB) :

```sql
GRANT ALL PRIVILEGES ON glpidata.* TO 'glpiadmin'@'localhost' IDENTIFIED BY 'mot_de_passe';
```

| Élément | Lecture |
|---|---|
| `glpidata.*` | **toutes les tables** de la base **glpidata** uniquement |
| `*.*` | **toutes les bases** du serveur : **à éviter** pour une application |
| `'glpiadmin'@'localhost'` | le compte **glpiadmin**, connecté **depuis la machine elle-même** |
| `'glpiadmin'@'%'` | depuis **n'importe quelle machine** : seulement si la base est sur un **autre serveur** |
| `FLUSH PRIVILEGES` | recharge les droits (nécessaire si on modifie les tables de droits à la main) |

!!! tip "Principe du moindre privilège"
    Le compte de GLPI a **tous les droits sur sa base**, et **aucun** sur les autres. `SHOW GRANTS` doit afficher `ALL PRIVILEGES ON glpidata.*` et **pas** `*.*`. On n'utilise **jamais** root dans la configuration d'une application.

### 5. Les fuseaux horaires

GLPI 10 recommande d'activer les **fuseaux horaires** (dates correctes selon le pays de l'utilisateur). Il faut charger les fuseaux dans la base système `mysql` et autoriser glpiadmin à les **lire** :

```bash
mysql_tzinfo_to_sql /usr/share/zoneinfo | mysql -u root -p mysql
mysql -u root -p -e "GRANT SELECT ON mysql.time_zone_name TO 'glpiadmin'@'localhost'; FLUSH PRIVILEGES;"
# si GLPI est déjà installé :
php /var/www/glpi/bin/console database:enable_timezones
```

### 6. Lire la base : les requêtes SQL de base

```sql
USE glpidata;

-- Lire des colonnes, filtrer, trier, limiter
SELECT id, name, serial FROM glpi_computers
WHERE is_deleted = 0
ORDER BY name
LIMIT 10;

-- Compter
SELECT COUNT(*) FROM glpi_computers WHERE is_deleted = 0;

-- Compter par valeur
SELECT status, COUNT(*) FROM glpi_tickets GROUP BY status;

-- Chercher un texte
SELECT id, name FROM glpi_users WHERE name LIKE 'j%';

-- Joindre deux tables : ordinateur + nom de son lieu
SELECT c.name, l.completename
FROM glpi_computers c
JOIN glpi_locations l ON c.locations_id = l.id;
```

| Mot-clé | Rôle |
|---|---|
| `SELECT … FROM` | quelles colonnes, dans quelle table |
| `WHERE` | filtre (`=`, `<>`, `<`, `>`, `LIKE 'abc%'`, `IS NULL`, `AND`, `OR`) |
| `ORDER BY … [DESC]` | tri |
| `LIMIT n` | n premières lignes |
| `COUNT(*)`, `GROUP BY` | compter, regrouper |
| `JOIN … ON` | relier deux tables par une clé |
| `INSERT`, `UPDATE`, `DELETE` | ajouter, modifier, supprimer des lignes |

Codes de statut des tickets dans `glpi_tickets.status` : **1** Nouveau, **2** En cours (attribué), **3** En cours (planifié), **4** En attente, **5** Résolu, **6** Clos.

!!! danger "Ne pas modifier la base de GLPI à la main"
    `UPDATE` et `DELETE` directement en SQL **contournent** GLPI : pas d'historique, pas de règles, liens cassés entre tables. Un `UPDATE` **sans `WHERE`** modifie **toutes** les lignes. On passe par l'**interface** (ou l'API) ; le SQL sert à **lire** et à **dépanner**, après une **sauvegarde**.

### 7. Sauvegarder et restaurer

```bash
# Sauvegarde logique de la base (fichier SQL)
mysqldump -u root -p glpidata > /root/glpidata-$(date +%F).sql

# Version compressée
mysqldump -u root -p glpidata | gzip > /root/glpidata-$(date +%F).sql.gz

# Restauration dans une base existante (vide)
mysql -u root -p glpidata < /root/glpidata-2026-12-08.sql
```

- Une sauvegarde complète de GLPI = la **base** (`mysqldump`) **+** les **fichiers** : `/etc/glpi` (configuration), `/var/lib/glpi` (documents, photos, plugins), `/var/www/glpi` (application et plugins du Marketplace).
- On automatise avec une tâche **cron** et on applique la règle **3-2-1** (3 copies, 2 supports, 1 hors site).
- **Tester la restauration** : une sauvegarde jamais restaurée n'est pas une sauvegarde.
- Avant une **mise à jour** de GLPI ou un **transfert** entre entités, on sauvegarde (ou on prend un **snapshot** de la VM).

### 8. Exploiter le service

| Besoin | Commande |
|---|---|
| État, démarrage, redémarrage | `systemctl status mariadb` · `systemctl restart mariadb` |
| Démarrage au boot | `systemctl enable mariadb` |
| Journaux | `journalctl -u mariadb` |
| Port en écoute | `ss -tlnp` puis chercher **3306** (par défaut sur **127.0.0.1** seulement) |
| Fichiers de configuration | `/etc/mysql/mariadb.conf.d/50-server.cnf` (`bind-address`) |
| Données sur le disque | `/var/lib/mysql` |

- Par défaut MariaDB écoute sur **127.0.0.1** : la base n'est pas joignable depuis le réseau. C'est **voulu** quand GLPI et la base sont sur le **même** serveur.
- Si GLPI ne trouve plus sa base : service arrêté ? mot de passe changé ? Les paramètres de connexion de GLPI sont dans `/etc/glpi/config_db.php`.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **MariaDB** | fork libre de MySQL, compatible, port **3306**, paquet `mariadb-server` sur Debian |
| **Base / table / ligne / colonne** | `glpidata` / `glpi_computers` / un ordinateur / `name` |
| **Sécuriser** | `mysql_secure_installation` : pas d'anonymes, pas de root distant, pas de base test |
| **root sur Debian** | **unix_socket** : `mysql` depuis le root système, sans mot de passe |
| **Compte applicatif** | `GRANT ALL PRIVILEGES ON glpidata.* TO 'glpiadmin'@'localhost'` |
| **Vérifier** | `SHOW GRANTS FOR 'glpiadmin'@'localhost';` → `glpidata.*`, pas `*.*` |
| **Fuseaux** | `mysql_tzinfo_to_sql` + `GRANT SELECT ON mysql.time_zone_name` |
| **Lire** | `SHOW DATABASES`, `USE`, `SHOW TABLES`, `DESCRIBE`, `SELECT … WHERE … ORDER BY … LIMIT` |
| **Sauvegarder** | `mysqldump -u root -p glpidata > fichier.sql` |
| **Restaurer** | `mysql -u root -p glpidata < fichier.sql` |
| **Connexion de GLPI** | `/etc/glpi/config_db.php` |

### ⚠️ Les pièges

- Oublier le **point-virgule** : le client attend la suite (`->`) au lieu d'exécuter.
- Donner `*.*` au compte de GLPI : il pourrait lire ou détruire **toutes** les bases.
- `'glpiadmin'@'localhost'` et `'glpiadmin'@'%'` sont **deux comptes différents** pour MariaDB.
- `UPDATE` ou `DELETE` **sans `WHERE`** : toute la table est touchée.
- Modifier la base de GLPI en SQL **contourne** l'historique et les règles : à éviter.
- `mysqldump` ne sauvegarde **que la base** : sans `/etc/glpi` et `/var/lib/glpi`, la restauration est incomplète.
- `mysqldump > fichier` **écrase** le fichier existant : dater les sauvegardes.
- `mysql_tzinfo_to_sql` charge les fuseaux dans la base **mysql**, pas dans glpidata.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Écris les commandes SQL pour créer la base « inventaire » et un compte « invapp » qui n'a des droits que sur elle, depuis la machine locale."
    ```sql
    CREATE DATABASE inventaire;
    CREATE USER 'invapp'@'localhost' IDENTIFIED BY 'MotDePasseSolide';
    GRANT ALL PRIVILEGES ON inventaire.* TO 'invapp'@'localhost';
    FLUSH PRIVILEGES;
    SHOW GRANTS FOR 'invapp'@'localhost';
    ```

??? question "2. Combien de tickets sont au statut Clos ? Écris la requête."
    ```sql
    SELECT COUNT(*) FROM glpi_tickets WHERE status = 6;
    ```
    Le code **6** correspond à **Clos** (5 = Résolu).

??? question "3. Ton collègue veut faire `UPDATE glpi_computers SET locations_id = 3;` pour déplacer un PC. Qu'en penses-tu ?"
    **Dangereux** : sans `WHERE`, **tous** les ordinateurs changent de lieu. Et même avec un `WHERE`, la modification contourne GLPI (pas d'historique). On le fait dans l'**interface** (fiche ou action en masse), après une **sauvegarde** si besoin.

??? question "4. Tu dois mettre à jour GLPI ce soir. Que sauvegardes-tu, et avec quelles commandes ?"
    La **base** : `mysqldump -u root -p glpidata > /root/glpidata-$(date +%F).sql`. Les **fichiers** : `/etc/glpi`, `/var/lib/glpi`, `/var/www/glpi` (par exemple avec `tar -czf`). Ou un **snapshot** de la VM. Puis on **vérifie** que la sauvegarde est lisible.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-14-les-bases-de-mysql-mariadb"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-14-les-bases-de-mysql-mariadb-data">
[
  {
    "question": "Quel est le lien entre MySQL et MariaDB ?",
    "options": [
      "MariaDB est un fork libre de MySQL, compatible à l'usage",
      "MariaDB est un outil de sauvegarde de MySQL",
      "Ce sont deux SGBD totalement incompatibles",
      "MySQL est un plugin de GLPI"
    ],
    "correctIndex": 0,
    "explanation": "MariaDB a été créé par les fondateurs de MySQL après son rachat par Oracle. Les commandes, le client mysql et le port 3306 sont les mêmes."
  },
  {
    "question": "Quel est le port par défaut de MySQL / MariaDB ?",
    "options": ["80", "389", "3306", "5432"],
    "correctIndex": 2,
    "explanation": "3306/TCP. Le port 5432 est celui de PostgreSQL, 389 celui de LDAP, 80 celui de HTTP."
  },
  {
    "question": "Que fait mysql_secure_installation ?",
    "options": [
      "Il installe GLPI",
      "Il supprime les utilisateurs anonymes, interdit root à distance et retire la base test",
      "Il chiffre tout le disque",
      "Il sauvegarde la base"
    ],
    "correctIndex": 1,
    "explanation": "C'est le script de durcissement de base à lancer juste après l'installation de mariadb-server."
  },
  {
    "question": "Quels droits faut-il donner au compte de GLPI ?",
    "options": [
      "ALL PRIVILEGES ON *.* pour être tranquille",
      "ALL PRIVILEGES ON glpidata.* uniquement",
      "Aucun droit",
      "SELECT sur la base mysql uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Principe du moindre privilège : tous les droits sur sa propre base, aucun sur les autres. SHOW GRANTS doit afficher glpidata.* et pas *.*."
  },
  {
    "question": "Quelle commande affiche les droits du compte glpiadmin ?",
    "options": [
      "SHOW DATABASES;",
      "SHOW GRANTS FOR 'glpiadmin'@'localhost';",
      "DESCRIBE glpiadmin;",
      "SELECT * FROM glpiadmin;"
    ],
    "correctIndex": 1,
    "explanation": "SHOW GRANTS liste les privilèges d'un compte, identifié par son nom ET son hôte de connexion."
  },
  {
    "question": "Sur Debian 12, comment root se connecte-t-il à MariaDB par défaut ?",
    "options": [
      "Avec le mot de passe Pa$$w0rd",
      "Par l'authentification unix_socket : la commande mysql depuis le root système, sans mot de passe",
      "Il ne peut pas se connecter",
      "Uniquement depuis un autre serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le compte root de MariaDB est lié au compte root du système par le socket Unix : seul le root système peut l'utiliser, sans mot de passe."
  },
  {
    "question": "Quelle requête liste les 10 premiers ordinateurs non supprimés, triés par nom ?",
    "options": [
      "SELECT name FROM glpi_computers WHERE is_deleted = 0 ORDER BY name LIMIT 10;",
      "SHOW glpi_computers LIMIT 10;",
      "DESCRIBE glpi_computers 10;",
      "SELECT 10 FROM glpi_computers;"
    ],
    "correctIndex": 0,
    "explanation": "SELECT colonnes FROM table WHERE filtre ORDER BY tri LIMIT nombre : c'est la structure de base d'une requête de lecture."
  },
  {
    "question": "Que se passe-t-il avec UPDATE glpi_computers SET locations_id = 3; sans clause WHERE ?",
    "options": [
      "Rien, la commande est refusée",
      "Seul le premier ordinateur est modifié",
      "Tous les ordinateurs de la table changent de lieu",
      "Seul l'ordinateur numéro 3 est modifié"
    ],
    "correctIndex": 2,
    "explanation": "Sans WHERE, UPDATE et DELETE s'appliquent à toutes les lignes. En plus, modifier GLPI en SQL contourne son historique."
  },
  {
    "question": "Quelle commande sauvegarde la base glpidata dans un fichier ?",
    "options": [
      "mysql -u root -p glpidata < sauvegarde.sql",
      "mysqldump -u root -p glpidata > sauvegarde.sql",
      "cp /var/www/glpi sauvegarde.sql",
      "systemctl backup mariadb"
    ],
    "correctIndex": 1,
    "explanation": "mysqldump exporte la base en instructions SQL (sortie vers le fichier). La commande avec mysql et < sert au contraire à restaurer."
  },
  {
    "question": "Une sauvegarde complète de GLPI contient…",
    "options": [
      "Uniquement le dump SQL de la base",
      "Le dump de la base ET les dossiers /etc/glpi, /var/lib/glpi et /var/www/glpi",
      "Uniquement /var/www/glpi",
      "Uniquement les journaux"
    ],
    "correctIndex": 1,
    "explanation": "La base contient les données, mais la configuration, les documents joints, les photos et les plugins sont des fichiers sur le disque."
  },
  {
    "question": "Dans quel fichier GLPI garde-t-il ses paramètres de connexion à la base (installation du support de cours) ?",
    "options": [
      "/etc/glpi/config_db.php",
      "/etc/mysql/my.cnf",
      "/var/log/glpi/sql.log",
      "/etc/apache2/apache2.conf"
    ],
    "correctIndex": 0,
    "explanation": "Avec la configuration sortie de la racine web, config_db.php est dans /etc/glpi : serveur, base, compte et mot de passe."
  },
  {
    "question": "À quoi sert la commande mysql_tzinfo_to_sql /usr/share/zoneinfo | mysql -u root -p mysql ?",
    "options": [
      "À changer l'heure du serveur",
      "À charger les fuseaux horaires dans la base système mysql, pour que GLPI puisse les utiliser",
      "À supprimer la base mysql",
      "À synchroniser NTP"
    ],
    "correctIndex": 1,
    "explanation": "Il faut ensuite autoriser glpiadmin à lire mysql.time_zone_name, puis activer les fuseaux dans GLPI (database:enable_timezones)."
  },
  {
    "question": "Which SQL statement gives an application account full rights on its own database only?",
    "options": [
      "GRANT ALL PRIVILEGES ON *.* TO 'app'@'%';",
      "GRANT ALL PRIVILEGES ON appdb.* TO 'app'@'localhost';",
      "CREATE DATABASE app;",
      "DROP USER 'app'@'localhost';"
    ],
    "correctIndex": 1,
    "explanation": "appdb.* limits the rights to the tables of appdb, and 'localhost' limits connections to the local machine: this is the least privilege principle."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-14-les-bases-de-mysql-mariadb",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-14-les-bases-de-mysql-mariadb-data",
    });
  });
</script>
