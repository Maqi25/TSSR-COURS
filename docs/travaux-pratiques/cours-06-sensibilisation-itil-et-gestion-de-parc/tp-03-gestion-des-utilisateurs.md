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

=== "📋 Ce qui est demandé"

    **Le contexte :** le **service comptable** n'a pas été intégré à GLPI ; l'administrateur a créé ses comptes dans l'**Active Directory**. Tu crées des comptes locaux, tu relies GLPI à l'AD, tu gères les **habilitations** puis tu affectes les utilisateurs à leurs **lieux**.

    **Fichiers fournis :** « Active Directory » (OU, comptes, groupes), « Procédure de création de son compte AD Helptech », « Plan du siège » (numéros de bureaux), fiche des mots de passe (compte **GLPI_connect_AD**).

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
