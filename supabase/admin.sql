-- ============================================================================
-- Compte ADMINISTRATEUR du site TSSR (à exécuter APRÈS schema.sql)
-- Supabase → SQL Editor → New query → coller tout ce fichier → Run.
--
-- ⚠️ AVANT de cliquer sur Run : remplace TON-ADRESSE@exemple.fr (tout en bas)
--    par l'adresse e-mail de ton compte du site. L'adresse n'est volontairement
--    pas écrite dans ce fichier, car le dépôt GitHub est public.
--
-- Ce que ça donne :
--   1. l'admin peut LIRE la liste des comptes et leurs données de révision
--      (page « Espace admin » du site), sans pouvoir rien modifier ni effacer ;
--   2. le compte admin ne peut pas être supprimé, même depuis le tableau de bord
--      Supabase, tant qu'il est inscrit dans la table admins.
--      Pour le supprimer un jour, il faut d'abord l'en retirer ici, dans le
--      SQL Editor, c'est-à-dire par toi seul :
--        delete from public.admins where user_id = (select id from auth.users where email = '…');
--
-- On peut relancer ce fichier sans risque : il ne crée rien en double.
-- ============================================================================

-- 1. La liste des administrateurs --------------------------------------------
--    « on delete restrict » : impossible de supprimer un compte qui est ici.
create table if not exists public.admins (
  user_id    uuid        primary key references auth.users (id) on delete restrict,
  ajoute_le  timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "voir son statut admin" on public.admins;
create policy "voir son statut admin" on public.admins
  for select to authenticated using ((select auth.uid()) = user_id);

-- Personne ne peut s'ajouter ou se retirer depuis le site : seulement ici.
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

-- 2. « Suis-je admin ? » ------------------------------------------------------
create or replace function public.est_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.est_admin() from public, anon;
grant execute on function public.est_admin() to authenticated;

-- 3. L'admin peut LIRE (seulement lire) les données de tous les comptes -------
drop policy if exists "admin lit toutes les donnees" on public.user_data;
create policy "admin lit toutes les donnees" on public.user_data
  for select to authenticated using ((select public.est_admin()));

-- 4. La liste des comptes (e-mail, dates), réservée à l'admin ----------------
create or replace function public.admin_comptes()
returns table (
  user_id            uuid,
  email              text,
  cree_le            timestamptz,
  derniere_connexion timestamptz,
  confirme           boolean,
  admin              boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.est_admin() then
    raise exception 'Accès réservé à l''administrateur' using errcode = '42501';
  end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at,
           u.email_confirmed_at is not null,
           exists (select 1 from public.admins a where a.user_id = u.id)
    from auth.users u
    order by u.created_at;
end;
$$;

revoke all on function public.admin_comptes() from public, anon;
grant execute on function public.admin_comptes() to authenticated;

-- 5. TON compte devient admin -------------------------------------------------
--    ⚠️ Remplace l'adresse ci-dessous par celle de ton compte du site.
insert into public.admins (user_id)
select id from auth.users where email = 'TON-ADRESSE@exemple.fr'
on conflict (user_id) do nothing;

-- Vérification : doit afficher une ligne avec ton adresse.
-- (Aucune ligne ? l'adresse est mal écrite, ou le compte n'est pas encore créé sur le site.)
select u.email, a.ajoute_le
from public.admins a join auth.users u on u.id = a.user_id;
