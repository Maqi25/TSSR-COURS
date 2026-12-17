---
tags:
  - linux
  - journaux
---

# TP - Gestion de la journalisation

*Rattaché au cours [Cours 4 - Administration d'une distribution GNU/Linux, Module 12 : Maintenance d'un système en production](../../cours/cours-04-administration-d-une-distribution-gnu-linux/module-12-maintenance-d-un-systeme-en-production/index.md).*

*TP M12TP01 · durée estimée : 30 à 45 minutes · sur le serveur Debian sans interface graphique, en root.*

=== "📋 Ce qui est demandé"

    | # | Partie | Consigne | Résultat attendu |
    |---|---|---|---|
    | 1 | Rechercher | Trouver les **ouvertures de session** dans les journaux | les copier dans **`/adm/sessions.txt`** |
    | 2 | Rechercher | Trouver les infos du disque **sda** | **nombre de secteurs** et **taille** du disque |
    | 3 | rsyslog | **Activer** la journalisation du service **cron** | les messages de cron sont enregistrés |
    | 4 | rsyslog | Envoyer les messages de cron dans **`/adm/logs/cron.log`** | le fichier se remplit |
    | 5 | rsyslog | Envoyer **tous les avertissements** dans **`/adm/logs/warnings.log`** | le fichier se remplit |
    | 6 | Tester | Créer des messages d'avertissement avec **`logger`** et vérifier les étapes 3 à 5 | chaque message arrive dans le bon fichier |

=== "⌨️ Les commandes"

    ```bash
    # 1. Ouvertures de session → /adm/sessions.txt
    # Debian 12 : pas de /var/log/auth.log par défaut, tout est dans journald
    mkdir -p /adm
    journalctl | grep "session opened" | grep -v CRON > /adm/sessions.txt
    head -n 3 /adm/sessions.txt
    # (avec rsyslog installé : grep "session opened" /var/log/auth.log | grep -v CRON)

    # 2. Le disque sda
    journalctl --dmesg | grep sda                 # messages du noyau seulement
    # → [sda] 20971520 512-byte logical blocks: (10.7 GB/10.0 GiB)

    # 3 à 5. Installer puis configurer rsyslog (absent de Debian 12)
    apt install rsyslog
    mkdir -p /adm/logs
    nano /etc/rsyslog.conf                        # voir les lignes ci-dessous
    rsyslogd -N1                                  # vérifie la syntaxe
    systemctl restart rsyslog

    # 6. Tester
    logger -p user.warning "TEST avertissement"   # → warnings.log
    logger -p cron.warning "TEST cron avertissement"   # → cron.log ET warnings.log
    logger -p cron.info "TEST cron info"          # → cron.log seulement
    cat /adm/logs/warnings.log
    cat /adm/logs/cron.log
    ```

    **Lignes à avoir dans `/etc/rsyslog.conf`**, partie `RULES` :

    ```text
    # 3-4. cron : ligne décommentée, chemin remplacé
    cron.*          /adm/logs/cron.log

    # 5. tous les messages de priorité warning exactement, toutes origines
    *.=warning      /adm/logs/warnings.log
    ```

