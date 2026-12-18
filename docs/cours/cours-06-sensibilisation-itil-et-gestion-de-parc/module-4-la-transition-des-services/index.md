# Module 4 : La transition des services

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Comprendre comment un service passe **en production** sans casser l'existant : la **gestion des changements** (RFC, CAB, types de changement), les **éléments de configuration** et la **CMDB**, les **déploiements** et la **gestion de la connaissance**.

!!! abstract "En clair"
    Mettre à jour un serveur, ajouter un logiciel, changer un pare-feu : chaque modification peut provoquer une panne. ITIL impose de **demander** (RFC), de **faire valider**, de **tester**, de **planifier**, puis de **mettre à jour l'inventaire** (CMDB). Rien ne change « en douce ».

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 3 · compétence 10 : Mettre à jour les éléments de l'infrastructure** (une mise à jour est un **changement**) et **CCP 1 · compétence 3** (traçabilité, base de connaissances).

**① La vie d'une demande de changement**

```mermaid
flowchart TD
    R["📝 RFC<br/>demande de changement"] --> F["Filtrage, classification,<br/>priorité = impact × urgence"]
    F --> Q{"Type ?"}
    Q -->|"standard"| S["Pré-approuvé :<br/>procédure connue"]
    Q -->|"normal"| CAB["CAB<br/>comité qui évalue"]
    Q -->|"urgent"| E["ECAB<br/>comité d'urgence"]
    CAB --> P["Préparation, tests,<br/>mise en production"]
    S --> P
    E --> P
    P --> PIR["PIR<br/>bilan après mise en production"]
    PIR --> M["Mise à jour de la CMDB"]
```

**② Changement standard, normal ou urgent ?**

```mermaid
flowchart TD
    A{"Action connue, documentée,<br/>déjà testée, peu risquée ?"} -- oui --> S["Standard<br/>pré-approuvé"]
    A -- non --> B{"Urgence exceptionnelle ?"}
    B -- oui --> U["Urgent<br/>validé par l'ECAB"]
    B -- non --> N["Normal<br/>évalué par le CAB"]
```

**③ Où sont rangées les informations ?**

```mermaid
flowchart LR
    CI["CI<br/>élément de configuration<br/>PC, serveur, logiciel, contrat…"] --> CMDB["CMDB<br/>base des CI et<br/>de leurs relations"]
    CMDB --> CMS["CMS<br/>outils qui regroupent<br/>plusieurs CMDB"]
    DML["DML<br/>bibliothèque sécurisée<br/>des logiciels et licences"] --> CMS
```

## 📖 Cours consolidé

### 1. La transition des services

**But** : **mettre en production** les services nouveaux ou modifiés, en respectant la conception, les coûts, la qualité, la sécurité et les délais. Tout commence par une **RFC** (*Request For Change*).

Ses processus : gestion des **changements** · gestion des **actifs et des configurations** · **planification** et support à la transition · **évaluation** des changements · **validation et tests** · gestion des **déploiements et mises en production** · gestion de la **connaissance**.

### 2. La gestion des changements

Un **changement** = l'**ajout**, la **modification** ou le **retrait** d'un élément du système d'information.

