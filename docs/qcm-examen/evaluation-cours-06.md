---
title: Évaluation du cours 6 · ITIL et GLPI
tags:
  - itil
  - glpi
  - qcm
---

# 📝 Évaluation du cours 6 · ITIL et gestion de parc (GLPI)

*Évaluation de fin de cours du [Cours 6 - Sensibilisation ITIL et gestion de parc](../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/index.md) · 30 questions · passée le **vendredi 18 décembre 2026**.*

!!! success "Mon résultat : 18,89 / 20 (94,44 %)"
    | Points | Durée | Questions réussies | À revoir |
    |---|---|---|---|
    | **28,33 / 30** | 20 min 59 s | **27 / 30** | **Q6** (fausse), **Q11** et **Q16** (partiellement justes, 0,67 / 1) |

    Les 3 erreurs sont détaillées dans l'onglet « 🔎 Mes 3 erreurs ». Les questions couvrent les **TP 06 et 07** (cycle de vie des tickets, escalade, base de connaissances, gabarits, règles métier, SLA) et le [TP inversé](../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-inverse-sla-incidents-changements.md) (incidents, priorité, SLA, problèmes).

=== "📋 Énoncé"

    Refais le questionnaire **avant** de regarder le corrigé : coche tes réponses puis clique sur **Corriger le quiz**. Les questions marquées *(plusieurs réponses possibles)* se notent comme à l'examen : (bonnes cochées − mauvaises cochées) / nombre de bonnes réponses. Ton score est enregistré dans ton profil, comme les quiz des modules.

    <div id="quiz-evaluation-cours-06"></div>

    <script type="application/json" id="quiz-evaluation-cours-06-data">
    [
      {
        "question": "Un utilisateur appelle le centre de services : « Depuis ce matin, je n'arrive plus à imprimer sur l'imprimante du service comptable. » Comment qualifiez-vous ce ticket ?",
        "options": [
          "a. Un problème : cause inconnue d'un ou plusieurs incidents",
          "b. Un incident : interruption non planifiée d'un service",
          "c. Une demande de service : sollicitation prévue dans l'offre de services",
          "d. Un changement standard"
        ],
        "correctIndex": 1,
        "explanation": "Le service d'impression marchait et ne marche plus : interruption non planifiée. Une demande (c) serait une sollicitation prévue au catalogue ; un problème (a) est la cause d'incidents, pas le signalement lui-même."
      },
      {
        "question": "Parmi les sollicitations suivantes, lesquelles sont des incidents ?",
        "options": [
          "a. Le responsable d'une agence souhaite un accès Internet plus rapide",
          "b. Un nouvel arrivant a besoin d'un compte de messagerie",
          "c. L'accès Internet d'une agence est coupé",
          "d. Un collaborateur signale des lenteurs de synchronisation de ses e-mails",
          "e. Un collaborateur souhaite remplacer son écran 19\" par un modèle 23\""
        ],
        "correctIndexes": [
          2,
          3
        ],
        "explanation": "Coupure Internet et lenteurs = un service ne fonctionne plus comme prévu (interruption ou dégradation). Plus de débit, un compte pour un arrivant, un écran plus grand = évolutions souhaitées : demandes de service ou changements."
      },
      {
        "question": "Un utilisateur vous arrête dans le couloir : son raccourci réseau a disparu. Vous le rétablissez en deux minutes. Que faites-vous ensuite ?",
        "options": [
          "a. Rien : l'incident est résolu, un ticket serait une perte de temps",
          "b. J'enregistre un ticket, même résolu immédiatement : c'est indispensable pour la traçabilité, les statistiques et la détection des problèmes",
          "c. J'envoie un e-mail à mon responsable pour l'informer",
          "d. Je crée un problème dans GLPI"
        ],
        "correctIndex": 1,
        "explanation": "Toute sollicitation passe par un ticket, même réglée en 2 min : traçabilité, statistiques, répartition du travail, et surtout détection des problèmes (le même incident qui revient). Un problème (d) ne s'ouvre pas pour un cas isolé."
      },
      {
        "question": "Selon ITIL et le paramétrage de GLPI, à partir de quels critères la priorité d'un ticket d'incident est-elle calculée ?",
        "options": [
          "a. La fonction hiérarchique du demandeur",
          "b. L'impact et l'urgence",
          "c. L'ancienneté du ticket et le nombre de relances",
          "d. L'urgence et la catégorie ITIL"
        ],
        "correctIndex": 1,
        "explanation": "Impact = ampleur des conséquences (utilisateurs bloqués, pertes, obligations légales) ; urgence = délai disponible avant que ce soit grave. GLPI croise les deux dans la matrice de Configuration > Générale > Assistance."
      },
      {
        "question": "Votre matrice de priorité croise l'impact et l'urgence sur trois niveaux (1 = critique, 5 = planification). L'application de paie est inaccessible pour tout le service RH (impact élevé) ; la paie doit partir dans trois jours (urgence moyenne). Quelle priorité attribuez-vous ?",
        "options": [
          "a. 2 (élevée)",
          "b. 5 (planification)",
          "c. 1 (critique)",
          "d. 3 (moyenne)"
        ],
        "correctIndex": 0,
        "explanation": "Matrice 3 × 3 : impact élevé + urgence élevée = 1 ; impact élevé + urgence moyenne = 2 ; impact moyen + urgence moyenne = 3. Ces règles sont inscrites dans le SLA."
      },
      {
        "question": "L'imprimante d'un service tombe en panne ; ce service doit imprimer les fiches de paie dans l'heure. Comment qualifiez-vous l'impact et l'urgence ?",
        "options": [
          "a. Impact élevé, urgence élevée",
          "b. Impact élevé, urgence faible",
          "c. Impact faible, urgence faible",
          "d. Impact faible, urgence élevée"
        ],
        "correctIndex": 3,
        "explanation": "Un seul service est touché → impact limité ; les fiches de paie partent dans l'heure → urgence élevée."
      },
      {
        "question": "Dans une organisation à plusieurs niveaux de support, quel est le rôle du niveau 1 ?",
        "options": [
          "a. Réaliser le premier diagnostic, résoudre les incidents simples, accompagner les utilisateurs et assurer le suivi du ticket, même escaladé",
          "b. Résoudre uniquement les problèmes nécessitant une expertise pointue",
          "c. Prendre l'appel sans aucune action technique",
          "d. Autoriser les changements normaux"
        ],
        "correctIndex": 0,
        "explanation": "N0 prise d'appel et saisie ; N1 premier diagnostic, incidents simples, accompagnement ; N2 administrateurs, incidents avancés et problèmes ; N3 expertise pointue (éditeurs, constructeurs). Le N1 reste responsable du suivi, même après escalade."
      },
      {
        "question": "Un ticket d'incident risque de dépasser le délai de résolution prévu par le SLA, et sa résolution nécessite un arbitrage budgétaire. Quel type d'escalade est approprié ?",
        "options": [
          "a. La clôture du ticket et l'ouverture d'un nouveau",
          "b. Une escalade hiérarchique (verticale), vers la hiérarchie qui peut décider et arbitrer",
          "c. Une escalade fonctionnelle (horizontale), vers un niveau de compétence technique supérieur",
          "d. Aucune : il faut attendre le dépassement du SLA"
        ],
        "correctIndex": 1,
        "explanation": "Fonctionnelle = vers plus de compétences (N1 → N2 → N3). Hiérarchique = vers plus d'autorité (SLA menacé, arbitrage, budget, utilisateur sensible, réclamation). Les deux peuvent se combiner."
      },
      {
        "question": "Technicien N1, vous ne pouvez pas résoudre un ticket qui relève de l'équipe N2 « Serveurs et réseau ». Comment procédez-vous dans GLPI ?",
        "options": [
          "a. Je place le ticket en attente sans modifier l'attribution",
          "b. Je résous le ticket avec la mention « à voir avec le N2 »",
          "c. Je supprime le ticket et demande à l'utilisateur d'en créer un nouveau",
          "d. J'ajoute un suivi privé expliquant l'escalade, un suivi public pour informer l'utilisateur, puis je remplace le groupe « Attribué à » par le groupe N2"
        ],
        "correctIndex": 3,
        "explanation": "Escalader dans GLPI = changer l'attribution (bloc Acteurs) vers le groupe supérieur, avec un suivi privé (pour les techniciens) et un suivi public (pour l'utilisateur). Le statut reste En cours (attribué)."
      },
      {
        "question": "Vous ajoutez dans un ticket la note suivante : « Le N1 n'a pas les droits pour modifier les quotas, escalade au N2 ». Comment paramétrez-vous ce suivi ?",
        "options": [
          "a. En privé (cadenas fermé) : une note technique interne ne doit pas être visible du demandeur",
          "b. Dans la description initiale du ticket",
          "c. En public : le demandeur doit voir toutes les informations du ticket",
          "d. En tant que solution"
        ],
        "correctIndex": 0,
        "explanation": "Une note technique interne se met en privé (cadenas fermé). Réponses, tâches et solutions peuvent être privées (techniciens) ou publiques (demandeur). On informe l'utilisateur par un suivi public distinct."
      },
      {
        "question": "Dans la chronologie d'un ticket GLPI, quelles affirmations sur les actions de suivi sont exactes ?",
        "options": [
          "a. Une solution ne peut pas être enregistrée dans la base de connaissances",
          "b. L'ajout d'une solution fait passer le ticket au statut Résolu",
          "c. Une réponse (suivi) sert à communiquer avec le demandeur",
          "d. Une tâche représente une action à réaliser, qui peut être planifiée et dont on peut saisir la durée",
          "e. Une tâche planifiée fait passer le ticket au statut Clos"
        ],
        "correctIndexes": [
          1,
          2,
          3
        ],
        "explanation": "Réponse = échanger avec le demandeur ; tâche = action à réaliser (catégorie, durée, planification) ; solution = fait passer le ticket en Résolu, et peut être enregistrée dans la base de connaissances (donc a est faux). Une tâche ne clôt jamais un ticket (e faux)."
      },
      {
        "question": "Vous venez d'ajouter une solution à un ticket, que l'utilisateur doit maintenant valider. Quel est le statut du ticket, et que se passe-t-il ensuite ?",
        "options": [
          "a. Nouveau ; il doit être réattribué",
          "b. Résolu ; il passe à Clos lorsque l'utilisateur approuve la solution (ou par clôture manuelle ou automatique)",
          "c. En attente ; il repasse en cours après 24 heures",
          "d. Clos ; l'utilisateur ne peut plus intervenir"
        ],
        "correctIndex": 1,
        "explanation": "Statuts : Nouveau → En cours (attribué) → En cours (planifié) → En attente → Résolu → Clos. C'est l'utilisateur qui confirme le rétablissement ; s'il refuse, le ticket est rouvert."
      },
      {
        "question": "Par quels moyens un ticket au statut Résolu peut-il passer au statut Clos dans GLPI ?",
        "options": [
          "a. L'utilisateur refuse la solution",
          "b. Un responsable clôture manuellement le ticket",
          "c. La clôture automatique intervient au terme du délai défini dans le paramétrage de l'entité",
          "d. L'utilisateur approuve la solution",
          "e. Le technicien ajoute une tâche planifiée"
        ],
        "correctIndexes": [
          1,
          2,
          3
        ],
        "explanation": "Résolu → Clos : approbation par l'utilisateur, clôture manuelle par un responsable, ou clôture automatique (délai de l'entité). Un refus rouvre le ticket (a faux). La clôture auto est une action automatique : elle exige un cron qui fonctionne."
      },
      {
        "question": "Vous attendez une information de l'utilisateur pour poursuivre le traitement. Vous placez le ticket au statut « En attente » avec une raison d'attente paramétrée. Que permet ce paramétrage ?",
        "options": [
          "a. Supprimer le ticket au bout de 30 jours",
          "b. Relancer automatiquement l'utilisateur à intervalle régulier, puis résoudre le ticket faute de réponse",
          "c. Escalader automatiquement le ticket au niveau 3",
          "d. Clôturer immédiatement le ticket"
        ],
        "correctIndex": 1,
        "explanation": "Une raison d'attente fixe la fréquence des relances, le nombre de relances avant résolution automatique, le gabarit de suivi des relances et le gabarit de solution. Le temps passé En attente repousse l'échéance du SLA."
      },
      {
        "question": "Un utilisateur demande la liste des raccourcis clavier de Word. Un article existe déjà sur ce sujet dans la base de connaissances. Quelle est la démarche la plus efficace ?",
        "options": [
          "a. Escalader le ticket au niveau 2",
          "b. Clore le ticket en renvoyant l'utilisateur vers un moteur de recherche",
          "c. Ajouter une solution au ticket en recherchant (loupe) et en reprenant l'article existant de la base de connaissances",
          "d. Rédiger une nouvelle réponse complète à partir de recherches sur Internet"
        ],
        "correctIndex": 2,
        "explanation": "On réutilise l'article : Solution → icône loupe → article → Utiliser cet article. L'article est alors lié au ticket. C'est tout l'intérêt de la base de connaissances."
      },
      {
        "question": "Un technicien N3 résout un ticket complexe et coche l'icône disquette pour enregistrer sa solution dans la base de connaissances. Quels sont les bénéfices de cette pratique ?",
        "options": [
          "a. Le nombre de tickets peut diminuer",
          "b. L'article est automatiquement visible de tous, sans configuration de ses cibles",
          "c. Le ticket n'a plus besoin d'être approuvé par l'utilisateur",
          "d. Une solution trouvée par un N3 peut ensuite être réappliquée par un N1",
          "e. Si l'article est publié dans la FAQ et ciblé, les utilisateurs peuvent résoudre seuls des incidents simples"
        ],
        "correctIndexes": [
          0,
          3,
          4
        ],
        "explanation": "Base de connaissances = centraliser et partager le savoir des techniciens (le N1 réapplique la solution du N3) ; FAQ = articles ciblés que les utilisateurs consultent pour se dépanner seuls, d'où moins de tickets. L'article n'est visible que de ses cibles (b faux) et l'approbation reste nécessaire (c faux). Pratique ITIL « Gestion des connaissances »."
      },
      {
        "question": "Les tickets d'incident sur les imprimantes arrivent souvent incomplets (pas de lieu, pas de modèle), ce qui oblige à recontacter les utilisateurs. Quel paramétrage GLPI répond le mieux à ce problème ?",
        "options": [
          "a. Une période de fermeture du calendrier",
          "b. Un niveau d'escalade dans le SLA",
          "c. Une raison d'attente avec relance automatique",
          "d. Un gabarit de ticket associé à la catégorie ITIL « Imprimantes », avec des champs obligatoires (lieu, élément) et une description préremplie"
        ],
        "correctIndex": 3,
        "explanation": "Un gabarit de ticket rend des champs obligatoires, prédéfinis ou masqués. Lié à la catégorie « Imprimantes », il impose lieu et élément dès l'ouverture : moins d'allers-retours, diagnostic plus rapide."
      },
      {
        "question": "Dans GLPI, que peut déterminer la catégorie ITIL choisie lors de la création d'un ticket ?",
        "options": [
          "a. La priorité, sans tenir compte de l'impact ni de l'urgence",
          "b. Le mot de passe de l'utilisateur demandeur",
          "c. Le gabarit de ticket utilisé selon le type (incident, demande…)",
          "d. La catégorie de base de connaissances associée",
          "e. Le technicien et le groupe responsables, à notifier ou à attribuer"
        ],
        "correctIndexes": [
          2,
          3,
          4
        ],
        "explanation": "La catégorie ITIL porte les gabarits (incident / demande), la catégorie de base de connaissances, le technicien et le groupe responsables. Avec les règles métier, elle oriente aussi groupe, urgence et SLA. La priorité dépend toujours de l'impact et de l'urgence (a faux)."
      },
      {
        "question": "Vous souhaitez que tout ticket de la catégorie « Serveurs de fichiers » soit attribué automatiquement au groupe N2 « Serveurs et réseau » dès sa création. Quel paramétrage mettez-vous en place ?",
        "options": [
          "a. Une règle métier pour les tickets, utilisée pour « Ajouter », avec le critère « Catégorie est Serveurs de fichiers » et l'action « Assigner le groupe N2 »",
          "b. Une raison d'attente",
          "c. Un gabarit de solution",
          "d. Un collecteur de messagerie"
        ],
        "correctIndex": 0,
        "explanation": "Les règles métier pour les tickets (Administration > Règles) sélectionnent les tickets par critères et leur appliquent des actions (groupe, catégorie, urgence, SLA, tâche…). « Ajouter » = à la création. Principe directeur ITIL « Optimiser et automatiser »."
      },
      {
        "question": "Un utilisateur écrit à support@entreprise.fr pour signaler un incident. Quel élément de GLPI transforme cet e-mail en ticket ?",
        "options": [
          "a. La base de connaissances",
          "b. Une règle d'escalade du SLA",
          "c. Un collecteur, qui relève régulièrement la boîte de support",
          "d. L'interface de tickets anonymes"
        ],
        "correctIndex": 2,
        "explanation": "Le collecteur relève la boîte de support et crée les tickets. Les autres canaux : interface anonyme, interface simplifiée (Self-Service), interface standard (technicien, après un appel), téléphone. La source alimente les statistiques par canal."
      },
      {
        "question": "Selon ITIL 4, quelles missions relèvent du centre de services ?",
        "options": [
          "a. Être le point de contact unique (SPOC) des utilisateurs",
          "b. Piloter le suivi des incidents jusqu'à leur clôture et gérer les escalades",
          "c. Assurer le premier niveau d'investigation et de diagnostic des incidents",
          "d. Corriger définitivement la cause de tous les incidents récurrents",
          "e. Communiquer avec les utilisateurs",
          "f. Autoriser seul les changements urgents"
        ],
        "correctIndexes": [
          0,
          1,
          2,
          4
        ],
        "explanation": "Le centre de services est le SPOC, capte incidents et demandes quel que soit le canal, fait le premier diagnostic, pilote les tickets et les escalades, communique avec les utilisateurs. Corriger la cause des incidents récurrents relève de la gestion des problèmes (d) ; un changement urgent est autorisé par l'autorité de changement d'urgence (f)."
      },
      {
        "question": "Le SLA engage la DSI à rétablir la messagerie en 4 heures. Pour le tenir, l'équipe système s'engage à intervenir en 2 heures et l'hébergeur externe à rétablir son service en 1 heure. Comment nomme-t-on ces deux accords d'appui ?",
        "options": [
          "a. Deux SLR",
          "b. Deux KPI",
          "c. Avec l'équipe système : un UC ; avec l'hébergeur : un OLA",
          "d. Avec l'équipe système : un OLA ; avec l'hébergeur : un UC (Underpinning Contract)"
        ],
        "correctIndex": 3,
        "explanation": "SLR = besoin exprimé par le client ; SLA = accord avec le client ; OLA = accord avec une équipe interne ; UC = contrat avec un fournisseur externe ; KPI = indicateur de mesure."
      },
      {
        "question": "Dans un SLA paramétré dans GLPI, que représentent le TTO et le TTR ?",
        "options": [
          "a. TTO : temps total ouvré ; TTR : temps de relance",
          "b. TTO : délai de résolution ; TTR : délai de prise en charge",
          "c. TTO et TTR désignent deux niveaux d'escalade hiérarchique",
          "d. TTO : délai de prise en charge ; TTR : délai de résolution"
        ],
        "correctIndex": 3,
        "explanation": "TTO (Time To Own) = délai de prise en charge ; TTR (Time To Resolve) = délai de résolution. Décomptés selon le calendrier du niveau de services, en heures ouvrées."
      },
      {
        "question": "Le SLA prévoit une prise en charge en 2 heures ouvrées pour les incidents de priorité 3. Le centre de services est ouvert de 9 h à 18 h. Un ticket P3 est ouvert à 17 h 30. Avant quelle heure doit-il être pris en charge ?",
        "options": [
          "a. Le lendemain à 10 h 30",
          "b. Le lendemain à 11 h 30",
          "c. Le lendemain à 9 h",
          "d. Le jour même à 19 h 30"
        ],
        "correctIndex": 0,
        "explanation": "17 h 30 → 18 h = 30 min le jour même ; il reste 1 h 30 à partir de 9 h le lendemain → 10 h 30. Dans GLPI, le calendrier et les périodes de fermeture font ce décompte."
      },
      {
        "question": "Les escalades de SLA, les relances des raisons d'attente et la clôture automatique des tickets ne se déclenchent pas sur votre serveur GLPI sous Debian. Quelle est la cause la plus probable ?",
        "options": [
          "a. La base de connaissances est vide",
          "b. La matrice de priorité n'est pas définie",
          "c. Le cron qui lance régulièrement front/cron.php (actions automatiques de GLPI) n'est pas configuré pour l'utilisateur www-data",
          "d. Les utilisateurs n'ont pas le profil Self-Service"
        ],
        "correctIndex": 2,
        "explanation": "Escalades, relances, clôture automatique, relève des collecteurs : ce sont des actions automatiques. Sans cron qui lance php front/cron.php en tant que www-data, rien ne se déclenche."
      },
      {
        "question": "Chaque lundi matin, plusieurs utilisateurs signalent des lenteurs sur l'application de gestion. Chaque ticket est résolu, mais le phénomène se reproduit. Que faites-vous ?",
        "options": [
          "a. J'ouvre un problème (Assistance > Problèmes) et j'y lie les tickets d'incident concernés, pour rechercher la cause",
          "b. Je supprime les anciens tickets pour ne pas fausser les statistiques",
          "c. Je continue à traiter chaque ticket séparément",
          "d. Je crée une demande de service"
        ],
        "correctIndex": 0,
        "explanation": "Un problème = cause réelle ou potentielle d'un ou plusieurs incidents. On l'ouvre pour des incidents récurrents ou après un incident majeur, et on y lie les tickets. Incident = front-office (rétablir vite) ; problème = back-office (trouver la cause)."
      },
      {
        "question": "La cause d'un problème est identifiée mais pas encore corrigée. Une manipulation permet aux utilisateurs de continuer à travailler en attendant. Quelles affirmations sont exactes ?",
        "options": [
          "a. Le ticket peut être résolu avec un type de solution « définitive »",
          "b. L'erreur connue et son contournement doivent être mis à disposition du centre de services (KEDB, base de connaissances)",
          "c. La manipulation est une solution de contournement",
          "d. Le problème peut être clos, puisque les utilisateurs peuvent travailler",
          "e. Le problème est une erreur connue"
        ],
        "correctIndexes": [
          1,
          2,
          4
        ],
        "explanation": "Erreur connue = problème analysé mais pas encore corrigé ; contournement = réduit l'impact en attendant la correction ; à publier dans la KEDB (dans GLPI, la base de connaissances). Le problème n'est pas clos tant que la cause n'est pas corrigée (d faux), et la solution n'est pas « définitive » (a faux)."
      },
      {
        "question": "Une panne du serveur de messagerie a généré 11 tickets d'incident de différents utilisateurs. Comment les traitez-vous efficacement dans GLPI ?",
        "options": [
          "a. Créer un ticket par technicien",
          "b. Résoudre chaque ticket séparément avec une solution différente",
          "c. Lier les tickets au ticket principal avec le type « Duplique », puis résoudre le ticket principal : la solution est propagée aux doublons",
          "d. Supprimer 10 tickets et ne garder que le premier"
        ],
        "correctIndex": 2,
        "explanation": "Lier les tickets (bloc Tickets liés ou action massive Lier des tickets) au ticket principal en Duplique, puis résoudre le principal : la solution est propagée. Fait au TP 06, étape 22."
      },
      {
        "question": "Votre responsable vous demande d'identifier le matériel qui génère le plus d'incidents. Quelle statistique de GLPI utilisez-vous ?",
        "options": [
          "a. L'onglet Statistiques d'un ticket isolé",
          "b. Assistance > Statistiques > Tickets par équipement",
          "c. La liste des catégories de la base de connaissances",
          "d. L'historique des règles métier"
        ],
        "correctIndex": 1,
        "explanation": "Assistance > Statistiques > Tickets par équipement classe le parc par nombre de tickets : idéal pour repérer un matériel défaillant. Les statistiques sont les KPI du centre de services et nourrissent l'amélioration continue."
      },
      {
        "question": "Dans le processus de traitement d'un incident, quelles étapes sont correctes ?",
        "options": [
          "a. Catégoriser le ticket et, s'il s'agit en réalité d'une demande, le requalifier",
          "b. Identifier l'appelant, la personne qui subit l'incident et l'objet de l'appel",
          "c. Traiter les tickets dans l'ordre d'arrivée, sans tenir compte de la priorité",
          "d. Clôturer l'incident après s'être assuré auprès de l'utilisateur que le service est rétabli",
          "e. Ne pas enregistrer les incidents résolus dès le premier appel",
          "f. Consigner les diagnostics et investigations dans le ticket avant d'appliquer les actions correctives"
        ],
        "correctIndexes": [
          0,
          1,
          3,
          5
        ],
        "explanation": "Ordre : identifier, enregistrer, catégoriser (requalifier en demande si besoin), prioriser (incident majeur → procédure de crise), diagnostiquer en consignant tout, escalader si besoin, corriger, clôturer après confirmation de l'utilisateur. On traite par priorité, pas par ordre d'arrivée (c), et on enregistre tout (e)."
      }
    ]
    </script>

    <script>
      document.addEventListener("DOMContentLoaded", function () {
        TSSRQuiz.init({
          containerId: "quiz-evaluation-cours-06",
          dataId: "quiz-evaluation-cours-06-data",
          titre: "Évaluation du cours 6 · ITIL et GLPI",
        });
      });
    </script>

