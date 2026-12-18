---
tags:
  - glpi
  - active directory
  - ldap
  - habilitations
---

# TP 03 - Gestion des utilisateurs

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 11 : Authentification AD - Habilitations](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-11-authentification-ad-habilitations/index.md).*

*TP03 · durée estimée : 2 h · GLPI + contrôleur de domaine helptech.bzh · suite du [TP 02](tp-02-decouverte-configuration-generale-glpi.md).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**. En séance, la liaison AD (étape 2) et la **première règle** (étape 7) se font en **TD** avec le formateur.

    **Complété par un corrigé détaillé** (décembre 2026) : numéros des règles, répartition exacte des bureaux, commandes de vérification, check-list et questions d'examen (fin de l'onglet « ✅ Corrigé expliqué »).

=== "📋 Ce qui est demandé"

    **Le contexte :** le **service comptable** n'a pas été intégré à GLPI ; l'administrateur a créé ses comptes dans l'**Active Directory**. Tu crées des comptes locaux, tu relies GLPI à l'AD, tu gères les **habilitations** puis tu affectes les utilisateurs à leurs **lieux**.

    **Fichiers fournis :** « Active Directory » (OU, comptes, groupes), « Procédure de création de son compte AD Helptech », « Plan du siège » (numéros de bureaux), fiche des mots de passe (compte **GLPI_connect_AD**).

    **Objectifs (énoncé officiel)**

    - Connaître les **profils** des utilisateurs et le principe des **habilitations**.
    - Créer des utilisateurs dans la **base locale**.
    - Découvrir l'utilisation des **règles**.
    - Mettre en place l'**authentification centralisée** avec l'Active Directory.
    - Affecter les utilisateurs à leurs **lieux de travail**.

    **Précisions de l'énoncé**

    - Comptes de test des étapes 3 et 4 : `jkim` et `egarcia`, mot de passe `Pa$$w0rd`.
    - Étape 6 : **sauvegarder** chaque profil **avant de passer au suivant**.
    - Étape 11 : les modifications **en lot** sont possibles.
    - Étape 13 : on ne conserve **que les comptes et les groupes de l'AD**.

    **Les 13 étapes**

    | # | Consigne |
    |---|---|
    | 1 | Créer un **2ᵉ Super-Admin** local : `prénomadm` / `Pa$$w0rd` ; vérifier ses habilitations |
    | 2 | **Liaison AD** (préconfiguration Active Directory, voir ci-dessous) |
    | 3 | **Importer** un premier compte : **jkim** (Ji-Yeon KIM, directeur informatique) |
    | 4 | **Se connecter** avec un compte AD : **egarcia** (Elena Garcia, secrétaire informatique) |
    | 5 | Vérifier : ces comptes existent-ils ? **en double** ? quelles **habilitations** ? |
    | 6 | Modifier les **profils** : Hotliner « Être en charge », Technician « Assigner », tous « Voir les matériels de mes groupes » |
    | 7 | Créer les **règles d'habilitation** (tableau ci-dessous), une par une, en testant |
    | 8 | **Importer les groupes** GLPI de l'AD + créer le groupe local **« Centre de services »** |
    | 9 | **Personnaliser les groupes** (parent, visibilité) |
    | 10 | **Importer en lot** tous les utilisateurs AD + les groupes globaux des services hors DSI |
    | 11 | Affecter les utilisateurs à leurs **lieux** (pas la Comptabilité pour l'instant) |
    | 12 | Renseigner le **demandeur** et le **groupe attribué** de chaque ticket |
    | 13 | **Supprimer les comptes locaux** des utilisateurs (on ne garde que l'AD) |

    **Paramètres de la liaison AD (étape 2)**

    | Champ | Valeur |
    |---|---|
    | Préconfiguration | **Active Directory** |
    | Nom | `helptech.bzh` |
    | Serveur par défaut / Actif | **Oui** / **Oui** |
    | Serveur | IP du contrôleur de domaine |
    | Filtre de connexion | ne pas modifier |
    | BaseDN | DN de l'OU qui contient les comptes |
    | Utiliser bind | **Oui** |
    | DN du compte / mot de passe | ceux de **GLPI_connect_AD** |
    | Champ de l'identifiant / de synchronisation | ne pas modifier |

    **Règles d'habilitation (étape 7)** : tous les groupes voient **toutes les entités**, sauf **N1-Support** et **Self-Service**.

    | Groupe AD | Profil GLPI |
    |---|---|
    | GLPI_Helptech_Super-Admin | Super-Admin |
    | GLPI_Helptech_N3-Administrateurs | Admin |
    | GLPI_Helptech_Supeviseur | Supervisor |
    | GLPI_Helptech_N2-Serveurs et Reseau | Technician |
    | GLPI_Helptech_N2-Poste de travail | Technician |
    | GLPI_Helptech_N1-Support | Hotliner |
    | GLPI_Helptech_Self-Service | Self-Service |
    | GLPI_Helptech_Observer | Observer |

    **Personnalisation des groupes (étape 9)** : « Enfant de » = groupe parent ; Demandeur → Notifié = visibilité **dans un ticket** ; Superviseur = visibilité **dans un projet** ; Éléments / Utilisateurs = ce que le groupe **peut contenir**.

    | Groupe | Enfant de | Demandeur | Observateur | Attribué à | Tâche | Notifié | Superviseur | Éléments | Utilisateurs |
    |---|---|---|---|---|---|---|---|---|---|
    | Super-Admin | - | Oui | Non | Non | Non | Non | Non | Oui | Oui |
    | N3-Administrateurs | Centre de services | Oui | Oui | Oui | Oui | Oui | Non | Oui | Oui |
    | Supeviseur | - | Oui | Oui | Non | Non | Oui | Non | Oui | Oui |
    | N2-Serveurs et Reseau | Centre de services | Oui | Non | Oui | Oui | Oui | Non | Oui | Oui |
    | N2-Poste de travail | Centre de services | Oui | Non | Oui | Oui | Oui | Non | Oui | Oui |
    | N1-Support | Centre de services | Oui | Non | Oui | Oui | Oui | Non | Oui | Oui |
    | Self-Service | - | Oui | Non | Non | Non | Oui | Non | Oui | Oui |
    | Observer | - | Oui | Oui | Non | Non | Oui | Non | Oui | Oui |
    | Centre de services | - | Non | Non | Non | Non | Non | Non | Non | Non |

    *(Noms abrégés : préfixe `GLPI_Helptech_` pour tous sauf « Centre de services ».)*

    **Tickets à compléter (étape 12)**

    | Tickets | Demandeur | Groupe attribué |
    |---|---|---|
    | 1 | François Dubois | N2-Serveurs et Reseau |
    | 2, 10, 12, 15, 18, 22 | Sophie Laurent | N1-Support |
    | 5, 8 | Marie Dupont | N1-Support |
    | 6 | Elena Garcia | N1-Support |
    | 7, 23 | Olivier Dupont | N1-Support |
    | 9, 13, 14, 19 | Cindy Martineau | N1-Support |
    | 11, 25 | Alexandre Martin | N1-Support |
    | 16 | Maxime Gagnon | N1-Support |
    | 20 | Isabelle Moreau | N2-Serveurs et Reseau |
    | 21 | Jean-François Roy | N2-Serveurs et Reseau |
    | 24 | Alexandre Martinez | N2-Serveurs et Reseau |

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Créer un utilisateur local | **Administration > Utilisateurs > Ajouter** (profil, entité, récursif en bas du formulaire) |
    | Annuaire LDAP | **Configuration > Authentification > Annuaires LDAP > Ajouter** → onglet **Tester** |
    | Importer des utilisateurs | **Administration > Utilisateurs > Liaison annuaire LDAP > Importation de nouveaux utilisateurs** |
    | Importer des groupes | **Administration > Groupes > Liaison annuaire LDAP > Importation de nouveaux groupes** |
    | Modifier un profil | **Administration > Profils** → onglet **Assistance** (blocs Tickets, Association) |
    | Règles d'habilitation | **Administration > Règles > Règles d'affectation d'habilitations à un utilisateur** |
    | Modifier en lot | cocher les lignes → **Actions > Modifier** (ex. **Lieu**) ou **Ajouter un acteur** |
    | Supprimer des comptes | **Actions > Mettre à la corbeille**, puis **purger** depuis la corbeille |

    **Valeurs de la maquette** *(à vérifier sur ton schéma réseau)*

    ```text
    Serveur LDAP : 192.168.10.10   Port : 389
    BaseDN       : OU=_Societe_Helptech,DC=helptech,DC=bzh
    Identifiant  : samaccountname
    Synchro      : objectguid
    Critère règle: (LDAP) MemberOf  contient  CN=GLPI_Helptech_Super-Admin
    ```

    Le **DN du compte** de bind se lit dans l'attribut **distinguishedName** de `GLPI_connect_AD` (OU **Comptes_Services**) : console AD → **Affichage > Fonctionnalités avancées** → propriétés → onglet **Éditeur d'attributs**.

    **Vérifier avant la liaison** *(PowerShell sur un poste du domaine)*

    ```powershell
    nslookup helptech.bzh
    Get-ADUser GLPI_connect_AD | Select DistinguishedName
    ```

    | Commande | Ce qu'elle fait |
    |---|---|
    | `nslookup helptech.bzh` | interroge le **DNS** : l'adresse renvoyée doit être celle du **contrôleur de domaine** à mettre dans le champ Serveur |
    | `Get-ADUser GLPI_connect_AD` envoyé dans `Select DistinguishedName` | affiche le **DN exact** du compte de bind, à copier dans le champ **DN du compte** |

    **Le vocabulaire LDAP**

    | Terme | Sens |
    |---|---|
    | **Port 389** | LDAP **non chiffré** (sauf avec StartTLS) |
    | **Port 636** | **LDAPS**, LDAP sur TLS : à privilégier en production |
    | **BaseDN** | branche de l'annuaire où GLPI **cherche** |
    | **DN** | nom complet qui identifie **un objet** précis |
    | **Bind** | compte de service + mot de passe utilisés par GLPI pour **lire** l'annuaire |

=== "✅ Corrigé expliqué"

    **1. Deuxième Super-Admin**

    - **Administration > Utilisateurs > Ajouter** : identifiant `prénomadm`, mot de passe + confirmation, puis en bas : profil **Super-Admin**, entité **racine**, récursif **Oui**.
    - Reconnexion (source **Base interne GLPI**) : l'onglet **Habilitations** affiche Super-Admin sur l'entité racine, récursif.
    - Ce compte local sert de **compte de secours** si l'AD est indisponible.

    **2. Liaison AD (TD)**

    - La préconfiguration **Active Directory** remplit le filtre de connexion, `samaccountname` et `objectguid`.
    - Serveur = IP de l'AD (**192.168.10.10** dans le cours), port **389**.
    - BaseDN `OU=_Societe_Helptech,DC=helptech,DC=bzh`. Vérifie que les groupes `GLPI_Helptech_*` et `GG_*` sont **sous** cette OU ; sinon prends `DC=helptech,DC=bzh` pour pouvoir les importer.
    - Onglet **Tester** → **« Test réussi »**. En cas d'échec : IP, **DN du compte** (faute de frappe, mauvaise OU), mot de passe.

    **3. Import de jkim** : Liaison annuaire LDAP → importation de nouveaux utilisateurs → chercher `jkim` → cocher → **Actions > Importer**.

    **4. Connexion d'egarcia** : sur la page de connexion, source **helptech.bzh**. Le compte est **créé à la volée** ; Elena arrive sur l'**interface simplifiée**.

    **5. Vérifications**

    - Les deux comptes existent. **Doublon possible** si le précédent stagiaire avait créé un compte local : le local est en « Base interne GLPI », l'importé en **helptech.bzh**.
    - Habilitation des comptes importés : **Self-Service** sur l'entité racine, attribuée automatiquement (profil par défaut), marquée **dynamique**.
    - Conclusion : **sans règle**, un utilisateur AD n'a que le **profil par défaut** → d'où l'étape 7.

    **6. Profils**

    - **Hotliner** → Assistance → Tickets → **Être en charge**.
    - **Technician** → Assistance → Tickets → **Assigner**.
    - **Chaque** profil (Self-Service compris) → Assistance → Association → **Voir les matériels de mes groupes**. Sauvegarder avant de passer au suivant.

    **7. Règles d'habilitation**

    1. **Ajouter** : nom « Habilitation Super-Admin », opérateur **ET**, actif **Oui**.
    2. **Critères** : « (LDAP) MemberOf » **contient** `CN=GLPI_Helptech_Super-Admin`. Après l'étape 8, on peut aussi utiliser « Groupe importé de l'annuaire LDAP » **est** le groupe.
    3. **Actions** : Profils **Assigner** Super-Admin ; Entités **Assigner** Entité racine ; Récursif **Assigner** Oui.
    4. **Tester** (bouton ou connexion d'un membre) : l'onglet Habilitations montre la nouvelle habilitation **dynamique**.
    5. Une règle par ligne du tableau. **Récursif Oui** partout, **sauf N1-Support (Hotliner) et Self-Service : Non**.
    6. Les deux groupes **N2** : une règle avec opérateur **OU** et deux critères, ou deux règles.

    !!! tip "Points de vigilance"
        - Écris le nom des groupes **exactement** comme dans l'AD : `GLPI_Helptech_Supeviseur` **sans r**.
        - Les utilisateurs **gardent** l'habilitation Self-Service par défaut : ils peuvent **basculer** de profil depuis le menu utilisateur.

    **8. Import des groupes** : Groupes → Liaison annuaire LDAP → filtrer sur `GLPI_Helptech` → cocher les **8 groupes**, entité racine, récursif **Oui** → **Importer**. Puis **Ajouter** le groupe local « Centre de services ».

    **9. Personnalisation** : créer **d'abord** « Centre de services », puis l'indiquer comme parent des groupes **N1, N2, N3**. Il ne sert qu'à **structurer** l'arborescence : il ne contient ni éléments ni utilisateurs.

    **10. Import en lot** : recherche **sans filtre**, tout cocher, **Importer**. Groupes globaux hors DSI : `GG_Commerciaux`, `GG_Comptables`, `GG_Direction`, `GG_Services_Generaux`.

    **11. Lieux** : sélectionner les utilisateurs d'un même bureau → **Actions > Modifier > Lieu**.

    | Fonction | Utilisateurs | Bureau |
    |---|---|---|
    | Directrice générale | Maya Patel | S011 |
    | Assistante de direction | Marie Dupont | S021 |
    | Directeur financier | Alexandre Martinez | S031 |
    | Directeur commercial | Paul Dubois | S211 |
    | Secrétaire commerciale | Sophie Laurent | S221 |
    | Commerciaux | Julien Lambert, Isabelle Moreau, Pierre Mercier, François Leblanc, Olivier Dupont, Caroline Lefèvre, Alexandre Martin | S231 |
    | Services généraux (atelier, hall / accueil) | Sandrine Dubois, Matthieu Lefèvre, Diego Gomez, Cindy Martineau | S938, S991, S311 *(selon la maquette)* |
    | Service informatique | Ji-Yeon Kim, Elena Garcia, Pierre Pichon, techniciens | S321, locaux de la DSI, S338 = atelier informatique |
    | Comptabilité | Claire Bouchard, Maxime Gagnon, comptables | **pas de lieu** pour l'instant (S111, S121, S131 plus tard) |

    *Le tableau du corrigé officiel est mal mis en page : la répartition exacte des bureaux des services généraux et de la DSI est à vérifier sur le plan du siège.*

    **12. Tickets** : ouvrir chaque ticket → **Acteurs** → ajouter le demandeur et, dans **Attribué à**, le groupe. Plus rapide : sélectionner plusieurs tickets ayant le même demandeur ou le même groupe → **Actions > Ajouter un acteur**.

    **13. Ménage des comptes locaux**

    1. Filtrer sur Authentification **« Base interne GLPI »**.
    2. **Avant** de supprimer : réaffecter aux comptes AD le **matériel** et les **tickets** des doublons locaux (onglets **Éléments utilisés** et **Tickets**).
    3. **Mettre à la corbeille**, puis **purger**.
    4. **Garder** `glpi` et `prénomadm` (secours si l'AD tombe) et le groupe local « Centre de services ».

    ---

    **📝 Compléments du corrigé détaillé**

    **Ordre conseillé** : sécuriser d'abord l'accès administrateur (étape 1), établir la liaison LDAP, puis **tester** comptes, profils et règles **avant** l'import en lot et le ménage.

    **Étape 1** : après reconnexion, l'en-tête affiche **« Entité racine (Arborescence) »**. Un compte **nominatif** trace les actions de chacun ; un compte **local** reste utilisable si l'AD, le réseau ou le contrôleur de domaine tombent (compte de secours, dit **break-glass**).

    **Étape 2, si le test échoue** : vérifier dans l'ordre l'**IP / le DNS** et l'accès réseau au port, puis le **DN du bind**, son **mot de passe** (expiré ? compte verrouillé ?) et la **BaseDN**.

    **Étape 5, la décision**

    | Contrôle | Résultat attendu / action |
    |---|---|
    | Doublon Ji-Yeon | le compte local « Ji-Yeon » est en **Base interne** ; **jkim** est authentifié par **helptech.bzh** |
    | Habilitation importée | sans règle : **Self-Service**, entité racine, **dynamique** (profil par défaut) |
    | Compte à conserver | **jkim** : lieu **DSI > Direction Informatique**, Super-Admin récursif **provisoire**, test de connexion AD |
    | Compte de secours | `prénomadm`, **local**, non lié à l'AD : ne pas le supprimer |

    Avant de mettre « Ji-Yeon » à la corbeille : **réaffecter à jkim** ses tickets et matériels. Retirer ensuite le Super-Admin provisoire si son rôle final est plus restreint.

    **Profils présents dans la maquette** : Self-Service (**ID 1**, profil **par défaut**), Observer, Admin, Super-Admin, Hotliner, Technician, Supervisor, Read-Only.

    **Étape 7, les règles du corrigé**

    | Règle (ID) | Groupe AD (critère MemberOf **contient**) | Profil |
    |---|---|---|
    | Super-Admin (ID selon GLPI) | GLPI_Helptech_Super-Admin | Super-Admin |
    | Admin (92) | GLPI_Helptech_N3-Administrateurs | Admin |
    | Supervisor (93) | GLPI_Helptech_Supeviseur (sans **r**) | Supervisor |
    | Technician (94) | GLPI_Helptech_N2-Serveurs et Reseau | Technician |
    | Hotliner (95) | GLPI_Helptech_N1-Support | Hotliner, récursif **Non** |
    | Self-Service (96) | GLPI_Helptech_Self-Service | Self-Service, récursif **Non** |
    | Observer (97) | GLPI_Helptech_Observer | Observer |
    | Technician-PosteTravail (98) | GLPI_Helptech_N2-Poste de travail | Technician |

    - Compteur attendu : **9/9** (les 8 règles métier + la règle GLPI par défaut). Ici, les deux groupes N2 ont chacun **leur règle**.
    - **« contient » plutôt que « est »** : « est » attend la valeur **exacte et complète**, parfois le DN entier (`CN=GLPI_Helptech_N1-Support,OU=…,DC=helptech,DC=bzh`). « contient » accepte le **nom court**.
    - **Piège de la duplication** (Actions > **Dupliquer**) : le nom peut rester « Admin (copie) » et l'action **Profils** garder l'ancien profil. Contrôler les **3 onglets** : Règle (nom, actif, opérateur), Critères, Actions.
    - **Piège du récursif** : Hotliner (95) et Self-Service (96) saisis en récursif **Oui** par erreur → les repasser à **Non** (onglet Actions, ligne Récursif).
    - **Retester une règle** : elle s'applique **à la connexion**. Supprimer l'utilisateur importé puis le reconnecter, ou utiliser le bouton **Tester** / une **navigation privée**.

    **Étape 11, la répartition exacte des bureaux** *(elle remplace le tableau incertain ci-dessus)*

    | Bureau / zone | Utilisateurs |
    |---|---|
    | S011 | Maya Patel |
    | S021 | Marie Dupont |
    | S031 | Alexandre Martinez |
    | S211 | Paul Dubois |
    | S221 | Sophie Laurent |
    | S231 | Julien Lambert, Isabelle Moreau, Pierre Mercier, François Leblanc, Olivier Dupont, Caroline Lefèvre, Alexandre Martin, Sandrine Dubois |
    | S938 (atelier) | Matthieu Lefèvre, Diego Gomez |
    | S991 (hall) | Cindy Martineau |
    | S311 | Ji-Yeon Kim |
    | S321 | Elena Garcia |
    | S331 (administrateur) | Pierre Pichon |
    | S332 (N2 Système et Réseau) | Emilie Rousseau, Manon Chevallier |
    | S333 (N2 Poste de travail) | François Dubois, Isabelle Leroy, Raj Patel |
    | S334 (N1 Support) | Ana Costa, Lars Muller, Thierry Nguyen |
    | **aucun lieu** | Comptabilité : Claire Bouchard, Maxime Gagnon et les comptables (S111, S121, S131 réservés pour plus tard) |

    Utilise les **noms de lieux réels** de ta maquette (par exemple « DSI > Direction Informatique ») : ne crée pas de lieux approximatifs.

    **Étape 12** : **22 tickets** à compléter (n° 1-2, 5 à 16 et 18 à 25 ; les numéros absents ne sont pas à inventer).

    !!! danger "Piège des homonymes"
        **Alexandre Martin ≠ Alexandre Martinez** ; **Marie Dupont ≠ Olivier Dupont** ; **Isabelle Martin ≠ Isabelle Moreau ≠ Isabelle Leroy**. Contrôle le **nom complet**, pas seulement le début.

    **Contrôle final**

    - [ ] Compte `prénomadm` local, nominatif, Super-Admin récursif ; reconnexion réussie.
    - [ ] Annuaire helptech.bzh actif et par défaut ; IP et BaseDN vérifiées ; bind `GLPI_connect_AD` ; **test réussi**.
    - [ ] jkim et egarcia authentifiés par helptech.bzh ; doublon « Ji-Yeon » traité **après réaffectation**.
    - [ ] Profils Hotliner / Technician et droit « Association » enregistrés.
    - [ ] 8 règles + règle par défaut (**9/9**) ; critères et actions contrôlés ; récursif **Non** pour Hotliner et Self-Service.
    - [ ] 8 groupes AD importés ; « Centre de services » créé, **sans utilisateur ni élément**.
    - [ ] Import en lot fait ; `GG_Commerciaux`, `GG_Comptables`, `GG_Direction`, `GG_Services_Generaux` reconnus (à ne pas confondre avec les `GLPI_Helptech_*`).
    - [ ] Lieux affectés ; **aucun** lieu Comptabilité pour l'instant.
    - [ ] 22 tickets : demandeurs et groupes conformes.
    - [ ] Comptes locaux obsolètes réaffectés puis **corbeille / purge** ; `glpi` et `prénomadm` conservés.

    **Questions d'examen (oral TSSR)**

    | Question | Réponse courte |
    |---|---|
    | Profil ou habilitation ? | le **profil** = les droits ; l'**habilitation** = utilisateur + profil + **entité** + récursif |
    | À quoi sert le bind LDAP ? | à permettre à GLPI de **lire l'annuaire** avec un **compte de service** |
    | 389 ou 636 ? | 389 : LDAP standard (non chiffré sans StartTLS) ; 636 : **LDAPS** |
    | Pourquoi garder un compte local ? | accès de **secours** si l'AD, le réseau ou le contrôleur de domaine sont indisponibles |
    | Pourquoi « contient » pour MemberOf ? | il tolère le **nom court** du groupe ; « est » exige le DN **complet et exact** |
    | À quoi sert le récursif ? | à étendre l'habilitation aux **entités filles** ; Non = l'entité ciblée seulement |
    | AGDLP ici ? | les utilisateurs sont dans des **groupes AD** ; c'est le **groupe** qui porte les droits GLPI, pas chaque personne |
    | Pourquoi la règle n'agit-elle qu'après reconnexion ? | l'habilitation est **calculée à la connexion** ; une session ouverte garde les anciennes |
    | Pourquoi réaffecter avant de supprimer ? | pour garder les **tickets**, le **matériel** et l'**historique** |

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | Préconfiguration **Active Directory** | identifiant `samaccountname`, synchro `objectguid`, port **389** |
    | **Bind** | GLPI lit l'annuaire avec un **compte de service** (`GLPI_connect_AD`) |
    | Connexion d'un compte AD | compte **créé à la volée**, profil **par défaut** (Self-Service) |
    | **Règle d'habilitation** | critère (MemberOf / groupe LDAP) → actions (profil + entité + récursif) ; habilitation **dynamique** |
    | Récursif **Non** | pour **N1-Support** et **Self-Service** : ils ne voient pas les sous-entités |
    | Comptes de **secours** | garder `glpi` et un Super-Admin **local** |
    | Supprimer un doublon | **réaffecter** matériel et tickets **avant** |
    | MemberOf **contient** / **est** | « contient » accepte le **nom court** ; « est » exige la valeur **exacte** (DN complet) |
    | Tester une règle modifiée | elle s'applique **à la connexion** : reconnecter l'utilisateur |
    | LDAP **389** / **636** | 389 non chiffré (sauf StartTLS) ; 636 = **LDAPS** |