**Les 7 R** à se poser : **R**aised (qui demande ?) · **R**eason (pourquoi ?) · **R**eturn (quel gain ?) · **R**isks (quels risques ?) · **R**esources (quels moyens ?) · **R**esponsible (qui en répond ?) · **R**elationship (lien avec d'autres changements ?).

**Une RFC contient** : un identifiant unique, la date, le demandeur, une **priorité proposée (impact × urgence)**, la description, les **risques**, les dates de mise en place, les ressources nécessaires.

| Type | Caractéristiques | Qui autorise ? |
|---|---|---|
| **Standard** | Connu, documenté, testé, faible risque, dans un catalogue de changements pré-autorisés | **Pré-approuvé** |
| **Normal** | Évaluation complète nécessaire | Le **CAB** |
| **Urgent** | Exceptionnel, procédures raccourcies | L'**ECAB** |

| Sigle | Sens |
|---|---|
| **CAB** | *Change Advisory Board* : comité qui évalue les changements normaux |
| **ECAB** | *Emergency CAB* : comité qui autorise les changements urgents |
| **PIR** | *Post Implementation Review* : bilan après la mise en production |

### 3. Actifs et configurations

- Un **CI** (*Configuration Item*) = un composant qui contribue à un service : **matériel**, **logiciel**, équipement **réseau**, téléphonie, **contrat**, **documentation**, procédure… Il a un type, des **attributs** et des **relations** avec d'autres CI.
- La **CMDB** (*Configuration Management DataBase*) enregistre les CI ; le **CMS** regroupe plusieurs CMDB ; la **DML** (*Definitive Media Library*) stocke en sécurité les **logiciels** de référence, leurs médias et leurs **licences**.
- Activités : **identifier** (étiqueter, définir les attributs) · **contrôler** · suivre les **états** · **vérifier et auditer** (les données sont-elles à jour ?).

💡 Dans GLPI, le **parc** (ordinateurs, logiciels, réseau, contrats) joue le rôle de la CMDB.

### 4. Mises en production et déploiements

| Mode | Principe |
|---|---|
| **Push** | Le centre **envoie** la mise à jour vers les postes |
| **Pull** | La mise à jour est **mise à disposition** ; l'utilisateur la lance |
| **Big bang** | Tout le monde **en une fois** |
| **Par phases** | Par **groupes**, selon un plan |
| **Manuel / automatique** | Par un technicien / sans intervention (conseillé) |

Les autres processus : l'**évaluation** mesure l'impact et produit la **PIR** · la **validation et les tests** produisent les **procès-verbaux de recette** · la **planification** gère les ressources de la transition.

### 5. La gestion de la connaissance

But : donner **la bonne information**, au **bon niveau de détail**, à la **bonne personne**, pour décider vite et **ne pas résoudre deux fois le même problème**. L'outil : le **SKMS** (*Service Knowledge Management System*), dont fait partie la **base de connaissances**.

📌 Une base de connaissances **utilisée** vaut mieux qu'une base énorme que personne ne lit.

### 6. 📚 Le détail du support de cours

#### La transition : objectif et rôle

**Objectif** : la **mise en production** des services **nouveaux ou améliorés**.

**Son rôle :**

- mettre en production **en respectant les livrables de la conception** et **les coûts** : réalisation, construction, **test**, **validation** et **déploiement** ;
- **prévoir et gérer les ressources** nécessaires ;
- **produire la documentation** ;
- **surveiller et améliorer** les services ;
- respecter les critères de **qualité**, de **sécurité** et les **délais** ;
- prendre en compte et améliorer la **perception client**.

#### La gestion des changements

**Ses objectifs :**

- s'assurer que les procédures de traitement des changements sont **efficaces, voire efficientes** ;
- s'assurer que les modifications des **CI** sont bien **enregistrées dans le CMS** ;
- répondre aux évolutions demandées par les clients **en minimisant les risques d'interruption** et **en maximisant la valeur** fournie.

**Définition complète** : l'ajout, la modification ou le retrait d'**un ou plusieurs CI** du SI, **ou d'un ou plusieurs services** fournis par ce SI.

**D'où vient un changement ?**

- des **correctifs** (après un évènement, un incident, un problème…) ;
- la **législation** ;
- l'**organisation** ;
- des **directives** ou des **standards** ;
- des **évolutions** de services existants ;
- de **nouveaux services** ;
- un **nouveau modèle de sourcing** (externalisation…) ;
- une **innovation technologique**…

**La demande de changement :**

- **Tous les clients** peuvent émettre une demande de changement, mais elle **ne sera pas forcément acceptée**.
- **Toute** demande de changement doit être **formalisée par une RFC**.
- Une RFC formalise la modification d'**un ou plusieurs CI**.

**La priorité d'un changement** (priorité = impact × urgence) :

| Impact ↓ / Urgence → | **Élevée** | **Moyenne** | **Faible** |
|---|---|---|---|
| **Élevé** | 1 | 2 | 3 |
| **Moyen** | 2 | 3 | 4 |
| **Faible** | 3 | 4 | 5 |

| Code | Description | Dans GLPI | Priorité du changement |
|---|---|---|---|
| **1** | Critique | Très haute | **Urgent / critique** |
| **2** | Élevée | Haute | **Urgent** |
| **3** | Moyenne | Moyenne | **Normal** |
| **4** | Faible | Basse | **Normal** |
| **5** | Très faible | Très basse | **Standard / planifié** |

👉 Astuce : sur la grille, la priorité se lit en **additionnant** : impact élevé (1) + urgence moyenne (2) − 1 = **2**. Chaque case = ligne + colonne − 1.

**Les types de changement, précisions :**

- **Standard** : actions connues, documentées, **déjà réalisées et testées** · risques faibles et maîtrisés · **pré-approuvé** · référencé dans un **mini-catalogue de changements pré-autorisés**.
- **Normal** : **évaluation complète** et **autorisation du CAB** avant la réalisation.
- **Urgent** : urgence **exceptionnelle**, validée par l'**ECAB** · on **court-circuite les procédures** (réalisation, mise en œuvre, documentation, tests).

**Le cycle de vie d'un changement** (schéma du support, avec ses 4 colonnes : demandeur, gestion des changements, gestion de la mise en production, gestion des actifs et configurations) :

```mermaid
flowchart TD
    RFC["📝 Demandeur : RFC"] --> FI["Filtrage"]
    FI --> CL["Classification"]
    CL --> PR["Priorisation"]
    PR --> PE["Préparation<br/>(script de procédure)"]
    PE --> BP["Bilan de préparation"]
    BP --> TE["Test<br/>exploitabilité, utilisabilité"]
    TE --> BT["Bilan de test"]
    BT --> CAB{"CAB"}
    CAB -->|"abandon"| AB["Retour au demandeur"]
    CAB -->|"report"| FI
    CAB -->|"accepté"| MEP["Mise en production"]
    MEP --> PIR{"PIR"}
    PIR -->|"abandon"| AB
    PIR --> MAJ["MAJ de la CMDB"]
    MAJ --> CLO["Clôture"]
```

| Sigle | Définition du support |
|---|---|
| **CI** | Composant du SI qui contribue à la fourniture d'un ou plusieurs services |
| **CMS** | Logiciel de gestion des CI, de la base de connaissances… (voir l'encadré ci-dessous) |
| **CAB** | Comité **consultatif** qui **évalue** et **donne un avis** sur les changements **normaux** |
| **ECAB** | Comité qui **autorise** le traitement d'un changement **en urgence** |
| **PIR** | Comité qui **analyse les résultats** des mises en production |

!!! warning "CMS : deux développements dans le support"
    Le support écrit d'abord **CMS = *Content Management System*** (page sur la gestion des changements), puis **CMS = *Configuration Management System*** (page sur les configurations). En ITIL, le bon sens est ***Configuration Management System*** : l'ensemble d'outils qui gère les données de configuration. *Content Management System* désigne d'habitude un outil de création de sites web (WordPress…). Retiens les deux, et sache dire lequel est le sens ITIL.

#### La gestion des actifs de services et des configurations

**Son objectif :**

- **identifier, contrôler et enregistrer** les actifs et les CI (et leurs **« baselines »**, les versions de référence) ;
- éditer des **rapports** sur leur état ;
- les **auditer et vérifier** ;
- **protéger leur intégrité** ;
- gérer un **CMS** (*Configuration Management System*).

**Un CI** est identifiable par un **type** et un **ensemble d'attributs**, et il peut avoir des **relations** avec d'autres CI : de **situation**, **physiques** et **fonctionnelles**.

**Les 10 exemples de CI du support :**

| | |
|---|---|
| Composants **matériels** | Composants **d'infrastructure** |
| Composants **logiciels** | **Ressources utilisateurs** |
| Équipements **réseau** | Éléments **environnementaux** (climatisation, onduleur…) |
| Équipements **téléphoniques** | **Documentations** |
| **Contrats** de service | **Procédures** d'exploitation |

**Les activités :**

| Phase | Ce qu'on fait |
|---|---|
| **Planification initiale** | Définir le **périmètre**, la stratégie, la **politique** · analyser l'**existant** (outils et données : sont-elles vraies et à jour ?) · choisir, configurer et **modéliser le CMS/CMDB** (types de CI, attributs, relations) · **chargement initial** · nommer le **propriétaire** et les acteurs clés · **former** les collaborateurs |
| **Planification itérative** | **Charger** les CMDB · **ajuster** les procédures, rôles et responsabilités |
| **Identification** | Sélectionner, identifier et définir les CI · fixer le **niveau de granularité** et les baselines · **étiqueter** les composants physiques |
| **Contrôle des CI** | Seuls les CI **autorisés et identifiables** sont enregistrés, **avec leur documentation** (relations, attributs, liens) |
| **Gestion des états** | **Rapports** sur l'état des CI |
| **Vérifications et audits** | Les activités suivent-elles le processus ? Les informations sont-elles **fraîches** ? Les données sont-elles **disponibles** ? |

**Les 3 outils :**

| Outil | Ce que c'est |
|---|---|
| **CMDB** (*Configuration Management DataBase*) | La **base de données** de l'outil de gestion, qui contient les **enregistrements des CI** |
| **CMS** (*Configuration Management System*) | **Ensemble d'outils** pour gérer les données de configuration · prend les données de **plusieurs CMDB** pour former une **CMDB fédérée** |
| **DML** (*Definitive Media Library*) | **Lieu de stockage sécurisé** des **CI logiciels** · référence pour tous les logiciels : **médias**, **documentations** et **clés de licence** |

#### Les mises en production et les déploiements

- Valide, organise et planifie le déploiement des services (nouveaux ou mis à jour) **de façon « industrielle »**, en garantissant la valeur, **dans le respect des SLA**.
- **Crée et fournit le document** destiné à l'exploitation des services.
- S'assure que les utilisateurs ont reçu **les informations** et sont **formés**.
- Gère les **versions**, la **convention de nommage**, la **RACI**, les **délais**…

**La RACI d'exemple du support :**

| | Fonction 1 | Fonction 2 | Fonction 3 |
|---|---|---|---|
| **Activité 1** | A | R, C | C |
| **Activité 2** | A, I | R | C |
| **Activité 3** | A | R | C |
| **Activité 4** | A | R | C, I |
| **Activité 5** | A | R | C, I |

Les définitions de ce support : **R** = qui **réalise** la tâche · **A** = **le responsable, celui qui valide** · **C** = consulté **comme expert** · **I** = qui doit **forcément** être informé. Une même fonction peut cumuler deux lettres (« R, C »).

**Les modes de déploiement, mot pour mot :**

- **Push** : à l'initiative **d'un centre** vers les sites utilisateurs cibles : la mise à jour part vers **tous les utilisateurs concernés**.
- **Pull** : mis à disposition **sur un serveur** ; les utilisateurs lancent le déploiement **à leur convenance**.
- **Big bang** : **en une seule opération** vers tous les utilisateurs.
- **Par phase** : selon un plan, en tenant compte des **périmètres définis par le client**.
- **Manuel** : avec le personnel de la DSI, **avec contrôles et surveillance**.
- **Automatique** : **fortement conseillé**, sans l'aide du personnel de la DSI.

**Les 3 autres processus :**

| Processus | Précisions du support |
|---|---|
| **Évaluation des changements** | Mesure l'**impact** (effets et risques) · crée la **PIR** · **indépendante** de la gestion des changements |
| **Validation et tests** | Garant du bon fonctionnement et de la gestion des erreurs trouvées en **intégration**, **préproduction** et **post-mise en production** · produit les **procès-verbaux de recette** : fonctionnelle, performance, exploitabilité, service régulier |
| **Planification et support à la transition** | **Organise** les changements de services et gère les **ressources** (humaines et matérielles) |

#### La gestion de la connaissance

**Ses objectifs :**

- donner l'information à un collaborateur **avec la granularité dont il a besoin** ;
- fournir une information **compréhensible et fiable** ;
- permettre une **prise de décision** à tout moment du cycle de vie, de façon **optimisée et fiable** (efficience) ;
- **enregistrer les situations déjà connues** ;
- mettre en place et faire vivre le **SKMS** (*Service Knowledge Management System*) ;
- gérer l'information ;
- s'assurer de la **bonne utilisation** de la base.

**Gérer l'information :**

1. identifier les **exigences**, contraintes et spécifications des données ;
2. définir une **architecture** pour les supporter ;
3. choisir les **outils** adaptés ;
4. écrire les **procédures** qui font vivre ces données ;
5. faire un **état des lieux** précis de la gestion de la connaissance, et en comprendre les spécificités pour bâtir une solution adaptée ;
6. **évaluer la performance** des bases et proposer des améliorations.

**Bien utiliser la base :**

- vérifier que ce qu'on a mis en place **sert vraiment** et que les collaborateurs **l'utilisent** ;
- comprendre **qui partage** et **qui capitalise** la connaissance de l'entreprise ;
- 📌 **l'important n'est pas une base qui contient beaucoup d'informations, mais une base qui est utilisée** ;
- gérer la **promotion**, l'**information** et la **formation** sur les bases.

### 7. 📚 ITIL 4 : l'habilitation des changements (nouveau support RES24_0070B)

**Objectif** : définir comment les changements sont **évalués**, **autorisés** et **planifiés** avant leur mise en œuvre · périmètre défini par **chaque organisation** · trouver l'**équilibre** entre les **bénéfices** attendus et les **risques**.

- **Changement** (ITIL 4) : **ajout, modification ou retrait** de tout élément (matériel, logiciel…) pouvant avoir un effet **direct ou indirect** sur les services. Il est formalisé par une **RFC** (*Request For Change*).
- ITIL 4 a renommé la « gestion des changements » en **habilitation des changements** (*change enablement*) : le but est de **maximiser le nombre de changements réussis** en les **facilitant**, tout en maîtrisant les risques, et **non de freiner** les évolutions.
- ⚠️ Ne confonds pas la **RFC d'ITIL** (*Request For Change*) avec les **RFC** (*Request For Comments*) qui normalisent les **protocoles réseau** (RFC 791 pour IPv4…).
- 👉 Dans GLPI : **Assistance > Changements**, avec **analyse d'impact**, **plan de déploiement**, **plan de retour arrière** et **validations**.

| Terme ITIL 4 | Définition |
|---|---|
| **CI** | Composant qui doit être **géré** pour fournir un ou plusieurs services |
| **CMS** | Système de gestion des configurations : CI, **CMDB**, liens avec la base de connaissances… |
| **Autorité de changement** | **Personne ou groupe** chargé d'**autoriser** un changement |
| **CAB** | Comité **consultatif** qui évalue les changements **normaux** et donne un avis |
| **ECAB** | Comité **restreint** qui autorise un changement **en urgence** |
| **RFC** | Demande de changement |
| **Calendrier des changements** | Planification des changements **normaux et standards** : évite les **conflits** et **informe** les utilisateurs |

!!! info "CAB ou autorité de changement ?"
    **CAB** et **ECAB** sont des termes **hérités d'ITIL v3**, toujours très répandus en entreprise. ITIL 4 parle plutôt d'**autorité de changement** : selon le **type** et le **risque**, l'autorisation peut venir d'**une personne**, d'**une équipe**, d'**un comité**, ou être **automatisée** (pipelines DevOps). Le CAB n'est donc **plus un passage obligé** pour tous les changements.

**Les trois types de changements, version ITIL 4 :**

| Type | Caractéristiques | Autorisé par | Exemple du support |
|---|---|---|---|
| **Normal** | **Planifié** · évaluation et suivi plus ou moins poussés selon les **risques**, la **complexité** et l'**effort** | Une **autorité de changement** (traditionnellement le **CAB**) | Ajouter une **baie de stockage** et **200 To** dans un centre de données (coûts, travaux en salle, migration de données) |
| **Urgent** | À mettre en œuvre **dès que possible** : faille de sécurité, incident de criticité élevée | L'**autorité d'urgence** (**ECAB**) | Corriger la faille **Log4Shell** (CVE-2021-44228, décembre 2021) dans la bibliothèque Java **Log4j** : exécution de code à distance, exploitation massive |
| **Standard** | **Pré-autorisé**, faible risque, bien maîtrisé et **documenté** | Personne à chaque fois : la validation technique est faite **une fois pour toutes** | Attribuer un **ordinateur de bureau avec deux écrans** à un nouveau collaborateur |

- **Standard** : actions connues, documentées, **déjà réalisées et testées** · risques faibles · ressources et **coûts connus** · seule une **validation budgétaire** peut rester, gérée par le **demandeur** · déclenchement **clairement défini**. Des **formulaires prédéfinis** forment un **mini-catalogue** de changements pré-autorisés (installer un poste, configurer un serveur, remplacer une imprimante), souvent traités comme des **demandes de service**.
- **Urgent** : urgence **exceptionnelle**, demandée par l'émetteur de la RFC · procédures **raccourcies** (documentation **après coup**, tests **réduits au minimum**) · **procédure de retour arrière obligatoire** · peut **désorganiser** d'autres services : il doit rester **rare**.

**La gestion du risque** : **risque = impact × probabilité** de survenue.

| Impact ↓ / Probabilité → | **Élevée** | **Moyenne** | **Faible** |
|---|---|---|---|
| **Élevé** | 1 | 2 | 3 |
| **Moyen** | 2 | 3 | 4 |
| **Faible** | 3 | 4 | 5 |

*Matrice 3 × 3 d'exemple : 1 = risque le plus élevé.* Chaque organisation choisit sa **précision** (plus de lignes, de colonnes, de niveaux que rouge, orange, vert). 👉 Le **niveau de risque** détermine le **type** de changement et son **autorité** : risque faible et maîtrisé → changement **standard** ; risque élevé → évaluation **approfondie**.

**La matrice RACI, définitions du nouveau support :**

| Lettre | Rôle | Combien ? |
|---|---|---|
| **R** · *Responsible* (réalise) | Chargé de **réaliser** l'action pour le compte de A | **Au moins un** par action (plusieurs possibles) |
| **A** · *Accountable* (rend des comptes) | **Autorise** l'action, rend compte de son avancement, en **assume la responsabilité** | **Un seul** par action |
| **C** · *Consulted* (est consulté) | Donne un **avis** pendant l'action, qui doit être **pris en compte** | Optionnel |
| **I** · *Informed* (est informé) | Prend connaissance de l'action, de son déroulement et de son **résultat** | Optionnel |

La RACI n'est **pas propre à ITIL** (gestion de projet, autres référentiels). Règle d'or : **un seul A par activité** ; si plusieurs personnes sont « accountable », **personne ne l'est vraiment**.

**Exemple du support : installer une solution GLPI** (volontairement réduit, pédagogique) :

| Activité | Resp. infrastructure | Équipe système | Équipe réseau | Équipe support | Client |
|---|---|---|---|---|---|
| Installation du serveur en centre de données | **A** | R | I | C | I |
| Installation et configuration du système | **A** | R | C | I | |
| Installation de la base de données | **A** | R | | I | |
| Installation et configuration de GLPI | I | **R, A** | | I | |
| Tests de GLPI | I | **R, A** | | C | |
| Recette client | I | I | | **A** | R |
| Mise en production | C | R | I | **R, A** | R |

*Dans les lignes incomplètes, la colonne vide est déduite de l'ordre des lettres du tableau d'origine.*

!!! warning "Vérifie toujours : un A et au moins un R par ligne"
    Le support demande de contrôler qu'il y a **un seul A** et **au moins un R** sur chaque ligne. Lis la ligne **« Recette client »** : le **client réalise** la recette (**R**), l'**équipe support** en **répond** (**A**). Et quand une équipe porte **« R, A »**, elle fait le travail **et** en répond.

**L'essentiel** : trois types (urgent, normal, standard) · les changements **standards pré-autorisés** délivrent vite des services maîtrisés · le **risque** = impact × probabilité · une bonne gestion des **CI** est essentielle : **sans CMDB à jour**, impossible d'évaluer l'impact d'un changement (on ne sait pas quels services dépendent du CI modifié).

👉 La chaîne logique d'ITIL 4 à retenir : **événement → incident → problème → erreur connue → changement** (voir le [module 6](../module-6-les-publications-centrales-exploitation-des-services/index.md)).

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **RFC** | Demande de changement formalisée |
| **Priorité** | Impact × urgence |
| **Standard / normal / urgent** | Pré-approuvé / CAB / ECAB |
| **PIR** | Bilan après mise en production |
| **CI** | Tout composant qui contribue à un service |
| **CMDB** | Base des CI et de leurs relations |
| **DML** | Bibliothèque des logiciels et licences de référence |
| **Push / pull** | Envoyé / mis à disposition |
| **SKMS** | Système de gestion de la connaissance |
| **Habilitation des changements** | Nom ITIL 4 de la gestion des changements : faciliter les changements réussis |
| **Autorité de changement** | Qui autorise : personne, équipe, comité ou automate selon le risque |
| **Risque** | Impact × probabilité · il fixe le type de changement |
| **RACI** | Un seul A par activité, au moins un R |

### ⚠️ Les pièges

- Le **CAB** évalue les changements **normaux** ; l'**ECAB** autorise les **urgents** ; les **standards** sont **pré-approuvés**.
- Un **contrat** ou une **documentation** peuvent être des **CI**.
- Après un changement, on **met à jour la CMDB**, sinon l'inventaire devient faux.
- Le **CAB** est **consultatif** : il **évalue et donne un avis** · l'**ECAB** **autorise** l'urgence.
- **CMDB** = la base · **CMS** = les outils qui **fédèrent plusieurs CMDB** · **DML** = le coffre des **logiciels et licences**.
- L'**évaluation des changements** est **indépendante** de la gestion des changements.
- Priorité **5** (très faible) = changement **standard / planifié** ; priorités **1-2** = **urgent**.
- **Priorité** = impact × **urgence** · **risque** = impact × **probabilité** : deux matrices différentes.
- **RFC** en ITIL = *Request For Change* · **RFC** en réseau = *Request For Comments* (les normes des protocoles).
- Un changement **urgent** sans **plan de retour arrière**, c'est une faute : il est **obligatoire**.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Chaque mois, tu installes les correctifs Windows avec la même procédure testée. Quel type de changement ?"
    **Standard** : connu, documenté, testé, faible risque, donc **pré-approuvé**.

??? question "2. Une faille critique est exploitée sur le pare-feu ce matin. Le correctif doit passer avant ce soir. Qui autorise ?"
    C'est un changement **urgent** : il est autorisé par l'**ECAB**. On fera ensuite une **PIR** et on mettra à jour la **CMDB**.

??? question "3. Une RFC demande de remplacer le serveur de fichiers. Impact moyen, urgence faible. Quelle priorité, et quelle priorité de changement ?"
    Impact **moyen** + urgence **faible** → code **4** (faible, « Basse » dans GLPI) → changement **normal** : il passe par le **CAB**.

??? question "4. Rédige les 7 R de la RFC « installer un antivirus sur les 50 postes de la compta »."
    **Raised** : le responsable sécurité · **Reason** : postes non protégés · **Return** : moins d'infections, conformité · **Risks** : ralentissements, conflit avec un logiciel métier · **Resources** : licences, 1 technicien, 2 jours · **Responsible** : le chef de projet DSI · **Relationship** : lien avec la migration Windows prévue le mois suivant.

??? question "5. Classe ces changements : a) préparer le poste d'une nouvelle arrivante (procédure écrite, testée 50 fois) · b) migrer la messagerie vers le cloud · c) corriger ce soir une faille exploitée sur le VPN."
    a) **Standard** : pré-autorisé, documenté, sans risque particulier (souvent via un **formulaire** du catalogue) · b) **Normal** : coûts, risques, migration de données → évaluation par une **autorité de changement** (CAB) · c) **Urgent** : autorisé par l'**ECAB**, tests réduits, documentation après coup, **retour arrière obligatoire**.

