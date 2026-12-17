---
tags:
  - glpi
  - ticket
  - base de connaissances
  - escalade
---

# TP 06 - Découverte de l'assistance

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 9 : Assistance avec GLPI](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-9-assistance-avec-glpi/index.md).*

*TP06 · durée estimée : 4 h · GLPI, en se connectant tour à tour avec chaque compte · suite du [TP 05](tp-05-gestion-de-parc-avancee-inventaire.md).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**. Les **comptages** de tickets dépendent du jeu de données : relève-les sur ta maquette.

=== "📋 Ce qui est demandé"

    **Le contexte :** après la gestion de parc, tu découvres l'**assistance** : création de tickets, **cycle de vie** d'un ticket, **base de connaissances**. Des tickets existent déjà.

    **Les comptes utilisés**

    | Compte | Rôle dans le TP |
    |---|---|
    | **Thierry Nguyen** | Support **N1** |
    | **Maxime Gagnon** | Demandeur (secrétaire comptable, interface **simplifiée**) |
    | **François Dubois** | Technicien **N2-Poste de travail** |
    | **Sophie Laurent** | Demandeuse (secrétaire commerciale) |
    | **Ana Costa** | Support **N1** |
    | **Manon Chevallier** | Technicienne **N2-Serveurs et Réseau** |
    | **Pierre Pichon** | **N3-Administrateurs** |
    | ton Super-Admin | Analyse et paramétrage |

    **Les 22 étapes, regroupées**

    | Étapes | Qui | Consigne |
    |---|---|---|
    | 1-2 | Thierry Nguyen | **Mes préférences > Personnalisation** : technicien présélectionné **Oui**, demandeur **Non**, bouton d'action **Divisé** ; créer un ticket pour vérifier |
    | 3 | Super-Admin | **Compter** les tickets (total, Nouveau, En attente, attribués, résolus, clos) ; tableau de bord **Central** : top 3 des **catégories** et des **demandeurs** ; conclure |
    | 4 | Super-Admin | Catégorie de **base de connaissances** « Outlook » dans « Bureautique » |
    | 5 | Super-Admin | **Catégorie ITIL** « Outlook », enfant de `Logiciels > Bureautique`, base de connaissances `Logiciels > Bureautique > Outlook` |
    | 6 | Super-Admin | Les **11 tickets sans catégorie** (messagerie) → catégorie **Outlook** en masse |
    | 7 | Maxime Gagnon | **Demande** : catégorie **Word**, urgence **Basse**, lieu Secrétariat Comptable, son ordinateur, « Informations sur les raccourcis Word » |
    | 8-9 | Thierry Nguyen | Attribuer au groupe **N1-Support**, réponse **publique** « Je prends en charge votre ticket » ; noter les **statuts** ; vérifier côté demandeur |
    | 10-11 | Thierry Nguyen | Réponse **privée** « Escalade du ticket vers le support N2 », remplacer **N1-Support** par **N2-Poste de travail** ; statut ? visible côté demandeur ? |
    | 12-14 | François Dubois | **Tâche** « À faire », **0h30** ; visible côté demandeur ? puis la cocher **faite** |
    | 15-16 | François Dubois | **Solution** tirée de la **base de connaissances** (article raccourcis Office) ; tâche et FAQ côté demandeur ? |
    | 17 | Maxime Gagnon | Statut avant / après **approbation** de la solution |
    | 18 | Sophie Laurent → Ana Costa | Demande « Sauvegarde de vidéos sur les serveurs » ; Ana se l'attribue, réponse **privée** + réponse **publique**, transfert à **N2-Serveurs et Reseau** |
    | 19 | Manon Chevallier | Réponse privée + publique, transfert à **N3-Administrateurs** |
    | 20 | Pierre Pichon | **Solution** « L'enregistrement de fichiers vidéo n'est pas autorisé… », **enregistrée dans la base de connaissances** (catégorie Serveurs, **pas** dans la FAQ, cible **Centre de services**) |
    | 21 | Sophie Laurent | Commentaire « Merci pour cette information. » + **approbation** |
    | 22 | François Dubois | Tickets **Outlook** : **lier** en « **Duplique** » du ticket **5**, solution commune, **clôturer** tous les tickets |

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Préférences | menu utilisateur (en haut à droite) → **Mes préférences** → **Personnalisation** |
    | Créer un ticket | **Assistance > Créer un ticket** (interface simplifiée : **Créer un ticket**) |
    | Voir **tous** les tickets | **Assistance > Tickets** → retirer le critère par défaut « Statut **est** Non résolu » |
    | Tableau de bord | **Accueil** → tableau de bord **Central** → « Top des catégories » / « Top des demandeurs » |
    | Catégorie de base de connaissances | **Configuration > Intitulés > Outils > Catégories de la base de connaissances** |
    | Catégorie ITIL | **Configuration > Intitulés > Assistance > Catégories ITIL** |
    | Modifier en masse | cocher → **Actions > Modifier** → champ → **Envoyer** |
    | Attribuer | ticket → bloc **Acteurs** → **Attribué à** → **+** (ou « M'associer ») / **croix** pour retirer |
    | Suivi public / privé | **Répondre** → **cadenas ouvert** = public, **cadenas fermé** = privé |
    | Tâche | bouton d'action → **Tâche** (statut, durée) ; cocher la case pour la passer à **Fait** |
    | Solution depuis la base | **Solution** → icône **loupe** → chercher → **Utiliser cet article** → **Ajouter** |
    | Solution vers la base | **Solution** → icône **disquette** cochée → formulaire d'article prérempli |
    | Lier des tickets | cocher → **Actions > Lier des tickets** → type **Duplique** → ticket cible |

    **Le cycle de vie d'un ticket**

    ```text
    Nouveau ──► En cours (attribué) ──► En cours (planifié) ──► En attente ──► Résolu ──► Clos
                  (acteur ajouté)        (tâche planifiée)                   (solution)  (approbation)
    ```

=== "✅ Corrigé expliqué"

    **1-2. Préférences de Thierry** : à la création d'un ticket, il est **déjà dans « Attribué à »** et pas dans « Demandeur ». « **Divisé** » sépare le bouton d'action en un bouton principal (**Réponse**) et un menu pour les autres actions (Tâche, Solution, Document, Validation).

    **3. Analyse des tickets**

    - **Assistance > Tickets** sans le critère par défaut : le total s'affiche en bas. Filtrer par statut pour chaque question (« attribués » = **En cours (attribué)**).
    - Les nombres dépendent du jeu de données + du ticket de l'étape 2 : **une vingtaine** de tickets (ID 1 à 25 avec des trous).
    - **Top des catégories** : en tête, les tickets **« sans »** catégorie, qui concernent la **messagerie**.
    - **Top des demandeurs** : **Sophie Laurent** en tête, puis **Cindy Martineau** *(à confirmer à l'écran)*.
    - **Conclusion** : beaucoup de tickets **non catégorisés** → aucune analyse fiable ni attribution automatique. Une **même thématique** et **quelques demandeurs** concentrent les tickets → signe d'un **problème** à traiter (**gestion des problèmes**) ou d'un besoin de **formation** / d'articles de **FAQ**.

    **4-5. Catégories** : base de connaissances « Outlook » enfant de « Bureautique » (sous « Logiciels » si c'est l'arborescence) ; catégorie ITIL « Outlook » reliée à cette catégorie de base de connaissances.

    **6. Catégorisation en masse** : le clic sur la barre « sans » ouvre la liste filtrée sur « Catégorie **n'existe pas** » → case d'en-tête → **Actions > Modifier > Catégorie = Outlook**. Outlook devient la **1ʳᵉ** catégorie.

    **7 à 17. Le ticket de Maxime Gagnon, étape par étape**

    | Étape | Action | Statut du ticket | Visible par Maxime ? |
    |---|---|---|---|
    | 7 | Maxime crée la demande | **Nouveau** | - |
    | 8 | Thierry ajoute le groupe N1-Support | **En cours (attribué)** | - |
    | 8-9 | Réponse **publique** (cadenas ouvert) | En cours (attribué) | **Oui** |
    | 10-11 | Réponse **privée** + N1 remplacé par **N2-Poste de travail** | **En cours (attribué)** (l'escalade change l'**attribution**, pas le statut) | **Non** (privée) |
    | 12-13 | François ajoute une **tâche** À faire 0h30 | En cours (attribué) ; **En cours (planifié)** si la tâche est **planifiée** | **Oui** si publique, **non** si privée (selon « Tâches privées par défaut ») |
    | 14 | Case cochée | tâche **Fait** | - |
    | 15 | **Solution** depuis l'article « raccourcis Office » | **Résolu** ; l'article est lié au ticket (onglet **Base de connaissances**) | - |
    | 16 | Maxime regarde | - | tâche **faite** ; l'article est dans la **FAQ** seulement s'il est « **Visible dans la FAQ** » et que sa **visibilité** l'inclut |
    | 17 | Maxime **approuve** | Résolu → **Clos** | - |

    !!! info "Escalade fonctionnelle"
        Passer le ticket de **N1** à **N2** puis **N3**, c'est une **escalade fonctionnelle** : on l'envoie vers une équipe **plus compétente**. L'escalade **hiérarchique**, elle, fait remonter le dossier vers la **hiérarchie** (responsable, direction).

    **18 à 21. Le ticket de Sophie Laurent (escalade N1 → N2 → N3)**

    1. **Ana Costa (N1)** : **Acteurs > Attribué à > M'associer** ; réponse **privée** (« prérogatives du N1 ») puis **publique** (« Transfert vers N2 Serveur ») ; remplace l'attribution par **N2-Serveurs et Reseau** (et se retire).
    2. **Manon Chevallier (N2)** : réponse privée + publique, attribution **N3-Administrateurs** à la place du N2.
    3. **Pierre Pichon (N3)** : **Solution** avec la **disquette cochée** → formulaire d'article prérempli : sujet « Enregistrement de fichiers vidéo sur les serveurs », catégorie **Serveurs**, « Visible dans la FAQ » **décoché** → **Ajouter**. Puis onglet **Cibles** de l'article → groupe **Centre de services**. Ticket **Résolu**.
    4. **Sophie Laurent** : commentaire dans la zone d'approbation → **Approuver** → **Clos**.

    > Sophie ne voit que les messages **publics** : elle suit le transfert sans voir les échanges internes.

    **22. Traitement en masse (François Dubois)**

    1. **Assistance > Tickets**, critère « Catégorie **est** Outlook », tri par **ID**.
    2. Sélectionner **tous sauf le ticket 5** (un ticket ne peut pas être lié à **lui-même**) → **Actions > Lier des tickets** → **Duplique** → ticket **5**.
    3. Ouvrir le ticket 5, replier « Ticket » et « Acteurs » : le bloc **Tickets liés** liste les doublons.
    4. **Solution** (disquette **non** cochée) : le ticket 5 **et tous ses doublons** passent en **Résolu** (la solution est **propagée**).
    5. Clôture : approbation par les demandeurs, ou **Actions > Modifier > Statut = Clos** sur les tickets résolus.

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | **Catégorie** | indispensable pour **analyser** et **attribuer automatiquement** |
    | Catégorie ITIL ↔ base de connaissances | relier les deux pour proposer les **bons articles** |
    | Suivi **public** / **privé** | cadenas ouvert = vu par le demandeur ; fermé = **interne** |
    | **Attribuer** | Nouveau → **En cours (attribué)** |
    | Tâche **planifiée** | → **En cours (planifié)** |
    | **Solution** | → **Résolu** ; **approbation** du demandeur → **Clos** |
    | Escalade **fonctionnelle** | N1 → N2 → N3 : change l'**attribution**, pas le statut |
    | Disquette dans la solution | crée un **article** de base de connaissances (FAQ ou non, cibles) |
    | Tickets **liés « Duplique »** | une solution sur le ticket principal **résout** tous les doublons |
