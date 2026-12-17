# Module 8 : Savoirs, savoir-faire et savoir-être

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Connaître les **savoirs** (connaissances), **savoir-faire** (compétences, surtout la **communication**) et **savoir-être** (attitudes) d'un bon technicien de support.

!!! abstract "En clair"
    Un excellent technicien qui **parle mal** à l'utilisateur laisse une mauvaise image de toute la DSI. Au support, la manière de **écouter**, **reformuler**, **expliquer** et **écrire** compte autant que la technique.

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique.** Le référentiel insiste sur l'accompagnement des utilisateurs, y compris **en situation de handicap**, la **sensibilisation** aux bonnes pratiques et la **rédaction** de documentation : ce sont des savoir-faire et savoir-être évalués à l'oral.

**① Les 3 savoirs du technicien**

```mermaid
flowchart LR
    S["SAVOIR<br/>connaissances<br/>système, réseau, métier"] --> T(("🧑‍💻 Technicien<br/>de support"))
    F["SAVOIR-FAIRE<br/>compétences<br/>diagnostic, communication"] --> T
    E["SAVOIR-ÊTRE<br/>attitudes<br/>écoute, calme, organisation"] --> T
```

**② Bien communiquer : on est tour à tour émetteur et récepteur**

```mermaid
flowchart LR
    E["Émetteur<br/>clair, précis,<br/>sans jargon"] -->|"message"| R["Récepteur<br/>disponible,<br/>écoute (se tait)"]
    R -->|"reformulation :<br/>« si je comprends bien… »"| E
```

## 📖 Cours consolidé

### 1. Le rôle du technicien de support

Régler les **incidents** et **problèmes** des utilisateurs, **diagnostiquer**, réparer le matériel, proposer des **contournements**, remplacer le matériel défectueux, **installer** du matériel, **surveiller la sécurité**, **former** les utilisateurs.

### 2. Les 3 savoirs

| Savoir | Définition | Exemples |
|---|---|---|
| **Savoir** | Les **connaissances** | Système, réseau, logiciels et métier du client |
| **Savoir-faire** | Les **compétences** acquises par l'expérience | Diagnostiquer, communiquer, rédiger |
| **Savoir-être** | Les **attitudes** adaptées aux autres | Écoute, calme, relationnel, efficacité, organisation, **veille** |

### 3. Le savoir : ne pas résoudre deux fois le même problème

« J'ai déjà eu ce problème, mais je ne sais plus comment je l'ai réglé… » → il faut une **base de connaissances** (wiki, intranet, **GLPI**) et une **veille technologique**.

- **Documenter** les bonnes pratiques, **partager** les solutions des incidents courants.
- Permettre aux utilisateurs de se **dépanner seuls** (FAQ).
- Rendre les articles visibles **aux bonnes personnes**.
- ➕ Solutions 24 h/24, **moins d'appels** au support, résolution plus rapide, donc **SLA respectés**.

### 4. Le savoir-faire : la communication

Entre ce que je pense, ce que je dis, ce que l'autre entend et ce qu'il comprend, il y a **au moins 10 occasions** de ne pas se comprendre (Bernard Werber).

- **Émetteur** : sois **clair**, **précis**, **compréhensible** (pas de jargon technique avec un utilisateur).
- **Récepteur** : sois **disponible** et **écoute** (donc tais-toi).
- **Communication externe** : informer, créer un **langage commun** (ITIL), créer la **relation**, convaincre.
- **Communication interne** : implication, adaptation au changement, bonne ambiance, **fin des rumeurs**.

### 5. Le non-verbal

| Signe | Ce qu'il peut montrer |
|---|---|
| Sourire, bras décroisés, regard direct, buste vers l'avant | **Ouverture**, sympathie |
| Sourcils froncés, poings serrés, index pointé | **Agressivité** |
| Bras croisés, peu de regard, corps tourné | **Défense** |
| Regard ailleurs, tapotement des doigts, tête dans la main | **Ennui**, distraction |

📌 Au téléphone, il n'y a pas de gestes : la **voix** (ton, débit, sourire qui s'entend) porte tout le message.

### 6. La communication écrite

