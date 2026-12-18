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

    **Complété par un corrigé de séance** (décembre 2026) : comptages relevés, modes opératoires des tickets 27 et 28, les 7 pièges et une fiche de révision (fin de l'onglet « ✅ Corrigé expliqué »).

=== "📋 Ce qui est demandé"

    **Le contexte :** après la gestion de parc, tu découvres l'**assistance** : création de tickets, **cycle de vie** d'un ticket, **base de connaissances**. Des tickets existent déjà.

    **Objectifs (énoncé officiel)** : découvrir la **création** de tickets, connaître le **cycle de vie** d'un ticket, découvrir et utiliser la **base de connaissances**.

    **Prérequis**

    - Avoir terminé les TP précédents (**TP01 à TP05**).
    - Le **jeu de données Helptech** : tickets déjà créés et article de la base de connaissances sur les **raccourcis Office** (il sert à l'étape 15).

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

    **Les deux tickets à créer : champs exacts de l'énoncé**

    | Champ | Étape 7 (Maxime Gagnon) | Étape 18 (Sophie Laurent) |
    |---|---|---|
    | Type | Demande | Demande |
    | Catégorie | Word | Serveurs de fichiers |
    | Urgence | Basse | Basse |
    | Lieu | Secrétariat Comptable | Secrétaire Commercial |
    | Mes éléments | son ordinateur | son ordinateur |
    | Titre | Informations sur les raccourcis Word | Sauvegarde de vidéos sur les serveurs |
    | Description | « Je galère sous Word, pouvez-vous me donner la liste des raccourcis Word pour survivre ? » | « Je souhaite enregistrer des vidéos de formation sur les serveurs de fichiers » |

    **Les messages à saisir (textes exacts)**

    | Étape | Compte | Type | Message |
    |---|---|---|---|
    | 8 | Thierry Nguyen | suivi **public** | « Je prends en charge votre ticket » |
    | 10 | Thierry Nguyen | suivi **privé** | « Escalade du ticket vers le support N2 » |
    | 12 | François Dubois | **tâche** À faire, 0h30 | « Recherche d'informations sur les raccourcis Word sur internet » |
    | 18 | Ana Costa | suivi **privé** | « Les prérogatives du support N1 ne permettent pas d'apporter une réponse » |
    | 18 | Ana Costa | suivi **public** | « Transfert vers l'équipe de support N2 Serveur. » |
    | 19 | Manon Chevallier | suivi **privé** | « Les prérogatives du support N2 ne permettent pas d'apporter une réponse. » |
    | 19 | Manon Chevallier | suivi **public** | « Transfert vers l'équipe de support N3-Administrateurs. » |
    | 20 | Pierre Pichon | **solution** | « L'enregistrement de fichiers vidéo n'est pas autorisé sur les serveurs de l'entreprise. » (article : sujet « Enregistrement de fichiers vidéo sur les serveurs ») |
    | 21 | Sophie Laurent | commentaire | « Merci pour cette information. » |
    | 22 | François Dubois | **solution** commune (ticket 5, **pas** dans la base de connaissances) | « Les serveurs de messagerie subissaient une mise à jour qui a demandé un redémarrage. Les serveurs sont de nouveau fonctionnels. » |

    **Étape 22 en détail (énoncé)** : trier les tickets Outlook par **ID** → tout sélectionner → **Actions > Lier des tickets** → **Duplique** : ticket ID **5** → **Envoyer**. Éditer le ticket **5**, replier les blocs « Ticket » puis « Acteurs » : la liste apparaît dans **Tickets liés**. Ajouter la solution, puis **clôturer tous les tickets**.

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

    ---

    **📝 Compléments du corrigé de séance**

    **Étape 3, les valeurs relevées sur la maquette** *(avec le ticket test n° 26 « Écran qui ne s'allume plus » de l'étape 2)*

    | Question | Réponse |
    |---|---|
    | Nombre total de tickets | **26** (« De 1 à 26 sur 26 lignes », **sans** le filtre par défaut) |
    | Nouveau / En attente | **0** / **0** |
    | Attribués (En cours (Attribué)) | **23**, dont le ticket 26 |
    | Résolus | **2** (n° 4 et n° 17) |
    | Clos | **1** (n° 3) |
    | Top 3 des catégories | « **sans** » catégorie (**12**) ; Matériels > Imprimantes (**5**) ; Serveurs > Serveur DHCP (**3**) |
    | Top 3 des demandeurs | **Sophie Laurent** (6) ; **Cindy Martineau** (4) ; **Alexandre Martin** (3) |

    Avec le filtre par défaut « Statut **est** Non résolu », la liste n'affiche que **23** tickets : les résolus et le clos sont **cachés**.

    **Étapes 4-5** : catégorie de base de connaissances **Logiciels > Bureautique > Outlook** ; catégorie ITIL **Outlook** (ID 24 sur la maquette), enfant de Logiciels > Bureautique, visible dans l'interface simplifiée, pour un incident et pour une demande. Une catégorie **ITIL** classe les **tickets**, une catégorie de **base de connaissances** classe les **articles** : grâce au lien, un ticket Outlook propose d'abord les articles Outlook.

    **Étape 7, le ticket 27 de Maxime Gagnon** : interface simplifiée (Accueil, Catalogue de services, Tickets, Réservations, FAQ) ; Type **Demande**, Urgence **Basse**, catégorie Logiciels > Bureautique > Word, matériel **Optiplex 3090-Sec_Comp**, lieu Service Comptabilité > Secrétariat Comptable.

    **Étape 15** : l'article utilisé s'intitule **« Liste des raccourcis Excel, Word, Office365 »** (bouton **Utiliser cet article**). À l'étape 16, Maxime le voit dans sa **FAQ** : il y est publié et visible pour lui.

    **Étape 17** : « Refuser » aurait **rouvert** le ticket ; « Approuver » le passe en **Clos** avec une date de fermeture.

    **Étape 18** : le ticket 28 de Sophie Laurent est une **Demande**, catégorie **Serveurs > Serveurs de fichiers**, urgence Basse, lieu Service Commercial > Secrétariat Commercial.

    **Étape 20, si l'article n'a pas été créé** : le formulaire prérempli n'a pas été **validé jusqu'au bout**. Rattrapage : **Outils > Base de connaissances > + Ajouter**, catégorie Serveurs, FAQ **Non**, sujet et contenu, cible **Groupe Centre de services**, puis lier l'article au ticket 28 depuis l'onglet **Éléments** de l'article. Contrôle : rechercher « vidéo » dans la base de connaissances.

    **Étape 22, le nom réel de l'action** : dans cette version de GLPI, « Lier des tickets » s'appelle **« Associer objet ITIL »** (type Ticket, ticket **5**, lien **Duplique**). Le message **« Objet ITIL inconnu »** vient du ticket 5 lié à **lui-même** : sans conséquence (on peut décocher le 5 avant). Résultat : **10 tickets** Outlook, le ticket 5 affiche **9 lignes « Dupliqué par »** dans le bloc **Liaisons**. Solution commune : « Les serveurs de messagerie subissaient une mise à jour qui a demandé un redémarrage. Les serveurs sont de nouveau fonctionnels. » Puis **Actions > Modifier > Caractéristiques - Statut > Clos** sur les 10 tickets.

    **Les 7 pièges de ce TP**

    | Piège | Ce qu'il faut retenir |
    |---|---|
    | Filtre par défaut | la liste cache les **résolus et clos** (« Non résolu ») : retirer le critère **avant de compter** |
    | Action massive | elle s'applique à **tout ce qui est coché** : le ticket test 26 s'est retrouvé en Outlook (12 au lieu de 11). Relire la liste avant **Envoyer**, puis remettre le 26 en **Matériels > Moniteurs** |
    | Profil actif | un même compte peut avoir **plusieurs profils** (François Dubois, Ana Costa) : vérifier le profil en haut à droite. En Self-Service, pas de bouton **Tâche** → **menu utilisateur > Profils** → Technician / Hotliner |
    | Public / privé | interrupteur **œil barré** = privé (bordure en **pointillés**) : le demandeur ne voit **jamais** un suivi privé |
    | Article non validé | cocher « Enregistrer dans la base de connaissances » ne suffit pas : il faut **valider le formulaire** qui s'ouvre |
    | Article sans cible | il est **« non publié »** : seuls son auteur et les admins le voient (bouton **Articles non publiés**) |
    | Nom de l'action | « Lier des tickets » = **« Associer objet ITIL »** ; ne pas lier le ticket 5 à lui-même |

    **Fiche de révision : effet de chaque action sur le statut**

    | Action | Effet sur le statut |
    |---|---|
    | Créer le ticket | **Nouveau** |
    | Attribuer à un technicien ou un groupe | **En cours (Attribué)** |
    | Ajouter une tâche **avec une date planifiée** | **En cours (Planifié)** |
    | Répondre (public ou privé), escalader, tâche **sans date** | **aucun changement** |
    | Ajouter une solution | **Résolu** (+ date de résolution) |
    | Le demandeur **approuve** | **Clos** (+ date de fermeture) |
    | Le demandeur **refuse** | ticket **rouvert** (En cours) |
    | Solution sur un ticket « dupliqué par » d'autres | les doublons passent **Résolu** aussi |

    **Qui fait quoi**

    | Profil | Dans le TP | Peut |
    |---|---|---|
    | Self-Service | Maxime Gagnon, Sophie Laurent | créer, suivre, approuver ses tickets ; lire la FAQ (interface simplifiée) |
    | Hotliner (N1) | Thierry Nguyen, Ana Costa | prendre en charge, répondre, attribuer, escalader |
    | Technician (N2) | François Dubois, Manon Chevallier | en plus : **tâches**, **solutions**, actions massives |
    | Admin / Super-Admin (N3) | Pierre Pichon, ton compte | tout, dont la **configuration** (intitulés, catégories) |

    **Les mots à savoir définir à l'oral**

    | Terme | Définition |
    |---|---|
    | Incident | interruption ou dégradation d'un service (« Outlook ne reçoit plus les mails ») |
    | Demande | requête standard, **sans panne** (« la liste des raccourcis Word ») |
    | Problème | **cause inconnue** d'un ou plusieurs incidents : 10 tickets Outlook identiques = un problème à traiter |
    | Escalade fonctionnelle / hiérarchique | vers un niveau **plus compétent** / vers un **responsable** pour une décision (délai, budget, priorité) |
    | Base de connaissances / FAQ | articles de solutions réutilisables ; la FAQ = articles publiés pour les utilisateurs (« Placer dans la FAQ » = Oui) |
    | Cible d'un article | **qui peut le lire** (utilisateur, groupe, profil, entité) ; sans cible : non publié |
    | Doublon (Duplique) | même incident déclaré plusieurs fois : on lie, on résout **une seule fois** |

    **Auto-test**

    | Question | Réponse |
    |---|---|
    | Une réponse publique change-t-elle le statut ? | **Non** |
    | Statut après une escalade N1 → N2 ? | **En cours (Attribué)**, inchangé |
    | Comment reconnaître un suivi privé ? | **bordure pointillée** + **œil barré** |
    | Pourquoi créer une catégorie Outlook ? | pour **analyser**, **attribuer** et proposer les **bons articles** |
    | Qui fait passer un ticket de Résolu à Clos ? | le **demandeur** en approuvant (ou un technicien par action massive) |
    | Que se passe-t-il quand on résout le ticket 5 ? | ses **9 doublons** passent Résolu automatiquement |
    | Un article est invisible pour les autres : pourquoi ? | il n'a **pas de cible** (non publié) ou n'est pas dans la FAQ |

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
    | Filtre par défaut de la liste des tickets | « Statut **est** Non résolu » : il **cache** les résolus et les clos |
    | Article **sans cible** | **non publié** : invisible pour les autres utilisateurs |
    | « Lier des tickets » en GLPI 10 | l'action s'appelle **« Associer objet ITIL »** |
