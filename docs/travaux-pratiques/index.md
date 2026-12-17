# Travaux pratiques

Tous tes TP, rangés par **cours** puis par **module**. Utilise la recherche ou les filtres « Cours » et « Module » pour retrouver rapidement un TP.

<div id="tssr-tp-filter"></div>

<script type="application/json" id="tssr-tp-data">
[
  {
    "title": "TP - Plan d'adressage IP",
    "description": "Concevoir un plan d'adressage IP pour un petit réseau d'entreprise à partir d'un cahier des charges.",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 3 : L'adressage IPv4",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-3-l-adressage-ipv4/",
    "tags": [
      "adressage",
      "sous-réseaux"
    ],
    "href": "cours-01-bases-des-reseaux/tp-plan-adressage/"
  },
  {
    "title": "TP - Gestion des paquets",
    "description": "Dépôts dans sources.list, mises à jour, installation avec « Logiciels » et apt (vim, openssh-server, terminator, cifs-utils), connexion PuTTY et configuration de vim.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 6 : Gestion des paquets logiciels",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-6-gestion-des-paquets-logiciels/",
    "tags": [
      "apt",
      "dépôts",
      "ssh"
    ],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-gestion-des-paquets/"
  },
  {
    "title": "TP - Manipuler les disques et LVM",
    "description": "Ajouter un disque de 40 Go, le partitionner avec fdisk, l'intégrer au VG, créer lvvar et agrandir lvhome.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 8 : Gestion avancée des espaces de stockage - LVM",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-8-gestion-avancee-des-espaces-de-stockage-lvm/",
    "tags": [
      "lvm",
      "fdisk",
      "disques"
    ],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-manipuler-les-disques-et-lvm/"
  },
  {
    "title": "TP - Préparation des systèmes de fichiers",
    "description": "Créer un FS ext4 étiqueté, agrandir lvhome avec resize2fs, migrer /var vers son propre LV et le monter via /etc/fstab.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 9 : Gestion des espaces de stockage - Systèmes de fichiers",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-9-gestion-des-espaces-de-stockage-systemes-de-fichiers/",
    "tags": ["ext4", "fstab", "resize2fs"],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-preparation-des-systemes-de-fichiers/"
  },
  {
    "title": "TP - Gérer les groupes et utilisateurs",
    "description": "Créer groupes et comptes avec useradd (shell, home, groupe principal et secondaires), forcer le changement de mot de passe, désactiver un compte.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 10 : Gestion des utilisateurs et des groupes",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-10-gestion-des-utilisateurs-et-des-groupes/",
    "tags": ["useradd", "groupadd", "passwd", "usermod"],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-gerer-les-groupes-et-utilisateurs/"
  },
  {
    "title": "TP - Gestion des permissions",
    "description": "Créer dans /srv des répertoires public, depot (sticky bit), admin (groupe seul) et documentation (SetGID), puis tester avec plusieurs comptes.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 11 : Droits sur les fichiers et répertoires",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-11-droits-sur-les-fichiers-et-repertoires/",
    "tags": ["chmod", "chown", "sticky bit", "SetGID"],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-gestion-des-permissions/"
  },
  {
    "title": "TP - Gestion de la journalisation",
    "description": "Chercher les ouvertures de session et les infos du disque dans les journaux, configurer rsyslog (cron, avertissements) et tester avec logger.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 12 : Maintenance d'un système en production",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-12-maintenance-d-un-systeme-en-production/",
    "tags": ["rsyslog", "journalctl", "logger"],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-gestion-de-la-journalisation/"
  },
  {
    "title": "TP - Gestion de la planification des tâches (cron)",
    "description": "TP du support et TP guidé réunis : crontab utilisateur (archive tar, df, ps, journal chaque minute), /etc/crontab (processus, mémoire), exercice en autonomie corrigé.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 12 : Maintenance d'un système en production",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-12-maintenance-d-un-systeme-en-production/",
    "tags": ["cron", "crontab", "tar", "journalctl"],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-gestion-de-la-planification-des-taches/"
  },
  {
    "title": "TP - Informations sur le système",
    "description": "Lire la mémoire (free), le processeur (lscpu), compter les démons, lister ses processus et arrêter un shell avec le bon signal.",
    "course": "Cours 4 - Administration d'une distribution GNU/Linux",
    "courseHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/",
    "module": "Module 12 : Maintenance d'un système en production",
    "moduleHref": "../cours/cours-04-administration-d-une-distribution-gnu-linux/module-12-maintenance-d-un-systeme-en-production/",
    "tags": ["free", "ps", "kill"],
    "href": "cours-04-administration-d-une-distribution-gnu-linux/tp-informations-sur-le-systeme/"
  },
  {
    "title": "TP - Conversion en binaire",
    "description": "Convertir des octets du décimal au binaire et inversement (correction type).",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 3 : L'adressage IPv4",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-3-l-adressage-ipv4/",
    "tags": [
      "binaire",
      "conversion"
    ],
    "href": "cours-01-bases-des-reseaux/tp-conversion-en-binaire/"
  },
  {
    "title": "TP - Les classes IPv4",
    "description": "Retrouver la classe, le masque par défaut et le type (privée, publique, spéciale) d'une adresse (correction type).",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 3 : L'adressage IPv4",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-3-l-adressage-ipv4/",
    "tags": [
      "classes",
      "adresses privées"
    ],
    "href": "cours-01-bases-des-reseaux/tp-les-classes-ipv4/"
  },
  {
    "title": "TP - Calcul d'adresses",
    "description": "Trouver l'adresse réseau, le nombre d'hôtes et l'adresse de diffusion avec les masques de classe.",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 3 : L'adressage IPv4",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-3-l-adressage-ipv4/",
    "tags": [
      "réseau",
      "diffusion",
      "masque"
    ],
    "href": "cours-01-bases-des-reseaux/tp-calcul-d-adresses/"
  },
  {
    "title": "TP - Calcul des sous-réseaux",
    "description": "Validité CIDR, calcul de masques, découpages VLSM et recherche de segments inutilisés.",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 3 : L'adressage IPv4",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-3-l-adressage-ipv4/",
    "tags": [
      "sous-réseaux",
      "CIDR",
      "VLSM"
    ],
    "href": "cours-01-bases-des-reseaux/tp-calcul-des-sous-reseaux/"
  },
  {
    "title": "TP - La communication",
    "description": "Qui peut communiquer avec qui selon les masques et passerelles, routes statiques minimales, résumés de routes.",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 4 : La communication",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-4-la-communication/",
    "tags": [
      "passerelle",
      "routage",
      "agrégation"
    ],
    "href": "cours-01-bases-des-reseaux/tp-la-communication/"
  },
  {
    "title": "TP - Adressage IPv6",
    "description": "Simplifier et développer des adresses IPv6.",
    "course": "Cours 1 - Bases des réseaux",
    "courseHref": "../cours/cours-01-bases-des-reseaux/",
    "module": "Module 6 : L'adressage IPv6",
    "moduleHref": "../cours/cours-01-bases-des-reseaux/module-6-l-adressage-ipv6/",
    "tags": [
      "IPv6",
      "notation"
    ],
    "href": "cours-01-bases-des-reseaux/tp-adressage-ipv6/"
  },
  {
    "title": "TP - Prise en main de l'interface graphique",
    "description": "Mot de passe, Windows Update, nom du PC et console MMC personnalisée.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 3 : Interagir avec Windows 10",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-3-interagir-avec-windows-10/",
    "tags": [
      "MMC",
      "Windows 10"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-prise-en-main-de-l-interface-graphique/"
  },
  {
    "title": "TP - Prise en main de la cmd",
    "description": "help, cd, md, redirection >, type, copy et dir trié par taille.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 3 : Interagir avec Windows 10",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-3-interagir-avec-windows-10/",
    "tags": [
      "cmd",
      "redirection"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-prise-en-main-de-la-cmd/"
  },
  {
    "title": "TP - Premiers pas avec PowerShell",
    "description": "Version de PowerShell, Get-ChildItem, Get-Alias, Get-Content, Set-Location.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 3 : Interagir avec Windows 10",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-3-interagir-avec-windows-10/",
    "tags": [
      "PowerShell",
      "alias"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-premiers-pas-avec-powershell/"
  },
  {
    "title": "TP - Manipuler l'aide de PowerShell",
    "description": "Get-Help -Full / -Examples / -ShowWindow, Update-Help, rubriques about_*.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 3 : Interagir avec Windows 10",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-3-interagir-avec-windows-10/",
    "tags": [
      "PowerShell",
      "Get-Help"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-manipuler-l-aide-de-powershell/"
  },
  {
    "title": "TP - Devenir autonome avec PowerShell",
    "description": "Trouver une cmdlet avec Get-Command, explorer ses propriétés avec Select-Object *.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 3 : Interagir avec Windows 10",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-3-interagir-avec-windows-10/",
    "tags": [
      "PowerShell",
      "Get-Command"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-devenir-autonome-avec-powershell/"
  },
  {
    "title": "TP - Gérer le stockage",
    "description": "Partitions, formatage, lettres, volumes fractionnés avec la console, diskpart et PowerShell.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 4 : La gestion du stockage",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-4-la-gestion-du-stockage/",
    "tags": [
      "diskpart",
      "volumes",
      "NTFS"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-gestion-du-stockage/"
  },
  {
    "title": "TP - Gestion des utilisateurs et des groupes",
    "description": "Comptes et groupes locaux, groupes prédéfinis, net user / net localgroup, whoami, Get-LocalUser.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 5 : Les utilisateurs et les groupes",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-5-les-utilisateurs-et-les-groupes/",
    "tags": [
      "utilisateurs",
      "groupes",
      "SID"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-gestion-des-utilisateurs-et-des-groupes/"
  },
  {
    "title": "TP - Les ACL",
    "description": "Autorisations NTFS, héritage, accès effectif, Get-Acl et Set-Acl.",
    "course": "Cours 2 - Système client Microsoft",
    "courseHref": "../cours/cours-02-systeme-client-microsoft/",
    "module": "Module 6 : La sécurité NTFS et les ACL",
    "moduleHref": "../cours/cours-02-systeme-client-microsoft/module-6-la-securite-ntfs-et-les-acl/",
    "tags": [
      "NTFS",
      "ACL",
      "héritage"
    ],
    "href": "cours-02-systeme-client-microsoft/tp-les-acl/"
  },
  {
    "title": "TP - Stratégie des services",
    "description": "Accueil d'un commercial itinérant : lister tous les prérequis (mobilier, prises, réseau, matériel, comptes AD/O365/GLPI, badge) et la méthode vérifier → commander → installer.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 3 : Les publications centrales - Stratégie et conception des services",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-3-les-publications-centrales-strategie-et-conception-des-services/",
    "tags": [
      "itil",
      "stratégie",
      "prérequis"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-strategie-des-services/"
  },
  {
    "title": "TP - Conception des services",
    "description": "Ordonner les 13 étapes de mise en place du poste, préparation à l'atelier (WDS, PXE, logiciels) et livraison sur site (téléphone IP, dock, GPO, imprimantes).",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 3 : Les publications centrales - Stratégie et conception des services",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-3-les-publications-centrales-strategie-et-conception-des-services/",
    "tags": [
      "itil",
      "conception",
      "wds"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-conception-des-services/"
  },
  {
    "title": "TP - Transition des services",
    "description": "Répartir les tâches entre technicien parc, administrateur AD et entreprise externe, estimer les durées et trouver le chemin critique.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 4 : La transition des services",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-4-la-transition-des-services/",
    "tags": [
      "itil",
      "transition",
      "planification"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-transition-des-services/"
  },
  {
    "title": "TP - Exploitation des services avec GLPI",
    "description": "Jouer toute la vie d'un ticket GLPI : demande, escalade fonctionnelle, stock, renommage, statuts du matériel, comptes, logiciels, ports réseau, solution et clôture.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 9 : Assistance avec GLPI",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-9-assistance-avec-glpi/",
    "tags": [
      "glpi",
      "ticket",
      "gestion de parc"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-exploitation-des-services-glpi/"
  },
  {
    "title": "TP 01 - Déploiement de l'infrastructure",
    "description": "Préparer les VM du bundle Helptech (AD, SRV-GLPI, SRV-MAIL, pfSense), créer son compte AD, joindre un client au domaine, tester réseau et DNS ; annexe : installer GLPI 10 sur Debian 12.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 10 : Présentation de l'environnement - Installation de GLPI",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-10-presentation-de-l-environnement-installation-de-glpi/",
    "tags": [
      "glpi",
      "debian",
      "active directory"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-01-deploiement-infrastructure/"
  },
  {
    "title": "TP 02 - Découverte et configuration générale de GLPI",
    "description": "Recherches enregistrées publiques ou privées, vues d'affichage, statut « réservable », Configuration > Générale, valeurs par défaut, préférences et clé GLPI Network.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 10 : Présentation de l'environnement - Installation de GLPI",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-10-presentation-de-l-environnement-installation-de-glpi/",
    "tags": [
      "glpi",
      "configuration",
      "recherche"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-02-decouverte-configuration-generale-glpi/"
  },
  {
    "title": "TP 03 - Gestion des utilisateurs",
    "description": "Liaison LDAP avec l'Active Directory, import des utilisateurs et des groupes, règles d'habilitation par groupe, profils, lieux et ménage des comptes locaux.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 11 : Authentification AD - Habilitations",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-11-authentification-ad-habilitations/",
    "tags": [
      "glpi",
      "ldap",
      "habilitations"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-03-gestion-des-utilisateurs/"
  },
  {
    "title": "TP 04 - Découverte de la gestion de parc",
    "description": "Associer le matériel aux utilisateurs, modifications en masse, gabarit XPS 17 avec composants, OS et volumes, logiciel Office 365 avec versions et licences.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 12 : Gestion de parc - Inventaire informatique",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-12-gestion-de-parc-inventaire-informatique/",
    "tags": [
      "glpi",
      "gabarits",
      "logiciels"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-04-decouverte-gestion-de-parc/"
  },
  {
    "title": "TP 05 - Gestion de parc avancée et inventaire",
    "description": "Créer le service Comptabilité avec Data Injection (lieux, moniteurs), gabarit Inspiron, câblage prise / téléphone / PC, inventaire natif et GLPI Agent.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 15 : Présentation des plugins - Inventaire avec FusionInventory",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-15-presentation-des-plugins-inventaire-avec-fusioninventory/",
    "tags": [
      "glpi",
      "data injection",
      "inventaire"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-05-gestion-de-parc-avancee-inventaire/"
  },
  {
    "title": "TP 06 - Découverte de l'assistance",
    "description": "Préférences, analyse du tableau de bord, catégories ITIL et de base de connaissances, cycle de vie d'un ticket, suivis publics / privés, escalade N1 → N3, tickets liés.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 9 : Assistance avec GLPI",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-9-assistance-avec-glpi/",
    "tags": [
      "glpi",
      "ticket",
      "escalade"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-06-decouverte-assistance/"
  },
  {
    "title": "TP 07 - Paramétrage avancé de l'assistance",
    "description": "Gabarits de tickets, tâches, suivis et solutions, raisons d'attente, calendriers, SLA TTR avec niveaux d'escalade, règles métier et tests (dont ticket par e-mail).",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 13 : Assistance - Traitement automatisé des tickets",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-13-assistance-traitement-automatise-des-tickets/",
    "tags": [
      "glpi",
      "sla",
      "règles"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-07-parametrage-avance-assistance/"
  },
  {
    "title": "TP inversé - Recherches sur les SLA, les incidents et les changements",
    "description": "Recherche documentaire en groupe puis restitution : SLA / OLA / UC, incidents, priorité, escalades, types de changements, CAB, risque et RACI. Cours détaillé des 14 questions et version PDF.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 6 : Les publications centrales - Exploitation des services",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-6-les-publications-centrales-exploitation-des-services/",
    "tags": [
      "itil",
      "sla",
      "changement"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-inverse-sla-incidents-changements/"
  },
  {
    "title": "TP 08 - Découverte du plugin Formcreator",
    "description": "Plugin Formcreator : formulaires « Changement de patronyme » et « Incident Imprimante » à conditions, ticket cible, catalogue de services.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 13 : Assistance - Traitement automatisé des tickets",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-13-assistance-traitement-automatise-des-tickets/",
    "tags": [
      "glpi",
      "formcreator",
      "catalogue"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-08-formcreator/"
  },
  {
    "title": "TP 09 - Création de nouvelles entités",
    "description": "Entités Service Commercial et Service Comptable, récursivité, transfert de matériel, habilitations par entité, plugins VIP, Arborescence et Plus de satisfaction.",
    "course": "Cours 6 - Sensibilisation ITIL et gestion de parc",
    "courseHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/",
    "module": "Module 11 : Authentification AD - Habilitations",
    "moduleHref": "../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-11-authentification-ad-habilitations/",
    "tags": [
      "glpi",
      "entités",
      "plugins"
    ],
    "href": "cours-06-sensibilisation-itil-et-gestion-de-parc/tp-09-entites-plugins/"
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRFilter.init({
      containerId: "tssr-tp-filter",
      dataId: "tssr-tp-data",
      itemLabel: "TP",
      showCourseFilter: true,
      showModuleFilter: true,
      showAlpha: false,
      groupByCourseModule: true,
    });
  });
</script>

!!! tip "Ajouter un TP"
    Crée la page du TP dans `docs/travaux-pratiques/<cours>/tp-nom-du-tp.md` et ajoute-la au menu dans `mkdocs.yml`, sous son cours. Ajoute ensuite un bloc dans le tableau JSON ci-dessus avec `title`, `description`, `course` + `courseHref`, `module` + `moduleHref`, `tags`, et `href` : `<cours>/tp-nom-du-tp/`. Le TP se range tout seul sous son cours et son module. Détails sur la page [+ Ajouter du contenu](../ajouter-du-contenu.md).
