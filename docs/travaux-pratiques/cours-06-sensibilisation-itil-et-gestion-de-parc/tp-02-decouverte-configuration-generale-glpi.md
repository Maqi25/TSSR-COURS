---
tags:
  - glpi
  - configuration
---

# TP 02 - Découverte et configuration générale de GLPI

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 10 : Présentation de l'environnement - Installation de GLPI](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-10-presentation-de-l-environnement-installation-de-glpi/index.md).*

*TP02 · durée estimée : 2 h · navigateur sur CLIENT1, GLPI 10.0.x · suite du [TP 01](tp-01-deploiement-infrastructure.md).*

!!! warning "Corrigé en partie reconstitué"
    Les valeurs chiffrées viennent du corrigé officiel sur la maquette fournie. Les réponses marquées **(complété)** étaient vides dans le corrigé d'origine : elles sont **à valider par un formateur**.

    **Complété par un compte rendu de séance corrigé** (décembre 2026) : résultat de l'import des tickets, commandes expliquées, corrigé en version courte et questions d'examen (fin de l'onglet « ✅ Corrigé expliqué »).

=== "📋 Ce qui est demandé"

    **Le contexte :** le précédent stagiaire a installé GLPI, créé la majorité du matériel, saisi **seulement le personnel informatique** et lui a attribué son matériel. Tu découvres la **configuration générale** avant d'aller plus loin.

    **Objectifs :** paramétrage général, menu **Configuration > Générale**, **Marketplace**.

    **Prérequis (énoncé officiel) :** avoir réalisé le **TP01** et disposer d'un **compte sur le site GLPI Network** (compte campus), indispensable à l'étape 12.

    **Les 12 étapes**

    | # | Consigne |
    |---|---|
    | 1 | Se connecter avec le Super-Admin **glpi** / `Pa$$w0rd` |
    | 2 | **Recherches dans le Parc** (voir le détail ci-dessous) |
    | 3 | Profil **Technician** : onglet **Outils** → **Lecture** sur « Recherches publiques sauvegardées » |
    | 4 | Même chose pour le profil **Hotliner** |
    | 5 | **Affichage** : vue par défaut des ordinateurs + vue personnelle de glpi ; tester avec **emilie** |
    | 6 | **Configuration générale** : texte de la page de connexion, 30 résultats, « Éléments visualisés » et « Recherche globale » à **Non**, « Se souvenir de moi » 2 jours |
    | 7 | Vérifier ces modifications |
    | 8 | **Importer les tickets** depuis SRV-GLPI (`./glpi_menu.sh` → touche <kbd>T</kbd>) |
    | 9 | Observer la liste des **tickets** |
    | 10 | **Valeurs par défaut** (format de date, nom complet, palette, fuseau Paris, assistance, seuils) |
    | 11 | Vérifier, puis personnaliser les **préférences d'Emilie** |
    | 12 | **Lier GLPI au Marketplace** avec une clé GLPI Network |

    **Détail de l'étape 2 : les recherches**

    - Nombre d'ordinateurs affichés dans **Parc > Ordinateurs**.
    - Ordinateurs **en stock** → enregistrer pour **tous les utilisateurs**.
    - Ordinateurs **de bureau** en stock, puis **portables** en stock → enregistrer pour **glpi uniquement**.
    - Effacer la recherche ; imprimantes du service **DSI**, puis les **LaserJet Pro 4002** de la DSI.
    - Ouvrir l'**Optiplex 3090** (`UC-2407-0001`) : afficher la liste des **statuts**, des **types** et des **fabricants** (combien ?).
    - Ouvrir le portable **XPS-15** (`Portable-2407-0001`) : créer le statut **« réservable »**, l'affecter, puis **autoriser la réservation** (onglet **Réservation**).

    **Détail de l'étape 5 : l'affichage**

    - Vue **par défaut** des ordinateurs : Nom, Numéro d'inventaire, Utilisateur, Statut, Lieu, Type.
    - Vue **personnelle de glpi** : Nom, Numéro d'inventaire, Lieu, Numéro de pièce.
    - Connecté en **emilie** (profil Technician) : quelle vue s'affiche ? quelles recherches enregistrées sont visibles ?
    - Toujours en **emilie** : rechercher les ordinateurs **de bureau en stock** et enregistrer cette recherche **pour Emilie uniquement**.

    **Détail des étapes 6, 7, 9 et 12 (énoncé)**

    - **Étape 6** : le texte de la page d'authentification est en **titre de niveau 2, centré** : « Bienvenue sur l'instance GLPI de la société HELPTECH » et « Société bretonne d'informatique ».
    - **Étape 7** : se déconnecter et vérifier le message ; puis, en glpi : combien d'ordinateurs **peuvent être réservés** ? peut-on encore chercher via « **Éléments visualisés** » ? le champ de **recherche globale** est-il encore à côté du nom de l'utilisateur ?
    - **Étape 8** : la connexion SSH se fait **depuis la machine AD** avec le compte `user` (`Pa$$w0rd`) ; passer root, vérifier qu'on est dans `/root`, lancer le menu, touche <kbd>T</kbd>, se déconnecter.
    - **Étape 9** : dans **Assistance > Tickets**, que remarques-tu dans la colonne « **Date d'ouverture** » ? dans la colonne « **Demandeur** » ? Ticket **n° 7**, onglet **Ticket** : que permet le **menu déroulant du bouton « Réponse »** ?
    - **Étape 11** : le format des dates a-t-il changé ? Le menu déroulant du ticket n° 7 est-il toujours là, avec quels éléments ? Pour Emilie, la couleur **OK reste verte** (inchangée).
    - **Étape 12** : sur `https://services.glpi-network.com`, s'enregistrer et se connecter avec le **compte campus** → menu **Enregistrement** → **Copier la clef** ; dans GLPI (glpi) : **Configuration > Générale** → onglet **GLPI Network** → coller dans « **Clé d'enregistrement** » → Sauvegarder.

    **Détail de l'étape 10 : valeurs par défaut**

    | Bloc | Réglage |
    |---|---|
    | Personnalisation | Dates au **format français**, nom complet **« Prénom, Nom »**, palette au choix, mise en page **horizontale**, fuseau **Paris** |
    | Assistance | Suivis privés **Non**, tâches privées **Non**, me présélectionner comme technicien **Non** / comme demandeur **Non**, bouton d'action **« Divisé »** |
    | Progression : date d'échéance | Avertissement **25**, Critique **10** |

    **Préférences d'Emilie (étape 11)** : autre palette, mise en page **verticale**, suivis et tâches privés **Oui**, se présélectionner comme technicien **Oui**, couleurs Avertissement **rouge** / Critique **noir**, seuils **30** / **15**.

=== "⌨️ Les commandes"

    **Importer les tickets (étape 8)** : depuis l'AD, en SSH vers SRV-GLPI avec le compte `user`.

    ```bash
    user@srv-glpi:~$ su -
    root@srv-glpi:~# pwd
    /root
    root@srv-glpi:~# ./glpi_menu.sh     # puis touche T
    ```

    Le corrigé source cite à la place `python3 insert_csv.py` : utilise ce qui est présent dans `/root` sur ta maquette.

    **Les commandes expliquées** *(depuis un terminal PowerShell de la machine AD)*

    | Commande | Ce qu'elle fait |
    |---|---|
    | `ssh user@glpi.helptech.bzh` | ouvre une session **SSH chiffrée** sur SRV-GLPI avec le compte distant `user` ; le nom se résout en **192.168.10.16** |
    | `su -` | devient **root** avec une **session de connexion** : le tiret charge l'environnement de root et place dans `/root` |
    | `pwd` | affiche le répertoire courant : vérifier **`/root`** avant de lancer le script |
    | `./glpi_menu.sh` | exécute le script **du répertoire courant** (`./` = « dans ce dossier ») ; il doit être exécutable. Le choix **T** importe les tickets CSV (via `insert_csv.py`) |

    !!! tip "Bon réflexe"
        Limiter les commandes root au nécessaire, **vérifier le répertoire** et **lire l'option du menu** avant de lancer une opération qui modifie la base.

    **Texte de la page de connexion (étape 6)**, à saisir dans le **code source HTML** de l'éditeur :

    ```html
    <h2 style="text-align: center;">Bienvenue sur l'instance GLPI de la société HELPTECH<br />
    Société bretonne d'informatique.</h2>
    ```

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Liste des ordinateurs | **Parc > Ordinateurs** |
    | Enregistrer une recherche | icône **étoile** à côté des critères → nom, visibilité **Public** / **Privé** |
    | Réinitialiser une recherche | icône **cercle pointé** |
    | Créer un intitulé depuis une fiche | bouton **+** à côté de la liste déroulante |
    | Autoriser la réservation | fiche du matériel → onglet **Réservation** → **Autoriser les réservations** |
    | Droits d'un profil | **Administration > Profils** → profil → onglet **Outils** |
    | Colonnes affichées | icône **clé** de la liste → vue **globale** ou **personnelle** |
    | Configuration générale | **Configuration > Générale** → onglets Configuration générale, Valeurs par défaut, Système, GLPI Network |
    | Préférences personnelles | menu utilisateur → **Mes préférences** |
    | Clé GLPI Network | `https://services.glpi-network.com` → **Enregistrement** → **Copier la clef** |

=== "✅ Corrigé expliqué"

    **Étape 2 : recherches dans le Parc** *(valeurs de la maquette du support)*

    | Recherche | Critère(s) | Résultat | Enregistrement |
    |---|---|---|---|
    | Tous les ordinateurs | aucun | **20 affichés sur 37** (20 = résultats par page par défaut) | - |
    | En stock | Statut **est** « En stock » | **7** | « Ordinateurs en stock », **Public**, entité racine, sous-entités Oui |
    | Fixes en stock | + Type **est** « Ordinateur de bureau » | **5** | « Ordinateurs fixes en stock », **Privé** |
    | Portables en stock | + Type « Portable » | **2** | « Ordinateurs portables en stock », **Privé** |
    | Imprimantes de la DSI | service « DSI » (groupe ou lieu selon la saisie) | **4** | - |
    | LaserJet Pro 4002 de la DSI | + Modèle **contient** « LaserJet Pro 4002 » | **2** | - |

    - **Statuts, types, fabricants (complété)** : la **loupe** à côté de chaque liste déroulante ouvre la liste des valeurs. Ces listes sont des **intitulés** gérés dans **Configuration > Intitulés**. On retrouve au minimum les types « Ordinateur de bureau » et « Portable ». Le nombre de fabricants est à relever sur la maquette.
    - **Statut « réservable »** : sur le XPS-15, bouton **+** du champ Statut. Visibilité **Oui** pour les ordinateurs, **Non** pour les autres types. L'affecter, sauvegarder.
    - **Réservation** : onglet **Réservation** → **Autoriser les réservations** ; le portable apparaît dans **Outils > Réservations**.

    **Étapes 3-4 : profils** → **Administration > Profils** → Technician (puis Hotliner) → onglet **Outils** → ligne « Recherches publiques sauvegardées » → **Lecture** → Sauvegarder.

    **Étape 5 : affichage**

    - Vue **globale** (icône clé) : Nom, N° d'inventaire, Utilisateur, Statut, Lieu, Type.
    - Vue **personnelle** de glpi : N° d'inventaire, Lieu, N° de pièce (le **Nom** est toujours affiché, il n'est pas configurable).
    - Connectée en **Emilie** → vue **par défaut** : la vue personnelle de glpi ne concerne **que lui**.
    - Recherches visibles par Emilie : « Ordinateurs en stock » **OUI** (publique + droit de lecture ajouté à l'étape 3) ; fixes et portables **NON** (privées de glpi).
    - Emilie trouve **5** ordinateurs fixes en stock et enregistre sa recherche en **Privé**.

    **Étape 6 : configuration générale**

    - Texte HTML de connexion (voir l'onglet Commandes).
    - Résultats affichés : **30** (le corrigé source indique 50, l'énoncé 30 : on retient **l'énoncé**).
    - « Éléments visualisés » **Non**, « Recherche globale » **Non**, « Se souvenir de moi » **2 jours**.

    **Étape 7 : vérification**

    | Question | Réponse |
    |---|---|
    | Le message est-il sur la page de connexion ? | **Oui** |
    | Ordinateurs réservables ? | **1** (le XPS-15), visible dans **Outils > Réservations** ou par Statut **est** « réservable » |
    | Peut-on encore chercher sur « Éléments visualisés » ? | **Non**, le critère n'est plus proposé |
    | Le champ de recherche globale est-il encore à côté du nom d'utilisateur ? | **Non**, il a disparu |

    **Étape 9 : la liste des tickets**

    - **Date d'ouverture** : c'est la date de l'**import**, au **format américain**.
    - **Demandeur** : **vide** (les demandeurs seront affectés au **TP03**, une fois les utilisateurs importés).
    - **Bouton « Réponse » du ticket 7 (complété)** : le bouton principal ajoute un **suivi** ; la flèche propose les autres éléments de la chronologie : **tâche**, **solution**, **document**, **demande de validation**.

    **Étape 11 : vérification des valeurs par défaut**

    | Question | Réponse |
    |---|---|
    | Le format des dates a-t-il changé ? | **Oui** (JJ-MM-AAAA) |
    | Le menu déroulant du ticket 7 est-il toujours là ? | **Non** |
    | Quels éléments à la place ? *(complété)* | Avec l'agencement **« Divisé »**, un bouton par action : **Répondre** (suivi), **Tâche**, **Solution**, **Document**, **Validation** |

    Les **préférences d'Emilie** ne concernent qu'elle et **priment** sur les valeurs par défaut : compare avec le compte glpi (mise en page horizontale, palette par défaut).

    **Étape 12 : Marketplace** → clé collée dans **Configuration > Générale > GLPI Network** → le statut d'enregistrement s'affiche et **Configuration > Plugins** donne accès au Marketplace. Si le site impose un **proxy**, il doit avoir été renseigné avant (onglet **Système**, TP01).

    ---

    **📝 Compléments du compte rendu de séance corrigé**

    - **Étape 8, résultat de l'import** : **25 tickets** importés, soit **21 nouveaux**, **1 attribué**, **2 résolus** et **1 clos**. Les captures montrent `ssh user@glpi.helptech.bzh`, le menu GLPI, puis le choix **T**.
    - **Étapes 2.2 à 2.4, paramètres d'enregistrement** : entité **racine**, sous-entités **Oui**, compteur **Auto**. « Ordinateurs en stock » est **publique**, les deux autres sont **privées**.
    - **Étape 2.11, statut « réservable »** : visible pour les **ordinateurs** seulement. On retrouve le portable par **Outils > Réservations** ou par le critère Statut **est** « réservable ».
    - **Étapes 2.7 à 2.10** : le corrigé ne donne **ni la liste complète ni le nombre** des fabricants. Ils sont propres à la maquette : relève-les sur ton instance, sans les deviner.
    - **Étape 12** : remplacer l'**ancienne clé** par celle de **ton** compte GLPI Network. GLPI affiche **« La clé d'enregistrement est valide »** et une souscription **« Enregistré »**. Ne **jamais** recopier la clé dans un compte rendu.

    **Le corrigé en version courte**

    | Étapes | Réponse / résultat clé |
    |---|---|
    | 2.1 à 2.4 | **37** ordinateurs ; **7** en stock ; **5** fixes ; **2** portables. Recherche « stock » **publique**, recherches fixes / portables **privées** à glpi |
    | 2.5 et 2.6 | **4** imprimantes de la DSI, dont **2** LaserJet Pro 4002 |
    | 2.7 à 2.12 | examiner les intitulés de la maquette ; XPS-15 = statut **réservable**, réservation autorisée → **1** matériel réservable |
    | 3 et 4 | Technician et Hotliner : **Lecture** des recherches publiques sauvegardées |
    | 5 | Emilie : vue **globale** ; voit la recherche publique, **pas** les recherches privées de glpi ; sa recherche « fixes » renvoie **5** |
    | 6 et 7 | **30** résultats ; « Éléments visualisés » et recherche globale **désactivés** ; « Se souvenir de moi » **2 jours** ; message d'accueil visible |
    | 8 et 9 | **25** tickets importés ; date d'ouverture = date de l'import ; demandeur **vide** ; actions : suivi, tâche, solution, document, validation |
    | 10 et 11 | valeurs par défaut de l'énoncé ; dates au **format français** ; boutons d'action **séparés** ; préférences d'Emilie personnalisées |
    | 12 | clé **valide**, souscription **enregistrée**, Marketplace **accessible** |

    **Questions d'examen (oral TSSR)**

    | Question | Réponse |
    |---|---|
    | Différence entre `su` et `su -` ? | `su` change d'utilisateur mais peut **garder l'environnement courant** ; `su -` ouvre une **session de connexion** et charge l'environnement de l'utilisateur cible |
    | À quoi sert `./` ? | à exécuter un fichier **du répertoire courant**, sans le chercher dans les répertoires du **PATH** |
    | Recherche publique ou privée ? | publique : accessible aux autres **si leur profil le permet** ; privée : réservée à son **propriétaire** |
    | Pourquoi Emilie ne voit-elle pas les recherches « fixes » et « portables » ? | elles sont **privées** à glpi : le droit de lecture des recherches **publiques** ne donne pas accès aux recherches privées d'un autre compte |
    | Pourquoi le demandeur des tickets importés est-il vide ? | les utilisateurs correspondants ne sont **pas encore importés** (ce sera fait au TP03) |
    | Effet de « Éléments visualisés » = Non ? | ce **critère de recherche** n'est plus proposé |
    | Que fait l'agencement « Divisé » ? | il présente **séparément** les actions suivi, tâche, solution, document et validation, au lieu d'un **menu déroulant unique** |
    | Valeurs par défaut ou préférences personnelles : qui gagne ? | les **préférences de l'utilisateur** priment sur les valeurs par défaut globales |
    | Que vérifier après l'enregistrement d'une clé GLPI Network ? | le message de **validité**, l'état **Enregistré** de la souscription et l'accès au **Marketplace** ; ne pas diffuser la clé |

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | Recherche **publique** | visible par les profils qui ont le droit **Lecture** sur « Recherches publiques sauvegardées » |
    | Recherche **privée** | visible par son **seul créateur** |
    | Vue **globale** / **personnelle** | la vue personnelle ne concerne **que** l'utilisateur qui l'a créée |
    | **Intitulés** | statuts, types, fabricants, modèles… : **Configuration > Intitulés** (ou **+** depuis une fiche) |
    | **Valeurs par défaut** vs **Mes préférences** | les préférences personnelles **priment** sur les valeurs par défaut |
    | Marketplace | clé **GLPI Network** + **proxy** si nécessaire |
    | `su` ou `su -` | `su -` charge l'**environnement** de root et place dans `/root` |
    | Import des tickets du TP | **25** tickets (21 nouveaux, 1 attribué, 2 résolus, 1 clos), demandeurs **vides** jusqu'au TP03 |
