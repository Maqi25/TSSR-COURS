---
tags:
  - itil
---

# TP - Stratégie des services

*Rattaché au cours [Cours 6 - Sensibilisation ITIL et gestion de parc, Module 3 : Les publications centrales - Stratégie et conception des services](../../cours/cours-06-sensibilisation-itil-et-gestion-de-parc/module-3-les-publications-centrales-strategie-et-conception-des-services/index.md).*

*TP M03-S01 · durée estimée : 1 h · travail de réflexion (papier ou traitement de texte), pas de machine à configurer.*

!!! abstract "Le fil rouge des 4 TP ITIL"
    Les 4 TP suivent **le même service**, de bout en bout, comme dans le cycle de vie ITIL :

    | TP | Phase ITIL | La question posée |
    |---|---|---|
    | **1. Stratégie** (cette page) | Stratégie des services | **De quoi** a-t-on besoin ? |
    | 2. [Conception](tp-conception-des-services.md) | Conception des services | **Dans quel ordre** et **comment** ? |
    | 3. [Transition](tp-transition-des-services.md) | Transition des services | **Qui** fait quoi et **en combien de temps** ? |
    | 4. [Exploitation avec GLPI](tp-exploitation-des-services-glpi.md) | Exploitation des services | On le **fait** et on le **trace** dans GLPI |

=== "📋 Ce qui est demandé"

    **Le service à définir :** *l'accueil d'un nouveau commercial itinérant* dans l'entreprise.

    **Le matériel prévu pour lui**

    | Matériel | Modèle |
    |---|---|
    | Ordinateur portable | **Dell XPS 15** |
    | Station d'accueil (dock) | **Dell WD19DCS** |
    | Écran | **22 pouces** |
    | Téléphone fixe | **Cisco IP Phone 7811** (téléphone IP) |
    | Smartphone | **iPhone X** + abonnement |

    **L'environnement de l'entreprise**

    - un domaine **Active Directory** : `got.lcl` ;
    - une messagerie **Office 365** : `westeros.fr` ;
    - un outil de gestion de parc et de tickets : **GLPI** ;
    - des locaux accessibles **par badge**.

    **La consigne**

    | # | Consigne |
    |---|---|
    | 1 | Lister **tout ce qui n'est pas du matériel** mais qui est nécessaire au service |
    | 2 | Lister **tout ce qui permet au matériel de fonctionner** (prises, mobilier, réseau…) |
    | 3 | Pour chaque élément : quoi **vérifier**, que faire **s'il manque**, et **qui** s'en occupe |
    | 4 | Lister les **prérequis à la livraison** (ce qui doit être prêt le jour J) |

=== "⌨️ Les commandes"

    Ce TP est un TP **d'analyse** : on ne tape aucune commande. Mais chaque prérequis se **vérifie** avec un outil que tu connais déjà. Garde ce tableau, il resservira aux TP suivants.

    | Prérequis à vérifier | Où / avec quoi | Commande ou chemin |
    |---|---|---|
    | Le matériel est en stock | **GLPI** | `Parc > Ordinateurs` (et Moniteurs, Téléphones…) → filtre **Statut = En stock** |
    | Le compte AD n'existe pas déjà | PowerShell sur un DC | `Get-ADUser -Filter "Name -like '*Targaryan*'"` |
    | Créer le compte AD | PowerShell sur un DC | `New-ADUser -Name "Deanerys Targaryan" -SamAccountName deanerys.targaryan -Path "OU=Commercial,DC=got,DC=lcl"` |
    | Le compte est dans le bon groupe | PowerShell | `Get-ADPrincipalGroupMembership deanerys.targaryan` |
    | La prise réseau est active | sur le poste | `ipconfig /all` puis `ping <passerelle>` |
    | Le port du switch est bien configuré | sur le switch Cisco | `show interfaces status` · `show vlan brief` |
    | Les GPO s'appliquent | sur le poste | `gpupdate /force` puis `gpresult /r` |

    !!! tip "Le réflexe ITIL"
        Pour **chaque** élément de ta liste, pose-toi toujours les 3 mêmes questions : **est-ce que ça existe ?** → **sinon, qui le commande ?** → **qui l'installe ?**

