# Module 13 : Assistance - Traitement automatisé des tickets

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Faire travailler GLPI **à la place du technicien** : des **gabarits** et des **catégories** pour obtenir des tickets bien remplis, des **calendriers** et des **SLA** pour fixer les délais, des **niveaux d'escalade** et des **règles métier** pour attribuer, prioriser et relancer **automatiquement**, et des **formulaires** (Formcreator) pour guider l'utilisateur.

!!! abstract "En clair"
    Au [module 9](../module-9-assistance-avec-glpi/index.md), on traitait les tickets **à la main**, dans l'ordre d'arrivée. Ici, on paramètre GLPI pour qu'un ticket arrive **déjà catégorisé**, **attribué au bon groupe**, avec une **priorité** et une **échéance** calculées, et qu'il **s'escalade tout seul** si le délai approche. Sans **cron**, rien de tout cela ne s'exécute.

!!! note "Source : nouveau support de cours RES24_0070B"
    Ce module reprend le **module 8 (GLPI) : règles métier et statistiques**, le **module 9 (GLPI) : paramétrage avancé de l'assistance** et le **module 11 (GLPI) : formulaires avec Formcreator**. TP associés : [TP 07 - Paramétrage avancé de l'assistance](../../../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-07-parametrage-avance-assistance.md) et [TP 08 - Formcreator](../../../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-08-formcreator.md).

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique** : qualifier et traiter les demandes et incidents, **respecter les délais** d'un SLA, appliquer les procédures d'**escalade**, assurer la **traçabilité**.

**① Ce qui arrive à un ticket dès sa création**

```mermaid
flowchart LR
    U["Utilisateur<br/>formulaire, interface simplifiée<br/>ou e-mail"] --> C["Catégorie ITIL<br/>→ gabarit de ticket<br/>→ groupe responsable"]
    C --> R["Règles métier<br/>urgence, impact,<br/>priorité recalculée,<br/>SLA, groupe, tâche"]
    R --> S["SLA TTO / TTR<br/>échéance en heures ouvrées<br/>selon le calendrier"]
    S --> E["Niveaux d'escalade<br/>-2 h : N2 · -1 h : N3<br/>échéance : responsable"]
    E --> CR["⏱️ cron<br/>exécute tout cela<br/>chaque minute"]
```

**② Les briques à paramétrer, et où**

```mermaid
flowchart TB
    subgraph I["Configuration > Intitulés > Assistance"]
        G1["Gabarits de tickets"]
        G2["Catégories ITIL"]
        G3["Catégories et gabarits de tâches"]
        G4["Types et gabarits de solution"]
        G5["Sources et gabarits de suivi"]
        G6["Raisons d'attente"]
    end
    subgraph K["Configuration > Intitulés > Calendrier"]
        K1["Périodes de fermeture"] --> K2["Calendriers"]
    end
    subgraph N["Configuration > Niveaux de services"]
        N1["Niveau de services"] --> N2["SLA / OLA<br/>TTO ou TTR"] --> N3["Niveaux d'escalade"]
    end
    K2 --> N1
    RM["Administration > Règles<br/>Règles métier pour les tickets"] --> N2
```

**③ Un formulaire Formcreator, du clic au ticket**

```mermaid
flowchart LR
    CAT["Catégorie de formulaire<br/>rayon du catalogue"] --> F["Formulaire<br/>sections + questions"]
    F --> COND["Conditions<br/>Masqué par défaut, sauf si…"]
    COND --> CIB["Cible<br/>ticket, changement<br/>ou problème"]
    CIB --> T["Ticket créé<br/>→ passe par les<br/>règles métier"]
```

## 📖 Cours consolidé

### 1. Les gabarits de tickets

**Où :** **Assistance > Tickets > Gabarits** (ou **Configuration > Intitulés > Assistance > Gabarits de tickets**).

Un gabarit **façonne le formulaire** de création d'un ticket :

