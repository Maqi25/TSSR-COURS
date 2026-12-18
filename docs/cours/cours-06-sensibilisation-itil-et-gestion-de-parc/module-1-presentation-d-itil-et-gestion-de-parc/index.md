# Module 1 : Présentation d'ITIL et gestion de parc

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Savoir **ce qu'est ITIL**, d'où il vient et **qui** le fait vivre. Connaître le cœur d'**ITIL 4** : le **système de valeur des services**, sa **chaîne de valeur**, les **quatre dimensions**, les **sept principes directeurs** et les **34 pratiques**.

!!! abstract "En clair"
    **ITIL** est un **recueil de bonnes pratiques** pour gérer l'informatique d'une entreprise **comme un service** rendu à des clients. Ce n'est ni un logiciel ni une loi : c'est une **méthode** et un **vocabulaire commun** (incident, changement, SLA…) que tu retrouveras dans tous les outils de ticketing comme **GLPI**.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique.** Le référentiel demande de « qualifier et traiter les demandes et incidents », d'appliquer les procédures d'**escalade** et d'assurer la **traçabilité** : c'est exactement le vocabulaire ITIL.

**① ITIL en quelques dates**

```mermaid
flowchart TD
    A["Fin des années 80<br/>Le gouvernement britannique recense<br/>les meilleures pratiques → 42 livres"] --> B["1991<br/>Forum d'utilisateurs<br/>→ l'itSMF"]
    B --> C["2004 · ITIL v2<br/>9 livres · sécurité, SLA<br/>la DSI fournit des SERVICES"]
    C --> D["2007 · ITIL v3<br/>5 livres · cycle de vie des services"]
    D --> E["Janvier 2020 · ITIL 4<br/>dépoussiérage de la v3<br/>Agile, Lean, Cloud"]
```

**② ITIL et les normes**

```mermaid
flowchart LR
    I9["ISO 9001<br/>qualité, tous secteurs"] --> I20["ISO 20000<br/>gestion des services informatiques<br/>13 processus"]
    IT["ITIL<br/>bonnes pratiques"] --> I20
    I20 --> C["Certification de l'entreprise<br/>facilitée par ISO 9001 + ITIL"]
```

**③ Qui fait vivre ITIL ?**

```mermaid
flowchart LR
    O["OGC<br/>propriétaire du référentiel"] --> AX["Axelos (2014)<br/>gère ITIL"]
    AX --> CE["Organismes de certification<br/>APM Group, EXIN, ISEB…"]
    U["itSMF<br/>association d'utilisateurs"]
    F["Formateurs et consultants<br/>certifiés"]
```

## 📖 Cours consolidé

### 1. ITIL, c'est quoi ?

- **ITIL** = *Information Technology Infrastructure Library*, la « bibliothèque pour l'infrastructure informatique ».
- Des **bonnes pratiques** pour un système d'information **efficace** (il atteint ses objectifs) et **efficient** (sans gaspiller de ressources).
- Il apporte : les **bonnes pratiques** de gestion des services, un **langage commun** et un **cadre de travail**.
- L'idée clé de la v3 : passer d'une informatique gérée **en projets** à une informatique gérée **en services**, tournée vers le client.
- Aujourd'hui, ITIL est **le référentiel international** de gestion des services informatiques.

### 2. L'historique

| Date | Étape | Ce qui change |
|---|---|---|
| Fin des années 80 | Étude nationale du gouvernement britannique sur les pratiques de son administration | On garde les meilleures pour **homogénéiser** le traitement des informations → 42 livres baptisés « ITIL » · l'informatique **fournit des moyens** |
| 1991 | Création d'un forum où les utilisateurs d'ITIL échangent idées et expériences | Devient l'**itSMF** |
| 2004 | **ITIL v2** (9 livres) | Processus de **sécurité**, **SLA** · l'informatique **fournit des services** |
| 2007 | **ITIL v3** (5 livres) | Le **cycle de vie des services** (module 2) : *Service Strategy*, *Service Design*, *Service Transition*, *Service Operation*, *Continual Service Improvement* |
| Janvier 2020 · **ITIL 4** | 4ᵉ génération industrielle | Pas une nouvelle version : un **dépoussiérage** de la v3 avec l'**Agile**, le **Lean** et le **Cloud** |

💡 ITIL appartient aujourd'hui à **PeopleCert**, qui a racheté Axelos en 2021 : c'est elle qui délivre les certifications ITIL 4.

### 3. Les normes à connaître

| Norme | Pour qui ? | Lien avec ITIL |
|---|---|---|
| **ISO 9001** | Tous les secteurs | Système de gestion de la **qualité** par les processus |
| **ISO 20000** | L'informatique | **13 processus** de gestion des services, tous décrits dans ITIL · certification facilitée si l'on a déjà **ISO 9001** et **ITIL v2 minimum** |

📌 ITIL **n'est pas une norme** : on ne « certifie » pas une entreprise ITIL. On certifie des **personnes** (ITIL Foundation…) et des **entreprises ISO 20000**.

### 4. Les acteurs

