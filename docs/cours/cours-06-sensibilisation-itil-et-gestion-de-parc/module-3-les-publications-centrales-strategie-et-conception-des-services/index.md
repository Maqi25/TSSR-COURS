# Module 3 : Les publications centrales - Stratégie et conception des services

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Connaître les deux premières phases du cycle de vie : la **stratégie** (quels services offrir ?) et la **conception** (comment les construire ?), et savoir ce que contient un **SLA**.

!!! abstract "En clair"
    Avant de proposer un service, la DSI se demande **lequel** offrir, **pour qui** et **à quel prix** : c'est la **stratégie**. Ensuite, elle le **dessine** : besoins du client, solution technique, niveau de qualité promis dans un **contrat (SLA)**, disponibilité, sécurité, fournisseurs : c'est la **conception**.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3** (respecter les engagements de délai d'un SLA) et **CCP 3 · compétence 9 : Assurer la continuité et la reprise** (PCA, PRA, disponibilité, SPOF).

**① Les contrats autour d'un service**

```mermaid
flowchart LR
    C["👔 Client"] -->|"exprime ses besoins : SLR"| D["🏢 DSI"]
    D -->|"s'engage : SLA"| C
    D -->|"OLA<br/>contrat interne"| E["Équipe interne<br/>(réseau, serveurs…)"]
    D -->|"UC<br/>contrat de sous-traitance"| P["Prestataire externe"]
```

**② Disponibilité = fiabilité + maintenabilité**

```mermaid
flowchart LR
    F["Fiabilité<br/>tombe rarement en panne"] --> D["Disponibilité<br/>le service est là<br/>quand on en a besoin"]
    M["Maintenabilité<br/>se répare vite"] --> D
    D --> S["Supprimer les SPOF<br/>(un seul point qui fait tout tomber)"]
```

**③ Continuité : préparer la catastrophe**

```mermaid
flowchart LR
    B["BIA<br/>analyse d'impact :<br/>que perd-on ?"] --> PCA["PCA<br/>Plan de Continuité d'Activité<br/>que maintient-on ?"]
    PCA --> PRA["PRA<br/>Plan de Reprise d'Activité<br/>comment redémarrer l'informatique ?"]
    PRA --> T["Tester régulièrement"]
```

## 📖 Cours consolidé

### 1. La stratégie des services

**But** : offrir des services de qualité qui apportent de la **valeur**, en restant proche des métiers et **concurrentiel**.

| Processus | Rôle |
|---|---|
| **Gestion de la stratégie** | Définir la stratégie selon le marché, les clients, la concurrence et les moyens de l'entreprise |
| **Gestion du portefeuille** | Liste de **tous** les services : futurs, actuels, retirés. Les actuels forment le **catalogue** |
| **Gestion des demandes** | Anticiper les besoins **futurs** des clients (l'un des plus critiques) |
| **Gestion financière** | Calculer le **coût** d'un service pour en fixer le **prix** |
| **Gestion de la relation métier** | Garder la **confiance** et la satisfaction des clients |

**Les 4 P de la stratégie** : **Perspective** (vision, mission) · **Position** (se différencier) · **Plans** (comment y arriver) · **Patterns** (des décisions cohérentes dans la durée).

| Terme | Sens |
|---|---|
| **ROI** | Retour sur investissement : ce que rapporte une dépense, et en combien de temps |
| **TCO** | Coût total de possession : **tous** les coûts, y compris cachés (ex. techniciens mal formés) |
| **Coûts directs / indirects** | Factures de matériel / frais de l'entreprise (locaux…) |
| **Prix** | Coût + marge |

#### 📚 Le détail du support : stratégie des services

**Les 3 questions de la stratégie** (objectifs) :

1. Comment **développer l'offre** de service dans un contexte **concurrentiel** ?
2. Comment passer de la gestion des services à un **rôle stratégique de la DSI** pour l'entreprise ?
3. Comment **apporter de la valeur** aux clients ?

**Son rôle** : produire des services de qualité qui apportent de la valeur **en prévoyant les conflits possibles** · **planifier et définir** la stratégie (les services offerts) · rester **proche des demandes métiers** tout en restant concurrentiel.

| Processus | Précisions du support |
|---|---|
| **Gestion de la stratégie** | Selon l'état du **marché**, les **demandes** (clients), les **offres** (concurrence) et les **capacités** de l'entreprise (**personnel, matériel, finances**) |
| **Gestion du portefeuille** | Tous les services (futurs, actuels, retirés) **avec leur description et leur coût** · les services actuels sont dans le **catalogue des services** (côté clients) |
| **Gestion des demandes** | **Un des processus les plus critiques** : analyse les besoins actuels et **surtout futurs**, selon l'évolution des **métiers** et des **technologies** |
| **Gestion financière** | Analyse les **coûts** d'un service pour en définir le **prix** |
| **Gestion de la relation métier** | Maintient une **relation de confiance** pour garantir la **satisfaction générale ressentie** |

**Les acteurs de la stratégie :**

- la **direction de l'entreprise** : donne les directions, définit les **politiques**, identifie les **projets**, attribue les **ressources** ;
- la **direction financière** : **priorise les investissements**.

**Les 4 « P » de la stratégie, avec les noms français du support :**

```mermaid
flowchart LR
    PE["Perspective<br/>(Perspective)<br/>vision et mission"] --> PO["Positionnements<br/>(Positions)<br/>politiques et<br/>éléments différenciateurs"]
    PO --> PL["Plans<br/>(Plans)<br/>méthode et exécution"]
    PL --> PA["Pérennisation<br/>(Patterns)<br/>décisions et actions<br/>cohérentes dans la durée"]
    PA --> PE
```

**Les coûts, version complète :**

| Terme | Définition du support | Exemple |
|---|---|---|
| **ROI** (*Return On Investment*) | Compare la **dépense** à la **valeur produite**, et **sur quelle durée** | Un serveur de 10 000 € qui fait gagner 5 000 €/an est rentabilisé en 2 ans |
| **TCO** (*Total Cost of Ownership*) | **Ensemble** des coûts de fourniture des services | Achat + électricité + maintenance + formation… |
| **Coût d'un service** | L'argent dépensé pour **concevoir ou fournir** un service | — |
| ↳ **Coûts directs** | Achat de matériel ou de fournitures | **Une facture** |
| ↳ **Coûts indirects** | Frais liés à l'entreprise | **La location des locaux** |
| ↳ **Coûts cachés** (inclus dans le **TCO**) | Ce qu'on ne voit pas sur une facture | **Le manque de formation des techniciens** |
| **Prix d'un service** | Le **coût augmenté d'une marge** | Coût 80 € + marge 20 € = prix 100 € |

### 2. La conception des services

**But** : construire le service à partir de la stratégie : recueillir les **exigences** du client (**SLR**), définir la **solution**, les **processus** et les **indicateurs**.

**Faire ou faire faire ?** Réalisation interne ou **sous-traitance**, maintenance applicative par un tiers (**TMA**), exploitation **infogérée**, sous-traitance d'un processus métier comme la paie (**BPO**), service hébergé chez un fournisseur (**ASP**), consultants experts (**KPO**).

| Processus | Rôle |
|---|---|
| **Coordination de la conception** | Fait travailler les processus ensemble |
| **Gestion du catalogue** | Tenir à jour la liste des services disponibles |
| **Gestion des niveaux de service** | Négocier et suivre les **SLA** |
| **Gestion de la disponibilité** | Respecter les SLA de disponibilité, supprimer les **SPOF** |
| **Gestion de la capacité** | Assez de ressources, au meilleur coût · 3 niveaux : métier (besoins futurs), service (performances actuelles), composants (ressources) |
| **Gestion de la continuité** | Continuer en mode **dégradé** : **PCA** testé régulièrement |
| **Gestion de la sécurité** | Disponibilité, confidentialité, intégrité, authenticité, non-répudiation |
| **Gestion des fournisseurs** | Contrats, qualité, litiges avec les prestataires |

**Les 4 P de la conception** : **Personnes** · **Processus** · **Produits** (outils) · **Partenaires** (fournisseurs).

#### 📚 Le détail du support : conception des services

**Objectif** : produire des services **en respectant les livrables de la stratégie**.

**Son rôle** : recueillir les exigences du client (**SLR**) · définir la **solution** · connaître les **contraintes de l'architecture du SI** · définir les **processus** · définir les **indicateurs de mesure** du service.

**Définir la solution, en 2 questions :**

- **Où dois-je aller ?** Exigences, contraintes, spécifications, validité et bénéfices.
- **Comment vais-je m'y prendre ?** Les options de réalisation :

| Option | Sigle | Ce que c'est |
|---|---|---|
| Réalisation interne ou **sous-traitance** ? | — | Faire soi-même ou faire faire |
| Maintenance corrective interne ou externe ? | **TMA** · *Tierce Maintenance Applicative* | Maintenance corrective d'une application faite **par un tiers** (développement) |
| Exploitation interne ou **infogérance** ? | — | Confier l'exploitation à un prestataire |
| Sous-traitance fonctionnelle ? | **BPO** · *Business Process Outsourcing* | Confier **un processus métier** entier : **la paie**, **la comptabilité** |
| Service chez un fournisseur ? | **ASP** · *Application Service Provision* | Fournir le service **directement au client final** via l'**infrastructure d'un fournisseur** |
| Experts externes ? | **KPO** · *Knowledge Process Outsourcing* | Faire appel à des **consultants** pour leurs connaissances **métier ou techniques** |

**Les indicateurs** répondent à 4 questions :

1. Comment **évoluent les données** du service ?
2. Fait-il **ce qu'on a vendu** au client ?
3. Le fait-il **dans le respect des SLA** ?
4. Sommes-nous **efficients** dans la livraison quotidienne du service ?

| Processus | Précisions du support |
|---|---|
| **Coordination de la conception** | **Met en relation** les différents processus pour créer les services |
| **Gestion du catalogue** | Gère et garde à jour les **informations des services** et leur **disponibilité** |
| **Gestion des niveaux de service** (SLM) | Dans la matrice RACI, elle est **« Accountable »** · identifie les **exigences**, les **besoins** et les **moyens** nécessaires |
| **Gestion de la disponibilité** | Niveaux de disponibilité **conformes aux SLA** · supprime les **SPOF** (*Single Point Of Failure*) |
| **Gestion de la capacité** | Services actuels **et futurs** délivrés **au meilleur coût** (ressources humaines et/ou matérielles) |
| **Gestion de la continuité** | Poursuivre la livraison **dans le respect des SLA** en **environnement dégradé** (côté DSI et/ou client) · **tester régulièrement et adapter les PCA** |
| **Gestion de la sécurité** | Sécurité des **données** du SI · nécessite de définir la **politique d'utilisation du SI** (charte) |
| **Gestion des fournisseurs** | **Codifie** la relation : recrutement, contrat, niveau et qualité de service, **litiges**, **ruptures de contrat** |

**Les 3 sous-processus de la gestion de la capacité :**

| Sigle | Nom | Regarde… |
|---|---|---|
| **BCM** | *Business Capacity Management* · capacité **orientée métier** | Les **besoins futurs** |
| **SCM** | *Service Capacity Management* · capacité **orientée service** | Les **performances actuelles** |
| **CCM** | *Component Capacity Management* · capacité **des composants** | Les **ressources disponibles** (CPU, disque, réseau…) |

⚠️ Attention : ici **BCM** = *Business **Capacity** Management*. Plus bas, en continuité, BCM = *Business **Continuity** Management*. Même sigle, deux sens : lis bien le contexte.

**Les 4 P de la conception, en détail :**

| P | Mot-clé | Ce qu'on fait | Exemples |
|---|---|---|---|
| **Personnes** | Compétences & management | Utiliser les **meilleures ressources internes** | Utilisateurs, clients, personnels |
| **Processus** | Métiers de l'entreprise | Créer, définir et faire évoluer les processus et procédures **selon leur utilisation** | Banque, opérateurs, télévision |
| **Produits** | Référents | Choisir des produits **adaptés aux services** | Meilleures pratiques, **ISO 20000**, outils… |
| **Partenaires** | Organisation opérationnelle | Sélectionner et impliquer sous-traitants et fournisseurs spécialisés (personnel, savoir-faire, compétences) | Partenaires, fabricants, fournisseurs, sociétés de services |

### 3. Le SLA et ses cousins

| Sigle | C'est… | Entre qui ? |
|---|---|---|
| **SLR** | L'**expression des besoins** du client | Client → DSI |
| **SLA** | L'**accord de niveau de service** | DSI ↔ **client** |
| **OLA** | Accord **interne** pour tenir le SLA (souvent sans pénalités) | DSI ↔ **équipe interne** |
| **UC** | **Contrat de sous-traitance** pour tenir le SLA (avec clauses juridiques) | DSI ↔ **prestataire externe** |
| **SLM** | Le **responsable** des niveaux de service | — |
| **SIP** | Programme d'**amélioration** des services | — |

**Ce que contient un SLA** : description du service, **heures du support**, **disponibilité**, performances, continuité, sécurité, changements, mise en production, **reporting**, coûts et prix, devoirs du client, date de début et durée.

**Le contenu d'un SLA selon le support** (liste **non exhaustive**, 14 rubriques) :

| Les modalités… | … et le reste |
|---|---|
| Modalités **du service** | Modalités **de sécurisation** |
| Modalités **de continuité** | Modalités **de reporting et suivi** |
| Modalités **de disponibilité** | Modalités **financières** |
| Modalités **des changements** | **Coûts et prix** |
| Modalités **des performances** | **Devoirs du client** |
| Modalités **de mise en production** | **Date de démarrage et durée** |
| Modalités **du support** | **Heures d'ouverture du support** |

**OLA et UC, ce que dit le support :**

- **OLA** : un contrat **pour réaliser un SLA**, avec **la même structure** que le SLA. C'est un contrat **interne** : les **pénalités** sont souvent **inexistantes ou non applicables**.
- **UC** : un contrat avec un **prestataire externe** pour réaliser un SLA, **même structure** que le SLA, **plus des clauses juridiques** pour encadrer la relation entre les deux organisations.
- **Catalogue de services** : le **document** qui regroupe l'ensemble des services.
- 💡 Les noms anglais complets : **SLR** *Service Level Requirement* · **SLM** *Service Level Manager* · **SLA** *Service Level Agreement* · **OLA** *Operational Level Agreement* · **UC** *Underpinning Contract* · **SIP** *Service Improvement Program*.

**Les relations possibles avec un fournisseur** (organisation externe qui intervient sous **UC**) :

| Relation | Engagement |
|---|---|
| **Sous-traitance** | Conception, développement, exploitation **et** maintenance d'un service |
| **Cotraitance** | **Participe à certaines activités** du cycle de vie du service |
| **Partenariat** | Engagement **à long terme** pour de nouvelles opportunités |
| **ASP** | Fourniture **partielle ou totale** d'un service à partir de **son propre SI et de son réseau** |

#### 📚 ITIL 4 : la pratique de gestion des niveaux de service (nouveau support RES24_0070B)

**Objectif** : fixer des **objectifs clairs**, fondés sur les **besoins métier**, pour la performance des services · évaluer, piloter et gérer la fourniture des services au regard de ces objectifs · définir, documenter et gérer les niveaux de service.

**SLA, définition ITIL 4** : accord **documenté** entre un fournisseur de services et un client, qui identifie les services requis et le niveau de service attendu. Il définit les **objectifs clés** et les **responsabilités** de chaque partie, et doit être **rattaché à un service du catalogue**. **KPI** (*Key Performance Indicator*) : indicateur clé qui mesure le fonctionnement d'un service.

```mermaid
flowchart LR
    SLR["1 · SLR<br/>le client exprime<br/>ses besoins"] --> SLA["2 · SLA<br/>négocié puis signé<br/>(service du catalogue)"]
    SLA --> OLA["3a · OLA<br/>équipes internes"]
    SLA --> UC["3b · UC<br/>prestataires externes"]
    OLA --> KPI["4 · KPI<br/>engagements tenus ?"]
    UC --> KPI
```

!!! example "Exemple du support : la messagerie"
    Le **SLA** engage la DSI à rétablir la messagerie en **4 heures**. L'**OLA** avec l'équipe système l'engage à intervenir en **2 heures** ; l'**UC** avec l'hébergeur l'engage à rétablir l'infrastructure en **1 heure**. 👉 Les engagements **internes et externes** doivent être **plus courts** que celui pris auprès du client.

- Un SLA se **négocie** avec le client : il n'est **pas imposé** par la DSI.
- 🍉 **L'effet pastèque** : des indicateurs **verts à l'extérieur**, mais un client **rouge à l'intérieur** (tous les KPI sont au vert, et pourtant les utilisateurs sont mécontents). Les SLA doivent refléter les **résultats attendus par le client**, pas seulement des mesures techniques.
- **OLA** : pas de pénalité facturée à un collègue, d'où leur absence fréquente. **UC** : un vrai contrat commercial, avec des clauses de **responsabilité**, **confidentialité**, **réversibilité**, **résiliation** et des **pénalités** applicables.

**Le contenu d'un SLA, version du nouveau support** (non exhaustif ; il n'existe **pas de modèle unique**, et un SLA doit rester **lisible** par le client, sans jargon) :

| Rubrique | Contenu |
|---|---|
| **Identification** | Parties signataires, dates de validité, version du document |
| **Description du service** | Service concerné (référence au **catalogue**), périmètre, **exclusions** |
| **Horaires** | Heures de service, **heures ouvrées (HO)** et **non ouvrées (HNO)**, astreintes |
| **Responsabilités** | Engagements du fournisseur et **obligations du client** |
| **Niveaux de service** | Disponibilité, performance, délais de **prise en charge** et de **résolution** par priorité |
| **Gestion des incidents et des changements** | Définition des priorités, **escalades**, **fenêtres de maintenance** |
| **Mesure et reporting** | **KPI**, méthode de calcul, fréquence et destinataires des rapports |
| **Pénalités et bonus** | Conséquences du non-respect des engagements |
| **Révision** | Fréquence des **revues de service**, procédure de modification |

**Les SLA sur le terrain** : pour un technicien, la gestion des niveaux de service, ce sont des **délais à tenir**.

| Priorité | Délai de **prise en charge** (exemple) |
|---|---|
| **P1** | 15 minutes |
| **P2** | 30 minutes |
| **P3** | 2 heures |
| **P4** | 8 heures |

- Délais en **heures ouvrées (HO)** ; le SLA peut aussi couvrir les **heures non ouvrées (HNO)**.
- ⚠️ **Prise en charge ≠ résolution** : **prendre en charge**, c'est attribuer le ticket et commencer à le traiter (premier contact avec l'utilisateur) ; **résoudre**, c'est **rétablir le service**. Deux engagements **distincts**, mesurés séparément.
- Exemple : un ticket **P3** ouvert à **17 h 30**, heures ouvrées jusqu'à **18 h** : il reste 30 min ce soir, puis 1 h 30 le lendemain → prise en charge avant **9 h 30** le lendemain (si la journée commence à 8 h).
- 👉 Dans GLPI : chaque SLA ou OLA a un **TTO** (*Time To Own*, prise en charge) et un **TTR** (*Time To Resolve*, résolution), décomptés selon un **calendrier**, avec des **niveaux d'escalade** automatiques ([module 13](../module-13-assistance-traitement-automatise-des-tickets/index.md)). Contrats dans **Gestion > Contrats** ; le catalogue prend la forme de **catégories** de tickets et de **formulaires**.

