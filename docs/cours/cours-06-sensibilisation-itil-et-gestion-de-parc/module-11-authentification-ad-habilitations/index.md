# Module 11 : Authentification AD - Habilitations

*Cours : [Cours 6 - Sensibilisation ITIL et gestion de parc](../index.md)*

## 🎯 Objectif du module

Gérer **qui** se connecte à GLPI et **ce qu'il a le droit d'y faire** : comptes locaux, liaison avec l'**Active Directory**, groupes, **profils**, **entités** et **habilitations** (statiques ou dynamiques).

!!! abstract "En clair"
    Les comptes viennent de l'**AD** (on ne retape pas 300 utilisateurs). Ensuite, **une habilitation = un profil (les droits) + une entité (le périmètre) + la récursivité (ou non)**. Pour ne pas attribuer les droits à la main, une **règle** les calcule à chaque connexion.

!!! note "Source : nouveau support de cours RES24_0070B"
    Ce module reprend le **module 3 (GLPI) : gestion des utilisateurs et des groupes**, et la partie entités du **module 12** (contenu que le support signale comme **reconstitué**, à valider par un formateur).

## 🗺️ L'essentiel en schémas

!!! info "Référentiel TSSR 2026"
    **CCP 1 · compétence 3 : Apporter une assistance technique** (outil de tickets) et **CCP 2 · Administrer un annuaire** : la liaison LDAP réutilise les comptes et groupes de l'Active Directory.

**① D'où viennent les comptes ?**

```mermaid
flowchart LR
    AD["Active Directory<br/>helptech.bzh"] -->|"LDAP 389<br/>(LDAPS 636 en prod)"| G["GLPI<br/>Configuration > Authentification<br/>> Annuaires LDAP"]
    G --> P["1ʳᵉ connexion<br/>compte créé automatiquement"]
    G --> M["Import en masse<br/>Administration > Utilisateurs<br/>> Liaison annuaire LDAP"]
    L["Création à la main"] --> B["Base locale GLPI<br/>tous les utilisateurs"]
    P --> B
    M --> B
```

**② Une habilitation**

```mermaid
flowchart LR
    PR["PROFIL<br/>quels droits ?<br/>ex. Technician"] --> H["HABILITATION"]
    E["ENTITÉ<br/>sur quel périmètre ?<br/>ex. Quimper"] --> H
    R["RÉCURSIVITÉ<br/>et les sous-entités ?<br/>oui / non"] --> H
```

**③ Statique ou dynamique ?**

```mermaid
flowchart TD
    S["Habilitation STATIQUE<br/>ajoutée à la main<br/>fiche utilisateur > onglet Habilitations"] --> S2["Pour quelques comptes<br/>(admins locaux)"]
    D["Habilitation DYNAMIQUE<br/>règle d'affectation d'habilitations"] --> D2["Évaluée à CHAQUE connexion<br/>ex. groupe AD Techniciens<br/>→ profil Technician sur l'entité racine"]
```

## 📖 Cours consolidé

### 1. Les utilisateurs de la base locale

**Administration > Utilisateurs** liste **tous** les utilisateurs qui ont des droits dans GLPI, qu'ils aient été **créés à la main** ou **importés d'un annuaire**.