| Acteur | Rôle |
|---|---|
| **OGC** (*Office of Government Commerce*) | Office public britannique du commerce, **propriétaire** du référentiel : il **initialise et contrôle les publications** |
| **Axelos** | Société créée en 2014 **par l'OGC** pour **gérer ITIL** |
| **Organismes de certification** | Gèrent les certifications et les examens, et **définissent un langage commun** : APM Group, EXIN, ISEB, Loyalist College, Dansk IT, DF Certifiering |
| **itSMF** | Association d'**utilisateurs** qui partagent leurs expériences |
| **Formateurs et consultants** | Accrédités, certifiés ITIL |

### 5. 📚 ITIL 4 dans le nouveau support de cours (RES24_0070B)

!!! note "Source : nouveau support de cours RES24_0070B, modules 4 et 7 (ITIL)"
    Le nouveau support prend **ITIL 4** comme version de référence. Il présente le **système de valeur des services**, la **chaîne de valeur**, le **modèle à quatre dimensions**, les **sept principes directeurs** et les **34 pratiques**. Les sections 1 à 4 ci-dessus viennent de l'ancien support, centré sur ITIL v3 : elles restent utiles, car le vocabulaire v3 (processus, CAB, cycle de vie) est encore très présent en entreprise.

**① Le système de valeur des services (SVS)**

```mermaid
flowchart LR
    D["📥 Opportunité /<br/>demande"] --> CVS
    subgraph SVS["Système de valeur des services (SVS)"]
        PD["Principes directeurs (7)"]
        GO["Gouvernance"]
        CVS["Chaîne de valeur du service<br/>6 activités"]
        PR["Pratiques (34)"]
        AC["Amélioration continue"]
    end
    CVS --> V["🎁 Valeur<br/>perçue par le consommateur"]
    V -.->|"nouvelles demandes"| D
```

**② Les six activités de la chaîne de valeur**

```mermaid
flowchart TD
    PL["🧭 Planifier<br/>vision, direction"] --- IM["🤝 Impliquer<br/>parties prenantes"]
    IM --- CT["📐 Conception<br/>et transition"]
    CT --- OB["🔧 Obtenir /<br/>construire"]
    OB --- FS["🛟 Fournir<br/>et soutenir"]
    FS --- AM["📈 Améliorer"]
    AM --- PL
    AM --- CT
    PL --- FS
```

**③ Le modèle à quatre dimensions**

```mermaid
flowchart TD
    V["🎁 Valeur<br/>produits et services"]
    O["👥 Organisations<br/>et personnes"] --> V
    I["💾 Information<br/>et technologie"] --> V
    P["🤝 Partenaires<br/>et fournisseurs"] --> V
    F["🔀 Flux de valeur<br/>et processus"] --> V
    E["🌍 Facteurs externes PESTLE<br/>politiques, économiques, sociaux,<br/>technologiques, juridiques, environnementaux"] -.-> O & I & P & F
```

#### Généralités : ce qu'ITIL est, et ce qu'il n'est pas

- Un **cadre** pour s'organiser afin de délivrer un **service de qualité** à l'utilisateur, **conformément aux accords** passés avec le client.
- Un recueil de **bonnes pratiques** de gestion des services informatiques (**ITSM**), reconnu dans le monde entier.
- **Pas une norme** : on ne certifie pas une entreprise « ITIL ». Ce sont les **personnes** qui se certifient (**ITIL 4 Foundation**, puis les niveaux supérieurs). Une organisation vise la norme **ISO/IEC 20000**, cohérente avec ITIL.
- Présent dans de nombreuses DSI : **ticketing** des incidents et problèmes, **gestion de parc**, **SLA**, **bases de connaissances**… GLPI couvre justement ces usages.
- 📌 Le mot **service** s'entend au sens de **service rendu** à l'utilisateur, pas au sens d'un service RH avec sa hiérarchie.

!!! tip "« Adopt and Adapt » : adopter et adapter"
    L'un des maîtres mots d'ITIL. Ce n'est **pas un mode d'emploi** à appliquer à la lettre : chaque organisation l'**adapte** à ses besoins, à sa culture et à sa **maturité** du moment. Rien n'oblige à tout mettre en place d'un coup : on avance **étape par étape**, puis on améliore. On ne retient donc pas forcément **tous** les principes directeurs ni **toutes** les pratiques.

#### L'historique, version du nouveau support

| Date | Étape |
|---|---|
| **Fin des années 1980** | Initiative de la **CCTA** (*Central Computer and Telecommunications Agency*), agence du gouvernement britannique, pour **standardiser** la gestion de l'informatique de l'administration · **ITIL v1** publiée à partir de **1989** : une **trentaine** d'ouvrages |
| **2000-2004** | **ITIL v2** : **8 livres** par domaines · les plus utilisés : **« Service Support »** (2000) et **« Service Delivery »** (2001) · ITIL est géré par l'**OGC** (*Office of Government Commerce*, rattaché au Trésor britannique), qui absorbe la CCTA en **avril 2001** |
| **2007** | **ITIL v3** : **5 livres** qui suivent le **cycle de vie** du service (stratégie, conception, transition, exploitation, amélioration continue) |
| **2011** | **ITIL 2011** : **révision** de la v3, pas une nouvelle version · clarifications et corrections · **26 processus et 4 fonctions** |
| **2013** | ITIL passe à **Axelos**, coentreprise entre la société **Capita** et le **Cabinet Office** britannique |
| **2019** | **ITIL 4** (*ITIL 4 Foundation* en **février 2019**) : version **majeure**, pensée pour le **tout numérique**, le **cloud**, l'**agilité** et **DevOps** · les 26 processus laissent place à **34 pratiques** |
| **2021** | **PeopleCert rachète Axelos** : le gouvernement britannique se retire · publications et certifications sont vendues par PeopleCert (achat ou abonnement) |