**L'essentiel** : le SLA fixe le cadre du bon fonctionnement d'un service · le **SLA** est l'accord **signé**, le **SLR** la **demande initiale** · les **KPI** mesurent la qualité du service rendu.

### 4. Disponibilité, continuité, sécurité : le vocabulaire

| Terme | Sens |
|---|---|
| **Fiabilité** | Fonctionner longtemps sans incident |
| **Maintenabilité** | Être remis en marche rapidement |
| **Résilience** | Continuer même si un composant tombe |
| **SPOF** | *Single Point Of Failure* : un élément unique dont la panne arrête tout |
| **BIA** | Analyse d'impact : quelles pertes si l'activité s'arrête ? |
| **PCA** | Plan de **Continuité** d'Activité : ce qu'on maintient pendant la crise |
| **PRA** | Plan de **Reprise** d'Activité : comment on redémarre l'informatique |
| **Intégrité** | L'information n'a pas été modifiée frauduleusement |
| **Confidentialité** | Accessible **seulement** aux personnes autorisées |
| **Non-répudiation** | Impossible de nier avoir fait une action |

#### 📚 Le détail du support : disponibilité, continuité, sécurité

**FMD : Fiabilité, Maintenabilité, Disponibilité**

```mermaid
flowchart LR
    FMD["FMD"] --> F["Fiabilité"]
    FMD --> M["Maintenabilité"]
    FMD --> D["Disponibilité"]
    F --> F2["fiabilité intrinsèque<br/>conditions d'utilisation<br/>travaux de fiabilisation"]
    M --> M2["maintenabilité intrinsèque<br/>travaux d'amélioration<br/>savoir-faire, formations"]
    D --> D2["dépend de la fiabilité<br/>ET de la maintenabilité"]
```

