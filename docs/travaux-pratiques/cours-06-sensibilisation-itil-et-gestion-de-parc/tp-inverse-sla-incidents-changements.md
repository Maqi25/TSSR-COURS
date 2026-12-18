---
tags:
  - itil
  - sla
  - incident
  - changement
---

# TP inversé - Recherches sur les SLA, les incidents et les changements

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 6 : Les publications centrales - Exploitation des services](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-6-les-publications-centrales-exploitation-des-services/index.md).*

*TP inversé · 2 h de recherche + 10 min de restitution par groupe · Internet et bibliothèque en ligne du centre de formation · à faire **avant** le cours ITIL sur ces pratiques.*

!!! warning "Énoncé et corrigé reconstitués"
    Le support indique que l'**énoncé** et la **solution** ont été **rédigés lors de la migration** (le planning prévoyait ce TP sans en fournir le contenu) : **à valider par un formateur**.

    **Complété par un exemple de restitution corrigée** (décembre 2026) : le contenu du diaporama, thème par thème, est à la fin de l'onglet « ✅ Corrigé expliqué ».

=== "📋 Ce qui est demandé"

    **Le principe d'un TP inversé :** tu fais **toi-même** la recherche documentaire **avant** le cours, puis tu **présentes** ce que tu as trouvé au groupe.

    **Le contexte :** tu vas rejoindre le service informatique d'une entreprise d'environ **300 utilisateurs sur 3 sites**, qui veut structurer son support avec **ITIL 4** et **GLPI**. Ton responsable te demande une présentation de sensibilisation pour l'équipe.

    **Objectif (énoncé officiel) :** préparer, par une **recherche documentaire autonome**, le cours sur les pratiques ITIL de **gestion des niveaux de service**, de **gestion des incidents** et d'**habilitation des changements**, puis **restituer** ces recherches au reste du groupe.

    **Organisation dans le temps :** **2 h de recherche** en fin de journée du **lundi de la semaine 2**, puis **10 min de restitution** par groupe le **mardi matin**, **avant** le cours ITIL sur ces pratiques.

    **Prérequis**

    - Avoir suivi les modules ITIL précédents : **concepts clés**, **système de valeur des services**, **chaîne de valeur**, **dimensions**.
    - Un accès à **Internet** et à la **bibliothèque en ligne** du centre de formation.
    - Un **outil de présentation** (diaporama, tableau blanc ou simple document partagé).

    **Les étapes**

    | # | Consigne |
    |---|---|
    | 1 | Former **3 groupes** (ou 6, deux par thème) : **A** = niveaux de service (SLA), **B** = incidents, **C** = changements |
    | 2 | Chercher avec les **questions guides**, **citer ses sources**, se méfier des contenus **non datés** ou sur **ITIL v3** |
    | 3-5 | Répondre aux questions de son thème (ci-dessous) |
    | 6 | Préparer un support visuel avec **au moins un exemple concret** du quotidien d'un technicien |
    | 7 | **Restituer** en 10 minutes, puis répondre aux questions des autres groupes |

    **Thème A : les niveaux de service (SLA)**

    - Qu'est-ce qu'un **SLA** ? Différence avec un **SLR**, un **OLA** et un contrat de sous-traitance (**UC**) ?
    - Que contient un SLA ? Exemples d'**indicateurs (KPI)** mesurables.
    - Différence entre **temps de prise en charge** et **temps de résolution** ? Que signifient **heures ouvrées** et **heures non ouvrées** ?
    - Comment **GLPI** permet-il de suivre le respect des SLA ?

    **Thème B : les incidents**

    - Définition ITIL 4 d'un **incident** ; différence avec un **événement**, une **demande de service** et un **problème**.
    - Comment déterminer la **priorité** ? Proposer une **matrice de priorité**.
    - Qu'est-ce qu'une **escalade** ? **Fonctionnelle** ou **hiérarchique** ? Les **niveaux de support 0 à 3**.
    - Qu'est-ce qu'un **incident majeur** et comment le traiter ?
    - Les grandes **étapes** du traitement d'un incident.

    **Thème C : les changements**

    - Définition ITIL 4 d'un **changement** ; pourquoi parle-t-on d'**« habilitation des changements »** ?
    - Les **trois types** de changements, avec un exemple concret de chacun.
    - **RFC**, **autorité de changement**, **CAB** ; qui autorise un changement **urgent** ?
    - Comment évaluer le **risque** d'un changement ?
    - À quoi sert une matrice **RACI** ? En construire un petit exemple.

=== "⌨️ Les commandes"

    Ce TP n'a **pas de commandes** : c'est une recherche documentaire. Voici les outils et les termes à chercher.

    **Où chercher**

    | Source | Pourquoi |
    |---|---|
    | Publications officielles **ITIL 4** (PeopleCert / Axelos) | la **référence** des définitions |
    | Bibliothèque en ligne du **centre de formation** | ouvrages datés et en français |
    | Norme **ISO/IEC 20000** | gestion des services, vocabulaire normé |
    | Documentation **GLPI** | SLA, OLA, TTO, TTR, niveaux d'escalade |

    **Les mots-clés utiles** : `ITIL 4 service level management`, `ITIL 4 incident management`, `ITIL 4 change enablement`, `SLA SLR OLA UC`, `matrice impact urgence priorité`, `escalade fonctionnelle hiérarchique`, `RACI`, `GLPI SLA TTO TTR`.

    **Où le retrouver dans GLPI**

    | Notion | Chemin GLPI |
    |---|---|
    | SLA / OLA, TTO / TTR | **Configuration > Niveaux de services** |
    | Application automatique | **Administration > Règles > Règles métier pour les tickets** |
    | Matrice de priorité | **Configuration > Générale > Assistance** (matrice urgence × impact) |
    | Changements | **Assistance > Changements** |

