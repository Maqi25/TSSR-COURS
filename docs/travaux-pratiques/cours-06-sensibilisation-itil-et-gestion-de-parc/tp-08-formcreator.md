---
tags:
  - glpi
  - formcreator
  - catalogue de services
---

# TP 08 - Découverte du plugin Formcreator

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 13 : Assistance - Traitement automatisé des tickets](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-13-assistance-traitement-automatise-des-tickets/index.md).*

*TP08 · durée estimée : 3 h · GLPI 10 + plugin Formcreator · suite du [TP 07](tp-07-parametrage-avance-assistance.md) (catégories ITIL, gabarits, règles métier).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**. L'énoncé source contenait des incohérences dans les conditions du formulaire « Incident Imprimante », corrigées par les auteurs du support.

!!! info "Formcreator et GLPI 11"
    Avec **GLPI 11**, les **formulaires sont natifs** et remplacent Formcreator : ce TP serait à **réécrire** avec les formulaires intégrés. La logique (questions, conditions, ticket cible) reste la même.

=== "📋 Ce qui est demandé"

    **Le contexte :** améliorer la **qualité des informations** remontées par les utilisateurs grâce à des **formulaires** qui leur **posent des questions**, puis mettre en place un **catalogue de services**.

    **Objectifs (énoncé officiel) :** découvrir l'utilisation du plugin **Formcreator**, **créer des formulaires**, mettre en place un **catalogue de services**.

    **Prérequis :** avoir terminé les TP précédents, notamment les **catégories ITIL**, les gabarits **Gab_Tick_Demande** et **Gab_Tick_Incident** et les **règles métier** des tickets (TP07).

    **Les 6 étapes**

    | # | Consigne |
    |---|---|
    | 1 | **Activer** le plugin Formcreator |
    | 2 | Formulaire **« Changement de patronyme »** (demande) |
    | 3 | Formulaire **« Incident Imprimante »** (incident, avec un **arbre de conditions**) |
    | 4 | 4 autres formulaires : incidents **logiciels**, incidents **ordinateurs**, demandes de **matériels**, demandes de **logiciels** |
    | 5 | **Catalogue de services** : options de l'entité racine, onglet **Formulaires** |
    | 6 | **Tester** : création de tickets, application des **règles métier**, résolution « professionnelle » |

    **Étape 2 : « Changement de patronyme »**

    | Réglage | Valeur |
    |---|---|
    | Catégorie de formulaire (à créer) | **Etat Civil**, enfant de **Demandes**, base de connaissances `Demandes > Personnels` |
    | Icône / Langage / Description | « user » / Français / Demande de changement de patronyme |
    | Actif / Accès direct depuis l'accueil / Visible | Oui / Oui / Oui |
    | Formulaire par défaut dans le catalogue | **Non** |
    | En-tête | « Bonjour, Afin de permettre à la DSI de traiter au mieux votre demande, merci de renseigner les informations contenues dans ce formulaire. Le centre de services » |

    | Question (section « Demande de modification de l'état civil ») | Type | Obligatoire | Particularité |
    |---|---|---|---|
    | Identification du demandeur | **Acteur** | Oui | « Sélectionner votre nom dans la liste ci-dessous : » |
    | Origine de la demande | **Boutons radio** | Oui | valeurs **Mariage**, **Divorce**, **Autre** |
    | Autre origine | **Texte** | Oui | min 1, max 100 ; **masqué par défaut, sauf si** Origine = **Autre** |
    | Date du changement | **Date** | Oui | date effective |
    | Document justificatif | **Fichier** | **Non** | copie d'un justificatif |

    Puis une section **« Merci de votre collaboration pour avoir utilisé ce formulaire »**.

    **Cible** : « Demande de changement d'état civil », **Ticket cible** → entité **par défaut du demandeur**, gabarit **Gab_Tick_Demande**, SLA **depuis le gabarit ou aucun**, type **spécifique : Demande**, catégorie **spécifique : `Demandes > Personnels`**.

    **Étape 3 : « Incident Imprimante »**

    | Réglage | Valeur |
    |---|---|
    | Catégorie de formulaire (à créer) | **Imprimantes**, enfant de **Incidents**, base de connaissances `Matériels > Imprimantes` |
    | Icône / Description | « print » / Déclaration d'incident imprimante |
    | Formulaire par défaut dans le catalogue | **Oui** |
    | Questions | obligatoires, sans valeur par défaut, toujours visibles **sauf indication contraire** |

    | Section | Question | Type | Visible si… |
    |---|---|---|---|
    | Personne impactée | Qui est le demandeur ? | Acteur | toujours |
    | Personne impactée | Nombre de personnes impactées ? | **Entier** (1 à 10) | toujours |
    | Imprimante concernée | Quelle est l'imprimante concernée ? | **Objet GLPI** (Parc - Imprimantes, pas de valeur vide) | toujours |
    | Etat de l'imprimante | L'imprimante est-elle allumée ? | Radio Oui/Non | imprimante **≠ vide** |
    | Imprimante Allumée | Message d'erreur | Radio | Allumée = **Oui** |
    | Imprimante Allumée | Saisie du message d'erreur | Zone de texte (1-400) | Message d'erreur = **Oui** |
    | Voyants allumés | Voyants visibles / Voyants imprimante | Radio / Zone de texte | Message d'erreur = **Non** / Voyants visibles = **Oui** |
    | Un technicien doit intervenir, cliquez sur envoyer | - | - | Voyants visibles = **Non** |
    | Imprimante Eteinte | Imprimante branchée | Radio | Allumée = **Non** |
    | Branchez l'imprimante au secteur et répondez OUI… | - | - | Branchée = **Non** |
    | Imprimante Rebranchée | Message d'erreur / Saisie du message | Radio / Zone de texte | Branchée = **Oui** / Message = **Oui** |
    | Voyants allumés après branchement | Voyants visibles / Voyants imprimante | Radio / Zone de texte | Message = **Non** / Voyants = **Oui** |
    | Un technicien doit intervenir, cliquez sur envoyer | - | - | Voyants après branchement = **Non** |
    | Description de l'incident | Décrivez l'incident | Zone de texte (1-400) | Voyants après branchement = **Oui** |
    | Merci de votre collaboration… | - | - | **OU** description ≠ vide, **OU** voyants visibles = Non, **OU** message d'erreur (allumée) = Oui |

    **Cible** : « Ticket Incident Imprimante » → gabarit **Gab_Tick_Incident**, type **Incident**, catégorie `Matériels > Imprimantes`, **Associated elements = égal à la réponse** de « Quelle est l'imprimante concernée ? ».

    **Étape 5 : le catalogue** (entité racine, onglet **Formulaires**) : tester **Mode d'assistance**, **Mode des formulaires par défaut**, Base de connaissance = **Entrée de menu distincte**, **Tableau de bord de compteurs**, **Message d'entête**, **Recherche de demande d'assistance**, **Page d'accueil du catalogue**, **Apparence des tuiles** ; en-tête « Bienvenue dans le catalogue de service de l'entreprise Helptech » (Titre 1, gras, centré).

    **Compléments de l'énoncé officiel**

    - **Les deux formulaires** : langage **Français**, actif **Oui**, accès direct depuis la page d'accueil **Oui**, visible **Oui**, couleur de l'icône et couleur du fond **au choix**.
    - **Étape 2** : commencer par **renommer la section existante** en « Demande de modification de l'état civil ». Pour toutes les questions : **aucune valeur par défaut**.
    - **Étape 3** : commencer par **renommer la section existante** en « Personne impactée ».
    - **Cibles** : type **Ticket cible**, entité de destination **par défaut du demandeur**, et **ne pas modifier les autres paramètres**.

    **En-tête du formulaire « Incident Imprimante »** (il diffère de celui de l'étape 2 : « votre **incident** » au lieu de « votre demande »)

    ```text
    Bonjour,
    Afin de permettre à la DSI de traiter au mieux votre incident, merci de
    renseigner les informations contenues dans ce formulaire.
    Le centre de services
    ```

    **Descriptions exactes des questions**

    | Formulaire | Question | Description à saisir |
    |---|---|---|
    | Patronyme | Identification du demandeur | Sélectionner votre nom dans la liste ci-dessous : |
    | Patronyme | Origine de la demande | Veuillez préciser le déclencheur du changement de nom : |
    | Patronyme | Autre origine | Veuillez indiquer l'origine du changement de nom |
    | Patronyme | Date du changement | Veuillez préciser la date effective du changement de nom |
    | Patronyme | Document justificatif | Veuillez fournir une copie d'un document justificatif |
    | Imprimante | Qui est le demandeur ? | Sélectionnez la personne impactée dans la liste ci-dessous |
    | Imprimante | Nombre de personnes impactées ? | Indiquez le nombre de personnes impactées ? |
    | Imprimante | Quelle est l'imprimante concernée ? | Sélectionnez l'imprimante concernée |
    | Imprimante | L'imprimante est-elle allumée ? | Indiquez si l'imprimante est allumée |
    | Imprimante | Message d'erreur (×2) | Est-ce qu'un message d'erreur est affiché sur l'écran ? |
    | Imprimante | Saisie du message d'erreur (×2) | Saisissez le message d'erreur |
    | Imprimante | Voyants visibles (×2) | Des voyants sont-ils visibles et allumés sur l'imprimante ? |
    | Imprimante | Voyants imprimante (×2) | Saisissez le nom des voyants, leurs couleurs et leur état |
    | Imprimante | Imprimante branchée | L'imprimante est-elle branchée sur le secteur ? |
    | Imprimante | Décrivez l'incident | Veuillez décrire l'incident ? |

    **Étape 5 : les questions auxquelles répondre**

    | Option (entité racine, onglet Formulaires) | Question posée |
    |---|---|
    | Mode d'assistance | tester les différentes options : quelles différences ? |
    | Mode des formulaires par défaut | tester les deux options : retrouves-tu **tous** tes formulaires à chaque fois ? |
    | Tableau de bord de compteurs, Message d'entête, Recherche de demande d'assistance, Page d'accueil du catalogue, Apparence des tuiles | tester les deux options de chacune : quelle différence ? |

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Action | Chemin |
    |---|---|
    | Installer / activer le plugin | **Configuration > Plugins** → **Installer** puis **Activer** |
    | Formulaires | **Administration > Formulaires** → **Ajouter** |
    | Catégories de formulaire | **Configuration > Intitulés > Catégories de formulaire** (ou **+** depuis le formulaire) |
    | Catégories de base de connaissances | **Configuration > Intitulés > Catégories de la base de connaissances** |
    | Questions et sections | formulaire → onglet **Questions** |
    | Condition d'affichage | en bas de la fenêtre de la question / section → **Masqué par défaut, sauf si** → question → opérateur → valeur |
    | Ticket cible | formulaire → onglet **Cibles** → **Ajouter** → ouvrir la cible → onglet **Propriétés** |
    | Tester | bouton **Prévisualisation** du formulaire |
    | Catalogue de services | **Administration > Entités** → entité racine → onglet **Formulaires** |

    **L'arbre logique du formulaire « Incident Imprimante »**

    ```text
    Imprimante choisie
    └─ Allumée ?
       ├─ Oui → Message d'erreur ?
       │        ├─ Oui → saisie du message → Merci
       │        └─ Non → Voyants visibles ?
       │                 ├─ Oui → description des voyants
       │                 └─ Non → « Un technicien doit intervenir » → Merci
       └─ Non → Branchée ?
                ├─ Non → « Branchez l'imprimante… » (l'utilisateur répond ensuite Oui)
                └─ Oui → Message d'erreur ? → (même logique)
                         → Description de l'incident → Merci
    ```

=== "✅ Corrigé expliqué"

    **1. Activer Formcreator** : **Configuration > Plugins** → **Installer** puis **Activer**. Apparaissent **Administration > Formulaires** et l'intitulé **Catégories de formulaire**.

    **2. Préparer les catégories**

    - « Etat Civil » et « Imprimantes » sont **enfants** de « Demandes » et « Incidents » : créer **d'abord** ces deux catégories racines.
    - Vérifier que les catégories de base de connaissances `Demandes > Personnels` et `Matériels > Imprimantes` existent ; sinon les créer.

    **3. « Changement de patronyme »**

    - **Administration > Formulaires > Ajouter** ; la catégorie peut se créer avec le **+**.
    - Onglet **Questions** : renommer la section par défaut, ajouter les 5 questions.
    - Condition de « Autre origine » : **Masqué par défaut, sauf si** → « Origine de la demande » → **=** → « Autre ».
    - La section de remerciement n'a **pas de question** : c'est un **message de fin**.
    - Onglet **Cibles** : ajouter le ticket cible, puis l'ouvrir pour régler les propriétés.
    - **Prévisualisation** : « Autre origine » n'apparaît **que** si « Autre » est coché.

    **4. « Incident Imprimante »**

    - Question **Objet GLPI** : objet **Imprimantes** (famille Parc).
    - Créer les sections **dans l'ordre** de l'énoncé : une condition ne peut viser qu'une question **déjà créée**.
    - Condition « **≠** » sans valeur = la question **n'est pas vide**.
    - Section finale : **trois critères** reliés par **OU**.
    - Cible : **Associated elements** = « Égal à la réponse à la question » → l'imprimante est **liée au ticket** (onglet **Éléments**).
    - Prévisualisation : parcourir **chaque branche** de l'arbre.

    **5. Autres formulaires (exemples attendus)**

    | Formulaire | Idées de questions | Cible |
    |---|---|---|
    | Incident logiciel | logiciel (Objet GLPI), version, message d'erreur | Incident, gabarit incident, catégorie Logiciels |
    | Incident ordinateur | ordinateur (Objet GLPI), symptômes, poste allumé ou non | Incident, catégorie Matériels |
    | Demande de matériel | type (Sélection ou Objet GLPI), justification, date souhaitée, **validateur** éventuel | Demande, gabarit demande |
    | Demande de logiciel | logiciel, justification, date souhaitée, validateur | Demande |

    **6. Catalogue de services**

    | Option | Effet |
    |---|---|
    | **Mode d'assistance** | **Assistance GLPI** = interface simplifiée standard ; **Catalogue simplifié** / **étendu** = l'accueil devient le **catalogue de formulaires** (l'étendu ajoute le suivi des demandes et des menus) |
    | **Mode des formulaires par défaut** | **Tous les formulaires** ou **seulement ceux marqués « par défaut »** : « Changement de patronyme » (Non) n'apparaît alors qu'en **filtrant** |
    | Tableau de bord de compteurs | affiche / masque les **compteurs** de tickets en haut |
    | Message d'entête | affiche / masque l'**en-tête** |
    | Recherche de demande d'assistance | affiche / masque le champ de **recherche** |
    | Page d'accueil du catalogue | ce qui s'affiche **en premier** : recherche d'aide ou liste des formulaires |
    | Apparence des tuiles | hauteur **uniforme** ou **variable** |

    Contrôler chaque option avec un compte **Self-Service** (navigation privée) en rafraîchissant la page.

    **7. Tests**

    - Soumettre les deux formulaires avec un compte Self-Service.
    - Dans **Assistance > Tickets**, vérifier : **type**, **catégorie ITIL**, **gabarit**, **SLA**, **imprimante liée**, et les **règles métier** (groupe **N1-Support**, priorité…) appliquées **comme pour un ticket classique**.
    - Traiter les incidents : prise en charge, **suivi poli et précis**, **solution documentée**, résolution.

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | **Formulaire** | des **questions** guidées → un **ticket cible** bien rempli |
    | **Condition** d'affichage | « Masqué par défaut, sauf si… » ; ne vise qu'une question **déjà créée** |
    | **Ticket cible** | gabarit, **type**, **catégorie ITIL**, éléments associés (réponse à une question) |
    | **Catalogue de services** | entité → onglet **Formulaires** : l'accueil des utilisateurs devient le catalogue |
    | Règles métier | s'appliquent **aussi** aux tickets issus des formulaires |
    | GLPI 11 | formulaires **natifs**, Formcreator n'est plus nécessaire |
