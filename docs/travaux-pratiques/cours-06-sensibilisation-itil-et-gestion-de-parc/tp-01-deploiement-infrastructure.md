---
tags:
  - glpi
  - debian
  - active directory
---

# TP 01 - Déploiement de l'infrastructure

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 10 : Présentation de l'environnement - Installation de GLPI](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-10-presentation-de-l-environnement-installation-de-glpi/index.md).*

*TP01 · durée estimée : 1 h · VMware Workstation, bundle de VM « RES24_0070B - Gestion de parc » · support de cours GLPI 10.0.x.*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution de ce TP a été **rédigée lors de la migration du support** (pas de corrigé d'origine) : elle est **à valider par un formateur**.

=== "📋 Ce qui est demandé"

    **Le contexte :** tu es stagiaire TSSR chez **HELPTECH** (siège à Chartres-de-Bretagne, sites à Saint-Herblain et Quimper). Tu reprends la mise en service de **GLPI** qu'un précédent stagiaire n'a pas terminée.

    **Objectifs**

    - Préparer l'infrastructure de VM utilisée pour tous les TP de la semaine.
    - Identifier le **rôle** de chaque machine et **dans quels TP** elle sert.

    **Prérequis (énoncé officiel)**

    - Avoir suivi le **module 1** ; **VMware Workstation** installé sur le poste.
    - Le bundle de VM du cours et une **VM cliente Windows** préinstallée, disponibles sur Distrib.
    - Les procédures fournies : « Procédure de création de son compte AD Helptech », « Procédure d'ajout d'un client Windows au domaine Helptech », « Configuration du proxy dans GLPI », « Installation et paramétrage de GLPI 10 sous Debian 12 ».
    - La **fiche des mots de passe** de la plateforme, fournie avec le bundle.

    **L'infrastructure**

    | Machine | Système | Rôle |
    |---|---|---|
    | **AD** | Windows Server 2022 | Contrôleur de domaine **helptech.bzh** (annuaire, DNS) |
    | **SRV-GLPI** | Debian 12 | Apache + application web **GLPI** |
    | **SRV-MAIL** | Debian 12 | Messagerie (webmail **Roundcube**) |
    | **PfSense** | pfSense | Routeur : **LAN** (même réseau que les VM) + **WAN** en pont vers Internet |
    | **CLIENT1** | Windows 10/11 | Poste client que **tu ajoutes au domaine** |

    **Les 7 étapes**

    | # | Consigne |
    |---|---|
    | 1 | Créer `D:\GLPI`, y copier le bundle depuis `R:\Distrib\Bundles\TSSR\RES24_0070B - Gestion de parc`, le décompresser |
    | 2 | Ouvrir dans VMware (**File > Open**) et démarrer : `AD.vmx`, `SRV-GLPI.vmx`, `SRV-MAIL.vmx`, `PfSense.vmx` |
    | 3 | Créer **ton compte AD** en **copiant le modèle** `_Modele_TechServ_ReseauSI` (OU SI > techniciens serveurs et réseau) |
    | 4 | Ajouter un **poste client Windows** au domaine **HELPTECH.BZH** (nom **CLIENT1**) |
    | 5 | Tester la **connectivité** : AD, SRV-GLPI, SRV-MAIL, pfSense, `8.8.8.8` |
    | 6 | Tester la **résolution DNS** : `glpi.helptech.bzh` (interne) et `glpi-project.org` (Internet) |
    | 7 | Configurer le **proxy** dans GLPI si le site de formation l'impose |

    **Détail de l'étape 3 (compte AD)**

    - Session sur le contrôleur de domaine avec **Administrateur** (`Pa$$w0rd`), **uniquement** pour cette opération.
    - Console **Utilisateurs et ordinateurs Active Directory** : l'arborescence part de l'OU `_Societe_Helptech`.
    - Clic droit sur le modèle **désactivé** `_Modele_TechServ_ReseauSI` → **Copier**.
    - Login = **initiale du prénom + nom** (ex. `jdupont`), mot de passe au choix, **décocher « Le compte est désactivé »** (hérité du modèle).

    **Détail de l'étape 4 (poste client)**

    - VMware : **Edit > Preferences** → emplacement par défaut `D:\VM`.
    - Copier la VM Windows depuis Distrib, ouvrir le `.vmx` avec **VMware Workstation** (pas Player).
    - **Avant le premier démarrage** : carte réseau en **Host-only** (et non Bridged).
    - Au démarrage : **« I copied it »**. La VM est généralisée (**Sysprep**) : créer un compte local.
    - Adressage IP conforme au schéma ; renommer en **CLIENT1**, redémarrer, puis joindre le domaine **HELPTECH.BZH**.
    - Précisions de l'énoncé : le `.vmx` se trouve dans le dossier extrait (ex. `W10-21H2-Base.vmx`), **afficher les extensions** pour le repérer. Avant de joindre le domaine, le poste doit **au moins joindre l'AD et pfSense** (la passerelle).
    - Jonction : **Paramètres avancés du système** → onglet **Nom de l'ordinateur** → **Modifier** → **Membre d'un domaine** : `HELPTECH.BZH` → compte **Administrateur** / `Pa$$w0rd` → message de bienvenue → redémarrer.
    - Après le redémarrage : **« Autre utilisateur »** pour ouvrir une session avec **ton compte du domaine** (celui de l'étape 3), qui sert aux tests de l'étape 5.

    **Détail de l'étape 3 (complément)** : dans l'OU des techniciens serveurs et réseau, on trouve les comptes **actifs** de **Manon Chevallier** et d'**Emilie Rousseau** et le modèle désactivé ; tu y entres ton **nom et prénom**, puis **Suivant → Terminer**.

    **Étape 7, où ?** **Configuration > Générale** → onglet **Système** → zone « **Configuration du proxy pour vérifier les mises à jour** ».

    **Proxy des sites du centre de formation (étape 7)**

    | Site | Adresse IP | Port |
    |---|---|---|
    | Franklin | 10.0.0.248 | 8080 |
    | Faraday | 10.100.0.248 | 8080 |
    | Chartres-de-Bretagne | 10.35.0.248 | 8080 |
    | Quimper | à demander au formateur | - |

=== "⌨️ Les commandes"

    **Sur le client Windows : tests de connectivité**

    ```bat
    C:\> ipconfig /all
    C:\> ping <IP du contrôleur de domaine>
    C:\> ping <IP de SRV-GLPI>
    C:\> ping <IP de SRV-MAIL>
    C:\> ping <IP LAN de pfSense>
    C:\> ping 8.8.8.8
    ```

    **Sur le client Windows : résolution de noms**

    ```bat
    C:\> nslookup glpi.helptech.bzh
    C:\> nslookup glpi-project.org
    ```

    **Les chemins utiles**

    | Action | Chemin |
    |---|---|
    | Ouvrir une VM | VMware Workstation → **File > Open** → fichier `.vmx` |
    | Dossier par défaut des VM | **Edit > Preferences** |
    | Joindre le domaine | **Paramètres avancés du système** → onglet **Nom de l'ordinateur** → **Modifier** → **Membre d'un domaine** |
    | Proxy dans GLPI | **Configuration > Générale** → onglet **Système** → « Configuration du proxy pour vérifier les mises à jour » |

    **Pour aller plus loin : l'installation de GLPI 10 sur Debian 12** *(annexe du TP, SRV-GLPI est fourni déjà installé)*

    Toutes les commandes en **root** (`su -`).

    ```bash
    # 1. Apache et MariaDB
    apt install task-web-server
    apt install mariadb-server

    # 2. PHP et ses extensions
    apt install php8.2 php8.2-mbstring php8.2-curl php8.2-gd php8.2-mysql \
      php8.2-imap php8.2-ldap php8.2-xml php8.2-intl php8.2-zip php8.2-bz2 \
      php-cas libapache2-mod-php8.2

    # 3. Sécuriser MariaDB
    mysql_secure_installation
    ```

    ```sql
    -- 4. Base et compte dédiés (mysql -u root -p)
    CREATE DATABASE glpidata;
    GRANT ALL PRIVILEGES ON glpidata.* TO 'glpiadmin'@'localhost' IDENTIFIED BY 'mot_de_passe';
    SHOW GRANTS FOR 'glpiadmin'@'localhost';
    ```

    ```bash
    # 5. Décompresser GLPI dans /var/www
    tar -xzf glpi-10.0.x.tgz -C /var/www/
    rm glpi-10.0.x.tgz
    chown -R root:root /var/www/glpi

    # 6. Sortir config, données et journaux de la racine web
    cp -R /var/www/glpi/config/ /etc/glpi/
    chown -R www-data: /etc/glpi
    mkdir /var/lib/glpi
    cp -R /var/www/glpi/files/* /var/lib/glpi
    chown -R www-data: /var/lib/glpi
    mkdir /var/log/glpi
    chown -R www-data: /var/log/glpi
    chown -R www-data: /var/www/glpi/marketplace

    # 7. Publier le site
    a2enmod rewrite
    a2ensite glpi.helptech.bzh.conf
    a2dissite 000-default.conf
    systemctl reload apache2

    # 10. Fuseaux horaires
    mysql_tzinfo_to_sql /usr/share/zoneinfo | mysql -u root -p mysql
    mysql -u root -p -e "GRANT SELECT ON mysql.time_zone_name TO 'glpiadmin'@'localhost'; FLUSH PRIVILEGES;"
    php /var/www/glpi/bin/console database:enable_timezones
    ```

    Fichier `/etc/glpi/local_define.php` :

    ```php
    <?php
    define('GLPI_VAR_DIR', '/var/lib/glpi');
    define('GLPI_LOG_DIR', '/var/log/glpi');
    ```

    Fichier `/var/www/glpi/inc/downstream.php` (indique à GLPI où est sa configuration) :

    ```php
    <?php
    define('GLPI_CONFIG_DIR', '/etc/glpi/');
    if (file_exists(GLPI_CONFIG_DIR . '/local_define.php')) {
        require_once GLPI_CONFIG_DIR . '/local_define.php';
    }
    ```

    Fichier `/etc/apache2/sites-available/glpi.helptech.bzh.conf` :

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

=== "✅ Corrigé expliqué"

    **1. Le bundle et les VM**

    - Les **4 VM** (AD, SRV-GLPI, SRV-MAIL, PfSense) apparaissent dans la bibliothèque VMware et démarrent sans erreur.
    - Si VMware demande si la VM a été déplacée ou copiée : **« I copied it »** (il régénère les adresses MAC).
    - Toutes les cartes LAN (VM du bundle **et** client) doivent être sur le **même réseau virtuel** que l'interface LAN de pfSense : c'est la **cause n° 1** d'échec des tests.
    - Les mots de passe des serveurs (Debian, pfSense…) sont sur la **fiche des mots de passe** du bundle.

    **2. Le compte AD**

    - Il est dans l'OU des **techniciens serveurs et réseau** (OU SI), **actif** (pas de flèche grise sur l'icône).
    - Grâce à la copie du modèle, il est membre des **mêmes groupes** que le modèle (onglet **Membre de**).
    - Le login respecte la convention **initiale + nom**.

    **3. Le poste client**

    - **CLIENT1** apparaît dans le conteneur **Computers** de la console AD.
    - L'ouverture de session avec **HELPTECH\login** fonctionne (bouton « Autre utilisateur »).

    **4. La connectivité**

    - `ipconfig /all` doit montrer : l'IP du poste, la **passerelle = pfSense**, le **DNS = contrôleur de domaine**.
    - Tous les `ping` aboutissent. Si **pfSense répond mais pas 8.8.8.8** → problème côté **WAN** de pfSense (interface en pont, proxy du site).

    **5. La résolution de noms**

    - `glpi.helptech.bzh` est résolu par le **DNS de l'AD** (enregistrement **CNAME** ou **A** vers SRV-GLPI).
    - `glpi-project.org` est résolu grâce aux **redirecteurs DNS** de l'AD : l'accès Internet est validé.
    - Dans un navigateur du client, `http://glpi.helptech.bzh` affiche la **page de connexion GLPI**.

    **6. Le rôle des machines dans les TP**

    | Machine | Rôle | Utilisée dans |
    |---|---|---|
    | AD | Contrôleur de domaine helptech.bzh, DNS | Tous les TP (noms) ; authentification des utilisateurs **à partir du TP03** |
    | SRV-GLPI | Apache, PHP, MariaDB, GLPI | Tous les TP GLPI |
    | SRV-MAIL | Messagerie (Roundcube) | Notifications, création de tickets par e-mail (**collecteurs**) |
    | PfSense | Routeur, passerelle Internet | Tous les TP (Internet, Marketplace, plugins) |
    | CLIENT1 | Poste utilisateur du domaine | Tests de connexion, inventaire avec un **agent** |

    **7. Le proxy**

    Dans **Configuration > Générale > Système**, l'adresse et le port du proxy du site sont enregistrés : GLPI peut vérifier les **mises à jour** et accéder au **Marketplace**.

    **Points de vigilance de l'annexe d'installation**

    - `mysql_secure_installation` : Entrée (pas de mot de passe), unix_socket **n**, changer root **n**, puis **Y** partout (utilisateurs anonymes, root à distance, base test, rechargement).
    - `SHOW GRANTS` doit afficher `ALL PRIVILEGES ON glpidata.*` pour glpiadmin (une seule base, **pas** `*.*`).
    - `ls -l /var/lib/glpi` : dossiers `_cache`, `_cron`, `_dumps`, `_graphs`, `_locales`, `_lock`, `_log`, `_pictures`, `_plugins`, `_rss`, `_sessions`, `_tmp`, `_uploads`, propriété de **www-data**.
    - `php8.2-xmlrpc`, cité par la procédure source, **n'est pas requis** par GLPI 10.
    - Dans `/etc/php/8.2/apache2/php.ini` : `session.cookie_httponly = On`, puis recharger Apache.
    - DNS sur l'AD : un **A** pour le serveur Debian + un **CNAME `glpi`** vers ce nom.
    - Fin d'installation dans le navigateur : base `glpidata`, compte `glpiadmin`. Ensuite **changer les mots de passe** des comptes par défaut (`glpi`, `tech`, `normal`, `post-only`) et **supprimer** `install/install.php`.

=== "🧠 À retenir"

    | Je veux… | Je retiens |
    |---|---|
    | savoir qui fait quoi | **AD** = annuaire + DNS · **SRV-GLPI** = Apache/PHP/MariaDB · **SRV-MAIL** = collecteurs · **pfSense** = sortie Internet |
    | créer un compte AD propre | **copier un modèle** : on hérite des groupes, on **réactive** le compte |
    | dépanner un « pas d'Internet » | pfSense répond mais pas 8.8.8.8 → **WAN / proxy** |
    | dépanner un « nom inconnu » | DNS du poste = **AD** ; noms externes = **redirecteurs** |
    | sécuriser GLPI | racine web = `/var/www/glpi/public`, config dans `/etc/glpi`, données dans `/var/lib/glpi`, journaux dans `/var/log/glpi` |
