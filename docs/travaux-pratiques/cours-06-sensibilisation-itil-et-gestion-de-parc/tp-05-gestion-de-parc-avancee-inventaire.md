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

!!! info "FusionInventory → inventaire natif"
    Depuis **GLPI 10**, l'inventaire est **intégré** (« GLPI Native Inventory ») et l'agent s'appelle **GLPI Agent**. Le plugin **FusionInventory**, cité dans le titre du module, est **obsolète**.

=== "📋 Ce qui est demandé"

    **Le contexte :** le service **Comptabilité** n'existe pas encore dans GLPI. Tu le crées **entièrement** : lieux et moniteurs importés avec **Data Injection**, ordinateurs créés depuis un **gabarit**, matériel attribué et câblé. Puis tu testes l'**inventaire intégré**.

    **Fichiers fournis :** « M05_TP05 - Fichier_01 - Liste lieux Compta.csv », « M05_TP05 - Fichier_02 - Liste Moniteurs Compta.csv », « M04_TP04 - Fichier_01 - Liste du matériel Utilisateurs.pdf », photos du modèle.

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
