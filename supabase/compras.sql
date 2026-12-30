-- Rode em Supabase > SQL Editor, depois de app/schema.sql. Pode rodar de novo quando houver módulo novo.
-- Guarda quem comprou o quê. O navegador nunca lê esta tabela: só pergunta "o que EU tenho?".
create table if not exists public.compras (
  transaccion text primary key,
  email       text not null check (email = lower(email)),
  modulo      text not null check (modulo in ('granero','oracion','paz','biblia')),
  activa      boolean not null,
  evento      text not null,
  evento_en   timestamptz not null,
  creada_en   timestamptz not null default now()
);
-- tabela já criada antes: aceita o módulo novo
alter table public.compras drop constraint if exists compras_modulo_check;
alter table public.compras add constraint compras_modulo_check check (modulo in ('granero','oracion','paz','biblia'));
create index if not exists compras_email on public.compras (email);

alter table public.compras enable row level security;
revoke all on public.compras from anon, authenticated;

-- Chamada só pela função "hotmart". Um aviso antigo que chega atrasado não desfaz um mais novo.
create or replace function public.registrar_compra(
  p_transaccion text, p_email text, p_modulo text, p_activa boolean, p_evento text, p_evento_en timestamptz
) returns void language sql security definer set search_path = '' as $$
  insert into public.compras as c (transaccion, email, modulo, activa, evento, evento_en)
  values (p_transaccion, lower(trim(p_email)), p_modulo, p_activa, p_evento, p_evento_en)
  on conflict (transaccion) do update
    set activa = excluded.activa, evento = excluded.evento, evento_en = excluded.evento_en
    where c.evento_en <= excluded.evento_en;
$$;
revoke all on function public.registrar_compra(text,text,text,boolean,text,timestamptz) from public, anon, authenticated;
grant execute on function public.registrar_compra(text,text,text,boolean,text,timestamptz) to service_role;

-- Módulos liberados para quem está com a sessão aberta (só com e-mail confirmado).
create or replace function public.mis_accesos()
returns text[] language sql stable security definer set search_path = '' as $$
  select coalesce(array_agg(distinct c.modulo), '{}')
  from auth.users u join public.compras c on c.email = lower(u.email)
  where u.id = auth.uid() and u.email_confirmed_at is not null and c.activa;
$$;
revoke all on function public.mis_accesos() from public, anon;
grant execute on function public.mis_accesos() to authenticated;
