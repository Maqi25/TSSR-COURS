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

=== "📋 Ce qui est demandé"

    **Le contexte :** au TP06, beaucoup de champs étaient vides et **aucune priorisation** n'existait : les tickets étaient traités **dans l'ordre d'arrivée**. Tu mets en place gabarits, catégories, calendriers, **SLA** et **règles** pour automatiser la gestion des tickets.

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