=== "✅ Corrigé expliqué"

    *Légende : ✅ réussie · ⚠️ partiellement juste · ❌ fausse.*

    | Q | Réponse | Pourquoi | Moi |
    |---|---|---|---|
    | 1 | **b** · incident | Le service d'impression **marchait et ne marche plus** : interruption **non planifiée**. Une demande (c) serait une sollicitation **prévue** au catalogue ; un problème (a) est la **cause** d'incidents, pas le signalement lui-même. | ✅ |
    | 2 | **c, d** | Coupure Internet et lenteurs = un service **ne fonctionne plus comme prévu** (interruption ou **dégradation**). Plus de débit, un compte pour un arrivant, un écran plus grand = **évolutions souhaitées** : demandes de service ou changements. | ✅ |
    | 3 | **b** | **Toute** sollicitation passe par un ticket, même réglée en 2 min : traçabilité, statistiques, répartition du travail, et surtout **détection des problèmes** (le même incident qui revient). Un problème (d) ne s'ouvre pas pour un cas isolé. | ✅ |
    | 4 | **b** · impact et urgence | **Impact** = ampleur des conséquences (utilisateurs bloqués, pertes, obligations légales) ; **urgence** = délai disponible avant que ce soit grave. GLPI croise les deux dans la **matrice** de **Configuration > Générale > Assistance**. | ✅ |
    | 5 | **a** · 2 (élevée) | Matrice 3 × 3 : impact élevé + urgence élevée = **1** ; impact élevé + urgence **moyenne** = **2** ; impact moyen + urgence moyenne = 3. Ces règles sont inscrites dans le **SLA**. | ✅ |
    | 6 | **d** · impact faible, urgence élevée | **Un seul service** est touché → impact **limité** ; les fiches de paie partent **dans l'heure** → urgence **élevée**. Voir l'onglet « 🔎 Mes 3 erreurs ». | ❌ (a) |
    | 7 | **a** | **N0** prise d'appel et saisie ; **N1** premier diagnostic, incidents simples, accompagnement ; **N2** administrateurs, incidents avancés et problèmes ; **N3** expertise pointue (éditeurs, constructeurs). Le **N1 reste responsable du suivi**, même après escalade. | ✅ |
    | 8 | **b** · hiérarchique | **Fonctionnelle** = vers **plus de compétences** (N1 → N2 → N3). **Hiérarchique** = vers **plus d'autorité** (SLA menacé, **arbitrage**, budget, utilisateur sensible, réclamation). Les deux peuvent se combiner. | ✅ |
    | 9 | **d** | Escalader dans GLPI = **changer l'attribution** (bloc **Acteurs**) vers le groupe supérieur, avec un **suivi privé** (pour les techniciens) et un **suivi public** (pour l'utilisateur). Le statut reste **En cours (attribué)**. | ✅ |
    | 10 | **a** · privé | Une note technique interne se met en **privé** (cadenas **fermé**). Réponses, tâches et solutions peuvent être privées (techniciens) ou publiques (demandeur). On informe l'utilisateur par un suivi public **distinct**. | ✅ |
    | 11 | **b, c, d** | **Réponse** = échanger avec le demandeur ; **tâche** = action à réaliser (catégorie, durée, planification) ; **solution** = fait passer le ticket en **Résolu**, et peut être enregistrée dans la base de connaissances (donc a est faux). Une tâche ne clôt jamais un ticket (e faux). Voir « 🔎 Mes 3 erreurs ». | ⚠️ (c, d) |
    | 12 | **b** | Statuts : Nouveau → En cours (attribué) → En cours (planifié) → En attente → **Résolu** → **Clos**. C'est l'**utilisateur** qui confirme le rétablissement ; s'il **refuse**, le ticket est **rouvert**. | ✅ |
    | 13 | **b, c, d** | Résolu → Clos : **approbation** par l'utilisateur, **clôture manuelle** par un responsable, ou **clôture automatique** (délai de l'entité). Un **refus** rouvre le ticket (a faux). La clôture auto est une **action automatique** : elle exige un **cron** qui fonctionne. | ✅ |
    | 14 | **b** | Une **raison d'attente** fixe la **fréquence** des relances, le **nombre** de relances avant résolution automatique, le **gabarit de suivi** des relances et le **gabarit de solution**. Le temps passé **En attente** repousse l'échéance du SLA. | ✅ |
    | 15 | **c** | On **réutilise** l'article : **Solution** → icône **loupe** → article → **Utiliser cet article**. L'article est alors **lié** au ticket. C'est tout l'intérêt de la base de connaissances. | ✅ |
    | 16 | **a, d, e** | **Base de connaissances** = centraliser et partager le savoir des techniciens (le N1 réapplique la solution du N3) ; **FAQ** = articles ciblés que les utilisateurs consultent pour **se dépanner seuls**, d'où **moins de tickets**. L'article n'est visible que de ses **cibles** (b faux) et l'approbation reste nécessaire (c faux). Pratique ITIL **« Gestion des connaissances »**. | ⚠️ (d, e) |
    | 17 | **d** | Un **gabarit de ticket** rend des champs **obligatoires**, **prédéfinis** ou **masqués**. Lié à la catégorie « Imprimantes », il impose lieu et élément dès l'ouverture : moins d'allers-retours, diagnostic plus rapide. | ✅ |
    | 18 | **c, d, e** | La catégorie ITIL porte les **gabarits** (incident / demande), la **catégorie de base de connaissances**, le **technicien** et le **groupe responsables**. Avec les règles métier, elle oriente aussi groupe, urgence et SLA. La priorité dépend toujours de l'impact et de l'urgence (a faux). | ✅ |
    | 19 | **a** | Les **règles métier pour les tickets** (**Administration > Règles**) sélectionnent les tickets par **critères** et leur appliquent des **actions** (groupe, catégorie, urgence, SLA, tâche…). « Ajouter » = à la **création**. Principe directeur ITIL **« Optimiser et automatiser »**. | ✅ |
    | 20 | **c** · collecteur | Le **collecteur** relève la boîte de support et crée les tickets. Les autres canaux : interface anonyme, interface simplifiée (Self-Service), interface standard (technicien, après un appel), téléphone. La **source** alimente les statistiques par canal. | ✅ |
    | 21 | **a, b, c, e** | Le centre de services est le **SPOC**, capte incidents et demandes quel que soit le canal, fait le **premier diagnostic**, **pilote** les tickets et les escalades, **communique** avec les utilisateurs. Corriger la cause des incidents récurrents relève de la **gestion des problèmes** (d) ; un changement urgent est autorisé par l'**autorité de changement d'urgence** (f). | ✅ |
    | 22 | **d** | **SLR** = besoin exprimé par le client ; **SLA** = accord avec le client ; **OLA** = accord avec une équipe **interne** ; **UC** = contrat avec un fournisseur **externe** ; **KPI** = indicateur de mesure. | ✅ |
    | 23 | **d** | **TTO** (*Time To Own*) = délai de **prise en charge** ; **TTR** (*Time To Resolve*) = délai de **résolution**. Décomptés selon le **calendrier** du niveau de services, en heures **ouvrées**. | ✅ |
    | 24 | **a** · lendemain 10 h 30 | 17 h 30 → 18 h = **30 min** le jour même ; il reste **1 h 30** à partir de 9 h le lendemain → **10 h 30**. Dans GLPI, le **calendrier** et les **périodes de fermeture** font ce décompte. | ✅ |
    | 25 | **c** · cron | Escalades, relances, clôture automatique, relève des collecteurs : ce sont des **actions automatiques**. Sans **cron** qui lance `php front/cron.php` en tant que `www-data`, rien ne se déclenche. | ✅ |
    | 26 | **a** · problème | Un **problème** = cause réelle ou potentielle d'un ou plusieurs incidents. On l'ouvre pour des incidents **récurrents** ou après un incident majeur, et on y **lie** les tickets. Incident = **front-office** (rétablir vite) ; problème = **back-office** (trouver la cause). | ✅ |
    | 27 | **b, c, e** | **Erreur connue** = problème analysé mais **pas encore corrigé** ; **contournement** = réduit l'impact en attendant la correction ; à publier dans la **KEDB** (dans GLPI, la base de connaissances). Le problème n'est **pas clos** tant que la cause n'est pas corrigée (d faux), et la solution n'est pas « définitive » (a faux). | ✅ |
    | 28 | **c** · « Duplique » | **Lier** les tickets (bloc **Tickets liés** ou action massive **Lier des tickets**) au ticket principal en **Duplique**, puis résoudre le principal : la solution est **propagée**. Fait au TP 06, étape 22. | ✅ |
    | 29 | **b** | **Assistance > Statistiques > Tickets par équipement** classe le parc par nombre de tickets : idéal pour repérer un **matériel défaillant**. Les statistiques sont les **KPI** du centre de services et nourrissent l'**amélioration continue**. | ✅ |
    | 30 | **a, b, d, f** | Ordre : **identifier**, **enregistrer**, **catégoriser** (requalifier en demande si besoin), **prioriser** (incident majeur → procédure de crise), **diagnostiquer** en consignant tout, **escalader** si besoin, **corriger**, **clôturer** après confirmation de l'utilisateur. On traite **par priorité**, pas par ordre d'arrivée (c), et on enregistre **tout** (e). | ✅ |