!!! info "Deux chronologies : laquelle retenir ?"
    L'ancien support (section 2) parle de **42 livres**, d'une **v2 en 2004 avec 9 livres**, d'**Axelos en 2014** et d'**ITIL 4 en janvier 2020**. Le nouveau support donne les dates de référence : **v1 dès 1989**, **v2 de 2000 à 2004 (8 livres)**, **Axelos en 2013** (début d'activité en 2014), **ITIL 4 en février 2019**. Retiens surtout l'**ordre** : CCTA → OGC → Axelos → **PeopleCert (2021)**, et **v3 = cycle de vie (processus)**, **ITIL 4 = système de valeur (pratiques)**.

**L'essentiel** : une référence **internationale** des bonnes pratiques d'ITSM · tickets, parc, incidents, problèmes, SLA, base de connaissances… tout cela se trouve dans ITIL · version actuelle : **ITIL 4**, que PeopleCert continue de faire évoluer.

#### La terminologie ITIL 4

ITIL emploie des mots du langage courant avec un **sens précis** : dans GLPI comme à l'oral, emploie-les dans leur sens ITIL.

| Terme | Définition ITIL 4 |
|---|---|
| **Service** | Moyen de fournir de la **valeur** aux clients en facilitant les **résultats** qu'ils veulent obtenir, **sans** qu'ils aient à porter eux-mêmes certains **coûts et risques** |
| **Valeur** | Bénéfice, utilité, importance **perçue par le consommateur** · elle est **co-créée** par le fournisseur et le consommateur : sans consommateur qui la perçoit, pas de valeur |
| **Projet** | Capacité à mettre en œuvre de **nouvelles fonctionnalités** pour répondre à de nouveaux besoins, une nouvelle **législation** ou une avancée **technologique** |
| **Utilisateur** | **Rôle** qui **utilise** un service · il ne le spécifie pas et ne le finance pas |
| **Client** | **Rôle** qui **définit les besoins** et les spécifications d'un service · responsable des **résultats** obtenus |
| **Sponsor** | **Rôle** qui **autorise le budget** et **finance** la consommation d'un service · **nouveauté d'ITIL 4** (en v3, définir et financer relevaient tous deux du client) |
| **Organisation** | Personne ou groupe disposant de ses propres fonctions et moyens pour atteindre ses objectifs |
| **Fournisseur de services** | Organisation qui fournit des services informatiques · **interne** (la DSI) ou **externe** (prestataire) · peut faire partie d'une **alliance** de partenaires |
| **Consommateur de services** | Organisation qui **reçoit** les services · regroupe les rôles d'**utilisateur**, de **client** et de **sponsor** |
| **Partie prenante** (*stakeholder*) | Terme générique : personne ou organisation qui a un **intérêt** dans un projet, un service, une activité |
| **Livrable** (*output*) | Ce que **produit** une activité, tangible ou intangible |
| **Résultat** (*outcome*) | Ce que le consommateur **obtient** grâce à un ou plusieurs livrables |

!!! example "Les rôles changent, pas les personnes"
    Le **responsable financier** valide la mise en place d'un nouveau service bâti sur un **ERP** : il est **sponsor**. Plus tard, il utilise cet ERP pour sa gestion financière : il est **utilisateur**. · **Livrable** : un poste de travail configuré · **résultat** : le nouvel employé peut travailler dès son arrivée.

- **Service ou projet ?** Le **projet** crée de nouvelles fonctionnalités. Le **service** produit ce qui est demandé en respectant trois critères : **aligner** l'informatique sur les besoins des clients, **améliorer la qualité** et **maîtriser les coûts**.
- Dans le contexte du cours, la **DSI** est un **fournisseur de services interne** et les services métier de l'entreprise sont ses **consommateurs**.

#### Le système de valeur des services (SVS)

Le **SVS** (*Service Value System*) est **le cœur d'ITIL 4**. C'est l'un des **deux composants clés** du référentiel, avec le **modèle à quatre dimensions**.

| Composant | Rôle |
|---|---|
| **Opportunité / demande** | **Entrée** : un besoin de service exprimé par un client ou un sponsor |
| **Chaîne de valeur du service** | Organise les activités qui **transforment la demande en valeur** |
| **Pratiques** | Ressources organisationnelles pour réaliser un travail ou atteindre un objectif · elles remplacent les **processus** d'ITIL 2011, en plus large : processus **+ personnes, outils, information, partenaires** |
| **Gouvernance** | Moyens de **direction et de contrôle** de l'organisation |
| **Amélioration continue** | Activité **récurrente**, à **tous les niveaux** : capitaliser sur ce qu'on apprend pendant la vie du service |
| **Principes directeurs** | **Sept recommandations** qui guident l'organisation **en toutes circonstances** |
| **Valeur** | **Sortie** : le bénéfice **perçu** par le consommateur (gain de rapidité, d'efficacité, de sécurité…) · s'il ne la ressent pas, le service ne sert à rien |

👉 Les flèches vont **dans les deux sens** : un service rendu fait naître de nouvelles demandes, des besoins d'amélioration, des services voisins. C'est pour cela qu'on parle aussi d'**opportunité** en entrée.

#### La chaîne de valeur du service : les six activités

La **chaîne de valeur du service** (*Service Value Chain*) est l'**élément central** du SVS. Ses **six activités** sont **toutes reliées** entre elles (les schémas de processus d'ITIL 2011 étaient plus figés, avec des enchaînements fléchés).

**Exemple fil rouge du support** : « Mettre en place une solution **ITSM** permettant la gestion de parc, le suivi des incidents et des problèmes, la gestion des demandes informatiques, la gestion de la connaissance et le suivi des contrats des prestataires. »

| Activité | Son but | Elle utilise… | Elle livre… | Dans l'exemple fil rouge |
|---|---|---|---|---|
| **Planifier** (*Plan*) | Une compréhension **partagée** de l'état actuel, de la **vision** et de la direction d'amélioration, pour tous les produits et services et les **quatre dimensions** | Politiques, exigences et contraintes de la **direction** · demandes et opportunités (Impliquer) · connaissances sur les produits et services | **Plans** stratégiques et opérationnels · décisions sur le **portefeuille** de services · **architectures** et politiques | La DSI décide de se doter d'un outil ITSM |
| **Améliorer** (*Improve*) | L'**amélioration continue** des produits, services et pratiques, dans **toutes** les activités et les quatre dimensions | Informations de **performance** · **retours** des parties prenantes · connaissances sur les composants | **Initiatives et plans** d'amélioration pour toutes les activités · rapports d'avancement · informations de performance (Planifier) · exigences de contrats (Impliquer) | Retours des techniciens après la mise en service |
| **Impliquer** (*Engage*) | Bien **comprendre les besoins** et garantir l'implication continue et de **bonnes relations** avec **toutes** les parties prenantes | Demandes, retours, besoins en contrats | **Exigences** sur les produits et services (Fournir et soutenir) · demandes de **changement** ou de projet (Obtenir/construire) · opportunités d'amélioration (Améliorer) | Impliquer le **DSI**, les responsables de **toutes** les équipes, des interlocuteurs clés du support, le **responsable financier**, l'équipe de **développement**… |
| **Conception et transition** (*Design and transition*) | Des produits et services conformes aux attentes de **délai** de mise sur le marché, de **qualité** et de **maîtrise des coûts** | Décisions stratégiques (Planifier) · exigences (Impliquer) · composants (Obtenir/construire) · initiatives (Améliorer) | **Exigences et spécifications** (Obtenir/construire) · services **nouveaux ou modifiés** (Fournir et soutenir) · besoins en **contrats** (Impliquer) · opportunités d'amélioration | Définir ce que doit faire la solution (compatible ITIL, parc, tickets, base de connaissances, contrats, **liaison AD**) et **choisir le produit**, éventuellement après un **POC** : parmi EasyVista, ServiceNow, GLPI ou Isilog, le choix se porte sur **GLPI** |
| **Obtenir / construire** (*Obtain/build*) | Des **composants** de service **disponibles** quand et là où il le faut, **conformes** aux spécifications | Infrastructure (Planifier) · contrats fournisseurs (Impliquer) · exigences (Conception et transition) · demandes de **changement** (Fournir et soutenir) | **Composants** de service · connaissances sur ces composants pour toute la chaîne · exigences de contrats · informations de performance | Construire autour de GLPI : base **MariaDB**, **gabarits**, tests de la **liaison AD**, **sécurité**, **documentations** · contrat avec l'éditeur **Teclib'** si une offre de support (GLPI Network) est retenue |
| **Fournir et soutenir** (*Deliver and support*) | Des services fournis et **maintenus** selon les spécifications convenues et les **attentes** des parties prenantes | Services livrés (Conception et transition) · composants (Obtenir/construire) · initiatives (Améliorer) · **demandes de support** des utilisateurs | **Services** fournis aux clients et utilisateurs · informations sur le support et la performance · opportunités d'amélioration · demandes de **changement** (Obtenir/construire) | La **vie quotidienne** : GLPI en **production**, utilisé par les techniciens et les utilisateurs, avec son support |

!!! warning "« Planifier » est une traduction trompeuse"
    *To plan* est à prendre au sens anglo-saxon : une **direction stratégique** des services, proche du composant **Gouvernance** du SVS. Ce n'est pas « faire un planning ».

**Synthèse de la chaîne de valeur** :

- **Planifier** porte la vision, fixe les grands axes, donne les moyens et **garantit** toute la chaîne.
- On **commence par impliquer** les parties prenantes.
- Les activités interagissent en permanence, surtout **Conception et transition**, **Obtenir/construire** et **Fournir et soutenir** (dessinées comme **un seul cube** sur le schéma officiel, tant elles sont imbriquées).
- **Améliorer** est en lien avec **tous** les niveaux.
- Le tout délivre des produits et services qui **créent de la valeur**… qui génère à son tour de **nouvelles demandes** (la boucle en pointillés).

#### Le modèle à quatre dimensions

Au centre, la **valeur**, créée grâce à des **produits et services**. Les **quatre dimensions** concernent **toutes** les pratiques, la chaîne de valeur et l'ensemble du SVS.

| Dimension | Ce qu'elle couvre | Exemples |
|---|---|---|
| **1. Organisations et personnes** | Management de l'organisation, **rôles**, responsabilités, **culture**, compétences | Culture d'une ESN, d'une industrie, d'une banque · dirigeants et acteurs qui créent la valeur |
| **2. Information et technologie** | Informations, **connaissances** et **technologies** nécessaires | Bases de connaissances, **systèmes d'inventaire**, IA, outils de **ticketing**, outils de communication et d'analyse · le **cloud** : moins d'expertise interne, **plus de contractualisation** |
| **3. Partenaires et fournisseurs** | **Relations** avec les autres organisations qui contribuent aux services, **contrats** | Livraison, expertise comptable, hébergement, sécurité · un **partenaire** fournit le service **avec** toi (un éditeur vend sa solution avec un partenaire qui fournit le cloud) |
| **4. Flux de valeur et processus** | **Workflows**, activités, contrôles et procédures pour atteindre les objectifs | **Flux de valeur** = suite d'étapes pour créer et fournir un produit ou service (combinaison d'activités de la chaîne de valeur, optimisée par l'automatisation) · **Processus** = activités qui transforment des **entrées** définies en **livrables** définis |

**Facteurs externes PESTLE** : **P**olitiques, **É**conomiques, **S**ociaux, **T**echnologiques, **L**égaux (juridiques), **E**nvironnementaux. Ils pèsent sur les quatre dimensions (les facteurs économiques influencent par exemple les relations avec les fournisseurs).

#### Les sept principes directeurs

**Principe** = recommandation qui guide une organisation **en toutes circonstances**, quels que soient ses buts, sa stratégie ou sa structure. En anglais, *Guiding Principles* : des **guides** de bonnes pratiques. Ils **interagissent** et sont **interdépendants** : en appliquer un seul isolément est souvent inapproprié.

| # | Principe | En anglais | En clair |
|---|---|---|---|
| 1 | **Privilégier la valeur** | *Focus on value* | L'**expérience** du client ou de l'utilisateur fait son ressenti, avec des éléments objectifs et subjectifs |
| 2 | **Commencer là où vous êtes** | *Start where you are* | Ne pas jeter ce qui marche · **évaluer** la situation de départ avant de repartir de zéro |
| 3 | **Progresser de manière itérative avec des retours** | *Progress iteratively with feedback* | Découper le travail en **petits** morceaux · mesurer l'**efficacité** (répondre au besoin) et l'**efficience** (juste usage des ressources) · les **retours** disent la valeur perçue |
| 4 | **Collaborer et promouvoir la visibilité** | *Collaborate and promote visibility* | Impliquer **toutes** les parties prenantes (consommateurs, fournisseurs, développeurs, hiérarchie) · communiquer de façon **transverse** |
| 5 | **Penser et travailler de manière holistique** | *Think and work holistically* | Aucun service, fonction ou fournisseur ne fonctionne **seul** : on considère le **système entier** |
| 6 | **Opter pour la simplicité et rester pratique** | *Keep it simple and practical* | Le **minimum d'étapes**, éliminer le superflu · **faire moins, mais mieux** |
| 7 | **Optimiser et automatiser** | *Optimize and automate* | **Simplifier et optimiser avant d'automatiser** · la technologie aide mais ne remplace pas tout l'humain · des indicateurs **orientés valeur** |

- **Holistique** : qui considère une chose **dans sa totalité**, sans la diviser en parties.
- On ne prend **pas** les sept principes **en bloc** : selon l'organisation, on en retient par exemple quatre. Mais **un seul ne suffit pas**.
- 👉 Dans GLPI, les **règles métier** et les **gabarits** ([module 13](../module-13-assistance-traitement-automatise-des-tickets/index.md)) appliquent le principe 7 : automatiser des tâches **déjà simplifiées**.

#### Les 34 pratiques ITIL 4

| Groupe | Nombre | Pratiques |
|---|---|---|
| **Gestion générale** | **14** | Architecture · amélioration continue · sécurité de l'information · connaissances · mesure et reporting · changement organisationnel · portefeuille · projet · relations · risques · gestion financière des services · stratégie · fournisseurs · effectifs et talents |
| **Gestion des services** | **17** | Voir le tableau ci-dessous |
| **Gestion technique** | **3** | Gestion des déploiements · infrastructure et plateformes · développement et gestion des logiciels |

| Pratiques de gestion des services **au cœur de ce cours** | Autres pratiques du groupe |
|---|---|
| Gestion des **actifs informatiques** · Gestion de la **configuration** des services · **Habilitation des changements** · Gestion des **incidents** · Gestion des **problèmes** · **Surveillance et gestion des événements** · **Centre de services** · Gestion des **niveaux de service** · Gestion des **demandes de service** · Gestion du **catalogue de services** | Gestion des **mises en production** · **Disponibilité** · **Analyse métier** (*business analysis*) · **Capacité et performances** · **Continuité** des services · **Conception** des services · **Validation et test** des services |

- Là encore, **on choisit** les pratiques utiles à l'organisation.
- L'examen **ITIL 4 Foundation** porte sur **15** des 34 pratiques : il faut en connaître l'objet, et **7** sont étudiées en détail.
- 📌 L'**habilitation des changements** (*change enablement*) est le nouveau nom de la **gestion des changements** d'ITIL v3/2011 ([module 4](../module-4-la-transition-des-services/index.md)).
- La gestion des **actifs** et de la **configuration** fonde la gestion de parc : voir le [module 12](../module-12-gestion-de-parc-inventaire-informatique/index.md).
- Les intitulés français varient légèrement selon les traductions.

#### Les autres modèles

ITIL est le plus connu, mais **pas le seul** modèle de gestion des services informatiques. Depuis le rachat d'Axelos par PeopleCert (2021), certaines organisations préfèrent :

| Modèle | Ce que c'est |
|---|---|
| **ISO/IEC 20000** | **Norme** internationale de gestion des services, **certifiable** pour l'organisation, très proche d'ITIL 4 (parties **20000-1:2018** et **20000-2:2019**) |
| **FitSM** | Référentiel **léger**, **gratuit** et **ouvert** |

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **ITIL** | Bonnes pratiques de gestion des services informatiques |
| **Apport** | Bonnes pratiques + langage commun + cadre de travail |
| **v2 (2004)** | 9 livres, sécurité, SLA |
| **v3 (2007)** | 5 livres, cycle de vie des services |
| **ITIL 4** | Dépoussiérage de la v3 : Agile, Lean, Cloud |
| **ISO 20000** | Norme des services informatiques, 13 processus |
| **itSMF** | Association des utilisateurs d'ITIL |
| **Fin des années 80** | 42 livres · l'informatique fournit des **moyens** |
| **OGC** | Propriétaire d'ITIL · **Axelos** (2014) le gère |
| **Adopt and Adapt** | Adopter et adapter ITIL à sa maturité, étape par étape |
| **ITIL 2011** | Révision de la v3 : 26 processus, 4 fonctions |
| **ITIL 4 (2019)** | Système de valeur, 34 pratiques · PeopleCert depuis 2021 |
| **SVS** | Demande → chaîne de valeur (+ pratiques, gouvernance, amélioration continue, principes) → valeur |
| **Chaîne de valeur** | Planifier, Améliorer, Impliquer, Conception et transition, Obtenir/construire, Fournir et soutenir |
| **4 dimensions** | Organisations et personnes · Information et technologie · Partenaires et fournisseurs · Flux de valeur et processus (+ PESTLE) |
| **7 principes** | Valeur · commencer là où on est · itératif · collaborer · holistique · simple · optimiser puis automatiser |
| **34 pratiques** | 14 gestion générale + 17 gestion des services + 3 gestion technique |
| **Utilisateur / client / sponsor** | Utilise / définit les besoins / finance |
| **Livrable / résultat** | Ce que produit l'activité / ce qu'obtient le consommateur |

### ⚠️ Les pièges

- ITIL est un **référentiel de bonnes pratiques**, **pas une norme** ni une obligation.
- **ISO 9001** = qualité en général · **ISO 20000** = services **informatiques**.
- ITIL 4 n'**efface** pas la v3 : il la modernise.
- **Utilisateur, client, sponsor** sont des **rôles**, pas des personnes : le même directeur peut être sponsor puis utilisateur.
- La **valeur** n'est pas décidée par la DSI : elle est **perçue** par le consommateur et **co-créée**.
- **Planifier** dans la chaîne de valeur = **direction stratégique**, pas un planning.
- **Optimiser et automatiser** : on **simplifie d'abord**, on automatise **ensuite**.
- Les 7 principes et les 34 pratiques ne se prennent **pas en bloc** : on choisit ce qui apporte de la valeur.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Ton responsable dit « on applique ITIL ». Qu'est-ce que ça change pour toi, technicien support ?"
    Tu utilises un **vocabulaire commun** (incident, demande, changement, problème), tu **enregistres** chaque demande dans l'outil de tickets, tu respectes les **délais** promis et les **procédures d'escalade**. C'est ce que demande le référentiel TSSR : qualifier, traiter, tracer.

??? question "2. Une entreprise veut prouver à ses clients la qualité de sa gestion informatique. Peut-elle être « certifiée ITIL » ?"
    **Non** : ITIL n'est pas une norme. Elle peut viser la certification **ISO 20000**, facilitée si elle applique déjà ITIL (et ISO 9001). Les **personnes**, elles, peuvent passer une certification ITIL.

??? question "3. La directrice financière signe le budget d'un nouveau logiciel de notes de frais. Six mois plus tard, elle saisit ses propres notes dedans. Quels rôles ITIL 4 a-t-elle tenus ?"
    D'abord **sponsor** (elle **autorise le budget** et finance), puis **utilisatrice** (elle **utilise** le service). Si elle a aussi défini les besoins (les champs, les validations), elle a été **cliente**. Ce sont des **rôles**, pas des personnes : les trois forment le **consommateur de services**.

??? question "4. Classe dans la chaîne de valeur : a) recueillir les besoins des chefs de service · b) choisir GLPI après un POC · c) installer MariaDB et tester la liaison AD · d) traiter les tickets des utilisateurs · e) analyser l'enquête de satisfaction."
    a) **Impliquer** · b) **Conception et transition** · c) **Obtenir/construire** · d) **Fournir et soutenir** · e) **Améliorer**. Au-dessus de tout, **Planifier** a fixé la direction : « la DSI se dote d'un outil ITSM ».