Dans un ticket ou un mail : **un sujet clair**, des **phrases courtes**, **les étapes** numérotées, **sans jargon** pour l'utilisateur, **sans faute**, et un ton **courtois**. Le ticket doit permettre à **un collègue** de reprendre le travail sans te poser de question.

### 7. 📚 Le détail du support de cours

#### Savoir, savoir-faire, savoir-être, compétence : les définitions

| Notion | Définition (inspirée de Wikipédia, reprise par le support) |
|---|---|
| **Savoir** | Ensemble des **connaissances** acquises par l'apprentissage ou l'expérience |
| **Savoir-faire** | Capacité à **mettre en pratique** ses connaissances : la **compétence pratique** |
| **Savoir-être** | Capacité à adopter des **comportements adaptés** à l'environnement et aux personnes |
| **Compétence** | Capacité à **mobiliser** ses ressources (savoirs, savoir-faire, savoir-être) **pour résoudre une situation complexe** |

```mermaid
flowchart LR
    S["Savoir"] --> C{{"Compétence =<br/>mobiliser les 3<br/>face à une situation complexe"}}
    F["Savoir-faire"] --> C
    E["Savoir-être"] --> C
    C --> P["Profil de poste<br/>(technicien support, N2…)"]
```

👉 Un **profil** de poste est décrit par la **liste des compétences** attendues. C'est ce que lit un recruteur, et ce que vérifie le jury TSSR.

#### Les 4 objectifs de la communication externe

1. **Informer** les utilisateurs et clients (nouveaux services, interruptions prévues, état des incidents).
2. Créer un **langage commun** (le vocabulaire ITIL : incident, demande, SLA…).
3. Créer et entretenir la **relation** avec le client.
4. **Convaincre** : faire adhérer aux règles, aux changements, aux bonnes pratiques.

#### Le non-verbal, tableaux complets

| Attitude | Signes non verbaux |
|---|---|
| **Franchise, ouverture** | Sourire, bras **décroisés**, mains ouvertes, **regard direct**, buste penché **vers l'avant**, hochements de tête |
| **Agressivité** | Sourcils **froncés**, mâchoires et **poings serrés**, **index pointé**, regard fixe, voix forte, se rapprocher trop |
| **Attitude défensive** | **Bras croisés**, jambes croisées, **peu de contact visuel**, corps **tourné** vers la sortie, recul |
| **Ennui** | Regard **ailleurs**, **tapotement** des doigts ou du pied, **tête dans la main**, bâillements, coups d'œil à la montre ou au téléphone |

