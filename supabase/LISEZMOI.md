# Comptes du site avec Supabase

Le site est statique (GitHub Pages) : les comptes et la sauvegarde en ligne passent par **Supabase**, un service gratuit qui fournit l'authentification (e-mail + mot de passe) et une base de données.

Ce qui est sauvegardé sur le compte : le **suivi des TP**, les **profils du QCM examen** (historique, compétences, erreurs, meilleurs scores), le **planning de révision**, les pages consultées et la couleur du site.

## Mise en place (une seule fois, ~10 minutes)

1. **Créer le projet**
   - Aller sur <https://supabase.com> → *Start your project* → se connecter avec GitHub.
   - *New project* : un nom (ex. `tssr-cours`), un mot de passe de base de données (à garder, il ne servira pas au site), la région **Europe (Paris ou Frankfurt)**, offre **Free**.

2. **Créer la table**
   - Menu *SQL Editor* → *New query* → coller tout le contenu de [`schema.sql`](schema.sql) → *Run*.
   - Le message *Success. No rows returned* confirme.

3. **Régler l'authentification** (menu *Authentication*)
   - *URL Configuration* :
     - **Site URL** : `https://maqi25.github.io/TSSR-COURS/`
     - **Redirect URLs** : ajouter `https://maqi25.github.io/TSSR-COURS/**` et `http://127.0.0.1:8000/**`
   - *Sign In / Providers* → *Email* : laisser activé. **Confirm email** :
     - activé (conseillé) : un lien de confirmation est envoyé à la création du compte ;
     - désactivé : le compte est utilisable tout de suite.

4. **Brancher le site**
   - *Project Settings* → *API* (ou *Data API* / *API Keys*) : copier la **Project URL** et la clé **anon / public** (ou *publishable*).
   - Les coller dans [`docs/javascripts/compte-config.js`](../docs/javascripts/compte-config.js), puis `git add`, `git commit`, `git push`.
   - ⚠️ Ne jamais copier la clé **service_role** / **secret** : elle donne tous les droits.

5. **Créer son compte** sur le site (bouton 👤 en haut), puis, si le site est seulement pour soi :
   *Authentication* → *Sign In / Providers* → décocher **Allow new users to sign up**. Personne d'autre ne pourra créer de compte.

## Sécurité, en bref

- La clé *anon* est **publique par conception** : elle est visible dans le code du site, et c'est normal.
- Ce qui protège les données, ce sont les **règles RLS** de `schema.sql` : un utilisateur connecté ne peut lire et écrire **que ses propres lignes** ; un visiteur non connecté n'a accès à rien.
- Les mots de passe sont gérés par Supabase (jamais stockés dans la table ni sur le site).
- Sur un ordinateur partagé : se déconnecter en cochant « Effacer mes données de ce navigateur ».

## Désactiver les comptes

Vider les deux valeurs de `compte-config.js` : le bouton 👤 disparaît et le site garde les données dans le navigateur, comme avant.

## Compte administrateur (facultatif)

Pour avoir une page **🛡️ Espace admin** (liste des comptes et de leur progression, en lecture seule) et un compte **impossible à supprimer** :

1. Créer son compte sur le site (bouton 👤), s'il n'existe pas déjà.
2. Supabase → *SQL Editor* → *New query* → coller tout le contenu de [`admin.sql`](admin.sql).
3. **Tout en bas du script**, remplacer `TON-ADRESSE@exemple.fr` par l'adresse de son compte → *Run*.
4. La dernière requête affiche une ligne avec son adresse : c'est bon. Sur le site, le panneau 👤 montre maintenant **🛡️ Espace admin**.

Sécurité :

- l'admin peut seulement **lire** : rien ne peut être modifié ou effacé depuis cette page ;
- les autres comptes ne voient toujours **que leurs propres données**, même s'ils ouvrent l'adresse de la page admin ;
- on ne peut ni s'ajouter ni se retirer des admins depuis le site : seulement dans le *SQL Editor* ;
- tant qu'il est dans la table `admins`, le compte ne peut pas être supprimé, même depuis *Authentication → Users* (Supabase affiche une erreur). Pour le supprimer un jour, le retirer d'abord : `delete from public.admins where user_id = (select id from auth.users where email = '…');`

## Outils réservés aux inscrits

Tout le monde peut **lire** le site. Les **QCM examen, quiz, cartes de révision, suivi des TP, planning et tableau de bord** demandent d'être connecté : un visiteur voit à la place un encart « 🔒 réservé aux inscrits » avec un bouton qui ouvre la création de compte (`docs/javascripts/acces.js`).

Pour que d'autres personnes puissent s'inscrire, dans Supabase → *Authentication* → *Sign In / Providers* :

- **Allow new users to sign up** : **coché** (sinon personne ne peut créer de compte) ;
- **Confirm email** : **coché** (conseillé, évite les faux comptes).

Les nouveaux comptes apparaissent dans la page **🛡️ Espace admin**.

À savoir : le site et le dépôt GitHub étant publics, ce verrou est une **porte d'entrée**, pas un coffre-fort. Une personne qui lit le code source peut retrouver les questions. Ce qui est vraiment protégé, ce sont les **données de chacun** (résultats, progression), grâce aux règles RLS.