=== "🔎 Mes 3 erreurs"

    !!! failure "Q6 · Impact et urgence de l'imprimante (0 / 1)"
        **Ma réponse :** a. Impact élevé, urgence élevée.<br>**La bonne réponse :** d. Impact **faible**, urgence **élevée**.

        **Pourquoi je me suis trompé :** j'ai laissé l'**enjeu** (les fiches de paie, c'est important !) gonfler l'**impact**. Or l'impact ne mesure pas l'importance du sujet : il mesure **combien** l'entreprise est touchée. Ici, **une seule imprimante** d'**un seul service** est en panne : l'impact reste **limité**. Ce qui rend la situation pressante, c'est le **délai** (dans l'heure) : c'est l'**urgence**.

        | Question à se poser | Mesure | Ici |
        |---|---|---|
        | **Combien** de personnes / de services sont touchés ? Quelles conséquences ? | **Impact** | 1 imprimante, 1 service → **faible** |
        | **En combien de temps** est-ce que ça devient grave ? | **Urgence** | fiches de paie dans l'heure → **élevée** |

        **Le réflexe :** je réponds aux **deux questions séparément**, sans laisser l'une contaminer l'autre. Comparer avec la **Q5** : la paie inaccessible pour **tout le service RH** = impact **élevé**, mais trois jours devant soi = urgence **moyenne**.

        **Le commentaire du correcteur :** « Seul un service est concerné : l'impact reste limité. »

    !!! warning "Q11 · Les actions de suivi d'un ticket (0,67 / 1)"
        **Ma réponse :** c et d.<br>**La bonne réponse :** **b**, c et d. J'ai oublié **b. L'ajout d'une solution fait passer le ticket au statut Résolu.**

        **Pourquoi je me suis trompé :** j'ai sans doute hésité entre « Résolu » et « Clos ». Ajouter une **solution** ne **ferme** pas le ticket, mais elle le fait **bien** passer en **Résolu** : c'est ensuite l'utilisateur qui l'approuve (→ **Clos**) ou la refuse (→ ticket **rouvert**). Je l'avais pourtant vu au **TP 06** (étapes 15 à 17) : statut **Résolu** juste après la solution, puis **Clos** après l'approbation de Maxime Gagnon.

        | Action dans le ticket | Rôle | Effet sur le statut |
        |---|---|---|
        | **Réponse** (suivi) | communiquer avec le demandeur | aucun (sauf si on change le statut à la main) |
        | **Tâche** | action à réaliser : catégorie, durée, planification | **En cours (planifié)** si elle est planifiée, **jamais** Clos |
        | **Solution** | proposer la résolution (éventuellement un article de la base) | **Résolu** |
        | Approbation de la solution | l'utilisateur confirme | **Clos** |

        **Le réflexe :** « **Solution = Résolu**, **approbation = Clos** ». Les deux autres pièges de la question : une solution **peut** être enregistrée dans la base de connaissances (icône **disquette**), et une tâche ne clôt **jamais** un ticket.

    !!! warning "Q16 · Les bénéfices de la base de connaissances (0,67 / 1)"
        **Ma réponse :** d et e.<br>**La bonne réponse :** **a**, d et e. J'ai oublié **a. Le nombre de tickets peut diminuer.**

        **Pourquoi je me suis trompé :** j'ai coché les bénéfices **directs** (le N1 réutilise la solution du N3, les utilisateurs se dépannent seuls avec la FAQ) sans aller jusqu'à leur **conséquence**. Si les utilisateurs se dépannent seuls (e), ils **n'ouvrent plus de ticket** : le nombre de tickets **baisse**. a découle directement de e.

        **Le réflexe :** dans un QCM à plusieurs réponses, après avoir coché, je me demande « **et donc ?** » pour chaque réponse cochée. Une conséquence logique d'une réponse juste est souvent juste aussi (le « peut » de la réponse a la rend prudente, donc vraie).

        **Les deux réponses fausses, pour mémoire :** l'article n'est visible que de ses **cibles** (entité, profil, groupe, utilisateur) et seulement dans la **FAQ** si on l'y publie (b faux) ; enregistrer la solution dans la base ne change rien au cycle du ticket, l'utilisateur doit **toujours approuver** (c faux).

    **Bilan :** aucune lacune de cours, mais **deux pièges de méthode** à surveiller : ne pas mélanger **impact et urgence** (Q6), et dans les QCM à plusieurs réponses, ne pas s'arrêter trop tôt (Q11, Q16). Pour revoir : [TP 06 - Découverte de l'assistance](../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-06-decouverte-assistance.md) et le [TP inversé](../travaux-pratiques/cours-06-sensibilisation-itil-et-gestion-de-parc/tp-inverse-sla-incidents-changements.md) (matrice de priorité).

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | Incident / demande | incident = service **interrompu ou dégradé** ; demande = sollicitation **prévue** au catalogue |
    | Problème | **cause** d'un ou plusieurs incidents ; s'ouvre pour des incidents **récurrents** ; on y **lie** les tickets |
    | Erreur connue | problème analysé **non corrigé** + **contournement** publié dans la KEDB (base de connaissances) |
    | Impact | **combien** sont touchés (1 service = **faible**, toute l'entreprise = élevé) |
    | Urgence | **en combien de temps** ça devient grave |
    | Priorité | **impact × urgence** (matrice de **Configuration > Générale > Assistance**) |
    | Escalade fonctionnelle / hiérarchique | vers **plus de compétences** (N1 → N2 → N3) / vers **plus d'autorité** (arbitrage, SLA menacé) |
    | Statuts après solution | **Solution → Résolu** ; **approbation → Clos** ; **refus → rouvert** |
    | Résolu → Clos | approbation, clôture **manuelle**, clôture **automatique** (délai de l'entité) |
    | Raison d'attente | relances automatiques puis **résolution** faute de réponse ; le temps En attente **repousse** le SLA |
    | Base de connaissances | le N1 réutilise la solution du N3 ; FAQ ciblée → utilisateurs autonomes → **moins de tickets** |
    | Gabarit de ticket | champs **obligatoires / prédéfinis / masqués**, lié à une catégorie ITIL |
    | Règle métier | critères → actions, à la création (« Ajouter ») ; principe « **Optimiser et automatiser** » |
    | Collecteur | transforme les **e-mails** de la boîte de support en tickets |
    | SLA / OLA / UC | accord avec le **client** / avec une équipe **interne** / contrat avec un **fournisseur externe** |
    | TTO / TTR | délai de **prise en charge** / délai de **résolution**, en heures **ouvrées** |
    | Cron | sans `front/cron.php` lancé par `www-data` : **ni escalade, ni relance, ni clôture auto, ni collecte** |
    | Tickets en doublon | **Lier** en « **Duplique** » au ticket principal, résoudre le principal |
