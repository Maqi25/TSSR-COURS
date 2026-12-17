---
tags:
  - linux
---

# TP - Informations sur le système

*Rattaché au cours [Cours 4 - Administration d'une distribution GNU/Linux, Module 12 : Maintenance d'un système en production](../../cours/cours-04-administration-d-une-distribution-gnu-linux/module-12-maintenance-d-un-systeme-en-production/index.md).*

*TP M12TP03 · durée estimée : 20 à 45 minutes · sur le serveur Debian sans interface graphique · partie II en SSH avec PuTTY, sous ton compte utilisateur (pas root).*

=== "📋 Ce qui est demandé"

    **I. Relever des informations**

    | # | Consigne | Question à laquelle répondre |
    |---|---|---|
    | 1 | Infos sur la **mémoire** | RAM **utilisée** ? SWAP **utilisé** ? RAM **réellement libre** ? |
    | 2 | Infos détaillées **processeur** et **mémoire** | Quel **processeur** est détecté ? |
    | 3 | Processus des **démons** (nom finissant par **d**) | **Combien** y en a-t-il ? |

    **II. Agir sur les processus** (en SSH, compte utilisateur)

    | # | Consigne |
    |---|---|
    | 4 | Lister en détail **tous tes processus** |
    | 5 | Enregistrer dans un **fichier** les processus des **connexions PuTTY** (SSH) |
    | 6 | Ouvrir une **2e session PuTTY** et repérer le **PID** de son shell |
    | 7 | Depuis la 1re session, **tenter** d'arrêter ce shell avec le **signal par défaut** |
    | 8 | Depuis la 1re session, l'arrêter **définitivement** avec le **signal adapté** |

=== "⌨️ Les commandes"

    ```bash
    # 1. Mémoire
    free -h                                   # -h : unités lisibles (Mi, Gi)

    # 2. Processeur et mémoire en détail
    lscpu                                     # ligne « Nom de modèle »
    lscpu | grep -i "nom de modèle"           # (en anglais : "Model name")
    lsmem -a                                  # blocs de mémoire
    cat /proc/cpuinfo ; cat /proc/meminfo     # les infos brutes du noyau

    # 3. Les démons
    ps -eo comm= | grep 'd$'                  # noms qui finissent par d
    ps -eo comm= | grep -c 'd$'               # leur nombre
    ps -eo pid,user,comm | awk '$3 ~ /d$/'    # avec PID et utilisateur

    # --- Partie II : en SSH, sous ton compte ---

    # 4. Mes processus, en détail
    ps -fu $USER                              # ou : ps ux
    ps faux                                   # tous les processus en arborescence
    pstree -p                                 # arbre compact avec les PID (apt install psmisc)

    # 5. Les connexions SSH dans un fichier
    ps -ef | grep sshd | grep -v grep > liste-putty.txt
    # ou : pgrep -a sshd > liste-putty.txt

    # 6. Dans la 2e session : PID de son shell
    echo $$                                   # ou : ps
    tty                                       # ex. /dev/pts/1

    # 7. Depuis la 1re session : signal par défaut
    ps -fu $USER | grep pts/1                 # vérifier le PID avant de tuer
    kill 954                                  # SIGTERM (15) : le shell reste ouvert

    # 8. Arrêt définitif
    kill -HUP 954                             # SIGHUP (1) : « raccrocher », la session se ferme
    # en dernier recours : kill -KILL 954     # SIGKILL (9) : impossible à ignorer
    ps -p 954 || echo "terminé"               # vérifier

    # Autre méthode (corrigé Debian 12 du formateur) : viser la connexion SSH, pas le shell
    ps -ef | grep sshd | grep -v grep         # repérer « sshd: <login>@pts/1 »
    kill 1710                                 # SIGTERM suffit : sshd l'accepte, la session se ferme
    # si elle résiste : kill -9 1710
    ```

