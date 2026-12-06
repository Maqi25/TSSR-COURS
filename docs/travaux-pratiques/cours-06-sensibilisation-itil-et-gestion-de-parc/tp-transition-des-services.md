---
tags:
  - itil
---

# TP - Transition des services

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 4 : La transition des services](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-4-la-transition-des-services/index.md).*

*TP M04-S01 · durée estimée : 1 h · suite du [TP Conception des services](tp-conception-des-services.md).*

=== "📋 Ce qui est demandé"

    **Point de départ :** les 13 étapes du [TP Conception](tp-conception-des-services.md) pour l'accueil d'un commercial itinérant.

    | # | Consigne |
    |---|---|
    | 1 | Pour chaque étape, indiquer **qui** la réalise (quel rôle) |
    | 2 | Estimer la **durée** de chaque tâche |
    | 3 | Repérer les tâches qui dépendent d'un **intervenant extérieur** et leur **délai** |
    | 4 | En déduire le **délai minimum** pour livrer le service |

=== "⌨️ Les commandes"

    La transition, c'est surtout de **l'organisation**. Les « commandes » sont ici les **chemins dans GLPI** que chaque rôle utilisera au TP suivant.

    | Rôle | Ce qu'il fait dans GLPI | Chemin |
    |---|---|---|
    | Technicien parc | vérifier le stock | `Parc > Ordinateurs` → **Statut = En stock** |
    | Technicien parc | changer statut / lieu d'un matériel | ouvrir le matériel → champs **Statut** et **Lieu** → **Sauvegarder** |
    | Technicien parc | relier un écran au PC | fiche de l'ordinateur → onglet **Connexions** |
    | Administrateur AD | suivre le ticket | `Assistance > Tickets` → onglet **Suivi** → **Ajouter un suivi** |
    | Tous | savoir qui doit agir | fiche du ticket → bloc **Acteurs** → **Attribué à** |

    **Les comptes, côté administrateur AD (10 min chacun)**

    ```powershell
    New-ADUser -Name "Deanerys Targaryan" -SamAccountName deanerys.targaryan `
      -Path "OU=Commercial,DC=got,DC=lcl" -Enabled $true `
      -AccountPassword (Read-Host -AsSecureString "Mot de passe")
    Get-ADUser deanerys.targaryan -Properties Department,Title   # vérifier
    ```

=== "✅ Corrigé expliqué"

    **Étape 1 — Identifier les 3 rôles**

    | Rôle | Son périmètre |
    |---|---|
    | 🔧 **Technicien Parc** | tout ce qui est **physique** : stock, étiquettes, mobilier, prises, switch, préparation, livraison |
    | 🔑 **Administrateur AD** | tout ce qui est **compte** : AD, Microsoft 365, GLPI, badge, numéro de téléphone |
    | 🏗️ **Entreprise externe** | les **travaux** : nouvelles prises électriques ou réseau |

    **Étape 2 — Les durées, tâche par tâche**

    **Technicien Parc**

    | Tâche | Durée |
    |---|---|
    | Vérification du stock | 15 min |
    | Bon de commande (si manquant) | 10 min |
    | Sortie du stock | 15 min |
    | Vérification de l'identification | 15 min |
    | Étiquettes + mise à jour du CMS | **5 min par matériel** |
    | Bureau : présent dans le service ? / disponible en stock ? | 10 min / 15 min |
    | Installation du bureau / du fauteuil | 30 min / 30 min |
    | Vérification des prises électriques | 15 min |
    | Vérification des prises réseau | 40 min |
    | Ports du switch : vérification / paramétrage | 10 min / 20 min |
    | Configuration du matériel (préparation et tests) | **3 h** |
    | Livraison et configuration sur site | **2 h** |

    **Administrateur AD**

    | Tâche | Durée |
    |---|---|
    | Compte AD | 10 min |
    | Compte Microsoft 365 | 10 min |
    | Compte GLPI | 10 min |
    | Badge | 10 min |
    | Numéro de téléphone | 10 min |

    **Entreprise externe**

    | Tâche | Délai |
    |---|---|
    | Pose de nouvelles prises électriques ou réseau | **10 jours** |

    **Étape 3 — Ce qui fixe le délai**

    - Le travail des techniciens tient en **environ une journée et demie**.
    - Mais s'il faut de **nouvelles prises**, l'entreprise externe impose **10 jours** : c'est le **chemin critique**.
    - D'où l'intérêt de **vérifier les prises en premier** : si elles manquent, on lance la commande tout de suite, et le reste se fait **en parallèle** pendant ces 10 jours.

    !!! success "Ce qu'il faut retenir de ce corrigé"
        La **transition** répond à **« qui fait quoi et en combien de temps ? »**. Elle prépare la mise en production : rôles, durées, délais, et la tâche la plus longue qui fixe la date de livraison.

=== "🧠 À retenir"

    **La phase Transition en une phrase :** préparer le **passage en production** : qui intervient, combien de temps, dans quel délai.

    **Les 3 rôles et leurs chiffres clés**

    | Rôle | À retenir |
    |---|---|
    | 🔧 Technicien Parc | **3 h** de préparation + **2 h** de livraison ; 5 min d'étiquette **par matériel** |
    | 🔑 Administrateur AD | **10 min par compte** (AD, M365, GLPI, badge, téléphone) |
    | 🏗️ Entreprise externe | **10 jours** pour de nouvelles prises → **chemin critique** |

    **La règle à appliquer à l'examen**

    1. Lister les tâches.
    2. Mettre **un responsable** sur chacune.
    3. Mettre **une durée** sur chacune.
    4. Repérer la tâche **la plus longue** qui bloque les autres : c'est elle qui fixe la date.
    5. Lancer en premier ce qui dépend d'un **intervenant extérieur**.

    **Les chemins GLPI à connaître**

    | Je veux… | Chemin |
    |---|---|
    | voir le stock | `Parc > Ordinateurs` → filtre **Statut** |
    | savoir qui doit agir sur un ticket | ticket → **Acteurs** → **Attribué à** |
    | laisser une trace | ticket → **Ajouter un suivi** |

    !!! tip "Mot-clé ITIL"
        **Transition** = *construire, tester et mettre en production* un service conçu. On y trouve la **gestion des changements**, des **mises en production** et des **configurations** (CMS).