| Terme | Définition du support |
|---|---|
| **Fiabilité** | Aptitude d'un équipement, d'un logiciel ou d'un service à **fonctionner durablement** avec un **minimum d'interruptions** ou d'incidents |
| **Maintenabilité** | Aptitude d'un service ou d'un équipement à **être remis en marche** |
| **Résilience** | Aptitude à **continuer à fonctionner** même si un ou plusieurs composants sont hors service (ex. RAID 1 : un disque meurt, le serveur continue) |
| **Service-ability** | Aptitude à **trouver des fournisseurs ou sous-traitants** externes pour assurer disponibilité, fiabilité et maintenabilité |
| **Recoverability** | Aptitude à **s'auto-reconfigurer** jusqu'au dernier niveau d'avant l'arrêt |

**Le taux de disponibilité**

Le support propose un schéma « à compléter » (11 repères) : c'est la **vie d'un incident** sur une ligne du temps. Voici une **correction proposée** selon le modèle ITIL. Ton formateur peut employer d'autres mots, vérifie avec ta correction de cours.

```mermaid
flowchart LR
    I1["🔥 Incident"] --> DE["Détection"]
    DE --> DI["Diagnostic"]
    DI --> RE["Réparation"]
    RE --> RC["Récupération"]
    RC --> RS["👍 Service restauré"]
    RS -->|"le service fonctionne<br/>(uptime)"| I2["🔥 Incident suivant"]
```

