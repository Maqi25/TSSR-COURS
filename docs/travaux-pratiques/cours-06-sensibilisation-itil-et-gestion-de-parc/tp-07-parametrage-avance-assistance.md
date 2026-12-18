---
tags:
  - glpi
  - sla
  - gabarits
  - règles
---

# TP 07 - Paramétrage avancé de l'assistance

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 13 : Assistance - Traitement automatisé des tickets](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-13-assistance-traitement-automatise-des-tickets/index.md).*

*TP07 · durée estimée : 8 h · GLPI + collecteur `support@helptech.bzh` + webmail `mail.helptech.bzh` + **cron GLPI fonctionnel** · suite du [TP 06](tp-06-decouverte-assistance.md).*

!!! warning "Corrigé reconstitué"
    Le support indique que la solution a été **rédigée lors de la migration** (aucun corrigé d'origine) : **à valider par un formateur**. Les tableaux des niveaux d'escalade sont mal mis en page dans le PDF : la répartition ci-dessous suit la logique du corrigé (escalade progressive), **à vérifier**.

    **Complété par un corrigé de séance** (décembre 2026) : la répartition des niveaux d'escalade ci-dessous y est **confirmée**. On y trouve aussi les 12 pièges, les échéances calculées des tickets de test et une fiche de révision (fin de l'onglet « ✅ Corrigé expliqué »).