=== "✅ Corrigé expliqué"

    **1. Les ouvertures de session**

    Sur **Debian 12**, les messages sont dans **journald**, lu avec **`journalctl`** (qui affiche tout le journal, du plus ancien au plus récent). Sur les versions précédentes, ou avec rsyslog installé, on les trouve aussi en texte dans **`/var/log/auth.log`**, le journal des **authentifications** (le corrigé officiel le repère avec `ls -lrt /var/log`, qui trie les fichiers par date).

    | Étape | Rôle |
    |---|---|
    | **`grep "session opened"`** | garde les lignes d'ouverture de session (login, ssh, su…) |
    | **`grep -v CRON`** | **`-v`** inverse le filtre : retire les sessions ouvertes **automatiquement** par cron toutes les heures |
    | **`> /adm/sessions.txt`** | redirige le résultat dans le fichier (**`>>`** ajouterait à la fin au lieu de remplacer) |

    !!! info "Debian 12 : journald seul par défaut"
        Depuis Debian 12, **rsyslog n'est plus installé** : `/var/log/auth.log`, `/var/log/syslog` et les autres fichiers texte n'existent pas. Le journal de **systemd-journald** est conservé dans **`/var/log/journal/`** (format binaire, lu avec `journalctl`).
        Pour la partie II, il faut donc d'abord **`apt install rsyslog`**. rsyslog ne contiendra que les messages **à partir de son installation** : pour l'historique (partie I), on reste sur `journalctl`.
        Filtres utiles : `journalctl -u ssh` (un service), `journalctl -b` (depuis le démarrage), `journalctl -p warning` (avertissements et plus grave), `journalctl --since today`.

    **2. Le disque sda**

    Au démarrage, le noyau décrit chaque disque détecté. **`journalctl --dmesg`** (ou `-k`) ne montre que les messages du **noyau**, puis `grep sda` filtre :
    `[sda] 20971520 512-byte logical blocks: (10.7 GB/10.0 GiB)`
    → **20 971 520 secteurs** de **512 octets**, soit **10,7 Go** (puissances de 10) ou **10,0 Gio** (puissances de 2).
    Équivalent : `dmesg | grep sda`.

    **3 à 5. rsyslog : facility, priorité, destination**

    Chaque ligne de règle se lit **« sélecteur → destination »**. Le sélecteur s'écrit **`facility.priorité`** :

    | Élément | Sens | Exemples |
    |---|---|---|
    | **facility** | **qui** envoie le message | `auth`, `cron`, `kern`, `mail`, `user`, `*` (tous) |
    | **priorité** | **gravité** du message | du plus grave au moins grave : `emerg` · `alert` · `crit` · `err` · `warning` · `notice` · `info` · `debug` |
    | **`.prio`** | cette priorité **et les plus graves** | `*.warning` = warning, err, crit… |
    | **`.=prio`** | **seulement** cette priorité | `*.=warning` = les avertissements uniquement |
    | **`.*`** | toutes les priorités | `cron.*` |
    | **`-`** devant le chemin | écriture différée (plus rapide, risque de perte en cas de crash) | `-/var/log/syslog` |

    - **Activer cron** : dans le `rsyslog.conf` livré par Debian, la ligne `#cron.* /var/log/cron.log` existe mais est **commentée**. On retire le `#` et on remplace le chemin par **`/adm/logs/cron.log`**.
    - **Avertissements** : on ajoute **`*.=warning /adm/logs/warnings.log`**. Avec `*.warning` (sans `=`), le fichier recevrait aussi toutes les erreurs.
    - Le dossier **`/adm/logs`** doit exister, puis on **redémarre rsyslog** pour qu'il relise sa configuration. `rsyslogd -N1` vérifie la syntaxe avant.

    !!! tip "Bonne pratique"
        Plutôt que modifier `/etc/rsyslog.conf`, on peut écrire ses règles dans un fichier à part, par exemple **`/etc/rsyslog.d/tp.conf`** : il est lu automatiquement et ne sera pas écrasé par une mise à jour du paquet.

    **6. Tester avec `logger`**

    **`logger -p facility.priorité "message"`** envoie un message comme le ferait un service.

    | Message envoyé | cron.log | warnings.log | Pourquoi |
    |---|---|---|---|
    | `user.warning` | ❌ | ✅ | facility user, priorité warning |
    | `cron.warning` | ✅ | ✅ | vérifie **les deux** règles d'un coup |
    | `cron.info` | ✅ | ❌ | info n'est pas warning |

    Le corrigé officiel utilise `logger -p kern.warn` : un programme ordinaire **ne peut pas** écrire en facility `kern` (réservée au noyau), le message est classé en `user`. Il arrive quand même dans warnings.log, mais `user.warning` est plus juste. Il nomme aussi le fichier `warning.log` alors que l'énoncé demande **`warnings.log`**.

