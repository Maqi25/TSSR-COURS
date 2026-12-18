---
tags:
  - glpi
  - plugins
  - inventaire
  - glpi agent
---

# TP 05 - Gestion de parc avancée et inventaire

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 15 : Présentation des plugins - Inventaire avec FusionInventory](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-15-presentation-des-plugins-inventaire-avec-fusioninventory/index.md).*

*TP05 · durée estimée : 3 h · GLPI + plugin Data Injection + GLPI Agent · suite du [TP 04](tp-04-decouverte-gestion-de-parc.md).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**.

    **Complété par un corrigé de séance** (décembre 2026) : plan d'adressage de la Comptabilité, schéma de câblage, modes opératoires des parties 10 à 15, erreurs rencontrées et check-list (fin de l'onglet « ✅ Corrigé expliqué »).

!!! info "FusionInventory → inventaire natif"
    Depuis **GLPI 10**, l'inventaire est **intégré** (« GLPI Native Inventory ») et l'agent s'appelle **GLPI Agent**. Le plugin **FusionInventory**, cité dans le titre du module, est **obsolète**.

=== "📋 Ce qui est demandé"

    **Le contexte :** le service **Comptabilité** n'existe pas encore dans GLPI. Tu le crées **entièrement** : lieux et moniteurs importés avec **Data Injection**, ordinateurs créés depuis un **gabarit**, matériel attribué et câblé. Puis tu testes l'**inventaire intégré**.

    **Fichiers fournis :** « M05_TP05 - Fichier_01 - Liste lieux Compta.csv », « M05_TP05 - Fichier_02 - Liste Moniteurs Compta.csv », « M04_TP04 - Fichier_01 - Liste du matériel Utilisateurs.pdf », photos du modèle.

    **Objectifs (énoncé officiel)**

    - Découvrir l'utilisation des **plugins**.
    - Ajouter des éléments **en lot** avec le plugin « **Data Injection** ».
    - Découvrir l'**inventaire intégré**.
    - Installer l'**agent d'inventaire** sur les postes.
    - Effectuer l'inventaire et **gérer l'intégration des postes à l'aide des règles**.

    **Prérequis :** avoir terminé les TP précédents ; les photos du modèle d'ordinateur se trouvent dans le dossier `Documents\Images GLPI` de la maquette.

    **Les 15 parties**

    | # | Partie | Consigne |
    |---|---|---|
    | 1 | Plugin | **Activer** Data Injection (préinstallé) ; vérifier sa présence dans **Outils** |
    | 2 | Modèle d'injection | Modèle **« Import Lieux »** (paramètres ci-dessous) + correspondance des colonnes |
    | 3 | Import des lieux | Lancer l'import du CSV, vérifier |
    | 4 | Connecteurs | Créer les **prises murales** de chaque lieu |
    | 5 | Gabarit | **Gab_DELL Inspiron3030-Comptables** + OS + volumes + port réseau |
    | 6 | Composants | Créer et ajouter les composants au gabarit |
    | 7 | Modèle | Photos de **Mod_Inspiron_3030** |
    | 8 | Ordinateurs | Créer les **6** ordinateurs des comptables |
    | 9 | Moniteurs | Modèle **« Import Moniteurs »**, compléter les n° d'inventaire, importer |
    | 10 | Imprimante | Affecter et câbler la **LaserJet Pro Color Pro 4302** (IMP-2407-0002) |
    | 11 | Comptables | Ordinateur + moniteur + imprimante + téléphone, lieu, statut, réseau |
    | 12 | Directeur comptable | XPS 17, moniteur, téléphone, dock WD19S |
    | 13 | Secrétaire comptable | Optiplex 3090, moniteur, téléphone |
    | 14 | Inventaire | **Activer** l'inventaire (**Administration > Inventaire**) |
    | 15 | Agent | Installer **GLPI Agent** sur les postes |

    **Partie 2 : le modèle « Import Lieux »**

    | Champ | Valeur |
    |---|---|
    | Visibilité / Entité / Sous-entités | Public / Entité racine / **Non** |
    | Type de données | **Lieu** |
    | Création des lignes / Mise à jour des lignes | Oui / Oui |
    | Ajouter des intitulés / Mise à jour des champs existants | Oui / Oui |

    **Partie 5 : le gabarit des comptables**

    | Champ | Valeur |
    |---|---|
    | Nom du gabarit / Nom | Gab_DELL Inspiron3030-Comptables / Inspiron3030-Comptables |
    | Lieu / Statut | Stock Info / En stock |
    | Groupe responsable | GLPI_N2-Poste de travail |
    | Type / Fabricant / Modèle | **Fixe** / DELL / Mod_Inspiron_3030 |
    | N° d'inventaire | `<UC-\y\m-####>` |
    | OS | Microsoft Windows 11 Professionnel, 64 bits, noyau 23H2 |
    | Volumes | Système (100 / 100), **Windows** NTFS **C:** (974000 libres / 1024000), Récupération (771 / 771), non chiffrés |
    | Port réseau | n° **1**, nom **eth01**, Ethernet **paire torsadée**, **1 Gbit/s** |

    **Partie 6 : les composants**

    | Type | Nom | Valeurs |
    |---|---|---|
    | Processeur | Core-I7-14700H-14G | Intel, 5400, 28 threads, par défaut 3400, 20 cœurs, Mod_Core_I7_14700H_14G |
    | Carte graphique | Geforce RTX 4060 8Go | Nvidia, 8192, RTX 4060, PCIe, Mod_Nvidia Geforce RTX 4060 |
    | Mémoire | Dell DDR5 16Go | Dell, 4800, Mod_DDR5 16Go, taille **16384**, DDR5 |

    À ajouter au gabarit : 1 processeur, 1 carte graphique, 1 disque **M2 1To**, 1 barrette DDR5 16Go, **3 « Bank vide »**, 1 **carte son intégrée**.

    **Parties 11 à 13 : le câblage demandé**

    ```text
    Prise murale ── eth01 ── Téléphone Cisco 7811 ── eth02 ── Ordinateur (ou dock)
         │
    Port du switch (vérifier le VLAN)
    ```

    - Téléphones : **6 en stock** (3 dans **Stock 27**, 3 dans **Stock 28**) à renommer + **2 à créer** : `Cisco IP Phone 7811-Dir_Comp` et `Cisco IP Phone 7811-Sec_Comp`.
    - Directeur comptable : **1 XPS 17**, 1 moniteur, 1 téléphone, 1 **dock WD19S** (eth02 du téléphone).
    - Secrétaire comptable : **1 Optiplex 3090** (eth02 du téléphone), 1 moniteur, 1 téléphone.

    **Détail des parties 2, 7, 9 et 10 dans l'énoncé**

    - **Partie 2** : choisir le fichier modèle « M05_TP05 - Fichier_01 - Liste lieux Compta.csv », faire la correspondance colonne → champ de la table **Lieu**, sauvegarder ; **ne pas modifier les autres paramètres**.
    - **Partie 4** : les prises murales suivent la **nomenclature du fichier de matériel** (PDF du TP04).
    - **Partie 7** : photos **face avant** et **face arrière** du modèle `Mod_Inspiron_3030`.
    - **Partie 9** : modèle « Import Moniteurs » construit **sur le même principe** que « Import Lieux » ; **compléter la colonne « Numéro d'inventaire »** du CSV avant l'import, puis vérifier.
    - **Partie 10**, imprimante du service, dans l'ordre :
        1. affecter l'imprimante **en stock** « LaserJet Pro Color Pro 4302 » (IMP-2407-0002) ;
        2. la renommer **« LaserJet Pro Color Pro 4302-comp »** ;
        3. ajouter les **toners** ;
        4. ajouter le **groupe d'utilisateurs** des comptables ;
        5. modifier le **lieu**, le **statut** et le **réseau** ;
        6. la brancher à la **prise murale** et au **switch** (voir le PDF du TP04), avec **adresse IP**, **domaine** et **VLAN** ;
        7. la connecter au **serveur d'impression**.
    - **Partie 11**, pour chaque ordinateur : choisir un comptable (**l'ordinateur peut être renommé**), connecter un **moniteur**, l'**imprimante du service** et un **téléphone**, modifier **lieu** et **statut**, puis câbler (ordinateur → eth02 du téléphone avec IP et nom de domaine ; téléphone → eth01 → prise murale → port du switch, **vérifier le VLAN**).

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Activer un plugin | **Configuration > Plugins** → onglet **Installé** → icône d'activation |
    | Modèles d'injection | **Outils > Data Injection > Modèles** → **+ Ajouter** |
    | Lancer une injection | **Outils > Data Injection** → choisir le modèle → fichier → **Importer** |
    | Vérifier les lieux | **Configuration > Intitulés > Lieux** |
    | Créer des prises | fiche du **lieu** → onglet des **prises** (préfixe + plage de numéros pour l'ajout en lot) |
    | Cartouches d'une imprimante | fiche imprimante → onglet **Cartouches** |
    | Câbler | fiche → onglet **Ports réseaux** → prise murale + port du switch, IP, domaine, VLAN |
    | Activer l'inventaire | **Administration > Inventaire** → **Activer l'inventaire** |

    **Fichier CSV pour Data Injection**

    ```text
    En-tête : Oui        Délimiteur : ;
    Nom complet « Parent > Enfant »  → crée l'arborescence de lieux
    ```

    **GLPI Agent sous Windows** : installer le **MSI**, cible du serveur :

    ```text
    http://glpi.helptech.bzh/front/inventory.php
    ```

    avec le **TAG** de l'entité, en **service Windows**, inventaire immédiat coché.

    **GLPI Agent sous Linux (Debian 12)**, en root (`su -`) :

    ```bash
    # Installeur Perl téléchargé depuis le dépôt GLPI Agent
    perl glpi-agent-<version>-linux-installer.pl

    # Déclarer le serveur et le tag
    nano /etc/glpi-agent/agent.cfg
    #   server = http://glpi.helptech.bzh/front/inventory.php
    #   tag = <TAG>

    # Forcer un inventaire immédiat
    glpi-agent --force
    ```

    **Compléments du corrigé de séance**

    *Windows, installation silencieuse* (pour déployer sur plusieurs postes, par GPO par exemple) :

    ```powershell
    msiexec /i GLPI-Agent-x.y-x64.msi /quiet SERVER="http://glpi.helptech.bzh/front/inventory.php" TAG="Helptech" RUNNOW=1
    ```

    *Windows, interface locale de l'agent* : `http://localhost:62354` → lien **Force an Inventory** (équivalent de `glpi-agent --force`).

    *Linux, installation en une ligne puis contrôle du service* :

    ```bash
    sudo perl glpi-agent-x.y-linux-installer.pl --server="http://glpi.helptech.bzh/front/inventory.php" --tag="Helptech" --runnow

    # configuration : /etc/glpi-agent/agent.cfg (ou un fichier de /etc/glpi-agent/conf.d/)
    sudo systemctl restart glpi-agent
    sudo systemctl status glpi-agent
    sudo glpi-agent --force
    ```

    Sur Debian 12, sans `sudo` configuré : `su -` puis les mêmes commandes sans `sudo`.

    | Commande | Ce qu'elle fait |
    |---|---|
    | `msiexec /i … /quiet` | installe le MSI **sans fenêtre** ; `SERVER`, `TAG` et `RUNNOW=1` remplacent les écrans de l'assistant |
    | `perl …-linux-installer.pl --server=… --tag=… --runnow` | installe l'agent, écrit la configuration et lance un **premier inventaire** |
    | `systemctl restart / status glpi-agent` | relance le **service** après une modification de `agent.cfg`, puis vérifie qu'il est **active (running)** |
    | `glpi-agent --force` | envoie l'inventaire **tout de suite**, sans attendre la prochaine échéance |

=== "✅ Corrigé expliqué"

    **1. Plugin** : **Configuration > Plugins**, onglet **Installé**, icône d'activation de Data Injection → l'entrée apparaît dans **Outils**.

    **2. Modèle « Import Lieux »**

    - **Outils > Data Injection > Modèles**, **+ Ajouter**, valeurs demandées, type **Lieu**.
    - Onglet du fichier : en-tête **Oui**, délimiteur **`;`**, charger le CSV.
    - Correspondances : **Nom complet → Nom complet** (la notation `Parent > Enfant` crée l'arborescence), Latitude, Longitude, Numéro de la pièce, Adresse, Code postal, Ville, Commentaires → champs **homonymes**.
    - Le modèle doit être **validé** pour être utilisable.

    **3. Import des lieux** : dans **Configuration > Intitulés > Lieux**, on trouve **Service Comptabilité** et ses **3 sous-lieux** : Comptables, Direction Comptable, Secretariat Comptable.

    !!! danger "Piège du fichier"
        La 1ʳᵉ ligne du CSV est écrite **« Service Comptabilite »** (sans accent) : l'import peut créer **deux lieux parents**. Corrige le fichier **avant** l'import, ou fusionne ensuite.

    **4. Connecteurs** : **P111-01** (Direction Comptable), **P121-01** (Secretariat Comptable), **P131-01 à P131-07** (Comptables).

    **5. Gabarit** : créer avec **+** le type **Fixe** et le modèle **Mod_Inspiron_3030** s'ils manquent ; puis onglets Systèmes d'exploitation, Volumes et Ports réseau.

    **6. Composants**

    - Créer le processeur et la carte graphique.
    - La mémoire **Dell DDR5 16Go** existe déjà (TP04) : **compléter** la taille par défaut **16384**. Le disque **M2 1To** existe aussi.
    - Créer **« Bank vide »** (mémoire) et **« Carte son intégrée »** si besoin, puis les ajouter au gabarit.

    **7. Modèle** : les deux photos dans **Images** de Mod_Inspiron_3030.

    **8. Ordinateurs** : 6 fois **+ Ajouter** depuis le gabarit (ex. **Inspiron 3030-Comp01 à Comp06**). Numéros générés : **UC-AAMM-0001 à 0006**.

    **9. Import des moniteurs**

    - Modèle **« Import Moniteurs »**, type **Moniteur**, mêmes options.
    - Remplir la colonne « Numéro d'inventaire » avec des valeurs **uniques** (ex. `ECR-AAMM-0001` à `0008`) : le motif `<…>` **n'est pas interprété** à l'import.
    - Correspondances : Nom, Lieu, Groupe responsable, Taille, Statut, Type, Fabricant, Modèle, N° d'inventaire, Pivot, HDMI, Displayport.
    - Résultat : **8 écrans** `Ecran S2421HS-Comp01` à `Comp06`, `-Dir_Comp`, `-Sec_Comp`.
    - Contrôler que « Ajouter des intitulés » n'a pas créé de **valeurs parasites** (statut « Sur Park », modèle « Mod_Dell_S2412HS », groupe « GLPI_Helptech_N2-Poste de travail ») et corriger.

    **10. Imprimante**

    | Réglage | Valeur |
    |---|---|
    | Nom | LaserJet Pro Color Pro 4302-**comp** |
    | Cartouches | toners compatibles en stock (le **modèle de cartouche** doit être lié au **modèle d'imprimante**) |
    | Groupe / Lieu / Statut | comptables / Service Comptabilité > Comptables / En utilisation |
    | Réseau | prise **P131-07**, switch port **9200-02 - 08**, IP **192.168.200.50**, domaine Helptech, **VLAN 200** |
    | Connexions | connectée à l'ordinateur **serveur d'impression** |

    **11. Comptables**

    - Téléphones renommés **Cisco IP Phone 7811-Comp01 à Comp06** + les 2 créés.
    - Ordinateurs : utilisateurs **Tremblay, Roy, Gagné, Lavoie, Martin, Thibault** ; lieu Comptables ; **En utilisation** ; connexions moniteur + imprimante + téléphone.
    - Téléphone : **eth01** → prise **P131-0x** → switch port **9200-02 - 13 à 18** (**VLAN 50**) ; **eth02** → port de l'ordinateur.
    - Ordinateur : **eth01**, IP **192.168.50.3x**, domaine Helptech.

    **12. Directeur comptable (Claire Bouchard)** : **XPS 17-Dir_Comp** (créé au TP04), écran **-Dir_Comp**, téléphone **-Dir_Comp** sur **P111-01** (port **9200-02 - 10**, VLAN 50), dock **WD19S** sur eth02 du téléphone, IP **192.168.50.11**.

    **13. Secrétaire comptable (Maxime Gagnon)** : Optiplex 3090 renommé **Optiplex 3090-Sec_Comp**, écran **-Sec_Comp**, téléphone **-Sec_Comp** sur **P121-01** (port **9200-02 - 11**, VLAN 50), IP **192.168.50.21**.

    **14. Inventaire** : **Administration > Inventaire** → cocher **Activer l'inventaire**, choisir les éléments à importer et le **statut par défaut**, enregistrer. Vérifier ou définir un **TAG** pour l'entité.

    **15. Agent**

    - Windows : MSI, cible `http://glpi.helptech.bzh/front/inventory.php`, TAG, service Windows, inventaire immédiat.
    - Linux : installeur Perl, `server` et `tag` dans `/etc/glpi-agent/agent.cfg`, `glpi-agent --force`.
    - Contrôle : les postes arrivent dans **Parc > Ordinateurs** avec la source **« GLPI Native Inventory »**, et dans la liste des **agents**.
    - Un poste créé à la main est **dupliqué** ? Revoir les **règles d'import et de liaison** (**Administration > Règles**) pour rapprocher sur le **numéro de série** ou le **nom**.

    ---

    **📝 Compléments du corrigé de séance**

    **Le plan d'adressage du service Comptabilité** (192.168.50.0/24, **VLAN 50**)

    | Poste | Utilisateur | Matériel | Prise | Switch / port | IP (sur le PC ou le dock) | VLAN |
    |---|---|---|---|---|---|---|
    | Dir_Comp | Claire Bouchard | DELL XPS 17-Dir_Comp + dock WD19S 130W-Dir_Comp | P111-01 | Catalyst 9200-02 / Port10 | 192.168.50.11 | 50 |
    | Sec_Comp | Maxime Gagnon | Optiplex 3090-Sec_Comp | P121-01 | Catalyst 9200-02 / Port11 | 192.168.50.21 | 50 |
    | Comp01 | Sylvie Tremblay | Inspiron3030-Comp01 | P131-01 | Catalyst 9200-02 / Port13 | 192.168.50.32 | 50 |
    | Comp02 | Jean-François Roy | Inspiron3030-Comp02 | P131-02 | Catalyst 9200-02 / Port14 | 192.168.50.33 | 50 |
    | Comp03 | Emile Gagné | Inspiron3030-Comp03 | P131-03 | Catalyst 9200-02 / Port15 | 192.168.50.34 | 50 |
    | Comp04 | Patrick Lavoie | Inspiron3030-Comp04 | P131-04 | Catalyst 9200-02 / Port16 | 192.168.50.35 | 50 |
    | Comp05 | Isabelle Martin | Inspiron3030-Comp05 | P131-05 | Catalyst 9200-02 / Port17 | 192.168.50.36 | 50 |
    | Comp06 | Michel Thibault | Inspiron3030-Comp06 | P131-06 | Catalyst 9200-02 / Port18 | 192.168.50.37 | 50 |
    | Imprimante | groupe GG_Comptables | LaserJet Pro Color Pro 4302-comp | P131-07 | Catalyst 9200-02 / Port08 | 192.168.200.50 | **200** |

    !!! danger "Piège : le fichier matériel n'est pas le même en PDF et en Excel"
        En **PDF**, la ligne P131-01 porte l'IP **.31** et le port **12**. En **Excel**, le .31 et le port 12 sont sur la ligne de titre « Comptable », et P131-01 a l'IP **.32** et le port **13**. Le corrigé officiel parle des ports **13 à 18** : on retient donc **Excel + corrigé officiel** (ports 13 à 18, IP .32 à .37). À l'examen, si deux sources se contredisent : **choisis-en une**, applique-la **partout** et **écris ton choix** dans le compte rendu.

    **Le câblage à reproduire : un seul câble par bureau**

    Le téléphone IP **Cisco 7811** contient un petit **switch à 2 ports** : **eth01** part vers le mur (donc vers le switch du local technique), **eth02** alimente le PC du bureau.

    ```mermaid
    flowchart LR
      SW["Catalyst 9200-02<br/>Port13 à 18<br/>VLAN 50 non taggué"] -- "câble de brassage" --- P["Prise murale<br/>P131-0X"]
      P --- T1["Téléphone 7811<br/>eth01 · VLAN 50"]
      T1 -. "switch interne" .- T2["Téléphone 7811<br/>eth02"]
      T2 --- PC["PC eth01<br/>nom réseau + Helptech + IP"]
    ```

    Pour la **directrice**, le portable ne se branche pas en RJ-45 : il se pose sur le **dock WD19S**. C'est donc le **dock** qui porte le port eth01 relié à l'eth02 du téléphone, et l'**adresse IP**. Le portable est relié au dock dans l'onglet **Connexions**.

    **Où se règle quoi ?**

    | Port | Prise (connecteur) | Connecté à | Nom réseau / Helptech / IP | VLAN |
    |---|---|---|---|---|
    | Port du switch | - | se remplit **tout seul** | - | **Oui**, VLAN 50 non taggué |
    | Téléphone **eth01** | **Oui**, P131-0X | **Switch / PortYY** | Non | **Oui**, VLAN 50 non taggué |
    | Téléphone **eth02** | Non | rien (c'est le PC qui s'y branche) | Non | Non |
    | PC **eth01** (ou dock eth01) | Non | **Téléphone / eth02** | **Oui** | Non |

    !!! tip "Règle mnémotechnique"
        « Le **mur** et le **switch** vont sur le **téléphone**, l'**identité IP** va sur le **PC**, le **VLAN** va aux **deux bouts** du câble qui part au switch. » Le lien se crée toujours **depuis le port de l'appareil qui se branche** : le PC choisit l'eth02 du téléphone, pas l'inverse.

    **Partie 10, l'imprimante, mode opératoire**

    1. **Parc > Imprimantes**, rechercher le n° d'inventaire **IMP-2407-0002** ; renommer en **LaserJet Pro Color Pro 4302-comp** ; lieu Comptables, statut **En utilisation**, groupe responsable + groupe **GG_Comptables**.
    2. Onglet **Cartouches** : choisir chaque toner (noir, cyan, magenta, jaune) → **Installer**. Liste vide ? **Gestion > Cartouches** : ajouter le modèle d'imprimante aux **modèles compatibles** et vérifier le stock.
    3. **Ports réseau > Port Ethernet > Ajouter** : nom **eth01**, n° 1, paire torsadée, 1 Gbit/s, connecteur **P131-07**, connecté à **Matériel réseau > Catalyst 9200-02 > Port08**. Bloc Nom réseau : nom **sans espace** (ex. `LaserJet-4302-comp`), domaine Helptech, IP **192.168.200.50**.
    4. Onglet **VLAN** du port : **Vlan Imprimantes (200)**, non taggué, **Associer**. Le faire aussi sur le **Port08 du switch** (les Port06 et 07 l'ont déjà).
    5. Onglet **Connexions** : type Ordinateur → l'ordinateur **serveur d'impression** de la maquette. Pour le trouver : ouvrir une autre imprimante en service (4302-Comm, 4302-Dir) → Connexions.

    !!! info "Gestion unitaire ou globale ?"
        En **gestion unitaire**, l'imprimante ne peut être reliée qu'à **un seul** ordinateur dans l'onglet Connexions ; en **gestion globale**, à plusieurs. Ici elle est en gestion unitaire et partagée **en réseau** (Port08, VLAN 200) : le corrigé de séance choisit de **ne pas** la relier aux PC des comptables (à la différence de l'énoncé, qui cite l'imprimante dans les connexions). Ce choix est à **expliquer au jury**.

    **Partie 11, les comptables, mode opératoire**

    1. **Téléphones** : **Parc > Téléphones**, filtre modèle 7811 et lieux Stock 27 / Stock 28 → **6 lignes** à renommer **Cisco IP Phone 7811-Comp01 à -Comp06**. Créer **7811-Dir_Comp** et **7811-Sec_Comp** (Cisco, Téléphone IP, Mod_Cisco_IP_Phone_7811, groupe GLPI_Helptech_N2-Poste de travail). Contrôle : « 7811-Comp » renvoie **6** lignes, « 7811-Comp01 » **une seule**.
    2. **VLAN 50** (une seule fois) : **Configuration > Intitulés > VLAN**. La maquette n'a pas de TAG 50 (seulement 10, 20, 30, 90, 99, 100, 110, 150, 200, 250) → **+ Ajouter** « VLAN Comptabilité », **TAG ID 50**. Dans les listes, les VLAN s'affichent **par leur nom** : le **i** à côté montre le TAG ID.
    3. **Fiche du PC** Inspiron3030-CompXX : utilisateur, lieu Comptables, statut **en service** (« Sur Parc » sur la maquette).
    4. **Connexions du PC** : Moniteur → Ecran S2421HS-CompXX ; Téléphone → Cisco IP Phone 7811-CompXX. Vérifier que l'écran et le téléphone ont repris **l'utilisateur, le lieu et le statut**.
    5. **Téléphone eth01** : Port Ethernet n° 1, paire torsadée, connecteur **P131-XX**, connecté à **Catalyst 9200-02 > PortYY**, **sans IP**. Puis onglet VLAN : VLAN Comptabilité, **Taggué décoché**, Associer.
    6. **Téléphone eth02** : n° 2, **pas de prise, pas d'IP, « Connecté à » vide**. Le lien se fera depuis le PC.
    7. **PC eth01** (créé par le gabarit) : connecteur **vide**, connecté à **Téléphone > 7811-CompXX > eth02**, nom réseau Inspiron3030-CompXX (GLPI le passe en **minuscules**, normal pour un nom DNS), domaine Helptech, IP du tableau.
    8. **Port du switch** (clic sur le lien vert PortYY depuis le téléphone) : onglet VLAN → VLAN Comptabilité **non taggué**. Contrôle : « Taggué : Non », TAG ID 50.

    !!! question "Pourquoi « non taggué » ?"
        Le PC et le téléphone envoient des trames **sans étiquette 802.1Q** : le port du switch est en **mode access** dans le VLAN 50. Un VLAN **taggué** sert aux liens qui transportent **plusieurs VLAN** (trunk entre switchs, ou voix taggée).

    **Partie 12, la directrice comptable (Claire Bouchard)**

    1. **DELL XPS 17-Dir_Comp** (créé au TP04, en stock) : utilisatrice, lieu **Direction Comptable**, statut en service.
    2. **Connexions** du portable : Moniteur → Ecran S2421HS-Dir_Comp ; Téléphone → 7811-Dir_Comp ; Périphérique → **WD19S 130W-Dir_Comp**. Mettre les trois en Direction Comptable, en service.
    3. **Téléphone eth01** : connecteur **P111-01**, connecté à **Catalyst 9200-02 > Port10**, pas d'IP. S'il porte déjà le **Vlan Téléphone (150)** : le cocher → **Actions > Dissocier** (cela retire seulement le lien avec **ce port**), puis associer VLAN Comptabilité non taggué. **eth02** créé et laissé vide.
    4. **Dock WD19S** (**Parc > Périphériques**) : utilisatrice, lieu, statut **en service** (pas En stock), fabricant **Dell** (pas Cisco). Port eth01 : paire torsadée, **pas de connecteur**, connecté à **7811-Dir_Comp > eth02** ; nom réseau XPS17-Dir_Comp, Helptech, **192.168.50.11**.
    5. **Port10 du switch** : dissocier un éventuel Vlan Téléphone, associer VLAN Comptabilité non taggué. **Pas de VLAN** sur l'eth02 du téléphone, ni sur le dock, ni sur le portable : ce câble reste dans le bureau.

    **Partie 13, le secrétaire comptable (Maxime Gagnon)** : même logique que les comptables, **sans dock**. Renommer l'Optiplex 3090 en stock en **Optiplex 3090-Sec_Comp** ; connexions écran + téléphone ; téléphone eth01 → **P121-01** → **Port11** (VLAN 50 non taggué, dissocier un éventuel Vlan Téléphone) ; PC eth01 → téléphone eth02, IP **192.168.50.21** ; Port11 du switch en VLAN Comptabilité seulement.

    **Partie 14, les réglages de l'inventaire**

    - Cocher **Activer l'inventaire**.
    - Options d'import : volumes, lecteurs, moniteurs, périphériques, logiciels, imprimantes, antivirus, **actifs non gérés**, machines virtuelles.
    - **Statut par défaut : En utilisation** (sinon les postes remontés arrivent **sans statut**), entité par défaut : entité racine, fréquence : **24 h**. **Sauvegarder** en bas de page.
    - À dire au jury : depuis **GLPI 10**, l'inventaire est **natif** : plus besoin de FusionInventory. Les agents envoient leurs données à `/front/inventory.php` et la source de mise à jour devient **« GLPI Native Inventory »**.

    **Partie 15, le résultat** : le serveur **srv-ad** (VMware) apparaît dans **Parc > Ordinateurs**, source **GLPI Native Inventory**, aussi visible dans **Administration > Inventaire > Agents**. Il n'a **pas de statut** s'il a remonté avant le réglage de la partie 14 : à corriger à la main.

    **Les pièges rencontrés**

    | Piège | Comment l'éviter / le corriger |
    |---|---|
    | Deux téléphones nommés « 7811-Comp01 » | après un renommage en série, chercher chaque nom (**1 ligne** attendue) ; l'onglet **Historique** donne l'ancien nom |
    | PC branché directement sur le switch | le PC se connecte à l'**eth02 du téléphone** ; prise et port du switch vont sur l'**eth01 du téléphone** |
    | Téléphone connecté à lui-même (eth01 → eth02) | eth01 va au switch ; eth02 reste **vide**, c'est le PC qui s'y branche |
    | eth02 introuvable dans la liste du PC | il est **déjà occupé** (par le téléphone lui-même ou un actif non géré) : le libérer avec l'**icône rouge** |
    | Bloc « Nom réseau » vidé après une déconnexion | revérifier nom, Helptech et IP après chaque sauvegarde (onglet **Noms réseau = 1**) |
    | Pas de VLAN 50 dans la maquette | le créer dans **Configuration > Intitulés > VLAN** (nom + TAG ID) |
    | VLAN mis d'un seul côté | le VLAN va aux **deux bouts** du câble vers le switch : téléphone eth01 **et** port du switch, nulle part ailleurs |
    | Vlan Téléphone (150) déjà présent sur Port10 | le **dissocier du port** ; ne **jamais supprimer** le VLAN dans les intitulés, d'autres ports l'utilisent |
    | Dir_Com / Dir_Comp, 9200-01 / 9200-02 | lire le nom **en entier** : « Com » = Commercial, « Comp » = Comptabilité |
    | Port saisi sur un « Actif non géré » | vérifier en haut du formulaire à quel objet appartient le port (ou l'URL `unmanaged.php`) ; mettre l'actif parasite à la corbeille |
    | Dock « En stock » avec fabricant Cisco | un WD19S est un dock **Dell**, **en service** une fois attribué |
    | Numéros d'inventaire tous à UC-2612-0001 | un n° d'inventaire est **unique** : corriger en 0001 à 0007 et vérifier que le gabarit contient le motif **entre `< >`** |
    | Statut par défaut vide (partie 14) | choisir **En utilisation** et sauvegarder |
    | Data Injection : intitulés parasites | corriger « Sur Park », « Mod_Dell_S2412HS » créés par le CSV des moniteurs |

    **Check-list finale**

    - [ ] Catalyst 9200-02 : Port10, 11 et 13 à 18 reliés aux bons téléphones, en **VLAN Comptabilité [50] non taggué** ; Port08 en **Vlan Imprimantes [200]**.
    - [ ] Chaque téléphone : eth01 = prise + port du switch + VLAN 50 ; eth02 = PC ou dock en face, avec son IP.
    - [ ] Chaque PC (et le dock) : nom réseau, domaine Helptech, IP du tableau ; **aucune prise** sur son port.
    - [ ] Connexions : écran + téléphone pour chaque PC ; dock + écran + téléphone pour le XPS 17.
    - [ ] Utilisateur, lieu et statut **cohérents** sur PC, écran, téléphone et dock.
    - [ ] Dock WD19S : en service, fabricant Dell.
    - [ ] Numéros d'inventaire des ordinateurs **uniques**.
    - [ ] **Administration > Inventaire** : activé, statut par défaut En utilisation, sauvegardé.
    - [ ] srv-ad : statut renseigné, source GLPI Native Inventory ; agent Linux installé et poste remonté.

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | **Data Injection** | import CSV en masse : **modèle** (type de données + options) → **correspondances** → injection |
    | Notation `Parent > Enfant` | crée l'**arborescence** des lieux |
    | « Ajouter des intitulés » | pratique, mais crée des **valeurs parasites** si le CSV contient des fautes |
    | Motif `<…>` | **pas** interprété à l'import : numéros uniques à la main |
    | Câblage | **prise murale → eth01 du téléphone**, **eth02 du téléphone → PC** ; vérifier le **VLAN** |
    | Inventaire natif | **Administration > Inventaire** + **GLPI Agent** → `/front/inventory.php` |
    | Doublons d'inventaire | **règles d'import et de liaison** (n° de série, nom) |
    | Téléphone IP entre le mur et le PC | **eth01** = prise + port du switch + VLAN ; **eth02** = PC (le lien se crée **depuis le PC**) |
    | VLAN **non taggué** | port en mode **access** : trames sans étiquette 802.1Q ; « taggué » = trunk, plusieurs VLAN |
    | Statut par défaut de l'inventaire | **En utilisation**, sinon les postes remontés arrivent **sans statut** |
    | Deux sources qui se contredisent | en **choisir une**, l'appliquer partout, **écrire** le choix |