| Onglet | Rôle | Exemple |
|---|---|---|
| **Champs obligatoires** | une réponse est **exigée** | Titre, Description |
| **Champs prédéfinis** | une valeur est **déjà remplie** | Type = Incident, texte guide dans la description |
| **Champs masqués** | le champ est **invisible** dans les deux interfaces ; il est rempli par les **règles** | Urgence, Impact, SLA |
| **Interface standard / simplifiée** | **aperçu** du formulaire côté technicien / utilisateur | - |
| **Catégories ITIL** | catégories qui utilisent ce gabarit | - |

- Un gabarit peut être **global** (récursif, toutes entités) ou **local** (une entité).
- Masquer l'**urgence** et l'**impact** évite que l'utilisateur mette tout en « Très haute » : ce sont les **règles** qui les fixent.

### 2. Les catégories ITIL

**Où :** **Configuration > Intitulés > Assistance > Catégories ITIL**. Elles qualifient les **tickets**, **problèmes** et **changements**, en **arborescence**.

| Champ | Rôle |
|---|---|
| Comme enfant de | construit l'arborescence (`Matériels > Imprimantes > Laser`) |
| Technicien / Groupe responsable | qui est **notifié**, et attribué automatiquement selon la configuration de l'entité |
| Base de connaissances | catégorie de base de connaissances associée |
| Visible dans l'interface simplifiée | la catégorie est-elle proposée aux **utilisateurs** ? |
| Visible pour un incident / une demande / un problème / un changement | types d'objets concernés |
| Gabarit pour une demande / un incident / … | le **gabarit** utilisé selon le type |

💡 **La catégorie choisie par l'utilisateur décide de tout** : le formulaire (gabarit), le groupe destinataire et, via les règles, l'urgence et le SLA. Une arborescence **claire et peu profonde** est indispensable.

### 3. Les gabarits du technicien : tâches, solutions, suivis