| Mesure | De… à… | Sens |
|---|---|---|
| **Temps d'indisponibilité** (*downtime*) · moyenne = **MTRS** | Incident → service restauré | Combien de temps le service est **en panne** |
| **Temps de disponibilité** (*uptime*) · moyenne = **MTBF** | Service restauré → incident suivant | Combien de temps le service **fonctionne** entre 2 pannes |
| **Temps entre 2 incidents** · moyenne = **MTBSI** | Incident → incident suivant | **MTBSI = MTRS + MTBF** |

La formule à connaître :

**Disponibilité (%) = (temps de service convenu − temps d'arrêt) ÷ temps de service convenu × 100**

> Exemple : service 24 h/24 sur 30 jours = **720 h** convenues. Il a été en panne **3,6 h**.
> (720 − 3,6) ÷ 720 × 100 = **99,5 %**. Si le SLA promettait 99,5 %, il est **tout juste** tenu.

👉 Plus la **fiabilité** est bonne, plus le MTBF est long. Plus la **maintenabilité** est bonne, plus le MTRS est court. Les deux font monter la disponibilité : c'est le schéma FMD.

**La continuité, les sigles anglais :**

| Sigle | En français | Question posée |
|---|---|---|
| **BCP** · *Business Continuity Plan* | **PCA** · Plan de Continuité d'Activité | Orienté **métier** : quelles activités et ressources **vais-je maintenir** ? |
| **BCM** · *Business Continuity Management* | Gestion de la continuité | **Analyse et gestion** : quels sont les **risques** et leurs **impacts** ? |
| **BIA** · *Business Impact Analysis* | Analyse d'impact | Évaluer les **pertes potentielles** |
| **DRP** · *Disaster Recovery Plan* | **PRA** · Plan de Reprise d'Activité | Plan de **rétablissement et reprise informatique** |

**La sécurité, les 5 critères définis par le support :**

| Critère | Définition |
|---|---|
| **Disponibilité des données** | Donner à l'utilisateur qui le demande **l'information dont il a besoin** |
| **Confidentialité** | Information accessible à ceux qui en ont l'autorisation **et à eux seuls** |
| **Authenticité** | Rendre les échanges fiables **par une signature électronique** |
| **Intégrité** | Information **complète** et **non altérée** de manière frauduleuse |
| **Non-répudiation** | **Assumer** le fait d'avoir effectué l'action (on ne peut pas nier) |

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Portefeuille / catalogue** | Tous les services (passés, présents, futurs) / seulement les services actuels |
| **ROI / TCO** | Retour sur investissement / coût total de possession |
| **SLR → SLA** | Besoin du client → engagement de la DSI |
| **OLA / UC** | Contrat interne / contrat de sous-traitance |
| **Disponibilité** | Fiabilité + maintenabilité |
| **SPOF** | Point unique de défaillance, à supprimer |
| **PCA / PRA** | Continuer / redémarrer |
| **Sécurité** | Disponibilité, confidentialité, intégrité, authenticité, non-répudiation |
| **KPI** | Indicateur clé : les engagements du SLA sont-ils tenus ? |
| **Effet pastèque** | KPI au vert, utilisateurs mécontents : mesurer les résultats pour le client |
| **Prise en charge / résolution** | TTO (attribuer, 1er contact) / TTR (service rétabli) : deux délais distincts |
| **HO / HNO** | Heures ouvrées / heures non ouvrées |

### ⚠️ Les pièges

- **SLA** = avec le **client** ; **OLA** = en **interne** ; **UC** = avec un **prestataire**.
- **Portefeuille ≠ catalogue** : le catalogue ne contient que les services **actuels**.
- **PCA ≠ PRA** : le PCA maintient l'activité, le PRA la fait redémarrer.
- **BCM** a deux sens : *Business **Capacity** Management* (capacité, besoins futurs) et *Business **Continuity** Management* (continuité, risques).
- Les **coûts cachés** (techniciens mal formés…) sont **inclus dans le TCO**.
- **BPO** = on confie un **processus métier** (la paie) · **TMA** = on confie la **maintenance d'une application** · **KPO** = on fait appel à des **experts**.
- **OLA** : souvent **sans pénalités** (contrat interne) · **UC** : **avec clauses juridiques** (prestataire externe).
- **MTBSI = MTRS + MTBF** : temps de panne + temps de fonctionnement.
- **Prise en charge ≠ résolution** : ce sont deux engagements du SLA, mesurés séparément (TTO et TTR dans GLPI).
- Les délais de l'**OLA** et de l'**UC** doivent être **plus courts** que celui du **SLA**, sinon la DSI ne peut pas tenir sa promesse.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Le SLA promet la messagerie disponible 99,5 % du temps. L'équipe serveurs s'engage à remplacer un disque en 4 h, et le fabricant à livrer la pièce en 24 h. Nomme les 3 contrats."
    Client ↔ DSI : **SLA** · DSI ↔ équipe serveurs : **OLA** · DSI ↔ fabricant : **UC**.

??? question "2. Toute l'entreprise dépend d'un seul routeur Internet. Quel est le problème, et quel processus s'en occupe ?"
    C'est un **SPOF** : sa panne coupe tout. La **gestion de la disponibilité** cherche à le supprimer (routeur de secours, 2ᵉ lien).

??? question "3. Le serveur de fichiers doit être disponible du lundi au vendredi, de 8 h à 18 h, pendant 4 semaines. Il a été en panne 5 h au total. Quel est son taux de disponibilité ? Le SLA de 98 % est-il tenu ?"
    Temps convenu : 10 h × 5 jours × 4 semaines = **200 h**.
    Disponibilité = (200 − 5) ÷ 200 × 100 = **97,5 %**.
    **Non**, le SLA de 98 % n'est pas tenu : il ne fallait pas dépasser **4 h** de panne (2 % de 200 h).

??? question "4. Classe ces coûts : facture d'achat de 3 switchs · loyer de la salle serveur · techniciens qui perdent 2 h par panne faute de formation."
    Facture des switchs = **coût direct** · loyer = **coût indirect** · perte de temps faute de formation = **coût caché** (compté dans le **TCO**).

??? question "5. L'entreprise confie toute sa paie à un prestataire. Puis elle engage un consultant expert en cybersécurité pour 3 mois. Nomme les deux options."
    La paie confiée à l'extérieur = **BPO** (sous-traitance d'un processus métier). Le consultant expert = **KPO** (appel à des connaissances externes).

