---
tags:
  - itil
  - sla
  - incident
  - changement
---

# TP inversé - Recherches sur les SLA, les incidents et les changements

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 6 : Les publications centrales - Exploitation des services](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-6-les-publications-centrales-exploitation-des-services/index.md).*

*TP inversé · 2 h de recherche + 10 min de restitution par groupe · Internet et bibliothèque en ligne ENI · à faire **avant** le cours ITIL sur ces pratiques.*

!!! warning "Énoncé et corrigé reconstitués"
    ENI indique que l'**énoncé** et la **solution** ont été **rédigés lors de la migration** (le planning prévoyait ce TP sans en fournir le contenu) : **à valider par un formateur**.

=== "📋 Ce qui est demandé"

    **Le principe d'un TP inversé :** tu fais **toi-même** la recherche documentaire **avant** le cours, puis tu **présentes** ce que tu as trouvé au groupe.

    **Le contexte :** tu vas rejoindre le service informatique d'une entreprise d'environ **300 utilisateurs sur 3 sites**, qui veut structurer son support avec **ITIL 4** et **GLPI**. Ton responsable te demande une présentation de sensibilisation pour l'équipe.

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
    | Bibliothèque en ligne **ENI** | ouvrages datés et en français |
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