| Élément | Où (Configuration > Intitulés > Assistance) | Ce qu'il prédéfinit |
|---|---|---|
| **Catégorie de tâches** | Catégories de tâches | le **type** d'action (contact téléphonique, intervention sur site, prise en main à distance…) → savoir **où passe le temps** |
| **Gabarit de tâche** | Gabarits de tâches | contenu, catégorie, **durée**, **statut** (Information, À faire, Fait), utilisateur / groupe, **privé** |
| **Type de solution** | Types de solution | **définitive**, **temporaire** (contournement), sans solution… |
| **Gabarit de solution** | Gabarits de solution | type de solution + message (formules de politesse, délai de clôture) |
| **Source de la demande** | Sources des demandes | Helpdesk, E-Mail, Téléphone, Direct ; sources **par défaut** pour tickets, suivis, collecteurs |
| **Gabarit de suivi** | Gabarits de suivi | source + message (prise en charge, attente d'informations, escalade…) |

- Les contenus peuvent contenir des **variables GLPI** (nom du demandeur, numéro du ticket…).
- Une **règle métier** peut **ajouter automatiquement** un gabarit de tâche : par exemple une **check-list de prise en charge** à chaque nouveau ticket.
- Une **solution temporaire** signale qu'un **problème** reste à traiter (contournement, *workaround* en ITIL).

### 4. Les raisons d'attente

**Où :** **Configuration > Intitulés > Assistance > Raisons d'attente**. Quand le technicien met un ticket **En attente**, il choisit une raison :

| Champ | Rôle |
|---|---|
| Fréquence des suivis automatiques | intervalle entre deux **relances** (ex. tous les 2 jours) |
| Suivis avant la résolution automatique | nombre de relances avant que GLPI **résolve** le ticket |
| Gabarit de suivi | message de **relance** |
| Gabarit de solution | message de **résolution automatique** |

→ Fini les tickets « dormants » qui faussent les indicateurs. Action automatique : `pendingreason_autobump_autosolve`.

### 5. Les calendriers et périodes de fermeture

**Où :** **Configuration > Intitulés > Calendrier**.

- **Périodes de fermeture** : jours fériés. **Récurrent = Oui** pour une date fixe (1ᵉʳ janvier, 1ᵉʳ mai, 8 mai, 14 juillet, 15 août, 1ᵉʳ novembre, 11 novembre, 25 décembre) ; **Non** pour les dates mobiles (**lundi de Pâques, Ascension, lundi de Pentecôte**), à ressaisir chaque année.
- **Calendrier** : onglet **Plages horaires** (par jour ou demi-journée) + onglet **Périodes de fermeture**.
- Le calendrier s'associe à l'**entité** (onglet **Assistance**) et au **niveau de services**.

!!! example "Pourquoi c'est essentiel"
    Un délai de résolution de **4 heures** se compte en **heures ouvrées (HO)**. Un ticket ouvert le **vendredi à 12 h**, avec un calendrier qui ferme à **13 h**, a encore **3 heures** à courir le **lundi** matin.

### 6. Les niveaux de services : SLA, OLA, TTO, TTR

**Où :** **Configuration > Niveaux de services**.

- Un **niveau de services** (SLM) est un **conteneur** : un nom + un **calendrier** + ses **SLA** et **OLA**.
- **SLA** = engagement envers le **client** → champs **TTO** et **TTR** du ticket.
- **OLA** = engagement d'une **équipe interne** pour tenir le SLA → champs **TTO interne** et **TTR interne**.

| Type | Signification | Question |
|---|---|---|
| **TTO** (*Time To Own*) | délai de **prise en charge** | « En combien de temps un technicien s'en occupe ? » |
| **TTR** (*Time To Resolve*) | délai de **résolution** | « En combien de temps c'est réglé ? » |

- **Durée maximale** en minutes, heures ou jours. L'option **« Fin de jour ouvré »** n'existe que pour une durée **en jours**.
- L'échéance est calculée sur le **calendrier** et **repoussée du temps passé En attente**.
- Onglets d'un SLA : **Niveaux d'escalade**, **Règles** (qui l'attribuent), **Tickets** (où il s'applique).

### 7. Les niveaux d'escalade

**Où :** SLA → onglet **Niveaux d'escalade**.

- **Exécution** exprimée **en négatif** = temps **restant avant l'échéance** (« **- 2 heures** »). Une valeur « échéance » s'exécute quand le délai est **atteint**.
- Chaque niveau a ses **critères** (ex. Catégorie **sous** Internet ET Type **est** Incident) et ses **actions** : **assigner** urgence / impact, **recalculer** la priorité, **ajouter** un groupe ou un observateur.

| Exemple (SLA Internet, TTR 4 h) | Action |
|---|---|
| - 2 heures | urgence et impact **Hauts**, priorité recalculée, + groupe **N2** → **escalade fonctionnelle** |
| - 1 heure | urgence et impact **Très hauts**, + groupe **N3** |
| Échéance | + **responsable** en observateur → **escalade hiérarchique** |

### 8. Les règles métier pour les tickets

**Où :** **Administration > Règles > Règles métier pour les tickets**.

| Paramètre | Valeurs |
|---|---|
| Opérateur logique | **ET** (tous les critères) / **OU** (un seul suffit) |
| Actif | Oui / Non |
| Règle utilisée pour | **Ajouter** (création), **Mettre à jour** (modification, y compris par une escalade), **Ajouter / Mettre à jour** |
| Critères (opérateurs) | est, n'est pas, contient, commence par, finit par, expression rationnelle, existe, n'existe pas, **sous**, **pas sous** (pour les arborescences comme les catégories) |
| Actions | assigner un groupe, une urgence, un impact, un SLA ; **recalculer** la priorité ; **ajouter** un gabarit de tâche, un observateur… |

!!! warning "Deux comportements à connaître"
    - Les règles métier **ne s'arrêtent pas** à la première règle vérifiée : **toutes** celles qui correspondent s'appliquent, **dans l'ordre** de la liste. En cas de conflit sur un champ, c'est la **dernière** qui gagne.
    - En **mise à jour**, une règle n'est rejouée **que si un champ de ses critères a changé**. Exemple : un ticket reçu par e-mail **sans catégorie** ne déclenche aucune règle ; dès qu'on lui met une catégorie, la règle correspondante s'applique.

💡 Lien ITIL 4 : automatiser les tâches répétitives, c'est le principe directeur **« Optimiser et automatiser »**.

### 9. Le cron : le moteur de l'automatisation

Les escalades (`slaticket`, `olaticket`), la clôture automatique (`closeticket`), les relances (`pendingreason_autobump_autosolve`) et la relève des e-mails (`mailgate`) sont des **actions automatiques** (**Configuration > Actions automatiques**).

- Mode **GLPI** (par défaut) : elles ne tournent que lorsque quelqu'un **navigue** sur GLPI. Sans visite, rien ne s'exécute.
- Mode **CLI** (production) : lancées **chaque minute** par la crontab de **www-data**.

```bash
# en root (su -) sur le serveur Debian 12
crontab -u www-data -e
# ligne à ajouter :
* * * * * /usr/bin/php /var/www/glpi/front/cron.php > /dev/null 2>&1

crontab -u www-data -l      # vérifier
which php                   # chemin de l'interpréteur (ex. /usr/bin/php8.2)
```

Contrôle : **Configuration > Actions automatiques** (date de dernière exécution) et **Configuration > Générale > Système**.

### 10. Les statistiques

- Sur un ticket : onglet **Statistiques** (délais de prise en charge et de résolution, à comparer aux SLA).
- Globales : **Assistance > Statistiques** → **Global**, **Par ticket** (demandeur, technicien, groupe…), **Par caractéristiques matérielles**, **Par équipement** (repérer un matériel **défaillant**), problèmes et changements. Export possible.
- Ce sont les **KPI** du centre de services : nombre de tickets, en retard, durées moyennes, **satisfaction**.

### 11. Guider l'utilisateur avec des formulaires (Formcreator)

!!! info "GLPI 10 et GLPI 11"
    **Formcreator** est un **plugin** pour GLPI 10. Depuis **GLPI 11** (fin 2025), les **formulaires sont natifs** et Formcreator n'est plus maintenu (une migration est prévue par l'éditeur). Les **principes** restent les mêmes.