??? question "6. Le SLA promet de rétablir l'ERP en 6 h. L'équipe base de données s'engage sur 8 h, l'éditeur sur 4 h. Qu'est-ce qui ne va pas ?"
    L'**OLA** de l'équipe base de données (**8 h**) est **plus long** que le **SLA** (**6 h**) : la DSI ne peut pas tenir sa promesse. Les engagements internes (OLA) et externes (UC) doivent être **plus courts** que le SLA. Il faut renégocier l'OLA (par exemple 3 h) ou le SLA.

??? question "7. Tous les indicateurs du support sont au vert (95 % des tickets pris en charge dans les délais), mais l'enquête de satisfaction est catastrophique. Comment s'appelle ce phénomène, et que faire ?"
    L'**effet pastèque** : vert dehors, rouge dedans. Les KPI mesurent la **prise en charge**, pas le **résultat** pour l'utilisateur. Il faut ajouter des indicateurs orientés **résultats** (délai de **résolution**, taux de réouverture, satisfaction) et en discuter en **revue de service** avec le client.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-3-les-publications-centrales-strategie-et-conception-des-services"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-3-les-publications-centrales-strategie-et-conception-des-services-data">
[
  {
    "question": "Quel document exprime les besoins du client avant le SLA ?",
    "options": [
      "Le SLR",
      "L'OLA",
      "L'UC",
      "Le SIP"
    ],
    "correctIndex": 0,
    "explanation": "Le SLR (Service Level Requirement) exprime les besoins ; le SLA est l'engagement qui en découle."
  },
  {
    "question": "Un accord entre la DSI et son équipe réseau interne pour tenir un SLA s'appelle…",
    "options": [
      "Un UC",
      "Un OLA",
      "Un SLR",
      "Une RFC"
    ],
    "correctIndex": 1,
    "explanation": "OLA = Operational Level Agreement, un accord interne. Avec un prestataire externe, c'est un UC (Underpinning Contract)."
  },
  {
    "question": "Qu'est-ce qu'un SPOF ?",
    "options": [
      "Un contrat de service",
      "Un point unique dont la panne arrête tout",
      "Un logiciel de supervision",
      "Une sauvegarde"
    ],
    "correctIndex": 1,
    "explanation": "Single Point Of Failure : la gestion de la disponibilité cherche à les supprimer."
  },
  {
    "question": "La disponibilité d'un service dépend de…",
    "options": [
      "Son prix et sa marge",
      "Sa fiabilité et sa maintenabilité",
      "Son ROI et son TCO",
      "Son catalogue"
    ],
    "correctIndex": 1,
    "explanation": "Un service disponible tombe rarement en panne (fiabilité) et se répare vite (maintenabilité)."
  },
  {
    "question": "Quelle différence entre le portefeuille et le catalogue des services ?",
    "options": [
      "Aucune",
      "Le catalogue ne contient que les services actuels",
      "Le portefeuille ne contient que les services retirés",
      "Le catalogue est réservé à la DSI"
    ],
    "correctIndex": 1,
    "explanation": "Le portefeuille liste tous les services (futurs, actuels, retirés) ; le catalogue, ceux proposés aujourd'hui aux clients."
  },
  {
    "question": "Le PRA sert à…",
    "options": [
      "Analyser l'impact d'une panne",
      "Redémarrer l'informatique après un sinistre",
      "Calculer le prix d'un service",
      "Classer les incidents"
    ],
    "correctIndex": 1,
    "explanation": "Plan de Reprise d'Activité. Le PCA, lui, organise la continuité pendant la crise ; la BIA analyse l'impact."
  },
  {
    "question": "Que mesure le TCO ?",
    "options": [
      "Le retour sur investissement",
      "Le coût total de possession, coûts cachés compris",
      "Le taux de disponibilité",
      "Le nombre de tickets"
    ],
    "correctIndex": 1,
    "explanation": "TCO = Total Cost of Ownership : tous les coûts, y compris indirects et cachés."
  },
  {
    "question": "Quel critère de sécurité garantit qu'une information n'a pas été modifiée frauduleusement ?",
    "options": [
      "La confidentialité",
      "L'intégrité",
      "La disponibilité",
      "La non-répudiation"
    ],
    "correctIndex": 1,
    "explanation": "Intégrité = information complète et non altérée."
  },
  {
    "question": "Quel processus de la stratégie est présenté comme « un des plus critiques » ?",
    "options": [
      "La gestion financière",
      "La gestion des demandes",
      "La gestion de la relation métier",
      "La gestion du catalogue"
    ],
    "correctIndex": 1,
    "explanation": "La gestion des demandes analyse les besoins actuels et surtout futurs des clients, selon l'évolution des métiers et des technologies."
  },
  {
    "question": "Dans les 4 P de la stratégie, que désigne « Pérennisation » (Patterns) ?",
    "options": [
      "La vision et la mission",
      "La méthode et l'exécution",
      "Des décisions et actions cohérentes dans la durée",
      "Les éléments différenciateurs"
    ],
    "correctIndex": 2,
    "explanation": "Perspective = vision et mission · Positionnements = politiques et éléments différenciateurs · Plans = méthode et exécution · Pérennisation = décisions cohérentes dans la durée."
  },
  {
    "question": "Le manque de formation des techniciens est un coût…",
    "options": [
      "Direct",
      "Indirect",
      "Caché, inclus dans le TCO",
      "Il n'est pas un coût"
    ],
    "correctIndex": 2,
    "explanation": "Direct = facture de matériel · indirect = frais de l'entreprise (locaux) · caché = manque de formation, compté dans le TCO."
  },
  {
    "question": "Confier toute la paie de l'entreprise à un prestataire s'appelle…",
    "options": [
      "TMA",
      "BPO",
      "KPO",
      "ASP"
    ],
    "correctIndex": 1,
    "explanation": "BPO = Business Process Outsourcing : sous-traitance d'un processus métier (paie, comptabilité)."
  },
  {
    "question": "Quel sous-processus de la gestion de la capacité regarde les besoins futurs du métier ?",
    "options": [
      "CCM",
      "SCM",
      "BCM (Business Capacity Management)",
      "SLM"
    ],
    "correctIndex": 2,
    "explanation": "BCM = besoins futurs (métier) · SCM = performances actuelles (service) · CCM = ressources disponibles (composants)."
  },
  {
    "question": "Quelle différence le support fait-il entre un OLA et un UC ?",
    "options": [
      "Aucune",
      "L'OLA est interne (pénalités souvent inexistantes), l'UC est externe (clauses juridiques)",
      "L'OLA est signé avec le client",
      "L'UC ne concerne que le matériel"
    ],
    "correctIndex": 1,
    "explanation": "Les deux ont la même structure qu'un SLA. L'OLA lie la DSI à une équipe interne, l'UC à un prestataire externe."
  },
  {
    "question": "Un service convenu 720 h a été en panne 7,2 h. Quel est son taux de disponibilité ?",
    "options": [
      "99 %",
      "99,9 %",
      "90 %",
      "92,8 %"
    ],
    "correctIndex": 0,
    "explanation": "(720 − 7,2) ÷ 720 × 100 = 99 %."
  },
  {
    "question": "Quel terme désigne l'aptitude à continuer à fonctionner quand un composant est hors service ?",
    "options": [
      "La maintenabilité",
      "La résilience",
      "La recoverability",
      "La service-ability"
    ],
    "correctIndex": 1,
    "explanation": "Résilience = continuer malgré une panne de composant (ex. RAID 1). La maintenabilité = être remis en marche."
  },
  {
    "question": "Quel critère de sécurité repose, selon le support, sur la signature électronique ?",
    "options": [
      "La confidentialité",
      "La disponibilité",
      "L'authenticité",
      "L'intégrité"
    ],
    "correctIndex": 2,
    "explanation": "L'authenticité rend les échanges fiables par une signature électronique."
  },
  {
    "question": "Dans la matrice RACI, quel est le rôle de la gestion des niveaux de service ?",
    "options": [
      "Responsible",
      "Accountable",
      "Consulted",
      "Informed"
    ],
    "correctIndex": 1,
    "explanation": "Le support précise que la gestion des niveaux de service est « accountable » : elle rend des comptes sur les SLA."
  },
  {
    "question": "What does DRP stand for?",
    "options": [
      "Disaster Recovery Plan (PRA)",
      "Data Replication Protocol",
      "Daily Report Process",
      "Demand Review Plan"
    ],
    "correctIndex": 0,
    "explanation": "DRP = Disaster Recovery Plan, le Plan de Reprise d'Activité. Le BCP (Business Continuity Plan) correspond au PCA."
  },
  {
    "question": "What does SLA stand for?",
    "options": [
      "Service Level Agreement",
      "System Load Analysis",
      "Security Level Audit",
      "Service License Application"
    ],
    "correctIndex": 0,
    "explanation": "SLA = Service Level Agreement, l'accord de niveau de service signé avec le client."
  },
  {
    "question": "Le SLA promet 4 h pour rétablir la messagerie. Que doivent respecter l'OLA et l'UC ?",
    "options": [
      "Des délais plus longs, pour laisser de la marge",
      "Des délais plus courts que les 4 h du SLA",
      "Exactement 4 h chacun",
      "Aucun délai : seul le SLA compte"
    ],
    "correctIndex": 1,
    "explanation": "Exemple du support : OLA 2 h avec l'équipe système, UC 1 h avec l'hébergeur. Les accords d'appui doivent être plus courts que l'engagement pris auprès du client."
  },
  {
    "question": "Qu'appelle-t-on l'« effet pastèque » ?",
    "options": [
      "Un SLA signé sans OLA",
      "Des indicateurs tous au vert alors que les utilisateurs sont mécontents",
      "Une panne qui touche tous les sites",
      "Un ticket qui change de couleur dans GLPI"
    ],
    "correctIndex": 1,
    "explanation": "Vert dehors, rouge dedans : les SLA doivent refléter les résultats attendus par le client, pas seulement des mesures techniques."
  },
  {
    "question": "Prendre en charge un ticket, c'est…",
    "options": [
      "Rétablir le service",
      "Clôturer le ticket",
      "L'attribuer et commencer à le traiter (premier contact avec l'utilisateur)",
      "Ouvrir un problème"
    ],
    "correctIndex": 2,
    "explanation": "Prise en charge (TTO dans GLPI) ≠ résolution (TTR) : deux engagements distincts, mesurés séparément."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-3-les-publications-centrales-strategie-et-conception-des-services",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-3-les-publications-centrales-strategie-et-conception-des-services-data",
    });
  });
</script>
