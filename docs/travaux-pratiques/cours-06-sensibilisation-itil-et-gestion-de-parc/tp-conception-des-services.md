---
tags:
  - itil
---

# TP - Conception des services

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 3 : Les publications centrales - Stratégie et conception des services](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-3-les-publications-centrales-strategie-et-conception-des-services/index.md).*

*TP M03-S02 · durée estimée : 2 h · suite du [TP Stratégie des services](tp-strategie-des-services.md).*

=== "📋 Ce qui est demandé"

    **Point de départ :** la liste des prérequis du [TP Stratégie](tp-strategie-des-services.md) (accueil d'un commercial itinérant : Dell XPS 15, dock WD19DCS, écran 22", Cisco IP Phone 7811, iPhone X ; AD `got.lcl`, Office 365 `westeros.fr`, GLPI, badge).

    | # | Consigne |
    |---|---|
    | 1 | Transformer la liste des prérequis en **étapes ordonnées** : qu'est-ce qui doit être fait **avant** quoi ? |
    | 2 | Pour chaque étape, préciser **ce qu'on fait concrètement** |
    | 3 | Détailler la **préparation et les tests** du matériel (déploiement, logiciels) |
    | 4 | Détailler la **livraison sur site** (branchements, tests avec l'utilisateur) |

=== "⌨️ Les commandes"

    **Préparer le PC (déploiement WDS)**

    | Action | Comment |
    |---|---|
    | Démarrer sur le réseau | BIOS en **UEFI** → touche **F12** → démarrage **PXE** (réseau) |
    | Choisir l'image | image **« Commercial itinérant – Win11 – Off365 »** sur le serveur **WDS** |
    | Mettre à jour | `Paramètres > Windows Update` (ou `usoclient StartScan`) |
    | Vérifier les logiciels installés | `Get-Package` ou `winget list` |
    | Installer un logiciel manquant | `winget install 7zip.7zip` · `winget install Google.Chrome` |

    **Vérifier le réseau et le domaine sur le poste**

    ```bat
    ipconfig /all              :: une IP du DHCP ? la bonne passerelle et le bon DNS ?
    ping 8.8.8.8               :: sortie vers Internet
    nslookup got.lcl           :: le DNS trouve le domaine
    gpupdate /force            :: forcer l'application des GPO
    gpresult /r                :: quelles GPO sont appliquées (ordinateur et utilisateur)
    whoami                     :: GOT\deanerys.targaryan ?
    ```

    **Créer les comptes (administrateur AD)**

    ```powershell
    New-ADUser -Name "Deanerys Targaryan" -GivenName Deanerys -Surname Targaryan `
      -SamAccountName deanerys.targaryan -UserPrincipalName deanerys.targaryan@got.lcl `
      -Department "Commercial" -Title "Commercial itinérant" `
      -Path "OU=Commercial,DC=got,DC=lcl" `
      -AccountPassword (Read-Host -AsSecureString "Mot de passe") -Enabled $true
    Add-ADGroupMember -Identity "GRP-Commerciaux" -Members deanerys.targaryan
    ```

    **Configurer le port du switch (Cisco)**

    ```text
    show interfaces status                 ! le port est-il libre ?
    configure terminal
    interface GigabitEthernet0/26
     switchport mode access
     switchport access vlan 10             ! VLAN des données
     switchport voice vlan 20              ! VLAN de la voix (téléphone IP)
     no shutdown
    end
    show power inline                      ! le PoE alimente bien le téléphone
    ```

    !!! info "Les noms de groupe, de VLAN et de port"
        `GRP-Commerciaux`, VLAN 10/20 et `Gi0/26` sont des **exemples** : utilise ceux de ton environnement de TP.

=== "✅ Corrigé expliqué"

    **L'idée :** on reprend les prérequis de la Stratégie et on les met **dans l'ordre logique**. Règle d'or : **on ne fait rien qui dépend d'une étape pas encore terminée** (inutile de brancher un PC s'il n'y a pas de prise réseau).

    **Les 13 étapes**

    | # | Étape | Ce qu'on fait |
    |---|---|---|
    | 1 | **Disponibilité du matériel** | vérifier le stock dans GLPI ; sinon, bon de commande |
    | 2 | **Sortie du stock** | sortir le matériel, l'**étiqueter** et mettre à jour le **CMS** (GLPI) |
    | 3 | **Mobilier** | bureau et fauteuil présents dans le service, sinon en stock ou à commander |
    | 4 | **Prises électriques** | assez de prises pour le **dock**, l'**écran** et la **recharge** du smartphone |
    | 5 | **Prises réseau** | prises pour le **téléphone IP** et le **dock**, **identifiées** et **connectées au switch** |
    | 6 | **Ports du switch** | paramétrer les ports (VLAN, PoE pour le téléphone) |
    | 7 | **Compte AD** | nom, prénom, **service**, **rôle** (fonction) |
    | 8 | **Compte Microsoft 365** | création + licence |
    | 9 | **Compte GLPI** | pour que l'utilisateur puisse ouvrir des tickets |
    | 10 | **Badge** | accès aux locaux |
    | 11 | **Numéro de téléphone** | attribuer un numéro au téléphone IP |
    | 12 | **Préparation et tests** | installer et tester tout le matériel à l'atelier (détail ci-dessous) |
    | 13 | **Livraison sur site** | installer chez l'utilisateur et tester avec lui (détail ci-dessous) |

    **Étape 12 — Préparation et tests (à l'atelier)**

    1. Brancher le **téléphone** sur le **port 1** du switch, le **dock** sur le **port 2**.
    2. Relier l'**écran** au dock en **DisplayPort**.
    3. Déployer Windows avec **WDS** : BIOS en **UEFI**, démarrage **PXE**, image **« Commercial itinérant – Win11 – Off365 »**.
    4. Faire **Windows Update**.
    5. Vérifier les logiciels : **Office, Acrobat, 7-Zip, Java, Chrome, antivirus, OpenVPN**.
    6. Tester le portable **sur alimentation externe** et **avec un câble Ethernet direct** (sans le dock) : un commercial **itinérant** travaillera souvent hors du bureau.

    **Étape 13 — Livraison sur site (chez l'utilisateur)**

    1. **Câble RJ45 de 5 m** : prise murale → **téléphone**. Tester le **PoE** (il s'allume) et les **appels internes, externes et entrants**.
    2. **Câble RJ45 de 2 m** : **dock** → **port PC du téléphone** (le téléphone sert de mini-switch : une seule prise murale suffit).
    3. **Clavier et souris** en USB sur le dock, **écran** en DisplayPort.
    4. Ouvrir une **session technicien** : vérifier le **DHCP**, les **GPO** et le **2e écran**.
    5. Ouvrir une **session générique commercial** : vérifier les **GPO 1 à 10**, les **3 imprimantes**, faire un **test d'impression**.

    !!! success "Ce qu'il faut retenir de ce corrigé"
        La **conception** répond à **« dans quel ordre et comment ? »**. On teste **à l'atelier** avant de livrer, puis **sur site** avec l'utilisateur : on ne livre jamais un poste qui n'a pas été testé.

=== "🧠 À retenir"

    **La phase Conception en une phrase :** transformer la liste des besoins en **étapes ordonnées et détaillées**.

    **Les 13 étapes, en 4 blocs faciles à retenir**

    | Bloc | Étapes |
    |---|---|
    | 📦 **Matériel** | 1 disponibilité → 2 sortie du stock + étiquette + CMS |
    | 🏢 **Lieu** | 3 mobilier → 4 prises électriques → 5 prises réseau → 6 ports du switch |
    | 🔑 **Comptes** | 7 AD → 8 Microsoft 365 → 9 GLPI → 10 badge → 11 numéro de téléphone |
    | ✅ **Mise en service** | 12 préparation et tests (atelier) → 13 livraison (sur site) |

    **Le branchement « téléphone IP + PC » à savoir dessiner**

    ```text
    Prise murale ──RJ45 5 m──► Téléphone IP (PoE) ──RJ45 2 m──► Dock ──USB-C──► Portable
                                                                 ├─ DisplayPort ─► Écran
                                                                 └─ USB ─► Clavier / souris
    ```

    **Les commandes de test à la livraison**

    | Je teste… | Commande |
    |---|---|
    | l'adresse IP (DHCP) | `ipconfig /all` |
    | le DNS du domaine | `nslookup got.lcl` |
    | les GPO | `gpupdate /force` puis `gpresult /r` |
    | l'utilisateur connecté | `whoami` |
    | les imprimantes | `Get-Printer` |

    **Vocabulaire**

    | Mot | En une phrase |
    |---|---|
    | **CMS** | *Configuration Management System* : la base qui décrit le parc (ici, GLPI) |
    | **WDS** | *Windows Deployment Services* : déploie une image Windows par le réseau |
    | **PXE** | démarrage du PC **par la carte réseau** pour recevoir l'image |
    | **PoE** | *Power over Ethernet* : le câble réseau **alimente** le téléphone |