=== "✅ Corrigé expliqué"

    **1. Lire `free`**

    ```text
                   total   utilisé   libre   partagé   tamp/cache   disponible
    Mem:           1951       117    1729         0          104         1708
    Partition d'échange:  975   0     975
    ```

    | Question | Réponse | Colonne |
    |---|---|---|
    | RAM utilisée | **117 Mo** | `utilisé` |
    | SWAP utilisé | **0 Mo** (sur 975 Mo) | `utilisé` de la ligne *Partition d'échange* |
    | RAM réellement libre | **1708 Mo** | **`disponible`** |

    La colonne **`libre`** est trompeuse : Linux se sert de la RAM inutilisée comme **cache disque** (`tamp/cache`), qu'il rend dès qu'un programme en a besoin. La mémoire réellement utilisable est la colonne **`disponible`** (*available*), qui en tient compte.

    !!! warning "Erreur dans le corrigé officiel"
        Le corrigé dit que « 975 Mo de swap sont utilisés » : 975 Mo est la **taille totale** du swap, **0** est utilisé. Une machine qui utilise beaucoup de swap manque de RAM.

    **2. Processeur et mémoire**

    - **`lscpu`** résume le processeur : architecture (`x86_64`), nombre de cœurs et de threads, et la ligne **Nom de modèle**, par exemple `Intel(R) Core(TM) i5-6600 CPU @ 3.30GHz`.
    - **`lsmem -a`** montre la mémoire découpée en **blocs** (ici 16 blocs de 128 Mo = 2 Go).
    - Ces outils lisent **`/proc/cpuinfo`** et **`/proc/meminfo`** : des fichiers virtuels tenus à jour par le noyau.

    **3. Compter les démons**

    Un **démon** est un programme qui tourne en arrière-plan, sans terminal : `sshd`, `rsyslogd`, `systemd-journald`… Par convention, leur nom finit souvent par **d** (*daemon*).

    | Partie | Rôle |
    |---|---|
    | **`ps -eo comm=`** | **tous** les processus (`-e`), seulement la colonne **nom** (`-o comm`), sans en-tête (`=`) |
    | **`grep 'd$'`** | garde les noms dont la **fin de ligne** (`$`) est précédée d'un **d** |
    | **`grep -c`** | **compte** les lignes au lieu de les afficher (comme `\| wc -l`) |

    Le corrigé officiel part de `ps -ef | grep -e 'd ' -e 'd$'` : ce filtre cherche un « d » **n'importe où** dans la ligne (dans les arguments aussi) et attrape la commande **`grep` elle-même**, d'où le `grep -v grep`. Filtrer **uniquement la colonne du nom** évite ces faux positifs. Le compte inclut aussi des processus du noyau comme `kthreadd` : c'est normal. Attention, `comm` coupe les noms à **15 caractères** : `systemd-journald` devient `systemd-journal` et échappe au filtre.

    **4. Mes processus**

    **`ps -fu $USER`** : **`-u`** filtre sur un utilisateur, **`-f`** donne le format complet (UID, PID, **PPID** = processus parent, heure, terminal, commande). Pour une connexion SSH, on voit la chaîne : `sshd: camille@pts/0` → `-bash` → `ps`.

    **`ps faux`** et **`pstree -p`** montrent les processus en **arbre** : chacun sous son **parent** (PPID). Tout en haut, **PID 1 = systemd**, le premier processus lancé au démarrage. `pstree` est dans le paquet **psmisc** ; ne pas confondre avec `tree`, qui affiche l'arborescence des **fichiers**.

    **5. Les connexions PuTTY**

    Chaque connexion SSH crée des processus **`sshd`** (un par connexion, plus le service qui écoute). `ps -ef | grep sshd` les liste ; **`grep -v grep`** retire la ligne du `grep` lui-même ; **`>`** écrit le tout dans un fichier. **`pgrep -a sshd`** fait la même chose en une commande, sans faux positif.

    La hiérarchie d'une connexion, vue dans `ps faux` :

    ```text
    systemd (PID 1)
    └─ sshd [listener]          le démon qui écoute sur le port 22 (root)
       └─ sshd: allen [priv]    vérifie l'authentification (root)
          └─ sshd: allen@pts/0  la session de l'utilisateur (allen)
             └─ -bash           son shell
                └─ ps faux
    ```

    **6. Le PID du shell de la 2e session**

    **`echo $$`** affiche le PID du shell courant. **`ps`** sans option affiche les processus du terminal courant : la ligne `bash` donne le PID. **`tty`** affiche le terminal (`/dev/pts/1`), utile pour retrouver la bonne session depuis la 1re.

    **7 et 8. Les signaux**

    | Signal | N° | Commande | Effet |
    |---|---|---|---|
    | **SIGTERM** | 15 | `kill PID` (**par défaut**) | demande **poliment** de s'arrêter ; le programme peut l'**ignorer** |
    | **SIGHUP** | 1 | `kill -HUP PID` ou `kill -1` | « **raccrocher** » : un **shell** se termine proprement ; un **démon** (sshd, rsyslogd…) **relit sa configuration** sans s'arrêter |
    | **SIGKILL** | 9 | `kill -KILL PID` ou `kill -9` | arrêt **immédiat** par le noyau, **impossible** à ignorer, aucun nettoyage |

    - **Étape 7** : un **bash interactif ignore SIGTERM**. `kill 954` ne fait donc rien, la 2e session reste ouverte.
    - **Étape 8** : **SIGHUP** est le signal **adapté** : c'est celui qu'envoie le système quand une connexion se coupe, le shell se ferme proprement (sauvegarde de l'historique, arrêt de ses processus enfants). **SIGKILL** marche aussi, mais **en dernier recours**, car il ne laisse aucune chance au programme de faire le ménage.
    - **Autre méthode, celle du corrigé Debian 12 du formateur** : au lieu du shell, on vise le processus **`sshd: allen@pts/1`** de la 2e connexion. Lui **accepte SIGTERM** : `kill PID` coupe la connexion, et le shell, privé de son terminal, reçoit SIGHUP et se ferme. On vérifie avec `ps -ef | grep sshd | grep -v grep` : il ne reste que le *listener* et la 1re session.
    - Un utilisateur ne peut envoyer de signal **qu'à ses propres processus**. root peut viser n'importe lequel, d'où l'importance de **vérifier le PID** avant (`ps -p PID -o pid,tty,cmd`).
    - Viser par **nom** plutôt que par PID : **`pkill nom`** ou **`killall nom`** (tous les processus de ce nom, à manier avec prudence).

    !!! tip "À savoir expliquer à l'oral"
        1. **PID / PPID** : identifiant du processus / de son parent ; **PID 1 = systemd**.
        2. **Démon** : processus d'arrière-plan sans terminal, nom finissant souvent par **d** (sshd, rsyslogd, udevd).
        3. **SIGTERM vs SIGKILL** : demander poliment (le programme range ses affaires) vs forcer (arrêt brutal par le noyau).
        4. **`>` vs `>>`** : écraser vs ajouter à la fin.
        5. **RAM disponible ≠ RAM libre** : le cache disque est rendu dès qu'un programme en a besoin.

=== "🔧 Pannes à réparer"

    !!! abstract "S'entraîner au dépannage, comme devant le jury"
        À l'examen, le jury peut provoquer un **incident** sur ta VM : il note ta **méthode** autant que la réparation.

        1. Fais un **snapshot** de la VM avant de commencer.
        2. Ouvre « 💥 Provoquer la panne », tape les commandes (ou demande à quelqu'un de le faire), puis referme le bloc.
        3. Lance un **chrono de 10 minutes** et répare **sans ouvrir la solution**.
        4. Parle **à voix haute** : ① le symptôme · ② ce que je vérifie · ③ la cause · ④ la correction · ⑤ la preuve que c'est réparé.
        5. Entre deux pannes, **restaure le snapshot**.

    ---

    **Panne 1 · « Le serveur est très lent »** ⏱ 10 min

    ??? danger "💥 Provoquer la panne"
        ```bash
        setsid yes > /dev/null 2>&1 &
        setsid yes > /dev/null 2>&1 &
        ```

    ??? success "🛠️ Diagnostic et réparation"
        ```bash
        uptime                                    # ① la charge (load average) grimpe
        nproc                                     #    à comparer au nombre de cœurs
        top                                       # ② P = trier par %CPU : deux « yes » à ~100 %, q pour quitter
        ps aux --sort=-%cpu | head -n 5           #    la même chose, sans top
        kill PID1 PID2                            # ④ SIGTERM suffit (ou : pkill yes)
        uptime                                    # ⑤ la charge redescend (moyenne sur 1 min)
        ```
        **③ La cause** : deux processus prennent tout le processeur. À l'oral : en production, on regarde **à qui** il appartient (colonne USER) et **ce que c'est** avant de l'arrêter. On ne tue pas un service à l'aveugle.

    **Panne 2 · « Un processus refuse de s'arrêter »** ⏱ 10 min

    ??? danger "💥 Provoquer la panne"
        ```bash
        setsid bash -c 'trap "" TERM; while true; do sleep 1; done' > /dev/null 2>&1 &
        ```

    ??? success "🛠️ Diagnostic et réparation"
        ```bash
        pgrep -af "while true"                    #    trouver son PID
        kill PID                                  # ① SIGTERM…
        ps -p PID                                 # ② … il tourne toujours : il ignore SIGTERM
        kill -9 PID                               # ④ SIGKILL ne peut pas être ignoré
        ps -p PID || echo "terminé"               # ⑤
        ```
        **③ La cause** : le programme **ignore SIGTERM** (comme le bash interactif des étapes 7 et 8 du TP). L'ordre à suivre : **`kill`** (15), puis **`kill -9`** (9) seulement si ça ne suffit pas.

    **Panne 3 · « Un fichier grossit de plusieurs Mo par minute »** ⏱ 15 min

    ??? danger "💥 Provoquer la panne"
        ```bash
        setsid bash -c 'exec >> /var/tmp/bavard.log; while true; do ps aux; sleep 0.5; done' > /dev/null 2>&1 &
        ```

    ??? success "🛠️ Diagnostic et réparation"
        ```bash
        find / -xdev -type f -mmin -1 -size +1M 2>/dev/null   # ① les gros fichiers modifiés dans la dernière minute
        ls -lh /var/tmp/bavard.log                #    relancer : la taille augmente
        lsof /var/tmp/bavard.log                  # ② qui l'a ouvert → un bash, avec son PID (apt install lsof si absent)
        fuser -v /var/tmp/bavard.log              #    autre méthode (paquet psmisc)
        kill PID                                  # ④ arrêter le processus D'ABORD
        rm /var/tmp/bavard.log                    #    puis supprimer le fichier
        df -h /var                                # ⑤ la place est revenue
        ```
        **③ La cause** : un processus écrit sans arrêt dans un fichier. Si on supprime le fichier **avant** d'arrêter le processus, la place **n'est pas libérée** : il écrit toujours dans le fichier supprimé (visible avec `lsof +L1`).

    !!! tip "Le réflexe performances"
        **`uptime`** (charge) · **`top`** (CPU et mémoire en direct) · **`free -h`** (colonne disponible) · **`df -h`** (disques) · **`ps aux --sort=-%cpu`** ou **`--sort=-%mem`** · **`lsof`** (qui utilise ce fichier ?).