**Les étapes**

1. **Activer** le plugin (**Configuration > Plugins**).
2. Créer les **catégories de formulaire** (**Configuration > Intitulés > Catégories de formulaire**) : ce sont les **rayons** du catalogue. La catégorie **parente** doit exister avant ses enfants.
3. Créer le **formulaire** (**Administration > Formulaires**) : nom, catégorie, icône et couleurs, description, **en-tête**, **Actif**, **Visible**, **Accès direct depuis la page d'accueil**, **Formulaire par défaut dans le catalogue**.
4. Onglet **Questions** : des **sections** et des **questions** typées, avec des **conditions** d'affichage.
5. Onglet **Cibles** : ce que produit l'envoi (**ticket**, **changement** ou **problème**).

**Les conditions d'affichage** (sur une section ou une question)

| Condition | Effet |
|---|---|
| **Toujours visible** | toujours affiché |
| **Masqué par défaut, sauf si…** | caché tant qu'une réponse ne vérifie pas la condition |
| **Affiché par défaut, sauf si…** | affiché sauf si une réponse vérifie la condition |

Plusieurs critères se combinent par **ET / OU** : on construit un **arbre de diagnostic** (« L'imprimante est-elle allumée ? → Oui → Un message d'erreur ? … ») avant même l'intervention d'un technicien. Une condition ne peut viser qu'une question **déjà créée**.

**Les types de questions les plus utiles**

| Type | Usage |
|---|---|
| **Acteur** | choisir un utilisateur GLPI |
| **Boutons radio** / **Boîtes à cocher** | choix **unique** / **multiple** |
| **Sélection** / Sélection multiple | liste déroulante |
| **Texte** / **Zone de texte** | une ligne / plusieurs lignes (longueur limitable) |
| **Entier** / Flottant | nombre (bornes possibles) |
| **Date**, Heure, Date & heure | date et / ou heure |
| **Fichier** | pièce jointe |
| **Objet GLPI** | un objet du parc (imprimante, ordinateur…) → **lié au ticket** |
| **Intitulé** | une valeur des intitulés (lieu, catégorie…) |
| Courriel, Type de demande, Urgence | adresse vérifiée, incident / demande, urgence |
| Champs cachés : Adresse IP, Hostname, Champ masqué, Tags | collectés **sans saisie** |

