---
tags:
  - glpi
  - gestion de parc
  - gabarits
  - logiciels
---

# TP 04 - Découverte de la gestion de parc

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 12 : Gestion de parc - Inventaire informatique](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-12-gestion-de-parc-inventaire-informatique/index.md).*

*TP04 · durée estimée : 3 h · GLPI · fichier « M04_TP04 - Fichier_01 - Liste du matériel Utilisateurs.pdf » · suite du [TP 03](tp-03-gestion-des-utilisateurs.md).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**.

    **Complété par un récapitulatif de séance** (décembre 2026) : noms exacts des groupes, groupes des imprimantes, adressage des postes des directeurs, ordre de suppression d'un port et pièges (fin de l'onglet « ✅ Corrigé expliqué »).

=== "📋 Ce qui est demandé"

    **Le contexte :** la liaison AD est en place. Tu ne gardes que les comptes importés, tu **lies le matériel** existant à ses utilisateurs, tu crées un **gabarit** d'ordinateur complet et tu gères un **logiciel** avec ses **licences**.

    **Objectifs :** utilisateurs et matériels, modifications **en masse**, **gabarits** et **composants**, gestion des **logiciels**.

    **Prérequis (énoncé officiel)**

    - Avoir terminé les TP précédents, **en particulier** la liaison avec l'Active Directory et l'**import des utilisateurs** (TP03).
    - Fichier fourni : « M04_TP04 - Fichier_01 - Liste du matériel Utilisateurs.pdf ».
    - Photos du modèle d'ordinateur dans le dossier `\documents\images GLPI` de la maquette (partie 9).

    **Les 13 parties**

    | # | Partie | Consigne |
    |---|---|---|
    | 1 | Objets ↔ utilisateurs | Vérifier l'import AD (plus de comptes locaux), se connecter en **Raj Patel**, associer le matériel aux utilisateurs (hors Comptabilité) |
    | 2 | Modification en masse | Définir le **groupe responsable** de chaque type d'objet (voir ci-dessous) |
    | 3 | Imprimantes | Ajouter à chaque imprimante le **groupe d'utilisateurs** ; vérifier dans « Éléments utilisés » |
    | 4 | Gabarit ordinateur | Gabarit **Gab_DELL XPS 17-Directeur** |
    | 5 | Composants | Créer les composants du XPS 17 |
    | 6 | Système d'exploitation | Windows 11 Professionnel 64 bits, noyau 23H2 |
    | 7 | Composants du gabarit | Ajouter les composants avec leurs **quantités** |
    | 8 | Volumes | 3 volumes (Système, Windows, Récupération) |
    | 9 | Modèle | Ajouter les **photos** au modèle **Mod_XPS-17** |
    | 10 | Création d'objets | Créer les **5 ordinateurs** des directeurs depuis le gabarit, puis changer leur lieu |
    | 11 | Attribution | Remplacer le **XPS 15** par le **XPS 17** pour chaque directeur |
    | 12 | Logiciel | Gabarit **Gab_MSOffice**, version **Office 365**, 2 licences |
    | 13 | Installation | Installer Office sur les ordinateurs **en utilisation** et affecter les licences |

    **Partie 2 : groupes responsables**

    | Groupe responsable | Objets (gabarits **et** objets) |
    |---|---|
    | **GLPI_N2-Poste de travail** | Ordinateurs **sauf serveurs**, Moniteurs **sauf Dell_FPM185**, Périphériques, Imprimantes, Cartouches (objets), Téléphones |
    | **GLPI_N2-Serveurs et Réseau** | Moniteurs **Dell_FPM185**, Matériels réseau, Baies, Équipements passifs, PDU |
    | **GLPI_N3_Administrateur** | **Serveurs** |

    **Partie 4 : le gabarit**

    | Champ | Valeur |
    |---|---|
    | Nom du gabarit | Gab_DELL XPS 17-Directeur |
    | Lieu / Statut | Stock Info / En stock |
    | Groupe responsable | GLPI_N2-Poste de travail |
    | Type / Fabricant / Modèle | Portable / DELL / Mod_XPS-17 |
    | Numéro d'inventaire | `<Portable-\y\m-####>` |

    **Partie 5 : les composants à créer**

    | Type | Nom | Valeurs |
    |---|---|---|
    | Processeur | Core-I9-13900H-13G | Intel, fréquence 5400, 20 threads, fréquence par défaut 4100, 14 cœurs, modèle Mod_Core-I9-13900H-13G |
    | Carte graphique | Geforce RTX 4070 8Go | Nvidia, mémoire 8192, chipset RTX 4070, interface PCIe, modèle Mod_Nvidia Geforce RTX 4070 |
    | Mémoire | Dell DDR5 16Go | Dell, fréquence 4800, modèle Mod_DDR5 16Go, type DDR5 |
    | Disque dur | M2 1To | Samsung, modèle Mod_M2, capacité 1024000, interface PCIe |
    | Composant générique | Ecran 17'' InfinityEdge UHD+ (3840x2400) | Dell, Mod_Ecran intégré |
    | Composant générique | HP 2.5 W | Dell, Mod_HP intégrés |
    | Composant générique | Port Thunderbolt (USB-C) | Dell, Mod_Port USB-C intégré |
    | Composant générique | adaptateur USB-C vers USB-A v3.0 & HDMI v2.0 | Dell, Mod_Adaptateur additionnel |

    **Partie 7 : à ajouter au gabarit** : 1 processeur, 1 carte graphique, **2** barrettes DDR5 16Go, 1 disque M2 1To, 1 écran intégré, 1 haut-parleur HP 2.5 W, 1 carte réseau **Wifi 6 1675 (AX211) + BT**, 1 **webcam HD 720p**, **4** ports Thunderbolt, 1 alimentation **Adaptateur USB-C 130W**, 1 adaptateur USB-C.

    **Partie 8 : les volumes**

    | Volume | Partition | Système de fichiers | Point de montage | Libre | Total |
    |---|---|---|---|---|---|
    | Système | 1 | - | - | 100 | 100 |
    | Windows | 2 | NTFS | C: | 800000 | 1024000 |
    | Récupération | 3 | - | - | 771 | 771 |

    Pour les trois : chiffrement **« Non chiffré »**, type et algorithme vides.

    **Partie 10 : les ordinateurs à créer** : `DELL XPS 17-Dir_Com`, `-Dir_G`, `-Dir_F`, `-Dir_Info`, `-Dir_Comp` (futur directeur comptable). Lieux : 2 en **Stock 13**, 2 en **Stock 14**, 1 en **Stock 15**.

    **Partie 11 : l'échange XPS 15 → XPS 17** (ordinateur par ordinateur, d'après le fichier)

    - **XPS 15** : supprimer les connexions, le port réseau **« Via Dock »**, le domaine et l'IP ; le **remettre en stock**.
    - **XPS 17** : lieu, statut, utilisateur, connexions, port réseau **n° 1 « Via Dock »**, domaine **Helptech**, adresse IP.

    **Parties 12-13 : le logiciel**

    | Élément | Valeurs |
    |---|---|
    | Gabarit | Nom **MSOffice**, gabarit **Gab_MSOffice**, lieu `Helptech.bzh > DSI > Administrateurs > Logiciels`, éditeur Microsoft, associable à un ticket **Oui**, groupe GLPI_Helptech_N2-Poste de travail, catégorie **Bureautique** |
    | Version | **Office 365**, Microsoft Windows, En production |
    | Licence 1 | **365 Business Basic**, Abonnement annuel, Microsoft, version Office 365, nombre **8**, En production, n° `<LOG-\y\m-####>` |
    | Licence 1 (suite, énoncé) | lieu `Helptech.bzh > DSI > Administrateurs > Logiciels`, groupe responsable **GLPI_Helptech_N2-Poste de travail**, version d'achat **Office 365** ; dans le n° d'inventaire, année et mois sur **2 caractères** |
    | Licence 2 | **365 Business Standard**, mêmes valeurs, nombre **35** |
    | Business Basic pour | directeurs commercial, général, financier, **Bureau01**, **Bureau02**, service **Livraison** |
    | Business Standard pour | **tous les autres** ordinateurs |

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Associer un utilisateur | fiche du matériel → champ **Utilisateur** |
    | Modification en masse | liste filtrée → tout cocher → **Actions > Modifier** → champ |
    | Exclure un type | critère **Type** « **n'est pas** » Serveur (ou **Modèle** « n'est pas » Dell_FPM185) |
    | Liste des gabarits | icône **gabarits** à côté du bouton **+ Ajouter** |
    | Créer un composant | **Configuration > Composants** → type → **+ Ajouter** |
    | Composants d'un ordinateur | fiche → onglet **Composants** → type, composant, **quantité** |
    | OS / Volumes / Ports | fiche → onglets **Systèmes d'exploitation**, **Volumes**, **Ports réseaux** |
    | Photos d'un modèle | **Configuration > Intitulés > Modèles > Modèles d'ordinateurs** → champ **Images** |
    | Connexions (écran, dock, téléphone) | fiche de l'ordinateur → onglet **Connexions** |
    | Logiciel, versions, licences | **Parc > Logiciels** → onglets **Versions**, **Licences** |
    | Installer sur plusieurs PC | **Parc > Ordinateurs** filtré → **Actions > Installer** |
    | Affecter une licence | licence → onglet **Éléments** ; contrôle dans l'onglet **Résumé** |

    **Les motifs de numéro d'inventaire** (dans un **gabarit** uniquement)

    ```text
    <Portable-\y\m-####>   →  Portable-2412-0001, Portable-2412-0002…
    <LOG-\y\m-####>        →  LOG-2412-0001…
       \y = année sur 2 chiffres, \m = mois sur 2 chiffres, #### = compteur
    ```