| Onglet de la fiche | Contenu |
|---|---|
| **Utilisateur** | Nom, prénom, e-mail, mot de passe, lieu, **profil, entité et groupe par défaut** |
| **Habilitations** | Les profils de l'utilisateur selon les entités |
| **Groupes** | Appartenances, avec deux options : **Responsable** (manager du groupe) et **Délégataire** (peut ouvrir un ticket **au nom** d'un autre membre) |
| **Préférences** | Aperçu des paramètres personnels |
| **Éléments utilisés** | Objets qu'il **utilise** |
| **Éléments gérés** | Objets dont il est le **technicien responsable** |
| **Tickets, Problèmes, Changements** | Ceux qu'il a ouverts ou demandés |
| **Documents, Réservations, Certificats, Liens** | … qui lui sont liés |
| **Synchronisation** | Méthode de synchronisation avec l'annuaire |
| **Historique** / **Tous** | Modifications / tous les onglets sur une page |

### 2. La liaison avec l'Active Directory

**Configuration > Authentification > Annuaires LDAP**, préconfiguration **Active Directory**.

| Champ | Valeur dans la maquette |
|---|---|
| **Nom** | helptech.bzh |
| **Serveur par défaut / Actif** | Oui / Oui |
| **Serveur / Port** | 192.168.10.10 / **389** |
| **Filtre de connexion** | `(&(objectClass=user)(objectCategory=person)(!(userAccountControl:1.2.840.113556.1.4.803:=2)))` · ne pas modifier |
| **BaseDN** | `OU=_Societe_Helptech,DC=helptech,DC=bzh` (l'OU qui contient les comptes) |
| **Utiliser bind** | Oui |
| **DN du compte** | DN du **compte de service** `GLPI_connect_AD` |
| **Mot de passe du compte** | Celui du compte de service |
| **Champ de l'identifiant** | `samaccountname` · ne pas modifier |
| **Champ de synchronisation** | `objectguid` · ne pas modifier |

💡 Le filtre proposé ne garde que les comptes **utilisateurs actifs** : sa dernière condition (`!…:=2`) **exclut les comptes désactivés**.

💡 Pour le **DN exact** du compte de service, regarde dans la console AD, onglet **Éditeur d'attributs**, attribut **distinguishedName**. Le diaporama d'origine donne `CN=GLPI_connect_AD,CN=Users,DC=helptech,DC=bzh`, mais dans la maquette le compte est dans l'OU **Comptes_Services**.

**Autres onglets de l'annuaire** : **Tester** (vérifie la communication avec l'AD) · **Utilisateurs** (correspondance attributs AD ↔ champs GLPI) · **Groupes** (association des utilisateurs aux groupes importés) · **Informations avancées** (fuseau horaire, pagination, déréférencement…).

!!! warning "En production"
    Préférer **LDAPS (port 636)** ou **StartTLS** : en LDAP simple (389), le mot de passe du compte de service et ceux des utilisateurs circulent **en clair**.

### 3. Importer les utilisateurs

| Méthode | Comment |
|---|---|
| **Individuelle, automatique** | À la **1ʳᵉ connexion** avec la source externe, le compte est **créé** dans la base locale et **synchronisé** avec l'annuaire |
| **Individuelle, manuelle** | **Administration > Utilisateurs > Liaison annuaire LDAP**, recherche du login, sans attendre sa connexion |
| **En masse** | Même menu : **Importation de nouveaux utilisateurs** ou **Synchronisation des utilisateurs déjà importés**, sélection, puis **Actions > Importer** |

- L'import peut être **filtré** par entité, restreint à un utilisateur ou filtré par **date de dernière modification** dans l'annuaire.
- ✅ Vérification : dans la fiche, le champ **Authentification** n'indique plus « Base interne GLPI » mais **l'annuaire LDAP** et la **date de dernière synchronisation**.
- Pour automatiser : l'**action automatique `ldapsync`** ou le script `bin/console ldap:synchronize_users`.

### 4. Les groupes

**Administration > Groupes** : groupes de **techniciens** (à qui on attribue des tickets), groupes de **services** (qui utilisent du matériel)…

| Paramètre (onglet Groupe) | Signification |
|---|---|
| **Comme enfant de** | Position dans l'arborescence |
| **Visible dans un ticket** | **Demandeur** · **Observateur** · **Attribué à** · **Tâche** · **Peut être notifié** |
| **Visible dans un projet** | Le groupe peut superviser un projet |
| **Peut contenir** | Des **éléments** (objets du parc) et/ou des **utilisateurs** |

- **Éléments utilisés** du groupe = objets utilisés par **le groupe lui-même**, à ne pas confondre avec ceux de ses membres. **Éléments gérés** = objets dont le groupe est le **groupe technique responsable**.
- **Import en masse** : **Administration > Groupes > Liaison annuaire LDAP** > Importation de nouveaux groupes, choix de l'**entité** de destination et de la **récursivité**, puis **Actions > Importer**. L'appartenance des utilisateurs se met ensuite à jour à **chaque connexion ou synchronisation**.

### 5. Les profils

| Profil | Droits principaux | Interface |
|---|---|---|
| **Super-Admin** | **Toutes** les permissions · ne jamais le supprimer | Standard |
| **Admin** | Toute l'administration, sauf quelques restrictions (règles, entités) | Standard |
| **Supervisor** | Technician + **gestion des équipes** (attribution des tickets…) | Standard |
| **Technician** | **Parc** (créer, modifier, supprimer) + **tickets** (créer, suivre, résoudre, clôturer) | Standard |
| **Hotliner** | **Tickets** uniquement, **aucun droit sur le parc** | Standard |
| **Observer** | **Lecture** du parc, peut **prendre en charge** des tickets | Standard |
| **Self-Service** | Créer et suivre **ses** tickets · **profil par défaut** des nouveaux utilisateurs | **Simplifiée** |
| **Read-only** | Lecture seule | Standard |

- Les profils fournis sont **modifiables** et **supprimables** (à éviter), mais **pas duplicables**. On peut **créer** ses propres profils.
- **Contenu d'un profil** (Administration > Profils) : une grille par domaine (**Parc, Assistance, Cycles de vie, Gestion, Outils, Administration, Configuration**), avec en **lignes** les objets et en **colonnes** les droits (**Lecture, Mettre à jour, Créer, Supprimer, Purger**…).
- **Supprimer** = corbeille, réversible · **Purger** = définitif.
- L'onglet **Cycle de vie** fixe les **changements de statut autorisés** (de « Nouveau » à « En cours », de « En cours » à « Résolu »…).

### 6. Les deux interfaces

| Interface standard | Interface simplifiée |
|---|---|
| Techniciens, administrateurs | **Utilisateurs finaux** (la plus restrictive) |
| Modules selon le profil · tâches techniques, d'administration, de configuration | Créer et suivre **ses tickets**, **réservations**, **FAQ** |
| Trois vues sur l'accueil : **personnelle**, **groupe**, **globale** | — |

### 7. Les entités

Une **entité** découpe GLPI : un **service** de l'entreprise (commercial, comptabilité, direction) ou un **client** (cas d'une ESN, **gestion multiclient**).

