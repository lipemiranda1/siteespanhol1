-- Rode UMA vez em Supabase > SQL Editor.
-- Cada pessoa só lê e altera a própria linha (RLS).
create table if not exists public.datos_usuario (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  datos      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint datos_tamano check (pg_column_size(datos) < 2000000)
);

alter table public.datos_usuario enable row level security;
revoke all on public.datos_usuario from anon;
grant select, insert, update, delete on public.datos_usuario to authenticated;

drop policy if exists "dueno_lee"    on public.datos_usuario;
drop policy if exists "dueno_crea"   on public.datos_usuario;
drop policy if exists "dueno_cambia" on public.datos_usuario;
drop policy if exists "dueno_borra"  on public.datos_usuario;

create policy "dueno_lee"    on public.datos_usuario for select to authenticated using ((select auth.uid()) = user_id);
create policy "dueno_crea"   on public.datos_usuario for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "dueno_cambia" on public.datos_usuario for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "dueno_borra"  on public.datos_usuario for delete to authenticated using ((select auth.uid()) = user_id);