??? question "5. Ton chef veut écrire un script qui crée automatiquement les comptes des nouveaux arrivants, alors que la procédure actuelle compte 14 étapes et change à chaque fois. Quel principe directeur lui rappelles-tu ?"
    **Optimiser et automatiser** : on **simplifie et on stabilise d'abord** la procédure (principe 6, **opter pour la simplicité**), puis on l'automatise. Automatiser une procédure confuse, c'est produire des erreurs plus vite. Et **commencer là où on est** : partir de ce qui marche déjà.

??? question "6. À quelle dimension ITIL 4 rattaches-tu : a) le contrat avec l'hébergeur cloud · b) la base de connaissances GLPI · c) la culture d'entraide de l'équipe support · d) le workflow de validation des achats ?"
    a) **Partenaires et fournisseurs** · b) **Information et technologie** · c) **Organisations et personnes** · d) **Flux de valeur et processus**. Une nouvelle loi sur les données personnelles serait un **facteur externe** (le L de **PESTLE**).

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc-data">
[
  {
    "question": "Que signifie ITIL ?",
    "options": [
      "Information Technology Infrastructure Library",
      "International Technology Internet Language",
      "IT Incident Library",
      "Information Technology Integrated Logistics"
    ],
    "correctIndex": 0,
    "explanation": "ITIL = Information Technology Infrastructure Library, une bibliothèque de bonnes pratiques."
  },
  {
    "question": "ITIL est…",
    "options": [
      "Une loi européenne",
      "Un logiciel de tickets",
      "Un référentiel de bonnes pratiques",
      "Une norme ISO obligatoire"
    ],
    "correctIndex": 2,
    "explanation": "ITIL décrit des bonnes pratiques et un vocabulaire commun. Ce n'est ni une loi, ni un logiciel, ni une norme."
  },
  {
    "question": "Quelle norme internationale est spécifique à la gestion des services informatiques ?",
    "options": [
      "ISO 9001",
      "ISO 20000",
      "ISO 14001",
      "ISO 27001"
    ],
    "correctIndex": 1,
    "explanation": "ISO 20000 définit 13 processus de gestion des services informatiques, tous décrits dans ITIL. ISO 9001 concerne la qualité en général."
  },
  {
    "question": "Quelle version d'ITIL introduit le cycle de vie des services ?",
    "options": [
      "ITIL v1",
      "ITIL v2",
      "ITIL v3",
      "ITIL 4"
    ],
    "correctIndex": 2,
    "explanation": "ITIL v3 (2007), avec ses 5 livres, organise tout autour du cycle de vie des services."
  },
  {
    "question": "Qu'apporte ITIL 4 par rapport à la v3 ?",
    "options": [
      "Il remplace tous les processus",
      "Il intègre l'Agile, le Lean et le Cloud",
      "Il supprime les SLA",
      "Il ne concerne que les serveurs"
    ],
    "correctIndex": 1,
    "explanation": "ITIL 4 dépoussière la v3 en gardant ses principes, et intègre l'Agile, le Lean et le Cloud."
  },
  {
    "question": "Qu'est-ce que l'itSMF ?",
    "options": [
      "Un organisme d'examen",
      "Une association d'utilisateurs d'ITIL",
      "Le propriétaire d'ITIL",
      "Un logiciel de CMDB"
    ],
    "correctIndex": 1,
    "explanation": "L'itSMF (IT Service Management Forum) est né du forum d'utilisateurs créé en 1991."
  },
  {
    "question": "Quelle version d'ITIL a introduit les SLA et les processus de sécurité ?",
    "options": [
      "ITIL v2 (2004)",
      "ITIL v3 (2007)",
      "ITIL 4",
      "La version de 1980"
    ],
    "correctIndex": 0,
    "explanation": "ITIL v2 (9 livres) ajoute la sécurité et les SLA : la DSI devient un fournisseur de services."
  },
  {
    "question": "À la fin des années 80, pourquoi le gouvernement britannique crée-t-il ITIL ?",
    "options": [
      "Pour vendre un logiciel de tickets",
      "Pour homogénéiser le traitement des informations en gardant les meilleures pratiques",
      "Pour créer une norme ISO obligatoire",
      "Pour remplacer les techniciens par des processus automatiques"
    ],
    "correctIndex": 1,
    "explanation": "Une étude nationale recense les pratiques de l'administration et garde les meilleures, pour homogénéiser le traitement des informations : 42 livres baptisés ITIL."
  },
  {
    "question": "Quel acteur initialise et contrôle les publications d'ITIL, dont il est propriétaire ?",
    "options": [
      "L'itSMF",
      "EXIN",
      "L'OGC (Office of Government Commerce)",
      "L'ISO"
    ],
    "correctIndex": 2,
    "explanation": "L'OGC, office public britannique du commerce, est propriétaire du référentiel. Il a créé Axelos en 2014 pour gérer ITIL."
  },
  {
    "question": "Qu'est-ce qui facilite la certification ISO 20000 d'une entreprise ?",
    "options": [
      "Avoir ISO 9001 et appliquer ITIL v2 minimum",
      "Avoir un serveur GLPI",
      "Avoir des techniciens certifiés EXIN uniquement",
      "Rien : elle est automatique"
    ],
    "correctIndex": 0,
    "explanation": "Selon le support de cours, la certification ISO 20000 est facilitée si l'on possède ISO 9001 et ITIL v2 minimum."
  },
  {
    "question": "Which statement about ITIL is correct?",
    "options": [
      "ITIL is a mandatory standard",
      "ITIL is a set of best practices for IT service management",
      "ITIL is a ticketing software",
      "ITIL only applies to networks"
    ],
    "correctIndex": 1,
    "explanation": "ITIL is a framework of best practices for IT service management (question en anglais, comme à l'examen)."
  },
  {
    "question": "Quel est le cœur d'ITIL 4 ?",
    "options": [
      "Le cycle de vie des services en 5 livres",
      "Le système de valeur des services (SVS)",
      "Les 26 processus d'ITIL 2011",
      "La matrice RACI"
    ],
    "correctIndex": 1,
    "explanation": "Le SVS est le cœur d'ITIL 4, avec le modèle à quatre dimensions : une demande traverse la chaîne de valeur pour produire de la valeur."
  },
  {
    "question": "Combien d'activités compte la chaîne de valeur du service ?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 2,
    "explanation": "Six activités reliées entre elles : Planifier, Améliorer, Impliquer, Conception et transition, Obtenir/construire, Fournir et soutenir."
  },
  {
    "question": "Quel rôle autorise le budget et finance la consommation d'un service ?",
    "options": [
      "L'utilisateur",
      "Le client",
      "Le sponsor",
      "Le fournisseur"
    ],
    "correctIndex": 2,
    "explanation": "Le sponsor, nouveauté d'ITIL 4. Le client définit les besoins, l'utilisateur utilise le service."
  },
  {
    "question": "Laquelle n'est PAS une des quatre dimensions d'ITIL 4 ?",
    "options": [
      "Organisations et personnes",
      "Information et technologie",
      "Partenaires et fournisseurs",
      "Budgets et licences"
    ],
    "correctIndex": 3,
    "explanation": "La 4e dimension est Flux de valeur et processus. Les quatre sont soumises aux facteurs externes PESTLE."
  },
  {
    "question": "Que dit le principe « Optimiser et automatiser » ?",
    "options": [
      "Tout automatiser dès le départ",
      "Simplifier et optimiser avant d'automatiser",
      "Remplacer les techniciens par des scripts",
      "N'automatiser que les serveurs"
    ],
    "correctIndex": 1,
    "explanation": "On simplifie et on optimise d'abord, puis on automatise. La technologie aide mais ne remplace pas toute l'intervention humaine."
  },
  {
    "question": "Combien de pratiques compte ITIL 4 ?",
    "options": [
      "13",
      "26",
      "34",
      "42"
    ],
    "correctIndex": 2,
    "explanation": "34 pratiques : 14 de gestion générale, 17 de gestion des services et 3 de gestion technique."
  },
  {
    "question": "Depuis 2021, qui possède et fait évoluer ITIL ?",
    "options": [
      "L'OGC",
      "L'itSMF",
      "PeopleCert, qui a racheté Axelos",
      "L'ISO"
    ],
    "correctIndex": 2,
    "explanation": "PeopleCert a racheté Axelos en 2021 : le gouvernement britannique s'est retiré, PeopleCert vend publications et certifications."
  },
  {
    "question": "Quelle est la différence entre un livrable (output) et un résultat (outcome) ?",
    "options": [
      "Aucune, ce sont des synonymes",
      "Le livrable est produit par une activité ; le résultat est ce que le consommateur obtient grâce à lui",
      "Le résultat est toujours un document",
      "Le livrable est toujours financier"
    ],
    "correctIndex": 1,
    "explanation": "Livrable : un poste configuré. Résultat : le nouvel employé peut travailler dès son arrivée."
  },
  {
    "question": "Quel référentiel léger, gratuit et ouvert est une alternative à ITIL ?",
    "options": [
      "FitSM",
      "ISO 9001",
      "COBIT 5 uniquement",
      "GLPI"
    ],
    "correctIndex": 0,
    "explanation": "FitSM est léger, gratuit et ouvert. ISO/IEC 20000 est l'autre alternative, certifiable pour l'organisation."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-1-presentation-d-itil-et-gestion-de-parc-data",
    });
  });
</script>