=== "📋 Ce qui est demandé"

    **Le contexte :** au TP06, beaucoup de champs étaient vides et **aucune priorisation** n'existait : les tickets étaient traités **dans l'ordre d'arrivée**. Tu mets en place gabarits, catégories, calendriers, **SLA** et **règles** pour automatiser la gestion des tickets.

    **Objectifs (énoncé officiel)**

    - Créer différents **gabarits** (tâches, suivis, solutions, tickets) pour aider les techniciens.
    - **Lier** les catégories ITIL et les gabarits de tickets.
    - Découvrir et utiliser la **base de connaissances**.
    - Créer des **calendriers**.
    - Créer des **SLA** et des **règles de tickets** pour automatiser la gestion des tickets dans le respect des SLA.

    **Prérequis**

    - Avoir terminé les TP précédents, notamment le **TP06**.
    - Un **collecteur** qui relève la boîte `support@helptech.bzh` et le webmail `mail.helptech.bzh` de la maquette Helptech.
    - Le **cron de GLPI** fonctionnel (dernière diapo du module) : sans lui, **les escalades ne s'exécutent pas**.

    **Les 19 étapes**

    | # | Thème | Consigne |
    |---|---|---|
    | 1-2 | Gabarits de **tickets** | **Gab_Tick_Incident** et **Gab_Tick_Demande** : Titre et Description obligatoires, Type et Description prédéfinis, **Urgence et Impact masqués** |
    | 3 | Catégories ITIL | Ajouter `Matériels > Imprimantes > Laser > MultiFonction A4` et `Matériels > Imprimantes > Matricielle` |
    | 4 | Catégories ITIL | « Logiciels » et « Matériels » **invisibles** pour les utilisateurs (sous-catégories visibles) ; toutes liées à la **base de connaissances** ; groupe responsable **N1-Support** ; gabarits incident / demande |
    | 5 | Catégories de **tâches** | Contact téléphonique, Contact par messagerie, Intervention sur site, Prise en main à distance, Tâches technicien support |
    | 6 | Gabarits de **tâches** | 5 gabarits (voir l'onglet Commandes) |
    | 7 | Types de **solution** | Solution définitive, Solution temporaire, Sans solution, Changement de matériels, Clôture du ticket |
    | 8 | Gabarits de **solution** | 5 gabarits (un par type) |
    | 9 | Gabarits de **suivi** | 6 gabarits, source **Helpdesk** |
    | 10 | **Raisons d'attente** | Relances automatiques puis résolution automatique |
    | 11 | **Calendriers** | Horaires du centre de services, jours fériés, calendrier **Cal_Helptech.bzh** |
    | 12 | Entité racine | Calendrier Cal_Helptech.bzh + **clôture automatique** des tickets résolus après **15 jours** |
    | 13 | **SLA** | Niveau de services **Helptech.bzh** + 6 SLA de type **TTR** avec niveaux d'escalade |
    | 14 | **Règles métier** | 7 règles qui affectent urgence, impact, SLA, groupe et tâche |
    | 15 | Tickets existants | Leur associer un SLA ; afficher **TTR + Progression** |
    | 16 | Vue globale | Colonnes **Urgence**, **Impact**, **Priorité** |
    | 17 | Test : incident **Internet** | Olivier Dupont crée « Pas d'accès à Internet » ; **Lars Muller** relève statut, urgence, impact, priorité, demandeur, attribution, TTR, règle |
    | 18 | Test : ticket par **e-mail** | Sylvie Tremblay écrit à `support@helptech.bzh` ; Lars relève, puis passe la catégorie en `Applicatifs > Comptabilité` et relève à nouveau |
    | 19 | Test : incident **Téléphonie** | Maxime Gagnon ; **Ana Costa** relève les mêmes informations |

    **Les raisons d'attente (étape 10)**

    | Raison | Relance automatique | Résolution après | Gabarit de suivi | Gabarit de solution |
    |---|---|---|---|---|
    | Attente de réponse de l'Utilisateur | tous les **2 jours** | **2** suivis | Attente actions de l'utilisateur | Clôture du ticket |
    | Attente de disponibilité de l'utilisateur | **toutes les semaines** | **3** suivis | Non-réponse de l'utilisateur | Clôture du ticket |

    **Les calendriers (étape 11)**

    | Élément | Valeur |
    |---|---|
    | Horaires du centre de services | **7h30 → 19h00**, du **lundi au vendredi** |
    | Périodes de fermeture | tous les **jours fériés** français récurrents |
    | Cal_Helptech.bzh | lundi → jeudi **8h30-12h30** et **14h00-18h00**, vendredi **9h00-13h00**, + périodes de fermeture |

    **Les SLA (étape 13)** : niveau de services **Helptech.bzh** (calendrier Cal_Helptech.bzh), tous de type **TTR**. Chaque niveau d'escalade : actif **Oui**, opérateur **ET**.

    | SLA | Durée max | Critères de tous ses niveaux |
    |---|---|---|
    | SLA_Inc_Helptech_Internet | **4 h** | Catégorie **sous** Internet ET Type **est** Incident |
    | SLA_Inc_Helptech_Logiciels | **8 h** | Catégorie sous Logiciels ET Incident |
    | SLA_Inc_Helptech_Matériels | **16 h** | Catégorie sous Matériels ET Incident |
    | SLA_Inc_Helptech_Serveurs | **2 h** | Catégorie sous Serveurs ET Incident |
    | SLA_Inc_Helptech_Téléphonie | **12 h** | Catégorie sous Téléphonie ET Incident |
    | SLA_Dem_Helptech | **12 h** | Type **est** Demande |

    **Les niveaux d'escalade** *(« Prio » = priorité recalculée)*

    | SLA | Niveau | Exécution | Actions |
    |---|---|---|---|
    | Internet | Internet_-2heures | - 2 h | Impact Haut, Urgence Haute, Prio ; + groupe **N2-Serveurs et Reseau** |
    | | Internet_-1heure | - 1 h | Urgence **Très haute**, Impact **Très haut**, Prio ; + groupe **N3-Administrateurs** |
    | | Internet_TTR | échéance | + observateur **Ji-Yeon Kim** |
    | Logiciels | Logiciels_-6heures | - 6 h | Impact Moyen, Urgence Moyenne, Prio |
    | | Logiciels_-3heures | - 3 h | Impact Haut, Urgence Haute, Prio ; + **N2-Poste de travail** |
    | | Logiciels_-1heure | - 1 h | + **N3-Administrateurs** |
    | | Logiciels_TTR | échéance | + observateur **Ji-Yeon Kim** |
    | Matériels | Matériels_-14heures | - 14 h | Impact Moyen, Urgence Moyenne, Prio ; + **N2-Poste de travail** |
    | | Matériels_-7heures | - 7 h | Impact Haut, Urgence Haute, Prio |
    | | Matériels_-2heures | - 2 h | + **N3-Administrateurs** |
    | | Matériels_TTR | échéance | + observateur **Ji-Yeon Kim** |
    | Serveurs | Serveurs_-1heure | - 1 h | Impact Haut, Urgence Haute, Prio ; + **N2-Serveurs et Reseau** |
    | | Serveurs_-40minutes | - 40 min | Urgence **Très haute**, Prio ; + **N3-Administrateurs** |
    | | Serveurs_-20minutes | - 20 min | Impact **Très haut**, Prio |
    | | Serveurs_TTR | échéance | + observateur **Ji-Yeon Kim** |
    | Téléphonie | Téléphonie_-12heures | - 12 h | Impact Bas, Urgence **Très basse**, Prio |
    | | Téléphonie_-6heures | - 6 h | Impact Moyen, Urgence Moyenne, Prio ; + **N2-Serveurs et Reseau** |
    | | Téléphonie_-3heures | - 3 h | Impact Haut, Urgence Haute, Prio ; + **groupe observateur** N3-Administrateurs |
    | | Téléphonie_TTR | échéance | + observateur **Ji-Yeon Kim** |
    | Demande | Demande_-10heures | - 10 h | Impact Bas, Urgence Très basse, Prio ; + groupe observateur N3 ; + observateur Ji-Yeon Kim |
    | | Demande_-6heures | - 6 h | Impact Bas, Urgence Basse, Prio |
    | | Demande_-3heures | - 3 h | Impact Moyen, Urgence Moyenne, Prio ; + **N2-Serveurs et Reseau** ; + **N2-Poste de travail** |
    | | Demande_-1heure | - 1 h | Impact Moyen, Urgence Haute, Prio ; + **N3-Administrateurs** |
    | | Demande_TTR | échéance | Impact **Très haut**, Urgence **Très haute**, Prio |

    **Les règles métier (étape 14)** : opérateur **ET**, actif **Oui**, utilisée pour **Ajouter / Mettre à jour**. **Actions communes** : groupe de techniciens **assigner N1-Support**, priorité **recalculer**, gabarit de tâche **ajouter « Tâche à faire à l'ouverture d'un ticket »**.

    | Règle | Critères | Urgence / Impact | SLA TTR |
    |---|---|---|---|
    | Helptech_Demande | Type est Demande | Très basse / Très bas | SLA_Dem_Helptech |
    | Helptech_Inc_Internet | Incident ; catégorie sous Internet | Moyenne / Moyen | SLA_Inc_Helptech_Internet |
    | Helptech_Inc_Logiciels | Incident ; sous Logiciels | Très basse / Très bas | SLA_Inc_Helptech_Logiciels |
    | Helptech_Inc_Applicatifs | Incident ; sous Applicatifs | Très basse / Très bas | SLA_Inc_Helptech_Logiciels |
    | Helptech_Inc_Matériels | Incident ; sous Matériels | Basse / Bas | SLA_Inc_Helptech_Matériels |
    | Helptech_Inc_Serveurs | Incident ; sous Serveurs | Haute / Haut | SLA_Inc_Helptech_Serveurs |
    | Helptech_Inc_Téléphonie | Incident ; sous Téléphonie | Basse / Bas | SLA_Inc_Helptech_Téléphonie |

    !!! note "Précision de l'énoncé d'origine"
        Pour **SLA_Inc_Helptech_Serveurs**, l'énoncé d'origine demande aussi « **Fin de jour ouvré : Oui** ». Cette option n'apparaît pas pour une durée en heures (voir l'onglet « ✅ Corrigé expliqué »).

    **Les tickets de test (étapes 17 à 19) : textes exacts de l'énoncé**

    | Étape | Qui crée | Comment | Titre / objet | Description |
    |---|---|---|---|---|
    | 17 | **Olivier Dupont** | interface GLPI ; indiquer le **lieu** ; **son ordinateur** en élément associé | Pas d'accès à Internet | « Quand je démarre mon navigateur, j'ai la page Google qui apparaît et quand j'effectue ma recherche, j'ai un message d'erreur qui apparaît : "This site can't be reached". J'ai créé le ticket à partir de l'ordinateur de mon collègue, car je n'ai pas pu accéder au site GLPI. » |
    | 18 | **Sylvie Tremblay** | e-mail à `support@helptech.bzh` | Plus d'accès Logiciel Comptable | voir le message complet dans l'onglet « ⌨️ Les commandes » |
    | 19 | **Maxime Gagnon** | interface GLPI ; indiquer le **lieu** ; **son téléphone** en élément associé | Mon téléphone semble ne plus fonctionner | « Quand j'essaye de passer un appel, cela ne marche pas. J'ai fait un test pour recevoir un appel et c'est pareil. » |

    **Ce que le technicien relève pour chaque ticket** (Lars Muller pour les étapes 17-18, Ana Costa pour l'étape 19) :

    - [ ] la **catégorie** (étape 18 : le ticket arrive par e-mail) ;
    - [ ] le **statut**, l'**urgence**, l'**impact**, la **priorité** ;
    - [ ] le **demandeur** et **à qui** le ticket est attribué ;
    - [ ] le contenu du **TTR** ;
    - [ ] la **règle** appliquée au ticket, s'il y en a une ;
    - [ ] **étape 18 seulement** : passer la catégorie en `Applicatifs > Comptabilité`, puis **tout relever à nouveau** ;
    - [ ] **résoudre** le ticket et **noter les étapes** suivies.

=== "⌨️ Les commandes"

    **Les chemins GLPI de ce TP**

    | Élément | Chemin |
    |---|---|
    | Gabarits de tickets | **Assistance > Tickets > Gabarits** (ou **Configuration > Intitulés > Assistance > Gabarits de tickets**) → onglets **Champs obligatoires / prédéfinis / masqués** |
    | Catégories ITIL | **Configuration > Intitulés > Assistance > Catégories ITIL** |
    | Catégories de base de connaissances | **Configuration > Intitulés > Outils > Catégories de la base de connaissances** |
    | Catégories / gabarits de tâches | **Configuration > Intitulés > Assistance > Catégories de tâches** / **Gabarits de tâches** |
    | Types / gabarits de solution | **Configuration > Intitulés > Assistance > Types de solution** / **Gabarits de solution** |
    | Gabarits de suivi | **Configuration > Intitulés > Assistance > Gabarits de suivi** |
    | Raisons d'attente | **Configuration > Intitulés > Assistance > Raisons d'attente** |
    | Horaires du centre de services | **Configuration > Générale** → onglet **Assistance** → zone planning |
    | Périodes de fermeture / Calendriers | **Configuration > Intitulés > Calendrier** |
    | Calendrier et clôture auto de l'entité | **Administration > Entités** → entité racine → onglet **Assistance** |
    | Niveaux de services, SLA | **Configuration > Niveaux de services** → onglet **SLA** → onglet **Niveaux d'escalade** |
    | Règles métier | **Administration > Règles > Règles métier pour les tickets** |
    | Collecteur | **Configuration > Collecteurs** → **Récupérer maintenant** |

    **Description prédéfinie des gabarits de tickets**

    ```text
    Gab_Tick_Incident :
    Pour prendre en compte correctement votre incident, répondez à la question
    suivante en essayant de donner le maximum d'informations :
    Expliquez quel incident vous rencontrez ? :
    Merci pour toutes ces informations
    Le centre de services

    Gab_Tick_Demande :
    Pour répondre au mieux à votre demande, détaillez votre demande :
    Merci pour toutes ces informations
    Le centre de services
    ```

    **Les 5 gabarits de tâches** (tous **privés**)

    | Gabarit | Catégorie | Statut | Particularité | Contenu |
    |---|---|---|---|---|
    | Appel téléphonique | Contact téléphonique | À faire | - | Personne à contacter / Numéro de téléphone / Pourquoi ? |
    | Envoi d'un mail | Contact par messagerie | **Fait** | - | Personne contactée / Contenu du mail |
    | Demande d'une intervention à distance | Prise en main à distance | À faire | groupe **N2-Poste de travail** | Personne à contacter / Type d'intervention |
    | Demande d'une intervention sur site | Intervention sur site | À faire | groupe **N2-Poste de travail** | Personne à contacter / Adresse IP / Type d'intervention |
    | Tâche à faire à l'ouverture d'un ticket | Tâches technicien support | À faire | durée **0h15** | liste ci-dessous |

    ```text
    Actions à réaliser lors de la prise en charge d'un ticket
    - S'approprier le ticket
    - Envoyer une réponse en utilisant le gabarit de suivi « Prise en charge d'un ticket »
    - Vérifier la catégorie, la modifier si nécessaire
    - Vérifier le SLA, le modifier si nécessaire
    - Diagnostic de l'incident ou analyse de la demande
    ```

    **Les 5 gabarits de solution** (tous signés « Bien cordialement, Le centre de services »)

    | Gabarit | Type | Message clé |
    |---|---|---|
    | Solution définitive proposée | Solution définitive | tester la solution (en fin de message ou en pièce jointe), suivre toutes les étapes, approuver ou refuser ; **clôture sans réponse au bout de 7 jours** ; « Solution proposée : » |
    | Solution temporaire proposée | Solution temporaire | même début + **l'incident peut se reproduire**, donner le maximum d'informations la prochaine fois |
    | Pas de solution | Sans solution | l'incident **ne peut pas être corrigé** pour l'instant, il peut se reproduire ; approuver ; clôture à 7 jours |
    | Renouvellement de matériels | Changement de matériels | **changement du matériel**, 7 jours pour tester, refuser si l'incident persiste |
    | Clôture du ticket | Clôture du ticket | ticket clôturé **par manque de réponse** après plusieurs sollicitations **ou** par **manque de constatation** de l'incident |

    **Les 6 gabarits de suivi** (source **Helpdesk**)

    | Gabarit | Message clé |
    |---|---|
    | Prise en charge d'un ticket | un technicien a **pris en charge** votre ticket |
    | En attente d'informations | nous sommes **en attente d'informations** |
    | Escalade du ticket | votre ticket va être traité par les équipes de **niveau 2** |
    | Attente actions de l'utilisateur | exécuter les tâches listées ; **le ticket est en pause** ; « Liste des tâches à effectuer : » |
    | Attente intervention | une **intervention** sur votre matériel est prévue, un technicien vous contactera |
    | Non-réponse de l'utilisateur | nous n'avons **pas pu vous joindre** ; le ticket est en pause |

    **Le ticket par e-mail (étape 18)** : webmail `mail.helptech.bzh`, compte `stremblay@comptabilite.helptech.bzh` / `Pa$$w0rd`, destinataire `support@helptech.bzh`, objet « Plus d'accès Logiciel Comptable ».

    ```text
    Bonjour,
    Je vous informe que je n'ai plus accès au logiciel de comptabilité. Quand je
    saisis mon login et mon mot de passe, ma session ne s'ouvre pas et j'ai un
    message d'erreur m'indiquant que mon login et/ou mon mot de passe ne sont
    pas valides. Pouvez-vous m'aider ?
    Sylvie Tremblay.
    ```

    **Textes complets des gabarits de solution (étape 8), à copier-coller**

    ```text
    === Solution définitive proposée (type : Solution définitive) ===
    Bonjour,
    Nous vous demandons de tester la solution proposée présente à la fin de ce
    message ou dans un fichier en pièce jointe.
    Suivez toutes les étapes de la solution.
    Merci d'approuver ou de refuser la solution ; sans réponse de votre part, le
    ticket sera clôturé au bout de 7 jours.
    Bien cordialement,
    Le centre de services
    Solution proposée :

    === Solution temporaire proposée (type : Solution temporaire) ===
    Bonjour,
    Nous vous demandons de tester la solution proposée présente à la fin de ce
    message ou dans un fichier en pièce jointe.
    Nous vous informons que l'incident peut se reproduire.
    La prochaine fois, essayez de nous donner le maximum d'informations pour que le
    centre de services puisse améliorer la solution proposée.
    Merci d'approuver ou de refuser la solution ; sans réponse de votre part, le
    ticket sera clôturé au bout de 7 jours.
    Bien cordialement,
    Le centre de services
    Solution proposée :

    === Pas de solution (type : Sans solution) ===
    Bonjour,
    Nous avons le regret de vous informer que votre incident ne peut pas être
    corrigé pour l'instant.
    Nous vous informons que l'incident peut se reproduire.
    La prochaine fois, essayez de nous donner le maximum d'informations pour que le
    centre de services puisse vous proposer une solution pérenne.
    Merci d'approuver la solution ; sans réponse de votre part, le ticket sera
    clôturé au bout de 7 jours.
    Bien cordialement,
    Le centre de services

    === Renouvellement de matériels (type : Changement de matériels) ===
    Bonjour,
    Pour résoudre votre incident, nous allons procéder au changement de votre
    matériel.
    Vous avez 7 jours pour tester avant la clôture automatique de votre ticket.
    Si l'incident persiste, refusez la solution et donnez le maximum d'informations.
    Bien cordialement,
    Le centre de services

    === Clôture du ticket (type : Clôture du ticket) ===
    Bonjour,
    Nous vous informons que votre ticket vient d'être clôturé,
    - soit par manque de réponse de votre part après plusieurs sollicitations,
    - soit par manque de constatation de l'incident.
    Bien cordialement,
    Le centre de services
    ```

    **Textes complets des gabarits de suivi (étape 9, source Helpdesk)**

    ```text
    === Prise en charge d'un ticket ===
    Bonjour,
    Nous vous informons qu'un technicien a pris en charge votre ticket.
    Bien cordialement,
    Le centre de services

    === En attente d'informations ===
    Bonjour,
    Nous vous informons que nous sommes en attente d'informations pour traiter au
    mieux votre ticket.
    Bien cordialement,
    Le centre de services

    === Escalade du ticket ===
    Bonjour,
    Nous vous informons que votre ticket va désormais être traité par les équipes de
    niveau 2 du centre de services.
    Bien cordialement,
    Le centre de services

    === Attente actions de l'utilisateur ===
    Bonjour,
    Pour avoir plus de précisions, nous vous demandons d'exécuter les tâches
    détaillées sous ce message ou contenues dans le fichier en pièce jointe.
    Dans l'attente de votre réponse, le ticket est en pause.
    Bien cordialement,
    Le centre de services
    Liste des tâches à effectuer :

    === Attente intervention ===
    Bonjour,
    Nous vous informons qu'une intervention sur votre matériel est prévue.
    Un technicien prendra contact avec vous pour programmer cette intervention.
    Bien cordialement,
    Le centre de services

    === Non-réponse de l'utilisateur ===
    Bonjour,
    Nous avons essayé de vous contacter sans y parvenir.
    Veuillez contacter le centre de services dès que possible.
    Dans l'attente de votre réponse, le ticket est en pause.
    Bien cordialement,
    Le centre de services
    ```

    **Contenu des gabarits de tâches (étape 6)**

    ```text
    === Appel téléphonique ===
    Personne à contacter :
    Numéro de téléphone :
    Pourquoi ?

    === Envoi d'un mail ===
    Personne contactée :
    Contenu du mail :

    === Demande d'une intervention à distance ===
    Personne à contacter :
    Type d'intervention :

    === Demande d'une intervention sur site ===
    Personne à contacter :
    Adresse IP :
    Type d'intervention :
    ```

=== "✅ Corrigé expliqué"

    **1-2. Gabarits de tickets** : **+ Ajouter** (récursif **Oui**) → **Champs obligatoires** : Titre, Description → **Champs prédéfinis** : Type, Description → **Champs masqués** : Urgence, Impact. Contrôler le rendu dans les onglets **Interface standard** et **Interface simplifiée**.

    > Masquer l'urgence et l'impact empêche l'utilisateur de tout mettre en « Très haute » : ce sont les **règles** qui les fixent.

    **3-4. Catégories ITIL**

    - Créer « Laser » enfant de `Matériels > Imprimantes`, puis « MultiFonction A4 » enfant de « Laser » ; « Matricielle » enfant de « Imprimantes ».
    - « Logiciels » et « Matériels » : décocher **« Visible dans l'interface simplifiée »**.
    - Créer si besoin la catégorie **homonyme** dans la base de connaissances et la renseigner dans le champ **Base de connaissances**.
    - Gain de temps : sélectionner **toute** la liste → **Actions > Modifier** → Groupe responsable, puis Gabarit pour un incident, puis Gabarit pour une demande.

    **5-9. Catégories, gabarits, types** : chaque élément se crée dans **Configuration > Intitulés > Assistance**. La durée **0h15** se choisit dans la liste « Durée ».

    !!! danger "Incohérence à corriger"
        Les gabarits annoncent une clôture **au bout de 7 jours**, mais l'étape 12 règle la clôture automatique à **15 jours**. Il faut **harmoniser** : ramener le délai de l'entité à 7 jours, ou corriger les textes.

    **10. Raisons d'attente** : renseigner fréquence, nombre de suivis, gabarit de suivi et de solution. Vérifier que l'**action automatique** `pendingreason_autobump_autosolve` est **active**.

    **11. Calendriers**

    - Horaires : **Configuration > Générale > Assistance**, de **07:30 à 19:00**, lundi → vendredi.
    - Jours fériés **récurrents** (date fixe) : **1ᵉʳ janvier, 1ᵉʳ mai, 8 mai, 14 juillet, 15 août, 1ᵉʳ novembre, 11 novembre, 25 décembre**.
    - **Lundi de Pâques, Ascension, lundi de Pentecôte** changent de date chaque année : à saisir en **non récurrent**, année par année.
    - **Cal_Helptech.bzh** : onglet **Plages horaires** (lundi-jeudi 08:30-12:30 et 14:00-18:00, vendredi 09:00-13:00), onglet **Périodes de fermeture** (toutes).

    **12. Entité racine** : onglet **Assistance** → Calendrier **Cal_Helptech.bzh** ; clôture automatique des tickets résolus après **15 jours**.

    **13. SLA**

    - **Configuration > Niveaux de services > + Ajouter** : « Helptech.bzh », calendrier Cal_Helptech.bzh.
    - Onglet **SLA** : nom, type **« Temps de résolution » (TTR)**, durée et unité.
    - **SLA_Inc_Helptech_Serveurs** : l'option « **Fin de jour ouvré** » n'existe que pour une durée **en jours** ; avec 2 heures elle n'apparaît pas : l'**ignorer**.
    - Onglet **Niveaux d'escalade** : nom, exécution, actif. Puis dans chaque niveau : **Critères** (Catégorie **sous** …, Type **est** …) et **Actions** (**Assigner** urgence et impact, **Recalculer** la priorité, **Ajouter** les groupes et observateurs).
    - Sur un SLA de **12 h**, le niveau « **- 12 heures** » s'exécute **dès le premier passage du cron** après la création.

    **14. Règles métier** : **+ Ajouter** → Critères (Type, Catégorie **sous**) → Actions (groupe **Assigner** N1-Support, urgence et impact **Assigner**, priorité **Recalculer**, SLA TTR **Assigner**, gabarit de tâche **Ajouter**). Tester avec le bouton **Tester**. La règle **Applicatifs** utilise **volontairement** le SLA Logiciels (pas de SLA dédié).

    **15-16. Tickets existants et vue**

    - Filtrer « Catégorie **sous** Logiciels » (puis chaque famille) → **Actions > Modifier** → champ **TTR** → SLA. Si le champ n'est pas proposé en masse : ticket par ticket, bloc **Niveaux de services**.
    - Colonnes : **Temps de résolution + Progression**, **Urgence**, **Impact**, **Priorité**. Pour tous : enregistrer la **vue par défaut** ou une **recherche sauvegardée**.

    **17-19. Les trois tests**

    | Relevé | Internet (Olivier Dupont, vu par Lars Muller) | E-mail **avant** catégorie | E-mail **après** `Applicatifs > Comptabilité` | Téléphonie (Maxime Gagnon, vu par Ana Costa) |
    |---|---|---|---|---|
    | Statut | En cours (attribué) | **Nouveau** | En cours (attribué) | En cours (attribué) |
    | Urgence / Impact | Moyenne / Moyen | valeurs par défaut (Moyenne) | Très basse / Très bas | Basse / Bas |
    | Priorité | Moyenne | Moyenne | Très basse | Basse |
    | Demandeur | Olivier Dupont | **Sylvie Tremblay** (reconnue par son adresse) | Sylvie Tremblay | Maxime Gagnon |
    | Attribué à | N1-Support | **personne** | N1-Support | N1-Support |
    | TTR | échéance à **4 h ouvrées** (Cal_Helptech.bzh) | **vide** | **8 h ouvrées** (SLA Logiciels) | **12 h ouvrées** |
    | Règle | Helptech_Inc_Internet (+ tâche d'ouverture) | **aucune** | Helptech_Inc_Applicatifs (rejouée à la **mise à jour**) | Helptech_Inc_Téléphonie |

    - **Pourquoi aucune règle sur le ticket e-mail ?** Toutes les règles d'incident exigent une **catégorie**, et un ticket collecté est de type **Incident** par défaut, donc la règle Demande ne s'applique pas non plus.
    - **Téléphonie** : si le cron est déjà passé, le niveau « Téléphonie_-12heures » a déjà mis l'urgence en **Très basse** : à observer.
    - **Escalades Internet** : si le ticket reste ouvert, N2 à - 2 h, N3 et priorité très haute à - 1 h, observateur Ji-Yeon Kim à l'échéance. C'est un bon moyen de **vérifier le cron**.

    **Les étapes de résolution (pour chaque ticket)**

    1. **S'attribuer** le ticket et suivre la **tâche d'ouverture**.
    2. Répondre avec le gabarit de suivi **« Prise en charge d'un ticket »**.
    3. Vérifier la **catégorie** et le **SLA**.
    4. **Diagnostiquer** (tâche « Appel téléphonique », « Demande d'une intervention à distance / sur site »…), puis marquer les tâches **faites**.
    5. **Solution** avec un gabarit (« Solution définitive proposée », « Renouvellement de matériels » pour le téléphone…).
    6. L'utilisateur **approuve**, ou le ticket est **clos automatiquement**.

    ---

    **📝 Compléments du corrigé de séance**

    **Étapes 1-2** : après **+ Ajouter**, GLPI réaffiche un formulaire **vide** : ne rien remplir, **ouvrir** le gabarit créé (lien vert du message « Élément ajouté »). Contrôle dans l'onglet **Prévisualisation** : étoiles rouges sur Titre et Description, texte prérempli, plus d'Urgence ni d'Impact. Sur la maquette : Gab_Tick_Incident = **ID 2**, Gab_Tick_Demande = **ID 3** (au départ, seul le gabarit **Default** existe).

    **Étape 4** : mettre **50 lignes par page** pour cocher les **26 catégories** d'un coup. Masquer Matériels et Logiciels **oblige** l'utilisateur à choisir une sous-catégorie précise : le ticket arrive mieux classé, donc mieux routé par les règles.

    **Étape 9** : gabarits de suivi en **Privé = Non** (l'utilisateur doit les voir) et **Source = Helpdesk**.

    **Étape 11** : journées ouvrées = retirer **samedi** et **dimanche** (petite ×). Un jour férié par fiche, **Début = Fin**, Récurrent **Oui**. Cal_Helptech.bzh compte **9 plages** : 2 par jour du lundi au jeudi, **une seule** le vendredi (09:00-13:00).

    **Étape 12** : valeurs d'origine « **24 heures sur 24, 7 jours sur 7** » et clôture « **Jamais** », remplacées par Cal_Helptech.bzh et **15 jours**.

    **Étape 13** : l'exécution « **TTR** » (l'échéance elle-même) est plus bas dans la liste que les « - X heures ». On passe d'un niveau au suivant avec la flèche **>** en haut à droite. Les relances et escalades exigent l'action automatique active (**Configuration > Actions automatiques**) et le **cron**.

    **Étape 14** : chaque règle d'incident a **2 critères et 6 actions** ; Helptech_Demande a **1 critère et 6 actions**. Une règle ne touche que les tickets créés ou modifiés **après** sa création, d'où l'étape 15.

    **Étape 15, la méthode qui marche** : la modification en masse **ne propose pas** le champ SLA TTR, et la case TTR d'un ticket est **grisée**. On change la **catégorie** pour une autre → Sauvegarder → on remet la bonne → Sauvegarder : la règle (**Ajouter / Mettre à jour**) **rejoue** et pose le SLA. Inconvénient : la **tâche d'ouverture** est ajoutée **à chaque rejeu** → supprimer les doublons. Les barres rouges à **100 %** dans la colonne TTR + Progression sont normales pour des tickets du 10/12.

    **Étapes 17 à 19, les échéances observées** *(tickets créés le jeudi 17/12 en soirée, après la fermeture de 18:00)*

    | Ticket | SLA | Échéance affichée | Le décompte |
    |---|---|---|---|
    | 29 Internet | SLA_Inc_Helptech_Internet, **4 h** ouvrées | lundi 21/12 **08:30** | vendredi 09:00-13:00 = 4 h : délai épuisé à la fin de la plage, affiché à la **reprise suivante** |
    | 30 e-mail, après catégorie | SLA_Inc_Helptech_Logiciels, **8 h** ouvrées | lundi 21/12 **12:30** | 4 h le vendredi + 4 h le lundi matin |
    | 31 Téléphonie | SLA_Inc_Helptech_Téléphonie, **12 h** ouvrées | mardi 22/12 **08:30** | 4 h le vendredi + 8 h le lundi (fin à 18:00), affiché à la reprise du mardi |

    Le calcul suit **Cal_Helptech.bzh** : la nuit et le week-end ne comptent pas. Le ticket 31 passe de **Basse** à **Très basse** sans intervention : c'est le niveau **Téléphonie_-12heures**, déclenché dès l'ouverture sur un SLA de 12 h. C'est la **preuve** que le SLA et le cron fonctionnent.

    - **Ticket 30** : ouvrir `mail.helptech.bzh` dans **un nouvel onglet** (le portail GLPI n'est pas la boîte mail) ; puis **Configuration > Collecteurs > Mail.helptech.bzh > Récupérer maintenant**. Sur la maquette, la catégorie s'appelle **Applicatifs > Comptables** (l'énoncé dit « Comptabilité ») : adapter au lab. Solution : réinitialisation du mot de passe.
    - **Ticket 31** : sur le portail, **Signaler un incident** (pas « Demander un service »), urgence **laissée vide** ; solution « **Renouvellement de matériels** ».

    **Les 12 pièges de ce TP**

    | Piège | Ce qu'il faut retenir |
    |---|---|
    | Ordre des listes d'action | les 3 listes se lisent **champ → action → valeur** : « Impact / Assigner / Haut », pas « Assigner / Impact » |
    | Niveau d'escalade inactif | « Activé » est sur **Non** par défaut : un niveau inactif ne se déclenche **jamais** |
    | Critères oubliés | un niveau sans critères s'applique à **tous** les tickets du SLA : vérifier l'onglet « **Critères 2** » |
    | « est » au lieu de « sous » | « Catégorie **est** Logiciels » ignore Bureautique, Word, Excel… ; « **sous** » inclut toutes les sous-catégories |
    | Priorité assignée | la priorité se **recalcule** (matrice urgence × impact), elle ne s'assigne pas |
    | Règle sur « Ajouter » seul | choisir **« Ajouter / Mettre à jour »**, sinon la règle ne rejoue pas quand on change la catégorie |
    | Critère rempli, non ajouté | remplir les listes ne suffit pas : cliquer sur le **bouton orange Ajouter** (parfois hors écran à droite) |
    | SLA en masse | non proposé : rejouer la règle en changeant la catégorie, puis supprimer les **tâches en double** |
    | « Demander un service » | ce formulaire du portail crée une **Demande** (règle Helptech_Demande, Très basse, SLA_Dem). Pour un incident : **« Signaler un incident »**. Correction : Type = Incident → **Sauvegarder** |
    | Webmail « non sécurisé » | certificat **auto-signé** du lab : **Paramètres avancés > Continuer vers le site** |
    | Nom de catégorie | l'énoncé dit « Comptabilité », la maquette « Applicatifs > Comptables » : adapter |
    | Petits champs oubliés | source du suivi vide, « Suivis avant la résolution automatique » désactivé, vendredi saisi en 2 plages : **relire chaque formulaire** avant Ajouter |

    D'autres erreurs vues en séance : **Laser** rangée sous **MultiFonction A4** en voulant déplacer cette dernière (GLPI refuse de ranger une catégorie sous sa propre fille : remonter Laser d'abord, puis redescendre MultiFonction A4) ; **Catégories ITIL** (Intitulés > Assistance) confondues avec **Catégories de la base de connaissances** (Intitulés > Outils) : regarder le **fil d'Ariane** ; action « TTR / Supprimer » choisie au lieu de « Observateur / Ajouter / Ji-Yeon Kim ».

    **Reste à faire après la séance**

    1. Créer les catégories de base de connaissances manquantes (Ordinateurs > Fixes, Ordinateurs > Portables, sous-catégories de Serveurs…) et les lier dans **chaque** catégorie ITIL.
    2. Vérifier que la catégorie de base de connaissances Multifonction A4 est bien sous **Matériels > Imprimantes > Laser**.
    3. Supprimer les **tâches d'ouverture en double** des tickets de l'étape 15.

    **Fiche de révision : la chaîne mise en place**

    ```mermaid
    flowchart LR
      A["Ticket<br/>(portail, e-mail)"] --> B["Gabarit<br/>guide l'utilisateur"]
      B --> C["Catégorie ITIL"]
      C --> D["Règle métier<br/>groupe N1, urgence, impact,<br/>priorité, SLA, tâche"]
      D --> E["Calendrier<br/>calcule l'échéance"]
      E --> F["Niveaux d'escalade<br/>avant l'échéance"]
      F --> G["Technicien<br/>gabarits de suivi,<br/>tâche, solution"]
    ```

    | Terme | Définition |
    |---|---|
    | Gabarit de ticket | formulaire préparé : champs **obligatoires**, **prédéfinis**, **masqués** ; lié à une catégorie ITIL |
    | Catégorie ITIL | classement des tickets ; porte le **groupe responsable**, les **gabarits**, la **visibilité** et le lien vers la base de connaissances |
    | Niveau de services | contrat (Helptech.bzh) qui **regroupe les SLA**, avec un calendrier |
    | SLA / OLA | engagement envers le **client** / engagement **interne** entre équipes |
    | TTO / TTR | Time To Own (**prise en charge**) / Time To Resolve (**résolution**) |
    | Niveau d'escalade | action automatique **avant ou à** l'échéance (- 2 heures, TTR…) |
    | Règle métier | **si** critères (ET / OU) **alors** actions, à la création et / ou à la mise à jour |
    | Priorité | calculée par la **matrice Urgence × Impact** (**Configuration > Générale > Assistance**) |
    | Collecteur | relève une boîte mail et transforme les e-mails en tickets (**Incident** par défaut) |

    **Auto-test**

    | Question | Réponse |
    |---|---|
    | Pourquoi masquer Urgence et Impact ? | l'utilisateur **surestime** son urgence ; c'est le centre de services (les règles) qui évalue |
    | « Catégorie est Logiciels » ou « sous Logiciels » ? | **sous** : inclut toutes les sous-catégories |
    | Comment se lit une ligne d'action ? | **Champ / Action / Valeur** (ex. Impact / Assigner / Haut) |
    | Priorité : Assigner ou Recalculer ? | **Recalculer**, à partir de l'urgence et de l'impact |
    | Pourquoi « Ajouter / Mettre à jour » ? | pour que la règle **rejoue** quand on modifie le ticket |
    | Pourquoi le ticket e-mail n'a subi aucune règle ? | **pas de catégorie**, et il est de type Incident |
    | Comment donner un SLA à un ancien ticket ? | changer puis **remettre** la catégorie (attention aux tâches en double) |
    | Pourquoi le ticket 31 est-il passé en Très basse ? | escalade **Téléphonie_-12heures**, déclenchée dès l'ouverture |
    | Niveau d'escalade sans critères ? | il s'applique à **tous** les tickets qui ont ce SLA |
    | Que faut-il pour que escalades et relances tournent ? | le **cron** de GLPI et les **actions automatiques** actives |

=== "🧠 À retenir"

    | Notion | À retenir |
    |---|---|
    | Gabarit de ticket | champs **obligatoires**, **prédéfinis**, **masqués** ; lié à la **catégorie ITIL** |
    | Gabarits de tâche / suivi / solution | réponses **homogènes** et plus rapides pour les techniciens |
    | Raison d'attente | **relances automatiques**, puis **résolution automatique** |
    | Calendrier | le **TTR** se compte en **heures ouvrées**, hors fermetures |
    | **SLA TTR** | délai de **résolution** ; les **niveaux d'escalade** agissent **avant** l'échéance (« - 2 heures ») |
    | **Règle métier** | à la création / mise à jour : urgence, impact, **priorité recalculée**, SLA, groupe, tâche |
    | Ticket par e-mail | arrive **sans catégorie** → aucune règle tant qu'on ne le catégorise pas |
    | **Cron** | sans lui, **pas d'escalade** ni de relance |
    | Ligne d'action (règle, escalade) | se lit **champ → action → valeur** ; la priorité se **recalcule** |
    | Critère « **sous** » | inclut **toutes les sous-catégories** (« est » ne prend que la catégorie elle-même) |
    | Donner un SLA à un ancien ticket | changer puis **remettre** la catégorie : la règle **rejoue** |
