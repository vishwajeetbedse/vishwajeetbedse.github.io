-- Schema & least-privilege RLS template for public.portfolio_site
-- Replace <OWNER_USER_UUID> with your user's UUID from Authentication -> Users.

create table if not exists public.portfolio_site (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Least-privilege Data API grants (anon gets SELECT only; no TRUNCATE/TRIGGER/REFERENCES)
revoke all on table public.portfolio_site from anon, authenticated;
grant select on table public.portfolio_site to anon, authenticated;
grant insert, update, delete on table public.portfolio_site to authenticated;

alter table public.portfolio_site enable row level security;

-- Everyone visiting the site can read the portfolio data
drop policy if exists "public read" on public.portfolio_site;
create policy "public read"
  on public.portfolio_site
  for select
  to anon, authenticated
  using (true);

-- ONLY the owner account UUID can insert/update/delete
drop policy if exists "owner insert" on public.portfolio_site;
create policy "owner insert"
  on public.portfolio_site
  for insert
  to authenticated
  with check ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid);

drop policy if exists "owner update" on public.portfolio_site;
create policy "owner update"
  on public.portfolio_site
  for update
  to authenticated
  using ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid)
  with check ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid);

drop policy if exists "owner delete" on public.portfolio_site;
create policy "owner delete"
  on public.portfolio_site
  for delete
  to authenticated
  using ((select auth.uid()) = '<OWNER_USER_UUID>'::uuid);