=== "🔧 Pannes à réparer"

    !!! abstract "S'entraîner au dépannage, comme devant le jury"
        À l'examen, le jury peut provoquer un **incident** sur ta VM : il note ta **méthode** autant que la réparation.

        1. Fais un **snapshot** de la VM avant de commencer.
        2. Ouvre « 💥 Provoquer la panne », tape les commandes (ou demande à quelqu'un de le faire), puis referme le bloc.
        3. Lance un **chrono de 10 minutes** et répare **sans ouvrir la solution**.
        4. Parle **à voix haute** : ① le symptôme · ② ce que je vérifie · ③ la cause · ④ la correction · ⑤ la preuve que c'est réparé.
        5. Entre deux pannes, **restaure le snapshot**.

    *Ces pannes partent de la fin du TP : rsyslog installé, `cron.log` et `warnings.log` qui se remplissent. Si tes règles sont dans `/etc/rsyslog.d/tp.conf`, adapte le chemin.*

    ---

    **Panne 1 · « cron.log ne reçoit plus rien »** ⏱ 10 min

    ??? danger "💥 Provoquer la panne"
        ```bash
        sed -i 's/^cron\.\*/#cron.*/' /etc/rsyslog.conf
        systemctl restart rsyslog
        ```

    ??? success "🛠️ Diagnostic et réparation"
        ```bash
        logger -p cron.info "TEST panne 1"
        tail -n 2 /adm/logs/cron.log              # ① le message n'arrive pas
        systemctl status rsyslog                  # ② le service tourne : ce n'est pas lui
        grep -rn "cron" /etc/rsyslog.conf /etc/rsyslog.d/   #    la règle est commentée
        nano /etc/rsyslog.conf                    # ④ retirer le #
        rsyslogd -N1 && systemctl restart rsyslog
        logger -p cron.info "TEST panne 1 bis"
        tail -n 1 /adm/logs/cron.log              # ⑤ le message est là
        ```
        **③ La cause** : la règle est désactivée. rsyslog n'applique que les lignes **non commentées**, et seulement **après un redémarrage** du service (modifier sans redémarrer est une autre panne classique).

    **Panne 2 · « warnings.log reste vide, pourtant rsyslog tourne »** ⏱ 10 min

    ??? danger "💥 Provoquer la panne"
        ```bash
        sed -i 's/\*\.=warning/*.=warnig/' /etc/rsyslog.conf
        systemctl restart rsyslog
        ```

    ??? success "🛠️ Diagnostic et réparation"
        ```bash
        logger -p user.warning "TEST panne 2"
        tail -n 1 /adm/logs/warnings.log          # ① rien de nouveau
        systemctl status rsyslog                  #    active (running)… et pourtant
        rsyslogd -N1                              # ② erreur sur la ligne « warnig » (priorité inconnue)
        journalctl -u rsyslog -n 20               #    la même erreur, au redémarrage
        nano /etc/rsyslog.conf                    # ④ warnig → warning
        rsyslogd -N1 && systemctl restart rsyslog
        logger -p user.warning "TEST panne 2 bis"
        tail -n 1 /adm/logs/warnings.log          # ⑤ le message est là
        ```
        **③ La cause** : une faute de frappe dans le sélecteur. rsyslog **ignore la ligne mais démarre quand même** : le service a l'air en bonne santé. Le réflexe est **`rsyslogd -N1`**, qui vérifie la syntaxe.

    **Panne 3 · « Plus aucun fichier de /adm/logs ne bouge »** ⏱ 5 min

    ??? danger "💥 Provoquer la panne"
        ```bash
        systemctl disable --now rsyslog
        ```

    ??? success "🛠️ Diagnostic et réparation"
        ```bash
        ls -l /adm/logs                           # ① les heures de modification sont figées
        systemctl status rsyslog                  # ② inactive (dead) ; disabled
        systemctl enable --now rsyslog            # ④ maintenant ET au démarrage
        systemctl is-active rsyslog               # ⑤ active
        systemctl is-enabled rsyslog              #    enabled
        ```
        **③ La cause** : le service est arrêté et désactivé. À l'oral : **enabled** (lancé au démarrage) et **active** (tourne maintenant) sont deux choses différentes. Rien n'est perdu : **journald** a continué d'enregistrer (`journalctl --since "1 hour ago"`).

    !!! tip "Le réflexe journalisation"
        Envoyer un message test avec **`logger`** · **`systemctl status rsyslog`** · **`rsyslogd -N1`** · **`grep -rn`** dans `/etc/rsyslog.conf` et `/etc/rsyslog.d/` · **`journalctl -u <service>`** pour les erreurs du service lui-même.