=== "✅ Corrigé expliqué"

    **Étape 1 — Partir du poste de travail, pas du PC**

    Un commercial ne travaille pas avec « un PC » mais avec **un poste de travail complet** : un bureau, une chaise, du courant, du réseau, des comptes et un accès aux locaux. Le piège du TP est de ne lister que le matériel livré dans le carton.

    **Étape 2 — Le tableau des prérequis**

    | Prérequis | Je vérifie… | S'il manque… | Qui ? |
    |---|---|---|---|
    | **Mobilier** (bureau, fauteuil) | qu'un bureau libre existe dans le service | on le prend **en stock** ou on le **commande** | services généraux |
    | **Prises électriques** | qu'il y en a assez : **dock, écran, recharge du smartphone** | on fait poser de nouvelles prises | services généraux / entreprise externe |
    | **Prises réseau** | qu'une prise RJ45 existe, **identifiée** et **brassée** au switch | on fait tirer un câble | entreprise externe |
    | **Matériel PC** (XPS 15, dock, écran) | qu'il est **en stock** (GLPI) | **bon de commande** | technicien parc |
    | **Téléphone IP** (Cisco 7811) | stock + un **port PoE** libre sur le switch | commande | technicien parc |
    | **Smartphone** (iPhone X + abonnement) | stock + **ligne** disponible chez l'opérateur | commande + ouverture de ligne | technicien parc |
    | **Compte AD** (`got.lcl`) | qu'il n'existe pas déjà | création | administrateur AD |
    | **Compte Office 365** (`westeros.fr`) | une **licence** disponible | création + licence | administrateur AD |
    | **Compte GLPI** | — | création | administrateur AD |
    | **Badge** | — | création, droits d'accès aux bons locaux | administrateur / sécurité |
    | **Numéro de téléphone** | un numéro libre | attribution | administrateur |

    **Étape 3 — La logique « vérifier → commander → installer »**

    Chaque ligne suit le même enchaînement :

    1. **Vérifier** : l'élément existe-t-il déjà (en stock, dans le service) ?
    2. **Commander** si besoin : bon de commande (matériel) ou demande aux **services généraux** (mobilier, électricité).
    3. **Installer** : poser, brancher, créer le compte.

    **Étape 4 — Les prérequis de livraison**

    Le jour où l'on livre le poste à l'utilisateur, **tout** doit être prêt :

    - le mobilier est installé ;
    - les prises électriques et réseau **fonctionnent** ;
    - le matériel est **préparé et testé** (OS, logiciels, mises à jour) ;
    - les comptes **AD, Office 365 et GLPI** sont créés ;
    - le **badge** et le **numéro de téléphone** sont prêts.

    !!! success "Ce qu'il faut retenir de ce corrigé"
        La **stratégie** répond à **« de quoi a-t-on besoin ? »**. On ne parle pas encore d'ordre ni de durée : ça, c'est le travail des TP Conception et Transition.

=== "🧠 À retenir"

    **La phase Stratégie en une phrase :** définir **le service** et **tout ce qu'il faut** pour le rendre (matériel, environnement, comptes, accès).

    **Les 4 familles de prérequis**

    | Famille | Exemples |
    |---|---|
    | 🪑 **Environnement physique** | bureau, fauteuil, prises électriques |
    | 🌐 **Réseau** | prise RJ45 identifiée, port de switch (PoE pour le téléphone IP) |
    | 💻 **Matériel** | portable, dock, écran, téléphone IP, smartphone + abonnement |
    | 🔑 **Comptes et accès** | AD, Office 365, GLPI, badge, numéro de téléphone |

    **La méthode, à appliquer à chaque ligne :** ① vérifier → ② commander → ③ installer.

    **Les commandes à connaître pour vérifier**

    | Je veux… | Commande |
    |---|---|
    | savoir si le compte existe | `Get-ADUser -Filter "Name -like '*nom*'"` |
    | tester la prise réseau | `ipconfig /all` · `ping <passerelle>` |
    | vérifier les GPO | `gpupdate /force` · `gpresult /r` |
    | voir l'état des ports du switch | `show interfaces status` |

    !!! tip "Le piège classique"
        Oublier ce qui **n'est pas dans le carton** : prises, mobilier, comptes, badge. Sans eux, le plus beau PC du monde ne sert à rien.