⚠️ Un signe **isolé** ne prouve rien (des bras croisés peuvent vouloir dire « j'ai froid ») : on regarde **l'ensemble** des signes.

#### Questionnement, écoute, reformulation : la technique

```mermaid
flowchart LR
    Q["❓ Questionner<br/>ouvertes puis fermées"] --> E["👂 Écouter<br/>se taire, noter"]
    E --> R["🔁 Reformuler<br/>« si je comprends bien… »"]
    R -->|"pas d'accord ?"| Q
    R -->|"accord"| A["✅ Agir"]
```

| Type de question | But | Exemples |
|---|---|---|
| **Ouverte** | Faire **parler** l'utilisateur, **recueillir** un maximum d'informations | « Que se passe-t-il exactement ? » · « Que faisiez-vous quand le problème est apparu ? » |
| **Fermée** (oui / non, ou un choix) | **Préciser**, **vérifier**, **confirmer** un point | « Le voyant est-il allumé ? » · « Avez-vous redémarré ? » · « Est-ce sur Windows ou sur Linux ? » |

👉 On commence **large** (questions ouvertes) et on **resserre** (questions fermées) : c'est l'**entonnoir**.

**Les objectifs de l'écoute :**

- **comprendre** le vrai problème (pas seulement ce que l'utilisateur croit être la cause) ;
- **recueillir** toutes les informations utiles au diagnostic ;
- montrer à l'utilisateur qu'il est **pris en compte**, ce qui le **rassure** et le **calme**.

**La reformulation :**

- **Objectifs** : **vérifier** qu'on a bien compris · montrer qu'on a **écouté** · faire **préciser** · **apaiser** un interlocuteur énervé.
- **Exemples** de formules : « Si je comprends bien… » · « Autrement dit… » · « Vous voulez dire que… » · « Donc, depuis ce matin… ».

| Méthode | Principe | Exemple |
|---|---|---|
| **Reflet** | Renvoyer **les mots** ou le **sentiment** de l'interlocuteur | « Vous êtes inquiet de ne pas pouvoir envoyer la paie. » |
| **Résumé** | **Synthétiser** l'essentiel d'un long discours | « Donc : plus de réseau depuis 9 h, sur votre PC seulement, et le câble est branché. » |
| **Clarification** | Faire **préciser** un point flou | « Quand vous dites "ça plante", l'écran devient bleu ou l'application se ferme ? » |

**Les effets** : l'utilisateur se sent **compris**, les **malentendus** sont évités, le diagnostic est **plus rapide**, la relation devient **plus calme**.

#### La communication écrite, en détail

| Niveau | Règles |
|---|---|
| **Les mots** | **Simples** et **précis**, **sans jargon** ni sigles non expliqués, pas d'abréviations SMS |
| **Les phrases** | **Courtes** : **une idée par phrase**, sujet-verbe-complément, forme **active** et **affirmative** |
| **La ponctuation** | Correcte, pas de « !!! » ni de « ??? », pas de MAJUSCULES (cela équivaut à **crier**) |
| **Les paragraphes** | **Une idée par paragraphe**, des **listes numérotées** pour les étapes, des **espaces** pour aérer |
| **Le texte** | Un **objet** clair, une **introduction** (le contexte), un **développement**, une **conclusion** (la suite, l'action attendue), une **formule de politesse** |

!!! tip "La règle d'or du support"
    **Relisez-vous trois fois** : une fois pour le **fond** (est-ce juste et complet ?), une fois pour la **forme** (est-ce clair ?), une fois pour l'**orthographe**.

**La messagerie :**

| ➕ Avantages | ➖ Problèmes |
|---|---|
| **Rapide**, **asynchrone** (le destinataire lit quand il peut) | **Pas de non-verbal** : le ton peut être **mal interprété** |
| Laisse une **trace écrite** | **Surcharge** de mails, messages **ignorés** |
| Envoi à **plusieurs** destinataires, pièces jointes | « **Répondre à tous** » abusif, copies inutiles |
| Permet de **préparer** et de **relire** sa réponse | Escalades de conflits **par écrit**, mails envoyés sous le coup de l'**énervement** |

👉 Une situation tendue se règle **à l'oral** (téléphone, en face), puis on **confirme par écrit**.

#### Les aptitudes du technicien de support

- **Sang-froid** : rester calme face à un utilisateur énervé ou une panne majeure.
- **Disponibilité** et **écoute**.
- **Patience** et **pédagogie** : expliquer sans juger.
- **Empathie** : comprendre la gêne de l'utilisateur.
- **Rigueur** et **organisation** : tickets à jour, priorités respectées.
- **Esprit d'équipe** et **curiosité** (veille technologique).
- **Discrétion** : on voit des données confidentielles.

#### La gestion des conflits : les profils de clients difficiles

| Profil | Comment réagir |
|---|---|
| **Client agressif de mauvaise foi** | Rester **calme et factuel**, **ne pas entrer dans le conflit**, s'appuyer sur les **faits** (ticket, historique, SLA), rappeler poliment le **cadre** · si l'agressivité continue, **escalade hiérarchique** |
| **Client agressif colérique** | **Le laisser vider sa colère** sans l'interrompre, **montrer qu'on comprend** sa gêne (reflet), puis **ramener vers les faits** et proposer une **solution** |
| **Client stressé** | **Rassurer**, **prendre en charge** (« je m'en occupe »), donner un **délai** et une **prochaine étape** concrets, puis **tenir parole** |
| **Client malhabile** (débutant) | **Patience**, **mots simples**, **une étape à la fois**, faire **répéter** ou faire faire, **ne jamais se moquer** ni le faire se sentir bête |

#### Les phrases à proscrire, les phrases à dire

| ❌ À proscrire | ✅ À dire |
|---|---|
| « Ce n'est pas possible. » | « Voici ce que je peux vous proposer… » |
| « Ce n'est pas mon problème / pas mon service. » | « Je transmets à l'équipe concernée et je vous tiens informé. » |
| « Vous avez dû faire une erreur. » | « Regardons ensemble ce qui s'est passé. » |
| « Calmez-vous ! » | « Je comprends que ce soit gênant, je m'en occupe. » |
| « Je ne sais pas. » | « Je vérifie et je vous rappelle avant 14 h. » |
| « C'est compliqué, vous ne comprendriez pas. » | « Je vous explique simplement… » |
| « Il faut que vous… » (ordre) | « Pouvez-vous, s'il vous plaît… » |

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Savoir** | Connaissances |
| **Savoir-faire** | Compétences (expérience) |
| **Savoir-être** | Attitudes, comportement |
| **Base de connaissances** | Ne pas résoudre deux fois le même problème |
| **Écoute active** | Se taire, écouter, **reformuler** |
| **Non-verbal** | Gestes, regard, posture, voix |

### ⚠️ Les pièges

- Parler **technique** à un utilisateur non technicien.
- Couper la parole avant d'avoir **compris** le problème.
- Fermer un ticket sans **expliquer** la solution à l'utilisateur.
- **Compétence ≠ savoir-faire** : la compétence, c'est **mobiliser les trois savoirs** pour résoudre une situation complexe.
- Commencer par des **questions fermées** : on passe à côté d'informations. D'abord **ouvertes**, puis **fermées**.
- Interpréter un **signe non verbal isolé** : il faut regarder l'**ensemble** de l'attitude.
- Écrire en **MAJUSCULES** dans un mail : c'est perçu comme **crier**.
- Répondre « **Calmez-vous** » à un client énervé : cela l'énerve davantage.
- Régler un **conflit par mail** : on passe à l'**oral**, puis on confirme par écrit.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Un utilisateur énervé appelle : « Votre informatique ne marche jamais ! ». Que fais-tu ?"
    Rester **calme**, le **laisser s'exprimer**, montrer qu'on comprend la gêne, puis **reformuler** et poser des **questions précises** (« Qu'est-ce qui ne marche pas exactement, depuis quand ? »). On **ouvre un ticket** et on annonce la suite (délai, prochaine étape).

??? question "2. Classe ces questions en ouvertes ou fermées : a) « Que voyez-vous à l'écran ? » · b) « Le câble réseau est-il branché ? » · c) « Comment s'est passée la connexion ce matin ? » · d) « Avez-vous changé votre mot de passe ? »"
    a) **Ouverte** · b) **Fermée** · c) **Ouverte** · d) **Fermée**. On commence par les ouvertes pour recueillir l'information, puis les fermées pour vérifier.

??? question "3. Un utilisateur dit : « Depuis ce matin, Outlook plante, je n'ai pas pu envoyer le devis au client et mon chef me met la pression. » Propose une reformulation de chaque type."
    **Reflet** : « Vous êtes sous pression parce que le devis n'est pas parti. » · **Résumé** : « Donc, depuis ce matin, Outlook plante et le devis n'est pas envoyé. » · **Clarification** : « Quand vous dites "plante", Outlook se ferme ou reste figé ? »

??? question "4. Réécris ce mail : « BONJOUR, VOTRE PB EST REGLE !!! fallait juste vider le cache dns, ipconfig /flushdns, voilà. »"
    **Objet** : Votre demande n° 1234 : accès Internet rétabli.<br>Bonjour Madame Martin,<br>Votre accès à Internet fonctionne de nouveau. Le problème venait d'une information mémorisée par votre ordinateur, que j'ai effacée.<br>Si le problème revient, vous pouvez me rappeler au 1234.<br>Cordialement, …<br>👉 Pas de majuscules, pas de « !!! », pas de jargon, une conclusion et une formule de politesse.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-8-savoirs-savoir-faire-et-savoir-etre"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-8-savoirs-savoir-faire-et-savoir-etre-data">
[
  {
    "question": "Le calme et le sens de l'écoute font partie…",
    "options": [
      "Du savoir",
      "Du savoir-faire",
      "Du savoir-être",
      "De la gestion des changements"
    ],
    "correctIndex": 2,
    "explanation": "Le savoir-être regroupe les attitudes et comportements."
  },
  {
    "question": "Pourquoi tenir une base de connaissances au support ?",
    "options": [
      "Pour remplacer les techniciens",
      "Pour ne pas résoudre deux fois le même problème et réduire les appels",
      "Pour stocker les sauvegardes",
      "Pour la facturation"
    ],
    "correctIndex": 1,
    "explanation": "Elle accélère la résolution, permet aux utilisateurs de se dépanner seuls et aide à respecter les SLA."
  },
  {
    "question": "Que fait un bon récepteur dans une conversation ?",
    "options": [
      "Il prépare sa réponse pendant que l'autre parle",
      "Il est disponible, écoute et se tait",
      "Il coupe pour aller plus vite",
      "Il parle technique"
    ],
    "correctIndex": 1,
    "explanation": "Écouter vraiment, puis reformuler pour vérifier qu'on a compris."
  },
  {
    "question": "Que montrent souvent des bras croisés et un regard fuyant ?",
    "options": [
      "L'ouverture",
      "Une attitude défensive",
      "L'enthousiasme",
      "La fatigue uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Ce sont des signes non verbaux d'une attitude défensive."
  },
  {
    "question": "Diagnostiquer une panne relève…",
    "options": [
      "Du savoir-être",
      "Du savoir-faire",
      "De la gestion financière",
      "Du non-verbal"
    ],
    "correctIndex": 1,
    "explanation": "C'est une compétence pratique, acquise par l'expérience."
  },
  {
    "question": "Comment le support définit-il une compétence ?",
    "options": [
      "Un diplôme",
      "La capacité à mobiliser ses ressources pour résoudre une situation complexe",
      "Le nombre d'années d'expérience",
      "Une connaissance théorique"
    ],
    "correctIndex": 1,
    "explanation": "La compétence combine savoir, savoir-faire et savoir-être face à une situation réelle."
  },
  {
    "question": "« Le voyant de la box est-il allumé ? » est une question…",
    "options": [
      "Ouverte",
      "Fermée",
      "De reformulation",
      "Rhétorique"
    ],
    "correctIndex": 1,
    "explanation": "Elle appelle une réponse oui / non : elle sert à vérifier un point précis."
  },
  {
    "question": "« Quand vous dites “ça ne marche pas”, l'application ne s'ouvre pas ou elle affiche une erreur ? » C'est une reformulation de type…",
    "options": [
      "Reflet",
      "Résumé",
      "Clarification",
      "Question ouverte"
    ],
    "correctIndex": 2,
    "explanation": "La clarification fait préciser un point flou."
  },
  {
    "question": "Lequel n'est PAS un des 4 objectifs de la communication externe ?",
    "options": [
      "Informer",
      "Créer un langage commun",
      "Convaincre",
      "Mettre fin aux rumeurs"
    ],
    "correctIndex": 3,
    "explanation": "Mettre fin aux rumeurs est un objectif de la communication interne. L'externe : informer, langage commun, relation, convaincre."
  },
  {
    "question": "Un client colérique crie au téléphone. Quelle est la meilleure première réaction ?",
    "options": [
      "Lui dire « Calmez-vous ! »",
      "Raccrocher",
      "Le laisser s'exprimer sans l'interrompre, puis montrer qu'on comprend sa gêne",
      "Lui expliquer qu'il a fait une erreur"
    ],
    "correctIndex": 2,
    "explanation": "On laisse la colère retomber, on fait un reflet, puis on ramène vers les faits et une solution."
  },
  {
    "question": "Quelle phrase faut-il dire plutôt que « Ce n'est pas mon service » ?",
    "options": [
      "« Rappelez plus tard. »",
      "« Je transmets à l'équipe concernée et je vous tiens informé. »",
      "« Envoyez un mail. »",
      "« Ce n'est pas possible. »"
    ],
    "correctIndex": 1,
    "explanation": "Le centre de services est le point de contact unique : il prend en charge et suit, même s'il escalade."
  },
  {
    "question": "What is the main benefit of a knowledge base for a service desk?",
    "options": [
      "It replaces the ticketing tool",
      "It avoids solving the same issue twice and reduces calls",
      "It stores backups",
      "It manages licences"
    ],
    "correctIndex": 1,
    "explanation": "Une base de connaissances partagée réduit les délais et la charge du support."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-8-savoirs-savoir-faire-et-savoir-etre",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-8-savoirs-savoir-faire-et-savoir-etre-data",
    });
  });
</script>