??? question "6. Un changement a un impact élevé s'il échoue, mais une probabilité d'échec faible. Quel est son niveau de risque dans la matrice 3 × 3 du support ?"
    Impact **élevé** × probabilité **faible** → niveau **3** (risque moyen). Il ne sera pas pré-autorisé comme un standard : il demande une **évaluation**, mais pas forcément la plus lourde.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-4-la-transition-des-services"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-4-la-transition-des-services-data">
[
  {
    "question": "Que signifie RFC en ITIL ?",
    "options": [
      "Request For Change",
      "Rapid Fix Control",
      "Remote Function Call",
      "Release For Customer"
    ],
    "correctIndex": 0,
    "explanation": "Une RFC formalise toute demande de changement."
  },
  {
    "question": "Comment calcule-t-on la priorité d'un changement ou d'un incident ?",
    "options": [
      "Coût × durée",
      "Impact × urgence",
      "Nombre d'utilisateurs ÷ délai",
      "Risque + ressources"
    ],
    "correctIndex": 1,
    "explanation": "Priorité = impact × urgence."
  },
  {
    "question": "Qui évalue les changements normaux ?",
    "options": [
      "L'ECAB",
      "Le CAB",
      "Le centre de services seul",
      "L'utilisateur"
    ],
    "correctIndex": 1,
    "explanation": "Le CAB (Change Advisory Board) évalue les changements normaux ; l'ECAB autorise les urgents."
  },
  {
    "question": "Un changement connu, documenté, déjà testé et peu risqué est…",
    "options": [
      "Urgent",
      "Normal",
      "Standard",
      "Interdit"
    ],
    "correctIndex": 2,
    "explanation": "Le changement standard est pré-approuvé."
  },
  {
    "question": "Qu'est-ce qu'un CI ?",
    "options": [
      "Un incident critique",
      "Un composant qui contribue à un service (PC, logiciel, contrat…)",
      "Un comité de validation",
      "Un indicateur de qualité"
    ],
    "correctIndex": 1,
    "explanation": "Configuration Item : tout élément de configuration enregistré dans la CMDB."
  },
  {
    "question": "À quoi sert la CMDB ?",
    "options": [
      "À stocker les sauvegardes",
      "À enregistrer les éléments de configuration et leurs relations",
      "À envoyer les mises à jour",
      "À calculer le prix des services"
    ],
    "correctIndex": 1,
    "explanation": "La Configuration Management DataBase est l'inventaire des CI et de leurs liens."
  },
  {
    "question": "Une mise à jour est mise à disposition sur un serveur et l'utilisateur la lance quand il veut. Quel mode de déploiement ?",
    "options": [
      "Push",
      "Pull",
      "Big bang",
      "Manuel"
    ],
    "correctIndex": 1,
    "explanation": "En pull, l'utilisateur déclenche lui-même ; en push, le centre envoie."
  },
  {
    "question": "Que fait la PIR ?",
    "options": [
      "Elle autorise les changements urgents",
      "Elle analyse les résultats après la mise en production",
      "Elle stocke les licences",
      "Elle crée les tickets"
    ],
    "correctIndex": 1,
    "explanation": "Post Implementation Review : le bilan après la mise en production d'un changement."
  },
  {
    "question": "Impact élevé et urgence faible : quel code de priorité ?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "Sur la grille du support : impact élevé (ligne 1) + urgence faible (colonne 3) − 1 = 3, priorité moyenne, changement normal."
  },
  {
    "question": "Qui peut émettre une demande de changement ?",
    "options": [
      "Seulement le DSI",
      "Tous les clients, sans garantie qu'elle soit acceptée",
      "Seulement le CAB",
      "Seulement les techniciens de niveau 3"
    ],
    "correctIndex": 1,
    "explanation": "Tous les clients sont habilités à émettre une demande, qui doit être formalisée par une RFC, mais elle peut être refusée."
  },
  {
    "question": "Quel outil fédère les données de plusieurs CMDB ?",
    "options": [
      "La DML",
      "Le CMS (Configuration Management System)",
      "La KEDB",
      "Le CAB"
    ],
    "correctIndex": 1,
    "explanation": "Le CMS est un ensemble d'outils qui prend les données de plusieurs CMDB pour former une CMDB fédérée."
  },
  {
    "question": "Où sont stockés les médias, documentations et clés de licence des logiciels de référence ?",
    "options": [
      "Dans la DML (Definitive Media Library)",
      "Dans la KEDB",
      "Dans le SLA",
      "Dans la PIR"
    ],
    "correctIndex": 0,
    "explanation": "La DML est le lieu de stockage sécurisé des CI logiciels."
  },
  {
    "question": "Quel mode de déploiement le support conseille-t-il fortement ?",
    "options": [
      "Manuel",
      "Automatique",
      "Big bang",
      "Aucun"
    ],
    "correctIndex": 1,
    "explanation": "Le déploiement automatique (sans l'aide du personnel de la DSI) est fortement conseillé."
  },
  {
    "question": "Quels procès-verbaux produit le processus « validation et tests » ?",
    "options": [
      "Des PV de recette : fonctionnelle, performance, exploitabilité, service régulier",
      "Des factures",
      "Des SLA",
      "Des tickets d'incident"
    ],
    "correctIndex": 0,
    "explanation": "La validation et les tests garantissent le bon fonctionnement et produisent les procès-verbaux de recette."
  },
  {
    "question": "Selon le support, qu'est-ce qui compte le plus pour une base de connaissances ?",
    "options": [
      "Qu'elle contienne beaucoup d'articles",
      "Qu'elle soit utilisée",
      "Qu'elle soit en anglais",
      "Qu'elle soit réservée aux N3"
    ],
    "correctIndex": 1,
    "explanation": "L'important n'est pas une base qui contient beaucoup d'informations, mais une base qui est utilisée."
  },
  {
    "question": "Lequel de ces éléments peut être un CI ?",
    "options": [
      "Une procédure d'exploitation",
      "Un utilisateur en colère",
      "Un appel téléphonique",
      "Une réunion"
    ],
    "correctIndex": 0,
    "explanation": "Le support cite matériels, logiciels, réseau, téléphonie, contrats, infrastructure, ressources utilisateurs, éléments environnementaux, documentations et procédures d'exploitation."
  },
  {
    "question": "Which board approves emergency changes?",
    "options": [
      "The CAB",
      "The ECAB",
      "The service desk",
      "The DML"
    ],
    "correctIndex": 1,
    "explanation": "ECAB = Emergency Change Advisory Board."
  },
  {
    "question": "Comment ITIL 4 appelle-t-il l'ancienne « gestion des changements » ?",
    "options": [
      "Le contrôle des versions",
      "L'habilitation des changements (change enablement)",
      "La gestion des mises en production",
      "Le catalogue de services"
    ],
    "correctIndex": 1,
    "explanation": "Change enablement : maximiser le nombre de changements réussis en les facilitant, tout en maîtrisant les risques."
  },
  {
    "question": "En ITIL 4, qui autorise un changement normal ?",
    "options": [
      "Toujours le CAB, sans exception",
      "Une autorité de changement : personne, équipe, comité ou automate selon le risque",
      "Le demandeur lui-même",
      "Personne : il est pré-autorisé"
    ],
    "correctIndex": 1,
    "explanation": "CAB et ECAB sont hérités d'ITIL v3. ITIL 4 parle d'autorité de changement, adaptée au type et au risque."
  },
  {
    "question": "Comment se calcule le risque d'un changement ?",
    "options": [
      "Impact × urgence",
      "Impact × probabilité de survenue",
      "Coût × durée",
      "Nombre de CI × nombre d'utilisateurs"
    ],
    "correctIndex": 1,
    "explanation": "Risque = impact × probabilité. La priorité, elle, croise impact et urgence."
  },
  {
    "question": "La correction en urgence de la faille Log4Shell (Log4j, décembre 2021) est un exemple de changement…",
    "options": [
      "Standard",
      "Normal",
      "Urgent",
      "Récurrent"
    ],
    "correctIndex": 2,
    "explanation": "Faille exploitée massivement : changement urgent, autorisé par l'ECAB, avec retour arrière obligatoire."
  },
  {
    "question": "Dans une matrice RACI, combien de « A » par activité ?",
    "options": [
      "Aucun",
      "Un seul",
      "Au moins deux",
      "Autant que de R"
    ],
    "correctIndex": 1,
    "explanation": "Un seul A (celui qui autorise et en répond) et au moins un R (celui qui réalise). Si plusieurs sont accountable, personne ne l'est."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-4-la-transition-des-services",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-4-la-transition-des-services-data",
    });
  });
</script>