=== "✅ Corrigé expliqué"

    **1. Objets ↔ utilisateurs**

    - **Administration > Utilisateurs** : les comptes viennent de l'**annuaire**, il ne reste aucun doublon local (hormis les comptes techniques de GLPI).
    - Connecté en **Raj Patel** (profil technicien), il peut modifier le parc.
    - Pour chaque ordinateur, moniteur, téléphone, casque, dock du fichier (hors Comptabilité) : champ **Utilisateur**. Exemples : **XPS 15-Dir_Info → Ji-Yeon Kim**, **Optiplex 3090-Poste03 → Raj Patel**.
    - Contrôle : onglet **Éléments utilisés** de quelques fiches utilisateur.

    **2. Modification en masse**

    - **Parc > Ordinateurs** : critère Type **n'est pas** Serveur → afficher **tous** les résultats → tout cocher → **Actions > Modifier > Groupe responsable**.
    - Les **gabarits** se modifient **un par un** : les actions en masse **ne s'appliquent pas** aux gabarits.
    - Même méthode pour chaque type d'objet et chaque groupe. Contrôle : afficher la colonne **Groupe responsable**.

    **3. Imprimantes** : champ **Groupe** = groupe du service utilisateur (DSI, Direction, Commercial, Services généraux…). Dans la fiche d'un utilisateur de ce service, onglet **Éléments utilisés**, l'imprimante apparaît dans la partie **« utilisés par ses groupes »**.

    **4. Gabarit** : **Parc > Ordinateurs** → icône gabarits → **Ajouter un gabarit**. Créer avec **+** les valeurs manquantes (modèle Mod_XPS-17…). Saisir `<Portable-\y\m-####>`.

    **5. Composants** : **Configuration > Composants**. Créer **aussi** ceux cités en partie 7 mais absents de la liste : carte réseau **Wifi 6 1675 (AX211) + BT**, caméra **Webcam HD 720p**, alimentation **Adaptateur USB-C 130W**.

    **6 à 8.** Onglets **Systèmes d'exploitation** (créer les intitulés avec +), **Composants** (quantité **2** pour la mémoire, **4** pour les ports Thunderbolt), **Volumes** (une ligne par volume).

    **9. Modèle** : photos (face avant, arrière…) dans le champ **Images** du modèle Mod_XPS-17.

    **10. Création d'objets**

    - **+ Ajouter** → choisir le gabarit → saisir le nom → **Ajouter**, 5 fois.
    - Vérifier que les numéros sont **générés** (`Portable-AAMM-0001` à `0005`) et que composants, OS et volumes ont été **recopiés**.
    - Lieux (exemple) : Dir_Com et Dir_G en Stock 13, Dir_F et Dir_Info en Stock 14, Dir_Comp en Stock 15.

    **11. Attribution** (Dir_Info, Dir_G, Dir_F, Dir_Com ; **Dir_Comp reste en stock**, la Comptabilité n'est pas gérée)

    | Sur le XPS 15 | Sur le XPS 17 |
    |---|---|
    | **Connexions** : déconnecter moniteur, dock, téléphone | lieu = bureau (d'après la prise du fichier), statut **En utilisation**, utilisateur |
    | **Ports réseau** : supprimer « Via Dock » (supprime aussi nom réseau, domaine, IP) | **Connexions** : reconnecter moniteur, dock, téléphone |
    | statut **En stock**, lieu de stock, utilisateur **vidé** | **Ports réseau** : Ethernet n° **1** « Via Dock », domaine Helptech, IP du fichier (ex. **192.168.30.11** pour Dir_Info) |

    **12. Logiciel**

    - **Parc > Logiciels** → gabarits → **Gab_MSOffice** ; puis **+ Ajouter** depuis ce gabarit → objet **MSOffice**.
    - Onglet **Versions** : Office 365, Microsoft Windows, En production.
    - Onglet **Licences** : créer le type « Abonnement annuel » avec **+** s'il n'existe pas.
    - Le motif `<LOG-\y\m-####>` n'est interprété **que dans un gabarit de licence** : sinon, saisir à la main `LOG-AAMM-0001` et `LOG-AAMM-0002`.

    **13. Installation**

    - **Parc > Ordinateurs** filtré sur **En utilisation** → tout cocher → **Actions > Installer** (version Office 365). Ou depuis l'onglet **Installations** de la version.
    - Sur chaque licence, onglet **Éléments** : **6** ordinateurs pour Business Basic (8 disponibles), les autres pour Business Standard.
    - Onglet **Résumé** de chaque licence : **aucun dépassement** de quota.

    ---

    **📝 Compléments du récapitulatif de séance**

    **Partie 2, les noms exacts des groupes** *(l'énoncé les abrège)*

    | Groupe responsable | Objets |
    |---|---|
    | `GLPI_Helptech_N2-Poste de travail` | ordinateurs **non serveurs**, moniteurs **sauf Dell_FPM185**, périphériques, imprimantes, cartouches, téléphones |
    | `GLPI_Helptech_N2-Serveurs et Reseau` | moniteur **Dell_FPM185**, matériels réseau, baies, équipements passifs, PDU |
    | `GLPI_Helptech_N3-Administrateurs` | **serveurs** (Parc > Ordinateurs, Type = Serveur) |

    Dans chaque liste : afficher **assez de lignes**, filtrer, tout cocher, **Actions > Modifier > Groupe responsable**. Puis ouvrir les **gabarits** un par un.

    **Partie 3, les groupes d'utilisateurs des imprimantes**

    | Service | Groupe (champ **Groupe** de l'imprimante) |
    |---|---|
    | DSI | `GG_Departement_Informatique` |
    | Direction | `GG_Direction` |
    | Commercial | `GG_Commerciaux` |
    | Services généraux (dont l'**Epson DFX-9000-Liv**) | `GG_Services_Generaux` |
    | **LaserJet Color 4302 en stock** | **aucun groupe** |

    **Partie 4** : laisser le champ **Nom** du gabarit **vide**, et garder le masque d'inventaire **dynamique** (`<Portable-\y\m-####>`) pour qu'il donne un numéro **différent** à chaque objet.

    **Partie 11, l'adressage des postes des directeurs** *(d'après le Fichier_01)*

    | Poste / utilisateur | IP / VLAN | Prise · switch - port |
    |---|---|---|
    | Dir_Info · Ji-Yeon Kim | 192.168.30.11 · VLAN **30** | P311-01 · 9300-01 - 01 |
    | Dir_G · Maya Patel | 192.168.10.11 · VLAN **10** | P011-01 · 9200-01 - 01 |
    | Dir_F · Alexandre Martinez | 192.168.10.21 · VLAN **10** | P031-01 · 9200-01 - 02 |
    | Dir_Com · Paul Dubois | 192.168.20.11 · VLAN **20** | P211-01 · 9200-01 - 10 |
    | Dir_Comp · Claire Bouchard | 192.168.50.11 · VLAN **50** | P111-01 · 9200-02 - 10 (**XPS 17 déjà présent**, rien à remettre en stock) |

    - Port du XPS 17 : **Ports réseau > Port Ethernet > Ajouter**, nom **Via Dock**, numéro **1**. Puis **Actions > Associer un VLAN**, et sur la fiche du port le **nom réseau** et l'**IP**.

    !!! danger "Erreur « Élément à supprimer en premier »"
        Le port « Via Dock » du XPS 15 refuse d'être supprimé tant qu'il a des **dépendances**. Ordre à suivre : **Actions > Dissocier un VLAN**, puis supprimer le **nom réseau** (et l'IP) si besoin, et **enfin** **Actions > Supprimer définitivement** le port.

    **Les pièges à éviter**

    - Ne pas confondre **Groupe responsable** (l'équipe qui gère) et **Groupe** (les utilisateurs d'une imprimante). L'imprimante **en stock** reste sans groupe.
    - Les modifications en masse **ne touchent pas les gabarits** : les ouvrir un par un.
    - **Exclure les serveurs** du lot N2 Poste de travail ; serveurs → N3 ; Dell_FPM185 → N2 Serveurs et Réseau.
    - Masque d'inventaire **dynamique**, nom de gabarit **vide** ; après création, vérifier stock, statut, utilisateur et éléments **hérités**.
    - Déconnecter les anciens périphériques du XPS 15 **avant** de les relier au XPS 17.
    - Le XPS 17 de **Dir_Comp** existe déjà : pas de XPS 15 à chercher pour ce poste.

    **Contrôle final** : relire les affectations dans les **fiches utilisateurs** (Éléments utilisés), les groupes dans les **listes** (colonne Groupe responsable), puis les **versions et installations** du logiciel.

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | **Gabarit** | modèle pré-rempli : composants, OS, volumes, ports sont **recopiés** dans chaque objet créé |
    | Motif `<…\y\m-####>` | numéro d'inventaire **automatique**, **seulement** dans un gabarit |
    | Action en masse | marche sur les **objets**, **pas** sur les gabarits |
    | **Groupe responsable** | l'équipe technique qui **gère** l'objet (≠ **Groupe** = utilisateurs qui s'en **servent**) |
    | Remplacer un matériel | ancien : déconnecter, supprimer le port, **En stock** · nouveau : **En utilisation**, connexions, port, IP |
    | Logiciel | **Logiciel → Version → Licences** ; installation sur l'ordinateur, puis **affectation** de la licence |
    | Supprimer un port réseau | **VLAN** dissocié d'abord, puis nom réseau / IP, **enfin** le port |
    | Imprimante en stock | **aucun** groupe d'utilisateurs |
