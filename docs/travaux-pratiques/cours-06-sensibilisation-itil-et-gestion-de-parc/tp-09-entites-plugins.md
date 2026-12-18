---
tags:
  - glpi
  - entités
  - plugins
  - habilitations
---

# TP 09 - Création de nouvelles entités

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 11 : Authentification AD - Habilitations](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-11-authentification-ad-habilitations/index.md). Les plugins sont présentés au [Module 15](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-15-presentation-des-plugins-inventaire-avec-fusioninventory/index.md).*

*TP09 · durée estimée : 2 h · GLPI + AD + webmail · fichier « M09_TP09 - Fichier_01 - BAL des utilisateurs.pdf » · suite du [TP 08](tp-08-formcreator.md).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**. Le tableau de visibilité dépend des habilitations réellement en place : **ajuste-le à ce que tu constates**, c'est le but de l'exercice.

=== "📋 Ce qui est demandé"

    **Le contexte :** les services **comptable** et **commercial** veulent des **contrats de services différents** du reste de l'entreprise. Tu crées une **entité** pour chacun : c'est l'entrée dans la gestion **multiclient**. *Sois méthodique et organisé.*

    **Objectifs (énoncé officiel) :** découvrir le **but des entités** et des **plugins complémentaires**.

    **Prérequis**

    - Avoir terminé les TP précédents, dont le **TP08** (Formcreator) : le formulaire « Incident Imprimante » sert au ticket n°2.
    - Fichier fourni : « M09_TP09 - Fichier_01 - BAL des utilisateurs.pdf » (adresses e-mail et comptes des utilisateurs par service).

    **Les 25 étapes, regroupées**

    | # | Thème | Consigne |
    |---|---|---|
    | 1 | Sauvegarde | **Snapshot** de la VM Srv-GLPI |
    | 2 | Entités | Créer **Service Commercial** et **Service Comptable** |
    | 3 | Récursivité (depuis la racine) | Lieu « stock », **switchs**, **points d'accès**, logiciel **Pack Office**, **formulaires** |
    | 4 | Calendriers | **Cal_Service_Commercial** (lun-ven 9h00-13h00 / 14h30-18h30) et **Cal_Service_Comptabilite** (lun-ven 9h00-12h30 / 14h00-18h00), mêmes fermetures que Helptech.bzh |
    | 5-6 | Paramétrage des entités | Adresse, **TAG**, calendrier, clôture auto, onglet **Formulaires** (ci-dessous) |
    | 7 | Habilitations utilisateurs | Une **règle par entité**, importer, vérifier |
    | 8 | Lieux | **Déplacer** les lieux des deux services |
    | 9 | Préparer le transfert | Ordinateurs : supprimer **connexions** et **licences** ; imprimante : retirer les **cartouches** |
    | 10 | Transfert | Tout le matériel dans la **liste de transfert**, puis **exécuter** |
    | 11 | Vérification | Lieu, utilisateur, **reconnecter** les objets |
    | 12 | Nouveaux objets | **Cartouches** (Stock 23 / Stock 24, 4 par modèle) et **licences** dans chaque entité ; réduire les licences de la racine |
    | 13 | Groupes AD | **GLPI_N1-Serv_Commercial** (Ana Costa) et **GLPI_N1-Serv_Comptabilité** (Thierry Nguyen) |
    | 14 | Habilitations techniciens | Une règle par entité, **sans récursivité** |
    | 15 | Plugin **VIP** | Groupe AD **GLPI_VIP-Direction** (membres de GG_Direction) ; onglet VIP : **VIP_Direction**, rouge `255.0.0`, icône `fa-crown` |
    | 16 | Plugin **Arborescence** | Paramétrer (ci-dessous) puis démarrer l'outil |
    | 17 | Plugin **Plus de satisfaction** | Enquête **« Satisfaction 1 »** : 7 questions **Note sur 5** (défaut 3) + 1 question **Texte** |
    | 18-20 | 3 tickets de test | n°1 **e-mail** de Julien Lambert « VPN HS » ; n°2 **formulaire** Incident Imprimante par Maxime Gagnon ; n°3 **e-mail** de Maya Patel (devis photocopieur) |
    | 21 | Visibilité | Qui voit quel ticket ? Donner à **Ana** l'accès à toutes les entités, la nommer **responsable** du support ; le VIP marche-t-il ? |
    | 22-24 | E-mails → bonne entité | Règles pour que les tickets par e-mail aillent **dans la bonne entité**, nouveaux tests, nouveau tableau |
    | 25 | Satisfaction | Résoudre et clore un ticket : l'**enquête** est-elle envoyée ? |

    **Étapes 5-6 : les deux entités**

    | Réglage | Service Commercial | Service Comptable |
    |---|---|---|
    | Adresse | celle de l'entité racine | celle de l'entité racine |
    | TAG (Informations avancées) | **Commercial** | **Comptable** |
    | Calendrier | Cal_Service_Commercial | Cal_Service_Comptabilite |
    | Clôture automatique | **1 jour** | **2 jours** |
    | **Mode d'assistance** | **Assistance GLPI** | **Catalogue de services étendu** |
    | Autres options Formulaires (identiques) | tous les formulaires, tri par **popularité**, base de connaissance en **entrée de menu distincte**, recherche **cachée**, compteurs **cachés**, message d'entête **visible**, recherche de demande **visible**, accueil « **Rechercher de l'aide** », tuiles **hauteur variable** | idem |
    | En-tête (Titre 1, gras, centré) | « Bienvenue dans le catalogue de service du service commercial » | « … du service comptabilité » |

    **Étape 16 : le plugin Arborescence**

    | Option | Valeur |
    |---|---|
    | Ouverture des liens | dans la **console centrale** |
    | Répertoires des lieux sous forme de liens | Oui |
    | Nœuds en surbrillance | Oui |
    | Arborescence avec des **lignes** / avec des **icônes** | **Non** / **Oui** |
    | Un seul nœud avec un parent affiché à la fois | Oui |
    | Affichage du matériel / du lieu | N° d'inventaire / Nom · Nom court / Commentaires |

    **Étape 17 : les questions de l'enquête** : Qualité de l'intervention ? Respect du temps ? Respect des heures d'intervention ? Respect du délai d'intervention ? Professionnalisme du technicien ? Les échanges avec le technicien ? Note globale de la prestation ? + **Commentaire sur la prestation ?** (texte).

    **Étape 19 : le formulaire de Maxime Gagnon** : personne impactée Maxime Gagnon, **7** personnes, imprimante **Laser Pro 4002-Comp**, allumée **Oui**, message d'erreur **Oui** : « **Toner vide** ».

    **Précisions de l'énoncé officiel**

    - **Depuis l'entité racine** : la récursivité (étape 3), le déplacement des lieux (étape 8), la préparation du transfert et le transfert (étapes 9-10), pour **les deux services**.
    - **Étape 10** : la liste de transfert doit contenir **tout** le matériel : ordinateurs, écrans, périphériques **et** l'imprimante.
    - **Étape 12** : dans **Service Commercial**, les cartouches sont aussi **installées** dans l'imprimante ; dans **Service Comptable**, on les ajoute seulement. Pour chaque logiciel, créer les licences nécessaires dans l'entité et les **affecter aux ordinateurs**.
    - **Étape 15** : le but du plugin VIP est que les **tickets de la direction ressortent** dans l'assistance. Importer le groupe dans GLPI et **vérifier ses membres**.
    - **Étape 17** : activer **et paramétrer** le plugin ; enquête **active**.
    - **Étape 23** : créer des tickets par e-mail depuis des utilisateurs **des trois entités** (adresses dans le fichier « BAL des utilisateurs »).

    **Les e-mails des tickets n°1 et n°3 (textes exacts, destinataire : Support)**

    ```text
    === Ticket n°1 - De : Lambert Julien - Objet : VPN HS ===
    Bonjour Support,
    Je n'arrive plus à accéder à l'entreprise avec mon poste. J'ai l'impression
    que l'icône du VPN ne s'affiche jamais en vert.
    Pouvez-vous m'aider.
    Merci.
    Lambert Julien
    Commercial

    === Ticket n°3 - De : Patel Maya - Objet : Demande de devis pour l'achat ou la location d'un photocopieur ===
    Bonjour Support,
    J'envisage l'achat ou la location d'un photocopieur. Pouvez-vous contacter
    différents prestataires afin d'obtenir des devis détaillés aussi bien sur le
    matériel, les consommables et la maintenance.
    Merci de faire le nécessaire.
    Patel Maya
    Directrice générale
    ```

    **Étapes 21 et 24 : le tableau à remplir** (une croix quand le technicien N1 voit le ticket ; à remplir **deux fois**, avant et après les règles de l'étape 22)

    | Visible par | Ticket n°1 | Ticket n°2 | Ticket n°3 |
    |---|---|---|---|
    | Costa Ana | | | |
    | Muller Lars | | | |
    | Nguyen Thierry | | | |

    **Questions de l'étape 21 :**

    - [ ] Les techniciens ont-ils accès à **tous** les tickets ?
    - [ ] Faire en sorte qu'**Ana** accède aux tickets de **toutes les entités** : comment as-tu procédé ?
    - [ ] La désigner **responsable de l'équipe support** : comment as-tu procédé ?
    - [ ] Le plugin **VIP** a-t-il correctement fonctionné ?

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Créer une entité | **Administration > Entités > Ajouter** (comme enfant de : entité racine) |
    | Rendre un objet récursif | fiche → **Sous-entités = Oui** (ou **Actions > Modifier > Sous-entités** en masse) |
    | Cloner un calendrier | **Configuration > Intitulés > Calendriers** → **Actions > Cloner** |
    | Paramètres d'une entité | fiche de l'entité → onglets **Adresse**, **Informations avancées**, **Assistance**, **Formulaires** |
    | Règles d'habilitation | **Administration > Règles > Règles d'affectation d'habilitations à un utilisateur** |
    | Rejouer les règles | **Administration > Utilisateurs > Liaison annuaire LDAP > Synchronisation des utilisateurs déjà importés** |
    | Liste de transfert | liste d'objets → **Actions > Ajouter à la liste de transfert** → choisir l'entité et le **modèle de transfert** → **Exécuter** |
    | Modèles de transfert | **Administration > Transferts** |
    | Cartouches | **Parc > Cartouches** → modèle → onglets **Modèles d'imprimante compatibles**, **Cartouches** |
    | Plugins | **Configuration > Plugins** → **Installer**, **Activer**, clic sur le nom pour configurer |
    | Onglet VIP | **Administration > Groupes** → groupe → onglet **VIP** |
    | Tickets par e-mail → entité | **Administration > Règles > Règles d'affectation d'un ticket ouvert via un courriel** |
    | Forcer la collecte | **Configuration > Collecteurs** → **Récupérer maintenant** |
    | Nommer un responsable de groupe | groupe → onglet **Utilisateurs** → case **Responsable** |

    **Exemples de règles « ticket ouvert via un courriel »** (placées **avant** la règle par défaut)

    ```text
    Courriel de l'émetteur  contient  @commercial.helptech.bzh   →  Entité = Service Commercial
    Courriel de l'émetteur  contient  @comptabilite.helptech.bzh →  Entité = Service Comptable
    ```

=== "✅ Corrigé expliqué"

    **1. Sauvegarde** : **snapshot** nommé clairement (ex. « Avant TP09 – entités »). Les transferts entre entités sont **difficiles à annuler**.

    **2. Entités** : contrôle dans le **sélecteur d'entité** : racine > Service Commercial / Service Comptable.

    **3. Récursivité** : passer **Sous-entités = Oui** sur le lieu stock (**Configuration > Intitulés > Lieux**), les switchs et points d'accès (**Parc > Matériels réseau**), Pack Office (**Parc > Logiciels**), les formulaires. Vérifier aussi les **gabarits de tickets**, **catégories ITIL** et **catégories de formulaire** : s'ils ne sont pas récursifs, les tickets des sous-entités **perdent** ces valeurs.

    **4. Calendriers** : le plus rapide est de **cloner** « Helptech.bzh » (on garde les fermetures), puis renommer et adapter les horaires. Les rendre **récursifs** pour qu'ils soient sélectionnables dans les sous-entités.

    **5-6. Entités** : onglet **Assistance** → choisir calendrier et clôture **au lieu de « Hériter de l'entité parente »**. Seule différence côté formulaires : le **mode d'assistance**. Le montrer en se connectant avec un utilisateur de chaque service.

    **7. Habilitations utilisateurs**

    - Règle « Utilisateurs Service Commercial » : critère **(LDAP) Groupes = GG_Commerciaux** (ou DN contient `OU=Commercial`) → **Entité = Service Commercial**, **Profil = Self-Service**, **Récursif = Non**. Idem **GG_Comptables** → Service Comptable.
    - **Ordre des règles** : la règle qui donnait Self-Service sur la **racine** à tout le monde ne doit plus s'appliquer à ces services (critère d'exclusion ou **arrêt du traitement** des règles suivantes).
    - Utilisateurs déjà importés : **Synchronisation** (rejoue les règles).
    - Contrôle : **Julien Lambert** → Self-Service sur **Service Commercial**, **dynamique**.

    **8. Lieux** : changer l'entité des lieux de chaque service (transfert ou modification de l'entité, selon la version). **Ne pas** déplacer les lieux communs (stock récursif).

    **9. Préparer le transfert** : ordinateurs → **Connexions** déconnectées, **licences** retirées ; imprimante → **cartouches** désinstallées. **Pourquoi ?** Licences et cartouches **appartiennent à l'entité racine** : selon le modèle de transfert, elles seraient **dupliquées, supprimées ou incohérentes**.

    **10. Transfert** : depuis la racine, ordinateurs, moniteurs, périphériques, imprimantes → **Ajouter à la liste de transfert** → entité de destination + modèle (« **complet** » par défaut) → **Exécuter**. **Un transfert par entité** de destination.

    **11. Vérification** : dans chaque entité, lieu et utilisateur de chaque ordinateur, puis **reconnecter** écrans et périphériques.

    **12. Nouveaux objets**

    - **Service Commercial** : un modèle de cartouche par couleur, stock **Stock 23**, modèles d'imprimante compatibles ; **4** cartouches par modèle ; les **installer** depuis l'imprimante.
    - **Service Comptable** : idem avec **Stock 24** (pas d'installation demandée).
    - **Licences** dans l'entité du service, nombre = nombre de postes, puis affectation.
    - **Racine** : **réduire** les licences d'origine pour ne **pas compter deux fois** les mêmes droits.

    **13-14. Techniciens**

    - Dans l'AD : créer les deux groupes dans l'OU des groupes GLPI.
    - Règles : groupe LDAP **GLPI_N1-Serv_Commercial** → Service Commercial, **Technician**, **non récursif** ; **GLPI_N1-Serv_Comptabilité** → Service Comptable, Technician, non récursif.
    - Synchroniser Ana et Thierry, importer les groupes, contrôler leurs habilitations.

    **15. VIP** : **GG_Direction** = Alexandre Martinez, Marie Dupont, **Maya Patel**. Onglet VIP du groupe : couleur `#FF0000`, icône `fa-crown`.

    **16. Arborescence** : l'arbre des **lieux** s'affiche à gauche, les objets s'ouvrent dans la console centrale.

    **17. Plus de satisfaction** : enquête active + 8 questions. Dans l'onglet **Assistance** de l'entité racine (hérité) : enquête **interne**, délai **0 jour** après clôture, taux **100 %** pour le test.

    **18-20. Les trois tickets**

    - n°1 et n°3 : e-mails depuis `jlambert@commercial.helptech.bzh` et `mpatel@direction.helptech.bzh` vers la boîte du support, puis **Récupérer maintenant**.
    - n°2 : `mgagnon` remplit le formulaire, visible grâce à la **récursivité des formulaires** ; le ticket est créé dans l'**entité par défaut du demandeur** (Service Comptable).

    **21. Premier tableau de visibilité** *(reconstitué d'après l'explication du corrigé)*

    | Visible par | Ticket n°1 (racine) | Ticket n°2 (Service Comptable) | Ticket n°3 (racine) |
    |---|---|---|---|
    | Ana Costa | X | - *(X seulement si habilitée sur Service Comptable)* | X |
    | Lars Muller | X | - | X |
    | Thierry Nguyen | X | X | X |

    - Les tickets **par e-mail** (n°1, n°3) sont créés dans l'**entité racine** par la règle par défaut du collecteur ; le n°2 dans **Service Comptable**.
    - **Lars Muller**, habilité sur la racine **sans récursivité**, ne voit pas le n°2.
    - Ana et Thierry gardent leur habilitation **racine** (groupe N1-Support) **en plus** de celle de leur service.
    - **Les techniciens n'ont donc pas accès à tous les tickets** : la visibilité dépend de l'**entité du ticket** et de la **récursivité** des habilitations.

    **Ana sur toutes les entités** : fiche d'Ana → **Habilitations** → **Ajouter** : entité **racine**, **Technician**, **Récursif = Oui**. Une habilitation **manuelle** est **statique** et survit aux synchronisations (une **règle dédiée** reste plus propre).

    **Ana responsable** : groupe **GLPI_N1-Support** → onglet **Utilisateurs** → cocher **Responsable**. Elle reçoit les notifications du responsable ; un profil **Supervisor** peut compléter ses droits.

    **VIP** : le ticket n°3 (Maya Patel) apparaît avec la **couronne rouge**. Sinon : vérifier que Maya est membre du groupe **dans GLPI** et que le groupe est déclaré **VIP**.

    **22-24. Les e-mails dans la bonne entité**

    - **Règles d'affectation d'un ticket ouvert via un courriel**, **avant** la règle par défaut (voir l'onglet Commandes).
    - Alternative plus générique : action **Entité basée sur l'utilisateur** (entité par défaut de l'expéditeur).
    - Résultat : commercial → Service Commercial, comptabilité → Service Comptable, direction → racine. **Ana** (racine récursive) voit **tout** ; **Lars** ne voit que la **racine** ; **Thierry** voit la **comptabilité** et la racine.

    **25. Satisfaction** : résoudre puis clore un ticket → onglet **Satisfaction** du ticket : l'enquête est créée, le demandeur reçoit l'invitation (notifications et envoi d'e-mails actifs, **action automatique** d'enquête exécutée).

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | **Entité** | cloisonne données et paramètres (calendrier, SLA, catalogue…) : gestion **multiclient** |
    | **Récursivité** (Sous-entités) | rend un objet de la racine **visible** dans les sous-entités |
    | **Transfert** | snapshot **avant** ; retirer licences, cartouches, connexions ; **un transfert par entité** |
    | Habilitation **dynamique** / **statique** | règle (rejouée à la synchro) / ajout manuel (conservé) |
    | Visibilité d'un ticket | **entité du ticket** + **récursivité** de l'habilitation du technicien |
    | Ticket par e-mail | arrive à la **racine** sauf règle « ticket ouvert via un courriel » |
    | Plugins | **VIP** (signaler un groupe), **Arborescence** (arbre des lieux), **Plus de satisfaction** (enquêtes) |
