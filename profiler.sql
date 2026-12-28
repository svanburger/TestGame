-- =====================================================================
--  SPELA VIDARE PÅ EN ANNAN ENHET (Ett kärl till)
--
--  Klistra in allt det här i Supabase: SQL Editor → New query → Run.
--  Det skapar två tabeller och tre funktioner. Topplistan ändras inte.
--  Det går bra att köra filen igen.
--
--  En spelare väljer fyra siffror. Med sitt namn och siffrorna kan man
--  hämta sina framsteg på en annan enhet. Det som sparas är förnamnet och
--  hur långt man har kommit i spelet, inget annat.
--
--  Fyra siffror går att gissa, så det finns spärrar:
--    - högst 20 fel i timmen från samma internetanslutning
--    - högst 100 fel per dygn på samma namn
--    - högst 20 nya profiler i timmen från samma anslutning, och 20 000 totalt
--  Tabellerna går inte att läsa utifrån, bara genom funktionerna.
-- =====================================================================

create table if not exists public.profiler (
  spelare text primary key check (spelare ~ '^[a-z0-9]{8,32}$'), -- hemligt id, samma som på topplistan
  namn text not null check (char_length(namn) between 1 and 20),
  nyckel text not null unique, -- kontrollsumma av namnet och siffrorna
  data jsonb not null check (octet_length(data::text) < 30000),
  version integer not null default 1,
  andrad timestamptz not null default now()
);
create table if not exists public.profil_forsok (
  nyckel text not null,
  tid timestamptz not null default now()
);
create index if not exists profil_forsok_nyckel_tid on public.profil_forsok (nyckel, tid);
create index if not exists profil_forsok_tid on public.profil_forsok (tid);
alter table public.profiler enable row level security;
alter table public.profil_forsok enable row level security;
revoke all on table public.profiler from anon, authenticated;
revoke all on table public.profil_forsok from anon, authenticated;

create or replace function public.profil_summa(p_text text) returns text
language sql immutable set search_path = ''
as $$ select pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_text, 'UTF8')), 'hex') $$;

-- Kontrollsumma av internetanslutningen, så att själva adressen inte sparas
create or replace function public.profil_anslutning() returns text
language plpgsql stable set search_path = ''
as $$
declare
  huvuden json := nullif(current_setting('request.headers', true), '')::json;
begin
  return public.profil_summa('anslutning:' || btrim(coalesce(huvuden->>'cf-connecting-ip', huvuden->>'x-real-ip', split_part(huvuden->>'x-forwarded-for', ',', 1), '')));
end;
$$;

-- Har det varit för många fel, från anslutningen eller på namnet?
create or replace function public.profil_stopp(p_namn text) returns boolean
language plpgsql set search_path = ''
as $$
begin
  -- En fråga i taget för varje namn och anslutning, så att många samtidiga gissningar inte smiter förbi
  perform pg_advisory_xact_lock(hashtext(public.profil_anslutning()));
  perform pg_advisory_xact_lock(hashtext('namn:' || lower(btrim(p_namn))));
  delete from public.profil_forsok f where f.tid < now() - interval '1 day';
  return (select count(*) from public.profil_forsok f where f.nyckel = public.profil_anslutning() and f.tid > now() - interval '1 hour') >= 20
      or (select count(*) from public.profil_forsok f where f.nyckel = public.profil_summa('namn:' || lower(btrim(p_namn)))) >= 100;
end;
$$;
create or replace function public.profil_fel(p_namn text) returns void
language sql set search_path = ''
as $$ insert into public.profil_forsok (nyckel) values (public.profil_anslutning()), (public.profil_summa('namn:' || lower(btrim(p_namn)))) $$;

-- Väljer (eller byter) siffror för en spelare.
-- Svarar {"svar": "ok", "version": 1}, eller "upptagen" (någon med samma namn har de siffrorna) eller "stopp".
create or replace function public.valj_profilkod(p_spelare text, p_namn text, p_kod text, p_data jsonb) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_nyckel text := public.profil_summa('profil:' || lower(btrim(p_namn)) || ':' || p_kod);
  v_version integer;
begin
  if p_kod !~ '^[0-9]{4}$' then raise exception 'Koden ska vara fyra siffror.'; end if;
  if public.profil_stopp(p_namn) then return '{"svar": "stopp"}'; end if;
  if exists (select 1 from public.profiler p where p.nyckel = v_nyckel and p.spelare <> p_spelare) then
    perform public.profil_fel(p_namn); -- räknas som en gissning, annars kan man leta koder den här vägen
    return '{"svar": "upptagen"}';
  end if;
  update public.profiler p set namn = btrim(p_namn), nyckel = v_nyckel where p.spelare = p_spelare returning p.version into v_version;
  if v_version is null then
    if (select count(*) from public.profil_forsok f where f.nyckel = 'ny:' || public.profil_anslutning() and f.tid > now() - interval '1 hour') >= 20
      or (select count(*) from public.profiler) >= 20000 then return '{"svar": "stopp"}'; end if;
    insert into public.profil_forsok (nyckel) values ('ny:' || public.profil_anslutning());
    insert into public.profiler (spelare, namn, nyckel, data) values (p_spelare, btrim(p_namn), v_nyckel, p_data);
    v_version := 1;
  end if;
  return jsonb_build_object('svar', 'ok', 'version', v_version);
end;
$$;

-- Hämtar en spelare med namn och siffror. Svarar "ok" med allt, "fel" eller "stopp".
create or replace function public.hamta_profil(p_namn text, p_kod text) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  r public.profiler;
begin
  if public.profil_stopp(p_namn) then return '{"svar": "stopp"}'; end if;
  select * into r from public.profiler p where p.nyckel = public.profil_summa('profil:' || lower(btrim(p_namn)) || ':' || p_kod);
  if not found then perform public.profil_fel(p_namn); return '{"svar": "fel"}'; end if;
  return jsonb_build_object('svar', 'ok', 'spelare', r.spelare, 'namn', r.namn, 'version', r.version, 'data', r.data);
end;
$$;

-- Sparar framstegen, om ingen annan enhet har sparat sedan p_version.
-- Annars svarar den "nyare" med det som är sparat, så att spelet kan slå ihop dem.
create or replace function public.spara_profil(p_spelare text, p_version integer, p_data jsonb) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  r public.profiler;
begin
  select * into r from public.profiler p where p.spelare = p_spelare for update;
  if not found then return '{"svar": "saknas"}'; end if;
  if r.version <> p_version then return jsonb_build_object('svar', 'nyare', 'version', r.version, 'data', r.data); end if;
  if r.data = p_data then return jsonb_build_object('svar', 'ok', 'version', r.version); end if;
  update public.profiler p set data = p_data, version = p.version + 1, andrad = now() where p.spelare = p_spelare;
  return jsonb_build_object('svar', 'ok', 'version', r.version + 1);
end;
$$;

revoke all on function public.profil_summa(text) from public, anon, authenticated;
revoke all on function public.profil_anslutning() from public, anon, authenticated;
revoke all on function public.profil_stopp(text) from public, anon, authenticated;
revoke all on function public.profil_fel(text) from public, anon, authenticated;
revoke all on function public.valj_profilkod(text, text, text, jsonb) from public;
revoke all on function public.hamta_profil(text, text) from public;
revoke all on function public.spara_profil(text, integer, jsonb) from public;
grant execute on function public.valj_profilkod(text, text, text, jsonb) to anon, authenticated;
grant execute on function public.hamta_profil(text, text) to anon, authenticated;
grant execute on function public.spara_profil(text, integer, jsonb) to anon, authenticated;