- Organisées en **arborescence** à partir de l'**entité racine** (toujours présente).
- **Cloisonnement** : chaque objet (matériel, ticket, utilisateur…) appartient à une entité ; un technicien habilité sur une entité ne voit **que** ses objets (et ceux des sous-entités si l'habilitation est **récursive**).
- On change d'entité active avec le **sélecteur d'entité** en haut de l'interface.

**Créer une entité** : **Administration > Entités > Ajouter** · nom · **Comme enfant de** (parent) · commentaire. Exemple de sous-entité : « Service Commercial - Régional » sous « Service Commercial ».

| Onglet de l'entité | Contenu |
|---|---|
| **Entités** | Sous-entités |
| **Adresse** | Adresse postale, téléphone, e-mail, carte |
| **Informations avancées** | Ce qui rattache automatiquement des éléments à l'entité : **TAG d'inventaire**, règles, **annuaire LDAP** |
| **Notifications** | Paramètres propres à l'entité |
| **Assistance** | Gabarits, **calendrier**, paramètres des tickets, **clôture automatique**, **enquête de satisfaction** |
| **Parc** | Remplissage automatique des dates, modèle de transfert |
| **Formulaires** | Catalogue de services de l'entité (Formcreator) |
| **Personnalisation de l'interface** | Feuille de style CSS |
| **Utilisateurs** | Habilitations sur l'entité, avec récursivité |
| **Règles, Documents, Notes, Base de connaissances, Historique** | … liés à l'entité |

💡 Une entité fille **hérite** de nombreux paramètres de sa mère (valeur **« Hériter de l'entité parente »**) : on ne modifie que ce qui diffère.

### 8. Les habilitations

**Habilitation = profil + entité + récursivité (oui/non).** Un utilisateur peut en avoir **plusieurs**.

!!! example "Exemple du support"
    Un technicien habilité **Technician, récursif, sur l'entité racine** voit **tout** le parc. Un hotliner habilité **sans récursivité** sur l'entité **Quimper** ne voit **que** les objets de Quimper.

**Statique** : fiche de l'utilisateur > onglet **Habilitations** > entité + profil + récursivité. Elle **n'est pas recalculée** à la connexion. Bien pour quelques comptes particuliers, lourd pour des centaines.

**Dynamique** : **Administration > Règles > Règles d'affectation d'habilitations à un utilisateur** > Ajouter.

| Paramètre | Rôle |
|---|---|
| **Nom** | Nom de la règle |
| **Opérateur logique** | **ET** (tous les critères) ou **OU** (un seul suffit) |
| **Actif** | Oui = évaluée · Non = ignorée |
| **Critères** | Qui est concerné : est, n'est pas, contient, commence par, finit par, **expression rationnelle**, existe, n'existe pas… (ex. : groupe LDAP) |
| **Actions** | Ce qu'on applique : **profil, entité, récursivité, groupe**… |

- Les règles sont évaluées à **chaque ouverture de session**.
- **Toutes** les règles sont interprétées, **quel que soit leur ordre**.
- **Une règle = une habilitation.**
- Le bouton **Tester** (ou **Tester le moteur de règles**) simule le résultat pour un utilisateur **sans se reconnecter**.

### 9. Récursivité des objets, transfert et collecteurs

- **Récursivité d'un objet** : un objet de l'entité racine n'est visible **que** dans celle-ci, sauf si l'option **Sous-entités (récursif)** est cochée sur sa fiche. On partage ainsi les éléments **communs** : lieu de stock, équipements réseau, logiciels sous licence groupée, formulaires, gabarits…
- **Transfert** : depuis l'entité racine, on ajoute les objets à la **liste de transfert**, puis on transfère vers l'entité de destination. Le **modèle de transfert** (**Administration > Transferts**) dit ce qui est **conservé ou supprimé** (connexions, licences, cartouches…).
- **Tickets reçus par e-mail** : par défaut ils arrivent dans l'**entité racine** ; il faut adapter les **règles d'affectation d'un ticket ouvert via un courriel** pour les placer dans l'entité du demandeur.

## 📝 Fiche de révision

| Notion | À retenir |
|---|---|
| **Base locale** | Tous les utilisateurs qui ont des droits, créés à la main ou importés |
| **Liaison AD** | Configuration > Authentification > Annuaires LDAP · port 389 (LDAPS 636) · compte de service en **bind** |
| **Champs AD** | Identifiant `samaccountname` · synchronisation `objectguid` |
| **Import** | À la 1ʳᵉ connexion, ou Administration > Utilisateurs > Liaison annuaire LDAP · `ldapsync` |
| **Délégataire** | Peut ouvrir un ticket au nom d'un membre de son groupe |
| **Self-Service** | Profil par défaut · interface simplifiée |
| **Hotliner** | Tickets, aucun droit sur le parc |
| **Entité** | Cloisonne objets et utilisateurs · arborescence depuis la racine |
| **Habilitation** | Profil + entité + récursivité |
| **Statique / dynamique** | À la main / règle évaluée à chaque connexion |
| **Récursivité d'objet** | Partage un objet de la racine avec les sous-entités |
| **Secours** | Garder au moins **un compte Super-Admin local** |

### ⚠️ Les pièges

- **Entité ≠ lieu** : l'entité cloisonne les **droits** ; le lieu est un **emplacement géographique** des objets.
- **Sans récursivité**, un technicien de l'entité racine **ne voit pas** les tickets des sous-entités.
- Les règles d'habilitation sont **toutes** évaluées, **quel que soit leur ordre** (contrairement aux règles métier des tickets, où l'ordre compte : voir module 13).
- Une habilitation **statique** n'est **pas recalculée** : si la personne change de service, il faut la modifier à la main.
- **Ne jamais supprimer** le profil Super-Admin, ni l'associer à l'interface simplifiée, et garder **un compte Super-Admin local** : si l'AD tombe, c'est ton seul accès.
- Ne pas toucher au **filtre de connexion**, ni aux champs **identifiant** et **synchronisation** proposés par la préconfiguration AD.
- Le DN du compte de service doit être **exact** (OU Comptes_Services dans la maquette) : vérifie **distinguishedName**.

### ✏️ Entraîne-toi (clique pour voir la correction)

??? question "1. Après la liaison AD, Paul se connecte pour la première fois avec la source « helptech.bzh ». Que se passe-t-il, et comment le vérifies-tu ?"
    Son compte est **créé automatiquement** dans la base locale et **synchronisé** avec l'AD. Il reçoit le profil par défaut **Self-Service**. Dans sa fiche, le champ **Authentification** indique l'annuaire LDAP et la date de dernière synchronisation (et non plus « Base interne GLPI »).

??? question "2. Tous les membres du groupe AD « GG_Techniciens » doivent avoir le profil Technician sur toute l'entreprise. Comment fais-tu ?"
    Une **règle d'affectation d'habilitations** : critère « Groupe LDAP **est** GG_Techniciens », actions « Profil = **Technician** », « Entité = **racine** », « Récursif = **Oui** ». Elle s'appliquera à **chaque connexion**. Teste-la avec **Tester** avant de demander aux techniciens de se reconnecter.

??? question "3. Une ESN gère 3 clients dans GLPI. Le technicien du client A ne doit pas voir le matériel du client B. Que mets-tu en place ?"
    Une **entité par client** (sous l'entité racine) et, pour ce technicien, une **habilitation** Technician **sur l'entité A uniquement**. Le cloisonnement des entités fait le reste. Les éléments communs (gabarits, logiciels sous licence groupée) se créent dans la racine en **récursif**.

??? question "4. Les tickets envoyés par e-mail par les commerciaux arrivent tous dans l'entité racine. Pourquoi, et que corriges-tu ?"
    C'est le comportement **par défaut** du collecteur. Il faut adapter les **règles d'affectation d'un ticket ouvert via un courriel** pour placer le ticket dans **l'entité du demandeur**.

## 🧠 Quiz — entraîne-toi

<div id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-11-authentification-ad-habilitations"></div>

<script type="application/json" id="quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-11-authentification-ad-habilitations-data">
[
  {
    "question": "Où configure-t-on la liaison entre GLPI et l'Active Directory ?",
    "options": [
      "Administration > Utilisateurs",
      "Configuration > Authentification > Annuaires LDAP",
      "Configuration > Générale > Sécurité",
      "Outils > Annuaire"
    ],
    "correctIndex": 1,
    "explanation": "La liaison se fait dans Configuration > Authentification > Annuaires LDAP, avec la préconfiguration Active Directory."
  },
  {
    "question": "Quel champ AD sert d'identifiant de connexion dans la préconfiguration Active Directory ?",
    "options": [
      "objectguid",
      "mail",
      "samaccountname",
      "distinguishedName"
    ],
    "correctIndex": 2,
    "explanation": "Le champ de l'identifiant est samaccountname ; le champ de synchronisation est objectguid. On ne les modifie pas."
  },
  {
    "question": "Que fait la dernière condition du filtre de connexion proposé pour l'AD ?",
    "options": [
      "Elle exclut les comptes désactivés",
      "Elle exclut les administrateurs",
      "Elle n'importe que les ordinateurs",
      "Elle chiffre les mots de passe"
    ],
    "correctIndex": 0,
    "explanation": "La condition !(userAccountControl:…:=2) exclut les comptes désactivés : seuls les utilisateurs actifs sont retenus."
  },
  {
    "question": "Quel port utiliser en production pour sécuriser la liaison LDAP ?",
    "options": [
      "389",
      "443",
      "3306",
      "636 (LDAPS) ou StartTLS"
    ],
    "correctIndex": 3,
    "explanation": "En LDAP simple (389), les mots de passe circulent en clair. LDAPS (636) ou StartTLS chiffrent l'échange."
  },
  {
    "question": "Quel profil est attribué par défaut aux nouveaux utilisateurs ?",
    "options": [
      "Technician",
      "Observer",
      "Self-Service",
      "Read-only"
    ],
    "correctIndex": 2,
    "explanation": "Self-Service : créer et suivre ses tickets dans l'interface simplifiée."
  },
  {
    "question": "Quel profil gère les tickets mais n'a aucun droit sur le parc ?",
    "options": [
      "Hotliner",
      "Technician",
      "Supervisor",
      "Observer"
    ],
    "correctIndex": 0,
    "explanation": "Le Hotliner crée, suit, résout et clôture des tickets, sans aucun droit sur la partie Parc. Le Technician, lui, gère aussi le parc."
  },
  {
    "question": "Une habilitation dans GLPI, c'est…",
    "options": [
      "Un mot de passe et un identifiant",
      "Un profil + une entité + la récursivité (oui ou non)",
      "Un groupe AD",
      "Un SLA attribué à un utilisateur"
    ],
    "correctIndex": 1,
    "explanation": "Une habilitation associe des droits (profil), un périmètre (entité) et la visibilité sur les sous-entités (récursivité). Un utilisateur peut en avoir plusieurs."
  },
  {
    "question": "Quand les règles d'affectation d'habilitations sont-elles évaluées ?",
    "options": [
      "Une seule fois, à la création du compte",
      "Chaque nuit",
      "Uniquement quand un admin clique sur Tester",
      "À chaque ouverture de session de l'utilisateur"
    ],
    "correctIndex": 3,
    "explanation": "Les règles sont évaluées à chaque connexion, toutes, quel que soit leur ordre. Une règle correspond à une habilitation."
  },
  {
    "question": "Que permet l'option « Délégataire » dans les groupes d'un utilisateur ?",
    "options": [
      "Gérer les membres du groupe",
      "Ouvrir un ticket au nom d'un autre membre du groupe",
      "Valider les changements",
      "Supprimer le groupe"
    ],
    "correctIndex": 1,
    "explanation": "Le délégataire peut ouvrir un ticket pour le compte d'un autre membre. L'option Responsable désigne le manager du groupe."
  },
  {
    "question": "Un technicien est habilité sur l'entité racine sans récursivité. Que voit-il ?",
    "options": [
      "Tous les objets de toutes les entités",
      "Rien du tout",
      "Uniquement les objets de l'entité racine, pas ceux des sous-entités",
      "Uniquement ses propres tickets"
    ],
    "correctIndex": 2,
    "explanation": "Sans récursivité, la visibilité s'arrête à l'entité d'habilitation. Avec la récursivité, il verrait aussi toutes les sous-entités."
  },
  {
    "question": "Comment rendre un lieu de stock créé dans l'entité racine visible dans toutes les sous-entités ?",
    "options": [
      "Le dupliquer dans chaque entité",
      "Cocher l'option Sous-entités (récursif) sur sa fiche",
      "Le transférer",
      "C'est impossible"
    ],
    "correctIndex": 1,
    "explanation": "La récursivité d'un objet le partage avec les sous-entités : pratique pour les lieux de stock, logiciels sous licence groupée, gabarits, formulaires…"
  },
  {
    "question": "Pourquoi garder au moins un compte Super-Admin local ?",
    "options": [
      "Pour pouvoir se connecter si l'annuaire LDAP est indisponible",
      "Parce que GLPI l'exige pour démarrer",
      "Pour l'inventaire",
      "Pour les tickets anonymes"
    ],
    "correctIndex": 0,
    "explanation": "Si l'AD est en panne ou mal configuré, seuls les comptes de la base interne permettent encore d'administrer GLPI."
  },
  {
    "question": "In GLPI, what defines what a user is allowed to do?",
    "options": [
      "The location",
      "The profile",
      "The ticket category",
      "The calendar"
    ],
    "correctIndex": 1,
    "explanation": "The profile defines the rights; combined with an entity and recursion, it forms an authorization (question en anglais, comme à l'examen)."
  }
]
</script>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    TSSRQuiz.init({
      containerId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-11-authentification-ad-habilitations",
      dataId: "quiz-cours-06-sensibilisation-itil-et-gestion-de-parc-module-11-authentification-ad-habilitations-data",
    });
  });
</script>