**Le ticket cible**

| Propriété | Rôle |
|---|---|
| Titre, Description | construits avec les **balises** des réponses (par défaut : toutes les réponses) |
| Entité de destination | entité courante, **entité par défaut du demandeur**, entité spécifique… |
| Gabarit, SLA / OLA, Source | comme un ticket classique |
| Type | **spécifique** : Incident ou Demande |
| Catégorie ITIL, Lieu | à affecter |
| **Associated elements** | **égal à la réponse** d'une question Objet GLPI → l'objet est lié au ticket |
| Acteurs, Validation | demandeur, observateur, attribution ; validation éventuelle |
| Condition de création | toujours, **désactivé sauf si…**, **généré sauf si…** |

- Les tickets créés depuis un formulaire passent **par les règles métier** comme les autres.
- L'onglet **Formulaires** de l'**entité** règle le **catalogue de services** : mode d'assistance (**Assistance GLPI**, **catalogue simplifié**, **catalogue étendu**), formulaires affichés, compteurs, en-tête, tuiles…

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Gabarit de ticket** | champs **obligatoires / prédéfinis / masqués** ; lié aux **catégories ITIL** par type |
| **Catégorie ITIL** | décide du **gabarit**, du **groupe responsable**, de la **base de connaissances** ; visible ou non pour les utilisateurs |
| **Gabarits de tâche / solution / suivi** | réponses **homogènes** ; une règle peut ajouter une tâche automatiquement |
| **Raison d'attente** | relances **automatiques**, puis **résolution automatique** |
| **Calendrier** | plages horaires + périodes de fermeture → délais en **heures ouvrées** |
| **Niveau de services** | conteneur : calendrier + **SLA** (client) + **OLA** (interne) |
| **TTO / TTR** | délai de **prise en charge** / de **résolution** |
| **Niveau d'escalade** | exécuté **avant l'échéance** (« - 2 heures ») : urgence, priorité, groupe, observateur |
| **Règle métier** | critères → actions ; **toutes** les règles correspondantes s'appliquent, **dans l'ordre** |
| **Cron** | `* * * * * /usr/bin/php /var/www/glpi/front/cron.php` dans la crontab de **www-data** |
| **Formcreator** | catégorie → formulaire → sections / questions / **conditions** → **cible** ; natif en GLPI 11 |

### ⚠️ Les pièges

- **Sans cron**, aucune escalade, relance ni clôture automatique : en mode GLPI, les actions ne tournent que si quelqu'un navigue.
- Un ticket reçu **par e-mail** arrive **sans catégorie** : les règles d'incident basées sur la catégorie **ne s'appliquent pas** tant qu'on ne le catégorise pas.
- L'ordre des règles métier **compte** : la **dernière** règle appliquée l'emporte sur un même champ.
- **TTO ≠ TTR** : prise en charge et résolution sont **deux engagements** différents.
- **SLA ≠ OLA** : le SLA engage envers le **client**, l'OLA est **interne**.
- Le temps passé **En attente** **repousse** l'échéance du SLA.
- « Fin de jour ouvré » n'apparaît **que** pour une durée **en jours**.
- Les jours fériés **mobiles** (Pâques, Ascension, Pentecôte) ne sont **pas récurrents**.
- Un texte de gabarit qui annonce « clôture sous 7 jours » doit correspondre au **délai de clôture** réglé dans l'**entité**.
- Dans Formcreator, une condition ne peut viser qu'une question **déjà créée** : construire les sections **dans l'ordre**.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Ton SLA de résolution est de 4 heures, calendrier 8h30-12h30 / 14h00-18h00. Un incident arrive à 11h30. Quelle est l'échéance ?"
    De 11h30 à 12h30 : **1 heure**. Pause de midi non comptée. Il reste **3 heures** à partir de 14h00 → échéance à **17h00** le même jour.

??? question "2. Tes niveaux d'escalade ne se déclenchent jamais, alors que les tickets dépassent leur échéance. Que vérifies-tu en premier ?"
    Le **cron** : **Configuration > Actions automatiques** → `slaticket` en mode **CLI**, date de dernière exécution récente, et la ligne `cron.php` dans `crontab -u www-data -l`.