=== "✅ Corrigé expliqué"

    **Thème A : les niveaux de service**

    | Terme | Définition |
    |---|---|
    | **SLR** | l'**expression des besoins** du client |
    | **SLA** | **accord documenté** entre le fournisseur de services et le client : services et niveaux de service attendus |
    | **OLA** | accord entre le fournisseur et **un autre service de la même organisation** |
    | **UC** | **contrat** avec un **prestataire externe** qui contribue au service |

    - **Contenu d'un SLA** : description du service (lien avec le **catalogue**), parties prenantes et responsabilités, **horaires** de service, **disponibilité**, **délais de prise en charge et de résolution** selon la priorité, mesure et **reporting**, **pénalités**, procédure de **révision**.
    - **KPI** : taux de disponibilité, % de tickets pris en charge dans les délais, temps moyen de résolution, taux de **résolution au premier niveau**, **satisfaction** des utilisateurs.
    - **Prise en charge** et **résolution** sont **deux engagements distincts**. Les délais se comptent en **heures ouvrées (HO)**, éventuellement en **heures non ouvrées (HNO)** si le SLA le prévoit.
    - **Dans GLPI** : SLA et OLA dans **Configuration > Niveaux de services**, avec un **TTO** (prise en charge) et un **TTR** (résolution) liés à un **calendrier**, appliqués par les **règles métier**, avec des **niveaux d'escalade**.

    **Thème B : les incidents**

    | Terme | Définition |
    |---|---|
    | **Incident** | **interruption non planifiée** d'un service ou **baisse de sa qualité** |
    | **Événement** | changement d'état **significatif**, qui ne dégrade **pas forcément** le service |
    | **Demande de service** | une demande de l'utilisateur, **pas une panne** |
    | **Problème** | la **cause** d'un ou plusieurs incidents |

    - **Priorité = impact × urgence**, par une **matrice** (par exemple 3 × 3) donnant des codes de **1 (critique)** à **5 (planification)**, chacun associé à un délai de résolution du SLA.
    - **Escalade fonctionnelle** : vers une équipe **plus compétente** (N1 → N2 → N3). **Escalade hiérarchique** : on informe ou fait intervenir la **hiérarchie** (délais menacés, client important, décision à prendre).

    | Niveau | Rôle |
    |---|---|
    | **N0** | prise d'appel et **enregistrement** |
    | **N1** | **résolution simple** |
    | **N2** | **administrateurs** |
    | **N3** | **experts**, architectes, éditeurs ou constructeurs |

    - **Incident majeur** : impact **très fort**, traité **hors grille** selon une **procédure de crise** (cellule dédiée, communication renforcée, ouverture d'un **problème**).
    - **Étapes** : identification → enregistrement → **catégorisation** → **priorisation** → diagnostic initial → escalade éventuelle → investigation et diagnostic → **résolution** et rétablissement → **clôture** après validation de l'utilisateur.

    **Thème C : les changements**

    - **Changement** : **ajout, modification ou retrait** de tout élément pouvant avoir un effet direct ou indirect sur les services.
    - ITIL 4 parle d'**habilitation des changements** (*change enablement*) : le but est de **permettre** des changements **rapides** en **maîtrisant les risques**, pas seulement de les contrôler.

    | Type | Caractéristiques | Exemple |
    |---|---|---|
    | **Standard** | **pré-autorisé**, faible risque, documenté | préparer un poste pour un **nouvel arrivant** |
    | **Normal** | **évalué et autorisé** par une autorité de changement | ajouter une **baie de stockage** |
    | **Urgent** | à mettre en œuvre **au plus vite** | corriger la faille **Log4Shell** |

    - **RFC** : demande de changement. **Autorité de changement** : personne ou groupe qui **autorise**. Le **CAB** (comité consultatif des changements) est la forme **traditionnelle**, héritée d'ITIL v3. Les changements **urgents** passent par une autorité d'urgence **restreinte** (**ECAB**).
    - **Risque = impact × probabilité**, représenté par une **matrice de risque**.
    - **RACI** : **R**esponsible (réalise), **A**ccountable (rend des comptes, **un seul** par activité), **C**onsulted (donne un avis), **I**nformed (est informé).

    | Activité (exemple) | Technicien N2 | Responsable infra | Utilisateurs | Support N1 |
    |---|---|---|---|---|
    | Mettre à jour le serveur de fichiers | **R** | **A** | I | I |
    | Valider la fenêtre d'intervention | C | **A** / R | C | I |

    !!! tip "Les confusions fréquentes (synthèse du formateur)"
        - **Incident** ou **demande** : une panne n'est pas une demande.
        - **Incident** ou **problème** : le problème est la **cause**.
        - « Tout changement passe au **CAB** » : **faux**, un changement **standard** est **pré-autorisé**.
        - **Prise en charge** ou **résolution** : deux délais différents.

    ---

    **🎤 Exemple de restitution corrigée** *(diaporama de 28 diapositives, « ITIL 4 au quotidien du support », décembre 2026)*

    **Le fil rouge** : un **technicien support N1** de Helptech.bzh, groupe N1-Support dans GLPI. Environ **300 utilisateurs** sur **3 sites**, support ouvert du **lundi au vendredi, 7h30-19h00** (calendrier Cal_Helptech.bzh). **Tout passe par un ticket GLPI** (téléphone, portail, e-mail via le collecteur), avec une équipe en niveaux : N1-Support → N2 Serveurs et Réseau → N3 experts.

    | Thème | La question posée | Les mots-clés |
    |---|---|---|
    | **A** · Niveaux de service | Que promet-on au client, et comment le mesure-t-on ? | SLA · SLR · OLA · UC · KPI · TTO / TTR |
    | **B** · Incidents | Comment rétablit-on le service au plus vite ? | priorité · escalade · N0 à N3 · incident majeur |
    | **C** · Changements | Comment modifie-t-on sans casser ? | types · RFC · autorité · risque · RACI |

    **A · Les niveaux de service** *(pratique ITIL 4 : Service Level Management, fixer des objectifs clairs, fondés sur le métier, et les mesurer)*

    ```mermaid
    flowchart LR
      CL["Client<br/>Service Comptabilité"] -- "SLR : besoin exprimé" --> FO["Fournisseur<br/>Service informatique Helptech"]
      FO -- "SLA : accord documenté" --> CL
      FO -- "OLA : accord interne" --> N2["Équipe interne<br/>N2 Serveurs et Réseau"]
      FO -- "UC : contrat externe" --> OP["Prestataire externe<br/>Opérateur télécom"]
    ```

    - **KPI d'exemple** : **99,5 %** de disponibilité de la messagerie ; **90 %** des tickets pris en charge dans les délais ; **70 %** résolus dès le N1 ; satisfaction **4,2 / 5**. Piège : le **« SLA pastèque »**, vert dehors, rouge dedans (indicateurs au vert, utilisateurs mécontents).
    - **TTO ≠ TTR** : ticket créé à **08:00**, pris en charge à **08:20** (TTO), résolu à **11:30** (TTR, compté **depuis la création**).
    - **HO / HNO** : en heures **ouvrées** le chrono du SLA tourne ; en heures **non ouvrées** (nuit, week-end, fériés) il s'arrête, sauf **astreinte** prévue au SLA.

    !!! example "Calcul en heures ouvrées"
        Ticket créé le **vendredi à 17h30**, objectif : résolution en **4 h ouvrées**. Vendredi : **1h30** comptées (jusqu'à 19h00) ; samedi et dimanche : HNO, **0 h** ; lundi : **2h30** comptées à partir de 7h30. Échéance : **lundi 10h00**, et non vendredi 21h30.

    **Dans GLPI** : Calendrier (Cal_Helptech.bzh : 7h30-19h, lun.-ven., 8 fériés) → **SLM** (Configuration > Niveaux de services, TTO et TTR) → **règle métier** qui applique le SLA au ticket → **ticket** avec échéances et barre de progression → **niveaux d'escalade** qui agissent avant l'échéance. Exemple : le ticket 29 « Pas d'accès à Internet » reçoit le SLA de résolution **4 h ouvrées**.

    **B · Les incidents** *(pratique ITIL 4 : Incident Management, réduire l'impact négatif des incidents en rétablissant le service au plus vite)*

    | Notion | Définition | Exemple Helptech |
    |---|---|---|
    | Événement | changement d'état significatif, pas forcément une panne | alerte de supervision : disque du serveur à **85 %** |
    | Incident | interruption non planifiée ou baisse de qualité d'un service | ticket 29 « Pas d'accès à Internet » |
    | Demande de service | action normale, prévue au catalogue : pas une panne | nouveau compte, écran supplémentaire |
    | Problème | cause réelle ou potentielle d'un ou plusieurs incidents | les **10 tickets Outlook** liés au ticket 5 |

    **Priorité = impact × urgence** (dans GLPI : **Configuration > Générale > Assistance**, matrice urgence × impact)

    | Impact ↓ · Urgence → | Haute | Moyenne | Basse |
    |---|---|---|---|
    | **Haut** | P1 | P2 | P3 |
    | **Moyen** | P2 | P3 | P4 |
    | **Bas** | P3 | P4 | P5 |

    | Priorité | TTO (délai d'exemple, HO) | TTR |
    |---|---|---|
    | **P1** Critique | 15 min | 4 h |
    | **P2** Haute | 30 min | 8 h |
    | **P3** Moyenne | 1 h | 2 j |
    | **P4** Basse | 4 h | 5 j |
    | **P5** Planifiable | 1 j | planifié |

    Exemple : toute la compta sans Internet en pleine clôture = impact **moyen** × urgence **haute** = **P2**.

    - **Niveaux** : **N0** accueil (prise d'appel, enregistrement, self-service) ; **N1** support (résolution rapide avec procédures, qualification, escalade) ; **N2** administrateurs (diagnostic approfondi) ; **N3** experts (architectes, éditeurs, constructeurs, opérateur). Plus on monte, plus l'expertise est **rare et coûteuse** et plus le délai **s'allonge** : le but est de résoudre le maximum **dès le N1** (KPI « résolution au premier niveau »).
    - **Escalade fonctionnelle** : vers plus de compétence (ticket 29 : N1-Support → N2 Serveurs et Réseau → N3, l'opérateur). **Escalade hiérarchique** : on informe ou on fait décider la hiérarchie (échéance SLA menacée, décision ou moyens à valider, client ou impact sensible). Exemple : la responsable **Ji-Yeon Kim** ajoutée en **observatrice** par un niveau d'escalade du SLA. Les deux **se combinent** : le N2 travaille, la hiérarchie est informée.
    - **Incident majeur** (plus d'Internet sur les 3 sites, messagerie coupée pour les 300 utilisateurs) : **coordinateur** désigné hors file normale, **équipe dédiée** N2/N3, **communication** régulière à heures fixes, **contournement d'abord**, puis un **problème** (revue post-incident, cause racine).
    - **Les 9 étapes** : 1 identifier (appel, portail, e-mail : ticket 30) → 2 enregistrer (ticket GLPI) → 3 catégoriser (Réseau > Internet) → 4 prioriser (matrice → P2) → 5 diagnostic N1 (base de connaissances) → 6 escalader (→ N2, **facultatif** : la plupart des tickets se résolvent dès le N1) → 7 investiguer (box, switch, DNS…) → 8 résoudre → 9 clôturer (validation de l'utilisateur).

    **C · Les changements** *(pratique ITIL 4 : Change Enablement, réussir un maximum de changements en maîtrisant les risques)*

    - **Habiliter plutôt que contrôler** : contrôler = freiner, tout faire valider ; habiliter = **permettre vite**, risque maîtrisé. ITIL 4 (2019) parlait de « contrôle des changements » ; la pratique a été **renommée « habilitation »** (*change enablement*) par PeopleCert.

    | Type | Principe | Qui autorise ? | Exemple Helptech |
    |---|---|---|---|
    | **Standard** | faible risque, procédure connue | **personne à chaque fois** : pré-autorisé une fois pour toutes | préparer le poste d'un nouvel arrivant de la compta (gabarit **Inspiron 3030**) |
    | **Normal** | évalué puis autorisé | l'**autorité de changement** adaptée au risque (responsable, CAB…) | remplacer le switch **Catalyst 9200-02** de la compta |
    | **Urgent** | au plus vite | une autorité d'urgence **restreinte** (**ECAB**), joignable vite | correctif de sécurité critique (type **Log4Shell**) |

    Le parcours : **RFC** (quoi, pourquoi, risques, retour arrière) → **évaluation** (impact, risque, ressources) → **autorisation** → **planification** (calendrier des changements) → **mise en œuvre** (+ tests, retour arrière si échec) → **revue** (succès ? leçons apprises). Le **CAB** est un héritage d'ITIL v3, **plus obligatoire** en ITIL 4. Dans GLPI : **Assistance > Changements** (onglets Analyse, Plan, Validations).

    **Le risque = probabilité × impact**

    | Probabilité ↓ · Impact → | Faible | Moyen | Élevé |
    |---|---|---|---|
    | **Forte** | Modéré | Élevé | Critique |
    | **Moyenne** | Faible | Modéré | **Élevé ★** |
    | **Faible** | Faible | Faible | Modéré |

    ★ = remplacer le switch Catalyst 9200-02 : probabilité **moyenne** (opération connue, mais VLAN **50** et **200** à reprendre), impact **élevé** (6 PC, téléphones IP, imprimante 4302-comp). Donc : changement **normal**, **autorisé**, fait **hors heures ouvrées**, avec **retour arrière**.

    **La matrice RACI de la restitution** *(règle d'or : un seul A par ligne)*

    | Activité | Technicien N1 | Admin N2 Réseau | Autorité de changement | Resp. J.-Y. Kim | Utilisateurs compta |
    |---|---|---|---|---|---|
    | Rédiger la RFC | **R** | C | - | **A** | I |
    | Évaluer le risque | C | **R** | C | **A** | - |
    | Autoriser le changement | - | C | **R/A** | I | - |
    | Remplacer le switch | C | **R** | - | **A** | I |
    | Tester et clôturer | **R** | **R** | I | **A** | C |

    **Quatre confusions à éviter** : incident ≠ demande (une demande n'est pas une panne) ; incident ≠ problème (on répare ≠ on cherche la cause) ; prise en charge ≠ résolution (TTO ≠ TTR, deux engagements) ; « tout changement passe au CAB » est **faux** en ITIL 4 (le standard est pré-autorisé).

    *Sources de la restitution* : AXELOS, *ITIL Foundation, ITIL 4 Edition* (TSO, 2019) ; PeopleCert, *ITIL 4 Practice Guides* (Service Level Management, Incident Management, Change Enablement) ; documentation GLPI (Teclib') ; support de cours, module « Sensibilisation ITIL et Gestion de Parc », TP05 à TP07.

=== "📘 Cours détaillé"

    Les **14 questions guides**, une par une, avec des exemples du GLPI de **Helptech.bzh**. Dans chaque encadré « ? » : la question et la réponse courte à savoir dire à l'oral ; le détail est en dessous.

    [📄 Ouvrir la version PDF (17 pages)](tp-inverse-itil4-cours.pdf){ .md-button .md-button--primary target="_blank" }

    === "🅰️ Niveaux de service"

        *Pratique ITIL 4 : gestion des niveaux de service (Service Level Management).*

        !!! question "A1 · Qu'est-ce qu'un SLA ? Quelle différence avec un SLR, un OLA et un UC ?"
            **SLR** = le besoin · **SLA** = la promesse au client · **OLA** = l'engagement entre équipes internes · **UC** = l'engagement d'un fournisseur externe. Le SLA ne tient que si l'OLA et l'UC sont **au moins aussi exigeants**.

        | Sigle | Nom complet | Définition | Chez Helptech |
        |---|---|---|---|
        | **SLA** | Service Level Agreement, accord de niveau de service | Un **accord écrit entre le fournisseur de service (la DSI) et le client**. Il fixe ce qui est promis et comment on le mesure | « Un incident Internet est résolu en 4 heures ouvrées. » |
        | **SLR** | Service Level Requirement, exigence de niveau de service | Ce que **le client demande** avant la signature. C'est le **besoin** ; le SLA est la **promesse** négociée | « La compta veut que le logiciel comptable soit réparé en moins de 8 h. » |
        | **OLA** | Operational Level Agreement, accord de niveau opérationnel | Un accord **interne**, entre deux équipes de la même entreprise, pour pouvoir tenir le SLA | Le N2 Serveurs et Réseau s'engage auprès du N1 à prendre un ticket escaladé en moins d'1 heure |
        | **UC** | Underpinning Contract, contrat de sous-traitance | Un contrat avec un **fournisseur externe** qui aide à tenir le SLA | Opérateur Internet (fibre rétablie en 4 h), Dell (PC remplacé sous J+1) |

        ```mermaid
        flowchart LR
            C["Client<br/>Service comptabilité"] <-->|SLA| F["Fournisseur<br/>DSI Helptech"]
            F -->|OLA| I["Équipe interne<br/>N2 Serveurs et Réseau"]
            F -->|UC| E["Fournisseur externe<br/>Opérateur, Dell"]
        ```

        ---

        !!! question "A2 · Que contient un SLA ? Exemples d'indicateurs (KPI) mesurables"
            Un bon KPI est un **chiffre** et une **cible**. Il suit la règle **SMART** : **S**pécifique, **M**esurable, **A**tteignable, **R**éaliste, **T**emporellement défini.

        **Contenu type d'un SLA**

        | Rubrique | Exemple |
        |---|---|
        | **Description du service** couvert | Messagerie, accès Internet, poste de travail |
        | **Les parties** | Le fournisseur (DSI) et le client (service compta…) |
        | **Les horaires de service** | Du lundi au vendredi, de 7h30 à 19h, hors jours fériés (calendrier `Cal_Helptech.bzh`) |
        | **Les engagements chiffrés** | Délais de prise en charge et de résolution, disponibilité |
        | **Les priorités** | Comment on classe un ticket (impact × urgence) |
        | **Les responsabilités** de chacun | L'utilisateur doit décrire précisément son problème |
        | **La mesure et le reporting** | Quels indicateurs, à quelle fréquence (rapport mensuel) |
        | **Les pénalités** | Actions prévues si l'engagement n'est pas tenu |
        | **La durée de l'accord** | Date de révision |

        **Exemples de KPI**

        | Cible | Ce qu'on mesure |
        |---|---|
        | **95 %** | Incidents résolus dans le délai (respect du **TTR**) |
        | **< 30 min** | Délai moyen de prise en charge (**TTO**) |
        | **99,5 %** | Disponibilité d'un service par mois (≈ 3 h 40 d'arrêt maximum) |
        | **70 %** | Résolution au premier contact (N1) |
        | **< 5 %** | Tickets rouverts |
        | **> 4 / 5** | Satisfaction des utilisateurs (enquête de satisfaction GLPI) |

        ---

        !!! question "A3 · Temps de prise en charge, temps de résolution, heures ouvrées et non ouvrées"
            **TTO** = délai de prise en charge (**réactivité**) · **TTR** = délai de résolution (**efficacité**). Le SLA se compte en **heures ouvrées**, selon le calendrier.

        | Délai | De… à… | Ce que ça dit à l'utilisateur |
        |---|---|---|
        | **TTO** (Time To Own) | de l'**ouverture** du ticket au moment où un technicien **s'en occupe** (il se l'attribue et répond) | « On a vu ton problème » |
        | **TTR** (Time To Resolve) | de l'**ouverture** du ticket au passage en **Résolu** (la solution est apportée) | « Ton problème est réglé » |

        ```mermaid
        flowchart LR
            O["Ouverture"] -->|TTO| P["Prise en charge"] -->|suite du TTR| R["Résolu"]
            O -->|"TTR (total)"| R
        ```

        !!! example "Chez Helptech"
            Ticket 29 « Pas d'accès à Internet », ouvert le jeudi 17/12 à 20h16 : Lars se l'attribue et répond à 20h25, soit un **TTO de 9 minutes**. Pour le TTR, GLPI calcule l'échéance avec le calendrier : la nuit ne compte pas, le chrono ne repart que le vendredi à 7h30.

        | Heures | Définition | Le chrono du SLA |
        |---|---|---|
        | **Ouvrées (HO)** | Celles où le service fonctionne, définies dans le calendrier. Helptech : lundi au vendredi, 7h30 à 19h, hors jours fériés | **tourne** |
        | **Non ouvrées (HNO)** | Tout le reste : nuits, week-ends, jours fériés | **en pause**, sauf astreinte prévue au SLA |

        **Exemple de calcul : TTR de 4 heures ouvrées**

        | Jour | Heures comptées | Cumul |
        |---|---|---|
        | Vendredi, ticket créé à 17h30 | 17h30 → 19h00 = 1h30 | 1h30 |
        | Samedi et dimanche | 0 h (heures non ouvrées) | 1h30 |
        | Lundi | 7h30 → 10h00 = 2h30 | **4h00** |

        L'échéance tombe **lundi à 10h00**, et non vendredi à 21h30.

        ---

        !!! question "A4 · Comment un outil comme GLPI permet-il de suivre le respect des SLA ?"
            GLPI **calcule** l'échéance (SLA + calendrier), **alerte et escalade** automatiquement (niveaux d'escalade + cron) et **mesure** le respect des engagements (colonnes, statistiques).

        Tout cela se met en place dans le [TP 07 - Paramétrage avancé de l'assistance](tp-07-parametrage-avance-assistance.md).

        **1. Configurer**

        - **Calendrier** (Configuration > Calendriers) : heures ouvrées et jours fériés.
        - **Niveaux de services** (Configuration > Niveaux de services) : un SLA avec ses délais TTO et TTR, rattaché au calendrier.
        - **Niveaux d'escalade** : des actions automatiques **avant l'échéance** (à -2 h, on monte l'urgence et on ajoute le groupe N2 ; à l'échéance, on ajoute un responsable en observateur).
        - **Règles métier** : elles posent automatiquement le bon SLA selon la catégorie du ticket.

        **2. Suivre au quotidien**

        - Dans chaque ticket, le bloc **Niveaux de services** affiche l'échéance du TTO et du TTR, et le prochain niveau d'escalade.
        - Dans la liste des tickets, la colonne **TTR + Progression** montre une barre : 🟢 verte, puis 🟠 orange, puis 🔴 **rouge à 100 % = SLA dépassé**.
        - Le **cron** (Configuration > Actions automatiques > `slaticket`) déclenche les escalades tout seul.

        **3. Mesurer**

        - **Assistance > Statistiques** : délais moyens de prise en charge et de résolution, nombre de tickets en retard.
        - La **recherche** filtrée sur « TTR dépassé » liste les tickets hors délai, pour le reporting mensuel.

    === "🅱️ Incidents"

        *Pratique ITIL 4 : gestion des incidents (Incident Management).*

        !!! question "B1 · Comment ITIL 4 définit-il un incident ? Quelle différence avec un événement, une demande de service et un problème ?"
            **Événement** : « il se passe quelque chose » · **Incident** : « ça ne marche plus » · **Demande** : « j'ai besoin de quelque chose » · **Problème** : « pourquoi ça casse ? »

        | Terme | Définition | Chez Helptech |
        |---|---|---|
        | **Incident** | Une **interruption non planifiée** d'un service, ou une **baisse de sa qualité** | Ticket 29 « Pas d'accès à Internet » : quelque chose qui marchait ne marche plus |
        | **Événement** | Tout **changement d'état** détecté sur un équipement ou un service. Pas forcément grave | Une sonde signale « disque du serveur à 85 % ». À 100 %, si le serveur plante, l'événement devient un incident |
        | **Demande de service** | Une demande **normale et prévue** de l'utilisateur, où **rien n'est cassé** | « Je voudrais un 2e écran », « créer un compte pour un nouvel arrivant ». Dans GLPI : type **Demande** |
        | **Problème** | La **cause** (souvent inconnue) d'un ou de plusieurs incidents | Les 10 tickets Outlook du [TP 06](tp-06-decouverte-assistance.md), liés au ticket 5 : 10 incidents, une seule cause = 1 problème |

        L'incident, on le **répare vite** (contournement) ; le problème, on l'**analyse** pour qu'il ne revienne plus.

        ---

        !!! question "B2 · Comment détermine-t-on la priorité d'un incident ? La matrice de priorité"
            **Priorité = Impact × Urgence.** On ne choisit jamais la priorité « au feeling » : on la **calcule**, pour que tout le monde classe les tickets de la même façon.

        - **Impact** : **combien** de personnes ou de services sont touchés.
        - **Urgence** : **à quelle vitesse** il faut agir (l'activité peut-elle attendre ?).

        | Impact \ Urgence | Basse | Moyenne | Haute |
        |---|---|---|---|
        | **Haut** (toute l'entreprise) | 🟡 P3 Moyenne | 🟠 P2 Haute | 🔴 **P1 Très haute** |
        | **Moyen** (un service) | 🟢 P4 Basse | 🟡 P3 Moyenne | 🟠 P2 Haute |
        | **Bas** (1 personne) | 🟢 P5 Très basse | 🟢 P4 Basse | 🟡 P3 Moyenne |

        | Exemple | Priorité |
        |---|---|
        | Le serveur DHCP ne distribue plus d'adresses : tout le monde est touché et bloqué | **P1** |
        | Plus d'Internet pour le service commercial | **P2 ou P3** |
        | La souris d'un utilisateur fonctionne mal, il en a une de secours | **P5** |

        !!! example "Chez Helptech"
            Dans GLPI, cette matrice se trouve dans **Configuration > Générale > Assistance**. C'est elle qui sert quand une règle dit « Priorité / **Recalculer** ».

        ---

        !!! question "B3 · Qu'est-ce qu'une escalade ? Fonctionnelle, hiérarchique, et niveaux de support (0 à 3)"
            **Fonctionnelle** = vers plus **compétent** · **Hiérarchique** = vers plus **haut placé**. Les niveaux d'escalade SLA du TP 07 font les deux.

        **Escalade** : on transfère ou on signale un ticket parce que le niveau actuel **ne peut pas** le résoudre ou **ne tiendra pas** le délai.

        | Escalade | Ce qu'on fait | Exemple |
        |---|---|---|
        | **Fonctionnelle** (horizontale) | On passe le ticket à une équipe **plus compétente** techniquement | Le N1 ne trouve pas la panne DHCP, il transfère au **N2 Serveurs et Réseau** |
        | **Hiérarchique** (verticale) | On **prévient un responsable**, parce que le délai est menacé ou la situation grave. Il peut décider, débloquer des moyens, informer la direction | À l'échéance du SLA, la règle ajoute **Ji-Yeon Kim** (la responsable) en observatrice |

        | Niveau | Qui | Rôle |
        |---|---|---|
        | **N3** | **Experts ou administrateurs**, éditeur ou constructeur (Helptech : `GLPI_Helptech_N3-Administrateurs`) | Cas complexes et problèmes de fond |
        | **N2** | **Techniciens spécialisés** (poste de travail, serveurs et réseau) | Cas plus techniques, parfois sur site |
        | **N1** | **Premier contact** : centre de services ou helpdesk (Helptech : Lars Muller, Ana Costa) | Enregistre, qualifie et résout les cas simples, souvent à distance, en suivant des procédures |
        | **N0** | **Autodépannage** : l'utilisateur se débrouille seul | FAQ, base de connaissances, portail (réinitialiser son mot de passe, par exemple) |

        !!! info "N0 : deux définitions circulent"
            Ici, **N0 = autodépannage**. Le corrigé reconstitué (onglet précédent) décrit le N0 comme la **prise d'appel et l'enregistrement**, et place les administrateurs au **N2**. Le découpage change d'une entreprise à l'autre : à l'oral, **précise la définition que tu utilises**.

        ---

        !!! question "B4 · Qu'est-ce qu'un incident majeur et comment est-il traité ?"
            Incident majeur = **priorité maximale**, **équipe dédiée**, **communication renforcée**, **revue après coup**.

        Un incident au **plus haut niveau de priorité**, avec un **impact très fort sur l'activité** de l'entreprise.

        !!! example "Chez Helptech"
            La messagerie est en panne pour tout le monde, le serveur de fichiers est inaccessible, l'ERP de la compta est arrêté en pleine clôture, ou un virus (ransomware) chiffre les postes.

        **Un traitement spécial, hors du circuit normal**

        1. **Détection et déclaration** : le N1 reconnaît l'incident majeur (souvent beaucoup de tickets identiques en même temps) et le déclare.
        2. **Équipe dédiée** : un **responsable de l'incident majeur** est nommé, et les bons experts (N2, N3, fournisseurs) sont mobilisés tout de suite. On saute les étapes.
        3. **Communication régulière** : les utilisateurs et la direction sont informés (mail, message sur le portail GLPI, point toutes les 30 min). Le N1 répond « incident connu, en cours ».
        4. **Rétablissement** au plus vite, même avec une solution de contournement.
        5. **Lien des tickets** : tous les tickets des utilisateurs sont liés au ticket principal (comme les tickets Outlook liés au ticket 5).
        6. **Après l'incident** : une **revue** (retour d'expérience) pour savoir ce qui s'est passé et ce qu'on améliore, et souvent l'ouverture d'un **problème** pour traiter la cause.

        ---

        !!! question "B5 · Quelles sont les grandes étapes du traitement d'un incident ?"
            Astuce mémo : **E**nregistrer, **C**atégoriser, **P**rioriser, **D**iagnostiquer, **E**scalader, **R**ésoudre, **C**lore.

        ```mermaid
        flowchart TD
            A["1 · Détection et<br/>enregistrement"] --> B["2 · Catégorisation"] --> C["3 · Priorisation"] --> D["4 · Diagnostic<br/>initial (N1)"]
            D -->|"N1 bloqué ou délai menacé"| E["5 · Escalade"] --> F["6 · Investigation<br/>et diagnostic"] --> G["7 · Résolution et<br/>rétablissement"]
            D -->|"N1 a la solution"| G
            G --> H["8 · Clôture"]
        ```

        | Étape | Ce qu'on fait (exemples : tickets 29 à 31) |
        |---|---|
        | **1. Détection et enregistrement** | L'utilisateur signale le souci par le portail, un e-mail ou le téléphone, et un **ticket** est créé (le ticket 30 est arrivé par e-mail) |
        | **2. Catégorisation** | On choisit la bonne catégorie (Internet, Téléphonie…). Le changement de catégorie du ticket 30 a déclenché la bonne règle |
        | **3. Priorisation** | Impact × urgence = priorité, et le SLA s'applique |
        | **4. Diagnostic initial (N1)** | Le technicien s'attribue le ticket, répond à l'utilisateur (« Prise en charge ») et cherche une solution dans la base de connaissances |
        | **5. Escalade si besoin** | Vers le N2 ou le N3 (fonctionnelle), ou un responsable (hiérarchique) |
        | **6. Investigation et diagnostic** | Tâches, appel téléphonique, prise en main à distance, intervention sur site |
        | **7. Résolution et rétablissement** | On applique la solution, et le ticket passe en **Résolu** |
        | **8. Clôture** | L'utilisateur **approuve** la solution, ou le ticket se clôt tout seul (au bout de 7 jours chez Helptech). Le ticket passe en **Clos** |

    === "🔄 Changements"

        *Pratique ITIL 4 : habilitation des changements (Change Enablement).*

        !!! question "C1 · Comment ITIL 4 définit-il un changement ? Pourquoi parle-t-on d'« habilitation des changements » ?"
            Changement = **ajouter, modifier ou supprimer** quelque chose qui touche un service. « Habilitation » = **faciliter les changements tout en maîtrisant les risques**, plutôt que les freiner.

        **Définition :** l'**ajout, la modification ou la suppression** de quelque chose qui peut avoir un effet sur les services informatiques.

        !!! example "Chez Helptech"
            Mettre à jour Windows sur les postes, remplacer un switch, ajouter un serveur, modifier une règle du pare-feu, migrer la messagerie.

        | ITIL v3 : gestion des changements | ITIL 4 : habilitation des changements |
        |---|---|
        | Un processus lourd, où un comité **contrôlait et freinait** chaque modification | *Change enablement* : **permettre** de faire un maximum de changements **réussis**, rapidement, en gardant le risque sous contrôle |

        - On **autorise vite** les changements à faible risque (voire automatiquement).
        - On réserve l'analyse poussée aux changements risqués.

        Le but n'est plus de bloquer, mais d'**habiliter** (donner le feu vert) **au bon niveau**, pour suivre le rythme des entreprises modernes (Agile, DevOps).

        ---

        !!! question "C2 · Quels sont les trois types de changements ? Un exemple concret de chacun"
            **Standard** = pré-autorisé (routine) · **Normal** = évalué puis autorisé (planifié) · **Urgent** = autorisé en accéléré (on ne peut pas attendre).

        | Type | Principe | Exemples |
        |---|---|---|
        | 🟢 **Standard** | Faible risque, **déjà connu et documenté**, avec une procédure toute prête. Il est **pré-autorisé** : pas besoin de demander l'accord à chaque fois | Installer un logiciel du catalogue, ajouter de la RAM, créer une boîte mail. Souvent déclenché par une simple demande de service |
        | 🟣 **Normal** | Il doit être **évalué puis autorisé** avant d'être fait. Le niveau d'autorisation dépend du risque : un chef d'équipe pour un petit risque, le CAB pour un gros | Remplacer le switch principal de la compta, migrer le serveur de fichiers, passer à une nouvelle version de GLPI |
        | 🔴 **Urgent** | À faire **le plus vite possible**, souvent pour corriger un incident grave ou une faille de sécurité. Évaluation accélérée, autorité réduite (ECAB) | Installer en urgence un correctif contre une faille exploitée, remplacer un serveur en panne pendant un incident majeur |

        ---

        !!! question "C3 · Qu'est-ce qu'une RFC, une autorité de changement, un CAB ? Qui autorise un changement urgent ?"
            **RFC** = la demande · **Autorité** = qui dit oui · **CAB** = le comité des changements normaux · **ECAB** = l'autorisation express des changements urgents.

        | Terme | Nom complet | Rôle |
        |---|---|---|
        | **RFC** | Request For Change, demande de changement | Le **document ou ticket** qui décrit le changement voulu : **quoi**, **pourquoi**, **quand**, **qui**, les **risques**, le **plan de retour arrière** et les **services touchés** |
        | **Autorité** | Autorité de changement | La **personne ou le groupe qui a le droit de dire oui** à un changement. Elle varie selon le risque |
        | **CAB** | Change Advisory Board, comité consultatif des changements | Une **réunion régulière** (par exemple hebdomadaire) avec les représentants techniques, métiers et sécurité. Ils **évaluent** les changements normaux importants et **conseillent** l'autorité |
        | **ECAB** | Emergency CAB, CAB d'urgence | Un **petit groupe** joignable tout de suite (responsable DSI, expert technique, sécurité). **C'est lui qui autorise un changement urgent**, sans attendre le CAB. La documentation complète se fait après |

        | Risque du changement | Qui autorise |
        |---|---|
        | 🟢 Faible | le chef d'équipe technique |
        | 🟡 Moyen | le responsable de la DSI |
        | 🔴 Gros | le CAB, voire la direction |

        !!! example "Chez Helptech"
            La RFC se crée dans GLPI : **Assistance > Changements > Ajouter**. Des onglets servent à l'analyse d'impact, au plan de déploiement et au plan de retour arrière.

        !!! warning "Attention aux contenus ITIL v3"
            Beaucoup de pages web parlent encore de « gestion des changements » et de CAB obligatoire : **ITIL 4 parle d'habilitation des changements et n'impose plus le CAB**.

        ---

        !!! question "C4 · Comment évalue-t-on le risque d'un changement ?"
            **Risque = Probabilité × Impact.** Plus le risque est élevé, plus l'autorisation est haute et les précautions nombreuses (tests, rollback, créneau).

        - **Probabilité** que ça se passe mal : changement déjà fait souvent ? testé ? technologie connue ?
        - **Impact** si ça se passe mal : combien d'utilisateurs ou de services coupés ? combien de temps ? argent ou données perdus ?

        | Probabilité \ Impact | Faible | Moyen | Élevé |
        |---|---|---|---|
        | **Forte** | 🟡 Moyen | 🟠 Élevé | 🔴 Élevé |
        | **Moyenne** | 🟢 Faible | 🟡 Moyen | 🟠 **Élevé ★** |
        | **Faible** | 🟢 Faible | 🟢 Faible | 🟡 Moyen |

        ★ = le remplacement du switch de la compta (exemple ci-dessous).

        **Questions à se poser** (souvent un questionnaire dans la RFC)

        - Quels services et quels utilisateurs sont touchés ? (GLPI : onglet **Analyse d'impact**, grâce aux liens entre éléments du parc)
        - Le changement a-t-il été **testé** (en préproduction) ?
        - Existe-t-il un **plan de retour arrière** (rollback) testé ?
        - Faut-il une **coupure de service** ? Peut-on la faire hors heures ouvrées ?
        - Quelle est l'**expérience** de l'équipe sur ce type de changement ?

        **Résultat** : un niveau **faible, moyen ou élevé**, qui décide **qui autorise** (chef d'équipe, CAB…) et **quand** le faire (le soir, le week-end).

        !!! example "Chez Helptech"
            Remplacer le switch Catalyst de la compta : probabilité moyenne (nouvelle configuration), impact élevé (tout le service sans réseau) → **risque élevé** : passage au CAB, intervention le samedi, ancien switch gardé prêt pour un retour arrière.

        ---

        !!! question "C5 · À quoi sert une matrice RACI ? Un petit exemple"
            C'est un tableau qui dit **qui fait quoi** dans un processus, pour éviter le « je croyais que c'était toi ». Elle clarifie les rôles et évite les oublis comme les doublons.

        | Lettre | Rôle | Ce que ça veut dire |
        |---|---|---|
        | **R** | Responsable (*Responsible*) | Celui qui **réalise** la tâche |
        | **A** | Approbateur (*Accountable*) | Celui qui **rend des comptes** et valide. **Un seul** par tâche |
        | **C** | Consulté (*Consulted*) | On lui **demande son avis** avant (dans les deux sens) |
        | **I** | Informé (*Informed*) | On le **prévient** du résultat (sens unique) |

        **Exemple : remplacer le switch de la compta**

        | Tâche | Technicien N2 Réseau | Resp. DSI | CAB | Resp. compta | Utilisateurs |
        |---|---|---|---|---|---|
        | Rédiger la RFC | **R** | **A** | - | C | - |
        | Évaluer le risque | **R** | **A** | C | C | - |
        | Autoriser le changement | - | **A** | C | I | - |
        | Réaliser le changement | **R** | **A** | - | - | I |
        | Informer de la coupure | **R** | **A** | - | C | I |
        | Vérifier et clore | **R** | **A** | - | C | I |

        Sur la ligne « Autoriser », il n'y a pas de **R** : le responsable DSI prend lui-même la décision, il est donc à la fois **A** et **R**.

    === "📚 Sources et PDF"

        **Sources**

        - **AXELOS**, *ITIL Foundation, ITIL 4 Edition*, TSO, 2019 : définitions d'incident, problème, événement, demande de service, changement, SLA.
        - **PeopleCert / AXELOS**, *ITIL 4 Practice Guides* : Service Level Management, Incident Management, Change Enablement (anciennement Change Control).
        - **Teclib'**, [documentation utilisateur de GLPI](https://glpi-user-documentation.readthedocs.io) : niveaux de services, calendriers, règles métier, changements.
        - **Support de cours**, module « Sensibilisation ITIL et Gestion de Parc » : TP05 à TP08, maquette GLPI Helptech.bzh.

        **Le document complet**

        <iframe class="tssr-pdf-frame" src="../tp-inverse-itil4-cours.pdf" title="ITIL 4 : niveaux de service, incidents, changements (PDF)" loading="lazy"></iframe>

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | SLR → SLA → OLA / UC | besoin → accord client → accord **interne** / contrat **externe** |
    | TTO / TTR | délai de **prise en charge** / de **résolution** |
    | Priorité | **impact × urgence** |
    | Escalade | **fonctionnelle** = plus compétent ; **hiérarchique** = la hiérarchie |
    | Changements | **standard** (pré-autorisé), **normal** (autorité), **urgent** (ECAB) |
    | Risque | **impact × probabilité** |
    | RACI | **un seul A** par activité |
    | Calcul en heures ouvrées | vendredi 17h30 + **4 h ouvrées** (7h30-19h) → **lundi 10h00** |
    | « SLA pastèque » | indicateurs **verts**, utilisateurs **mécontents** : mesurer aussi la satisfaction |
    | Matrice P1 à P5 (exemple) | P1 : TTO **15 min** / TTR **4 h** ; P2 : 30 min / 8 h ; P3 : 1 h / 2 j |
