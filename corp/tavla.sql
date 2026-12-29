-- =====================================================================
--  SÄLJTAVLAN OCH STATISTIKEN (Corporate Accounts)
--
--  Klistra in allt det här i Supabase: SQL Editor → New query → Run.
--  Det går bra att köra filen igen. De andra spelens tabeller ändras inte.
--
--  Säljtavlan: namn, sålt på riktigt och hur det går. En rad per spelare.
--  Den är gemensam: alla som öppnar spelet ser den.
--  Vill du ta bort ett namn: Table Editor → corp_tavla → kryssa i "dold".
--  Varje namn kan bara finnas en gång. Den som var först har det, även när
--  raden är dold. Ta bort hela raden om namnet ska bli ledigt igen.
--
--  Statistiken: hur många som började, kom till varje dag och fick varje slut.
--  Bara antal per datum. Inga namn, inga id och inget som går att följa.
--  Så läser du den: select * from corp_oversikt;
-- =====================================================================

create table if not exists public.corp_tavla (
  spelare text primary key check (spelare ~ '^[a-z0-9]{16,32}$'), -- hemligt id, skickas aldrig ut
  namn text not null check (char_length(namn) between 1 and 12),
  salt numeric(6,2) not null check (salt between 0 and 500), -- miljoner
  dag smallint not null check (dag between 1 and 30),
  slut text check (slut is null or slut ~ '^[a-z-]{2,12}$'),
  dold boolean not null default false,
  skapad timestamptz not null default now(),
  andrad timestamptz not null default now()
);
create index if not exists corp_tavla_plats on public.corp_tavla (salt desc, andrad) where not dold;
create table if not exists public.corp_statistik (
  datum date not null default current_date,
  handelse text not null,
  antal integer not null default 0,
  primary key (datum, handelse)
);
-- Spärr mot skräp: en kontrollsumma av internetanslutningen, som tas bort efter ett dygn
create table if not exists public.corp_anrop (
  nyckel text not null,
  tid timestamptz not null default now()
);
create index if not exists corp_anrop_nyckel_tid on public.corp_anrop (nyckel, tid);
create index if not exists corp_anrop_tid on public.corp_anrop (tid);
alter table public.corp_tavla enable row level security;
alter table public.corp_statistik enable row level security;
alter table public.corp_anrop enable row level security;
revoke all on table public.corp_tavla, public.corp_statistik, public.corp_anrop from anon, authenticated;

-- Räknar ett anrop, och svarar nej om det har kommit för många den senaste timmen
create or replace function public.corp_ok(p_sort text, p_max integer) returns boolean
language plpgsql set search_path = ''
as $$
declare
  huvuden json := nullif(current_setting('request.headers', true), '')::json;
  v_nyckel text := p_sort || ':' || encode(sha256(convert_to('corp:' || btrim(coalesce(huvuden->>'cf-connecting-ip', huvuden->>'x-real-ip', split_part(huvuden->>'x-forwarded-for', ',', 1), '')), 'UTF8')), 'hex');
begin
  perform pg_advisory_xact_lock(hashtext(v_nyckel));
  delete from public.corp_anrop a where a.tid < now() - interval '1 day';
  if (select count(*) from public.corp_anrop a where a.nyckel = v_nyckel and a.tid > now() - interval '1 hour') >= p_max then return false; end if;
  insert into public.corp_anrop (nyckel) values (v_nyckel);
  return true;
end;
$$;

-- Så jämförs namn: stora och små bokstäver och extra mellanslag spelar ingen roll
create or replace function public.corp_likt(p_namn text) returns text
language sql immutable set search_path = ''
as $$ select lower(btrim(regexp_replace(regexp_replace(p_namn, '[[:cntrl:]]', '', 'g'), '\s+', ' ', 'g'))) $$;
create index if not exists corp_tavla_namn on public.corp_tavla (public.corp_likt(namn));

-- Är namnet ledigt? Frågas innan en ny spelare släpps in.
create or replace function public.corp_ledigt(p_namn text) returns boolean
language sql stable security definer set search_path = ''
as $$ select not exists (select 1 from public.corp_tavla t where public.corp_likt(t.namn) = public.corp_likt(p_namn)) $$;

