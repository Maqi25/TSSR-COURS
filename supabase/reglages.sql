-- ============================================================================
-- Réglages communs à tout le site TSSR (à exécuter APRÈS schema.sql et admin.sql)
-- Supabase → SQL Editor → New query → coller tout ce fichier → Run.
--
-- Aujourd'hui : l'HABILLAGE du site (Néon rétro, Noël, Nouvel an 2027…),
-- choisi par l'administrateur avec le bouton « Personnaliser » de l'en-tête
-- (docs/javascripts/habillage.js) et appliqué à tous les visiteurs.
--
-- Sécurité :
--   - tout le monde (même sans compte) peut LIRE ces réglages : il faut bien
--     que chaque visiteur sache quel habillage afficher ;
--   - seul l'administrateur (table public.admins) peut les AJOUTER ou les
--     MODIFIER ; personne ne peut les supprimer depuis le site.
--
-- On peut relancer ce fichier sans risque : il ne crée rien en double.
-- ============================================================================

create table if not exists public.site_reglages (
  cle    text        primary key check (cle like 'tssr-%' and length(cle) <= 64),
  valeur text        check (valeur is null or length(valeur) <= 2000),
  maj    timestamptz not null default now()
);

alter table public.site_reglages enable row level security;

drop policy if exists "tout le monde lit les reglages" on public.site_reglages;
drop policy if exists "admin ajoute les reglages"      on public.site_reglages;
drop policy if exists "admin modifie les reglages"     on public.site_reglages;

create policy "tout le monde lit les reglages" on public.site_reglages
  for select to anon, authenticated using (true);

create policy "admin ajoute les reglages" on public.site_reglages
  for insert to authenticated with check ((select public.est_admin()));

create policy "admin modifie les reglages" on public.site_reglages
  for update to authenticated
  using ((select public.est_admin())) with check ((select public.est_admin()));

revoke all on public.site_reglages from anon, authenticated;
grant select on public.site_reglages to anon, authenticated;
grant insert, update on public.site_reglages to authenticated;

-- Habillage de départ : Néon rétro (ne change rien s'il est déjà réglé)
insert into public.site_reglages (cle, valeur)
values ('tssr-habillage', 'retro')
on conflict (cle) do nothing;

-- Vérification : doit afficher la ligne tssr-habillage
select * from public.site_reglages;