??? question "3. Deux règles métier s'appliquent au même ticket : la première met l'urgence à Basse, la seconde à Haute. Quelle urgence obtient le ticket ?"
    **Haute** : les règles métier s'appliquent **toutes**, **dans l'ordre** de la liste, et la **dernière** l'emporte. Il faut revoir l'ordre ou les critères.

??? question "4. Ta direction ne veut plus que les utilisateurs choisissent l'urgence. Que fais-tu ?"
    Dans les **gabarits de tickets**, mettre **Urgence** (et **Impact**) en **champs masqués**. Ce sont alors les **règles métier** qui les renseignent selon la catégorie, puis la **priorité** est recalculée.

??? question "5. Dans un formulaire, tu veux que la question « Saisie du message d'erreur » n'apparaisse que si l'utilisateur a répondu Oui à « Message d'erreur ». Quelle condition ?"
    **Masqué par défaut, sauf si** → question « Message d'erreur » → **=** → **Oui**. La question « Message d'erreur » doit avoir été créée **avant**.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-13-assistance-traitement-automatise-des-tickets"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-13-assistance-traitement-automatise-des-tickets-data">
[
  {
    "question": "Dans un gabarit de ticket, que devient un champ « masqué » ?",
    "options": [
      "Il est supprimé de la base de données",
      "Il est invisible dans les deux interfaces et renseigné par les règles",
      "Il n'est visible que par l'administrateur",
      "Il est rempli par l'utilisateur à la fin"
    ],
    "correctIndex": 1,
    "explanation": "Un champ masqué (urgence, impact, SLA…) n'apparaît ni dans l'interface standard ni dans l'interface simplifiée : ce sont les règles métier qui le remplissent."
  },
  {
    "question": "Que détermine la catégorie ITIL choisie pour un ticket ?",
    "options": [
      "Uniquement la couleur du ticket",
      "Le gabarit utilisé, le groupe responsable et le lien avec la base de connaissances",
      "Le mot de passe du demandeur",
      "L'entité racine"
    ],
    "correctIndex": 1,
    "explanation": "La catégorie ITIL pointe vers un gabarit selon le type, un technicien et un groupe responsables, une catégorie de base de connaissances ; via les règles, elle fixe aussi l'urgence et le SLA."
  },
  {
    "question": "Que signifie TTO dans un SLA GLPI ?",
    "options": [
      "Time To Own : délai de prise en charge",
      "Total Ticket Open : nombre de tickets ouverts",
      "Time To Order : délai de commande",
      "Time To Resolve : délai de résolution"
    ],
    "correctIndex": 0,
    "explanation": "TTO (Time To Own) est le délai de prise en charge ; TTR (Time To Resolve) est le délai de résolution. Ce sont deux engagements distincts."
  },
  {
    "question": "Quelle est la différence entre un SLA et un OLA dans GLPI ?",
    "options": [
      "Aucune, ce sont deux noms pour la même chose",
      "Le SLA engage envers le client, l'OLA est un accord avec une équipe interne pour tenir ce SLA",
      "L'OLA concerne uniquement les imprimantes",
      "Le SLA est interne, l'OLA est signé avec le client"
    ],
    "correctIndex": 1,
    "explanation": "Le SLA alimente les champs TTO et TTR du ticket (engagement client) ; l'OLA alimente le TTO interne et le TTR interne (engagement d'une équipe interne)."
  },
  {
    "question": "Un niveau d'escalade a une exécution de « - 2 heures ». Quand s'exécute-t-il ?",
    "options": [
      "2 heures après la création du ticket",
      "2 heures avant l'échéance du SLA",
      "2 heures après l'échéance",
      "Toutes les 2 heures"
    ],
    "correctIndex": 1,
    "explanation": "Les durées d'exécution sont exprimées en négatif : c'est le temps restant avant l'échéance. Le niveau agit pour éviter le dépassement."
  },
  {
    "question": "Pourquoi un calendrier est-il indispensable à un SLA ?",
    "options": [
      "Pour afficher la date du jour",
      "Parce que les délais se décomptent en heures ouvrées, hors fermetures",
      "Pour planifier les congés des techniciens",
      "Il n'est pas indispensable"
    ],
    "correctIndex": 1,
    "explanation": "L'échéance est calculée sur les plages horaires et les périodes de fermeture du calendrier : un ticket du vendredi midi peut avoir son échéance le lundi."
  },
  {
    "question": "Comment s'appliquent les règles métier pour les tickets ?",
    "options": [
      "Seule la première règle vérifiée s'applique",
      "Toutes les règles dont les critères correspondent s'appliquent, dans l'ordre ; la dernière l'emporte en cas de conflit",
      "Une seule règle au hasard",
      "Seule la dernière règle de la liste s'applique toujours"
    ],
    "correctIndex": 1,
    "explanation": "Contrairement à d'autres familles de règles, les règles métier des tickets ne s'arrêtent pas à la première : l'ordre de la liste compte."
  },
  {
    "question": "Un ticket créé par e-mail n'a reçu aucune règle métier. Quelle est la cause la plus probable ?",
    "options": [
      "Le collecteur est en panne",
      "Le ticket n'a pas de catégorie, or les règles reposent sur la catégorie",
      "Les e-mails ne peuvent jamais créer de ticket",
      "Le demandeur n'a pas de mot de passe"
    ],
    "correctIndex": 1,
    "explanation": "Un ticket collecté arrive sans catégorie. Dès qu'on le catégorise, la règle utilisée pour Mettre à jour se déclenche, car un champ de ses critères a changé."
  },
  {
    "question": "Quelle ligne de crontab de www-data lance les actions automatiques de GLPI chaque minute ?",
    "options": [
      "@reboot systemctl restart glpi",
      "* * * * * /usr/bin/php /var/www/glpi/front/cron.php > /dev/null 2>&1",
      "0 0 * * * apt update",
      "*/5 * * * * mysql glpidata"
    ],
    "correctIndex": 1,
    "explanation": "cron.php exécute les actions automatiques en mode CLI : escalades, clôture automatique, relances, relève des collecteurs."
  },
  {
    "question": "À quoi sert une raison d'attente ?",
    "options": [
      "À supprimer un ticket",
      "À relancer automatiquement l'utilisateur, puis à résoudre le ticket sans réponse",
      "À changer la catégorie",
      "À fermer GLPI la nuit"
    ],
    "correctIndex": 1,
    "explanation": "La raison d'attente définit la fréquence des relances, leur nombre avant résolution automatique, et les gabarits de suivi et de solution utilisés."
  },
  {
    "question": "Dans Formcreator, que produit la cible d'un formulaire ?",
    "options": [
      "Un ticket, un changement ou un problème",
      "Un compte utilisateur",
      "Une sauvegarde de la base",
      "Un plugin"
    ],
    "correctIndex": 0,
    "explanation": "La cible transforme les réponses en objet de l'assistance. Les tickets ainsi créés passent ensuite par les règles métier."
  },
  {
    "question": "Quelle condition d'affichage cache une question tant qu'une autre réponse n'est pas « Oui » ?",
    "options": [
      "Toujours visible",
      "Affiché par défaut, sauf si…",
      "Masqué par défaut, sauf si…",
      "Obligatoire"
    ],
    "correctIndex": 2,
    "explanation": "« Masqué par défaut, sauf si » affiche l'élément uniquement quand la condition est vérifiée : c'est la base d'un arbre de diagnostic."
  },
  {
    "question": "Which GLPI feature automatically raises the urgency and adds a level-2 group to a ticket two hours before its resolution deadline?",
    "options": [
      "A ticket template",
      "An escalation level of the SLA",
      "A knowledge base article",
      "A closing period"
    ],
    "correctIndex": 1,
    "explanation": "Escalation levels belong to an SLA: with an execution of minus 2 hours, they apply actions such as raising urgency, recalculating priority and adding a technician group."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-13-assistance-traitement-automatise-des-tickets",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-13-assistance-traitement-automatise-des-tickets-data",
    });
  });
</script>