-- Skriver upp en spelare. Det bästa försöket står kvar. Svarar med platsen: {"plats": 4, "antal": 31}
create or replace function public.corp_skriv(p_spelare text, p_namn text, p_salt numeric, p_dag integer, p_slut text default null) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  r public.corp_tavla;
begin
  -- Den som var först har namnet. Låset gör att två inte kan ta det samtidigt.
  perform pg_advisory_xact_lock(hashtext('corp-namn:' || public.corp_likt(p_namn)));
  if exists (select 1 from public.corp_tavla t where public.corp_likt(t.namn) = public.corp_likt(p_namn) and t.spelare <> p_spelare)
    and not exists (select 1 from public.corp_tavla t where t.spelare = p_spelare and public.corp_likt(t.namn) = public.corp_likt(p_namn)) then return '{"svar": "upptaget"}'; end if;
  if not exists (select 1 from public.corp_tavla t where t.spelare = p_spelare) then
    -- 40 nya i timmen räcker för ett helt kontor på samma nät
    if not public.corp_ok('ny', 40) or (select count(*) from public.corp_tavla) >= 20000 then return '{"svar": "stopp"}'; end if;
  elsif not public.corp_ok('skriv', 600) then return '{"svar": "stopp"}';
  end if;
  insert into public.corp_tavla as t (spelare, namn, salt, dag, slut)
  values (p_spelare, btrim(regexp_replace(p_namn, '[[:cntrl:]]', '', 'g')), round(p_salt, 2), p_dag, p_slut)
  on conflict (spelare) do update set namn = excluded.namn, salt = excluded.salt, dag = excluded.dag, slut = excluded.slut, andrad = now()
    where excluded.salt >= t.salt;
  select * into r from public.corp_tavla t where t.spelare = p_spelare;
  return jsonb_build_object(
    'plats', (select count(*) + 1 from public.corp_tavla t where not t.dold and (t.salt > r.salt or t.salt = r.salt and t.andrad < r.andrad)),
    'antal', (select count(*) from public.corp_tavla t where not t.dold));
end;
$$;

-- Hämtar tavlan: de 50 bästa, den som ligger sist, och spelarna på den egna enheten var de än ligger
create or replace function public.corp_tavlan(p_egna text[] default '{}') returns jsonb
language sql stable security definer set search_path = ''
as $$
  with alla as (
    select t.*, row_number() over (order by t.salt desc, t.andrad) as plats, count(*) over () as antal
    from public.corp_tavla t where not t.dold
  )
  select jsonb_build_object(
    'antal', coalesce(max(a.antal), 0),
    'rader', coalesce(jsonb_agg(jsonb_build_object('plats', a.plats, 'namn', a.namn, 'salt', a.salt, 'dag', a.dag, 'slut', a.slut,
      'tyst', a.slut is null and a.andrad < now() - interval '7 days', 'jag', a.spelare = any (p_egna[1:8])) order by a.plats), '[]'))
  from alla a
  where a.plats <= 50 or a.plats = a.antal or a.spelare = any (p_egna[1:8]);
$$;

-- Statistik: lägger ett till en händelse (start, dag-1 till dag-30, eller slut-något)
create or replace function public.corp_rakna(p_handelse text) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if p_handelse !~ '^(start|dag-([1-9]|[12][0-9]|30)|slut-(vd|vd-luft|ratten|rik|pension|outbytlig|vardagen|varslad|utbrand|nyttjobb|eget|sparken))$' then raise exception 'Okänd händelse'; end if;
  if not public.corp_ok('rakna', 600) then return; end if;
  insert into public.corp_statistik as s (handelse, antal) values (p_handelse, 1)
  on conflict (datum, handelse) do update set antal = s.antal + 1;
end;
$$;

-- Var tröttnar folk? En rad per händelse, i den ordning de kommer i spelet
create or replace view public.corp_oversikt with (security_invoker = true) as
  select s.handelse, sum(s.antal) as totalt,
         coalesce(sum(s.antal) filter (where s.datum > current_date - 7), 0) as senaste_veckan,
         round(100.0 * sum(s.antal) / nullif((select sum(x.antal) from public.corp_statistik x where x.handelse = 'start'), 0)) as procent_av_start
  from public.corp_statistik s group by s.handelse
  order by case when s.handelse = 'start' then 0 when s.handelse like 'dag-%' then substr(s.handelse, 5)::integer else 100 end, sum(s.antal) desc;
revoke all on table public.corp_oversikt from anon, authenticated;

revoke all on function public.corp_ok(text, integer) from public, anon, authenticated;
revoke all on function public.corp_likt(text) from public, anon, authenticated;
revoke all on function public.corp_ledigt(text) from public;
revoke all on function public.corp_skriv(text, text, numeric, integer, text) from public;
revoke all on function public.corp_tavlan(text[]) from public;
revoke all on function public.corp_rakna(text) from public;
grant execute on function public.corp_ledigt(text) to anon, authenticated;
grant execute on function public.corp_skriv(text, text, numeric, integer, text) to anon, authenticated;
grant execute on function public.corp_tavlan(text[]) to anon, authenticated;
grant execute on function public.corp_rakna(text) to anon, authenticated;
