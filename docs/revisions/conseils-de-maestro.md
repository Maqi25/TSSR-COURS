---
title: Les conseils de Maestro
hide:
  - toc
---

<link rel="stylesheet" href="../../stylesheets/maestro.css?v=20261204-1">

# 🧙 Les conseils de Maestro

<div class="tssr-maestro-scene" data-maestro>
  <button type="button" class="tssr-maestro" aria-label="Maestro, le vieux sage : clique pour un autre conseil">
    <span class="m-saut"><span class="m-souffle">
      <img class="m-calque m-antennes" src="../../assets/images/maestro-antennes.webp" alt="" width="420" height="690" draggable="false">
      <img class="m-calque m-corps" src="../../assets/images/maestro-corps.webp" alt="" width="420" height="690" draggable="false">
      <img class="m-calque m-main" src="../../assets/images/maestro-main.webp" alt="" width="420" height="690" draggable="false">
      <span class="m-paupiere is-g"></span><span class="m-paupiere is-d"></span>
    </span></span>
  </button>
  <div class="tssr-maestro-bulle" aria-live="polite">
    <p class="m-theme">👋 Bonjour !</p>
    <p class="m-texte">Je suis Maestro. Clique sur moi : je te donne un conseil pour réussir ton examen TSSR.</p>
    <button type="button" class="m-suivant">Un autre conseil ➜</button>
  </div>
</div>

<div class="tssr-maestro-conseils" markdown>

### 🔧 Le dépannage devant le jury

- Parle à voix haute : le jury note ta **méthode** autant que la réparation.
- Toujours dans le même ordre : **symptôme → vérifications → cause → correction → preuve** que c'est réparé.
- Avant de toucher à quoi que ce soit : un **snapshot**, ou une copie du fichier de configuration (`cp fichier fichier.bak`).
- Lis le message d'erreur **en entier** : la dernière ligne donne souvent la réponse.
- Un service ne marche pas ? `systemctl status` sous Linux, `Get-Service` sous Windows, puis les **journaux**.
- Un souci réseau ? Remonte les couches : carte, adresse IP, passerelle, DNS (`ping` d'une IP, puis d'un nom).
- Entraîne-toi avec les onglets **🔧 Pannes à réparer** des TP du cours 4 : chrono de 10 minutes, sans la solution.

### 🗣️ L'entretien technique

- Explique comme à un collègue débutant : **une phrase simple**, puis le détail.
- Tu ne sais pas ? Dis **comment tu chercherais** (documentation, `man`, `Get-Help`, journaux) : c'est une vraie réponse de technicien.
- Relie chaque réponse à un **cas concret** vécu en TP ou en stage.
- Entraîne-toi avec un chrono : **1 à 2 minutes** par question, pas plus.

### 📝 Le questionnaire

- Lis la question **deux fois** : les pièges se cachent dans « toujours », « jamais », « sauf ».
- **Élimine** d'abord les réponses fausses, puis choisis parmi celles qui restent.
- Revois tes erreurs **le lendemain** : c'est là que la mémoire s'installe.

### 📁 Le dossier professionnel

- Note chaque TP et chaque intervention de stage **le jour même** : contexte, actions, résultat.
- Rattache chaque exemple à une **compétence** du référentiel : le jury s'en sert pour te questionner.

### 🧠 Réviser efficacement

- Refais un TP **sans le corrigé** avant de le relire : se tromper fait retenir.
- **Peu mais souvent** : 30 minutes par jour valent mieux que 5 heures le dimanche.
- Fais tes fiches toi-même : **écrire**, c'est déjà réviser.
- Dors : la mémoire se consolide **pendant le sommeil**, surtout la veille de l'examen.

</div>

<script src="../../javascripts/maestro.js?v=20261204-2"></script>
