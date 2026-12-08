-- =====================================================================
--  FAMILJENS TOPPLISTA I SUPABASE
--
--  Klistra in allt det här i Supabase: SQL Editor → New query → Run.
--  Det skapar en tabell och två funktioner. Spelen pratar bara med
--  funktionerna, aldrig direkt med tabellen, så utan rätt familjekod
--  kan man inte se eller ändra någon annans topplista.
--
--  Det går bra att köra filen igen om man har ändrat i den.
--
--  Skydd mot att någon fyller databasen med skräp (nyckeln i spelen är
--  publik, så vem som helst kan anropa funktionerna):
--    - varje lista behåller bara de 50 bästa, resten tas bort direkt
--    - högst 100 nya resultat i timmen från samma internetanslutning
--    - högst 3000 nya resultat per dygn sammanlagt, och högst 50 000 rader
--  Blir det stopp ligger resultaten kvar på enheten och skickas senare.
-- =====================================================================

create table if not exists public.topplista (
  id bigint generated always as identity primary key,
  familj text not null check (familj ~ '^[A-Z0-9]{8}$'),
  spel text not null check (spel ~ '^[a-z]{2,20}$'),
  namn text not null check (char_length(namn) between 1 and 20),
  poang integer not null check (poang > 0 and poang < 10000000),
  tid bigint not null, -- När resultatet kom, i millisekunder (från enheten)
  skapad timestamptz not null default now(),
  -- Samma resultat sparas bara en gång, även om enheten skickar det igen
  unique (familj, spel, tid, namn)
);

create index if not exists topplista_familj_spel on public.topplista (familj, spel, poang desc);

-- Ingen kommer åt tabellen direkt, bara genom funktionerna här nedanför
alter table public.topplista enable row level security;
revoke all on table public.topplista from anon, authenticated;

-- Nivån man klarade (används av Katten Görans matteresa, tom för de andra spelen)
alter table public.topplista add column if not exists niva smallint check (niva is null or niva between 0 and 99);

-- Spelare (används av julspelet): varje spelare har ett hemligt id och bara en rad,
-- som uppdateras. Då blandas inte två som heter likadant ihop, och samma spelare
-- tar inte flera platser på listan.
alter table public.topplista add column if not exists spelare text check (spelare is null or spelare ~ '^[a-z0-9]{8,32}$');
create unique index if not exists topplista_en_rad_per_spelare on public.topplista (familj, spel, spelare) where spelare is not null;

-- De gamla funktionerna (utan nivå) tas bort, så att det bara finns en av varje
drop function if exists public.spara_resultat(text, text, text, integer, bigint);
drop function if exists public.hamta_topplista(text);

-- Varje nytt resultat skrivs upp här (bara en kontrollsumma av internetanslutningen,
-- inte själva adressen), så att man kan se hur många som har kommit på sistone.
-- Det som är äldre än ett dygn tas bort.
create table if not exists public.topplista_anrop (
  nyckel text not null,
  tid timestamptz not null default now()
);
create index if not exists topplista_anrop_nyckel_tid on public.topplista_anrop (nyckel, tid);
create index if not exists topplista_anrop_tid on public.topplista_anrop (tid);
alter table public.topplista_anrop enable row level security;
revoke all on table public.topplista_anrop from anon, authenticated;

-- Körs efter att ett NYTT resultat har sparats. Har det kommit för många stoppas
-- anropet, och då sparas inte heller resultatet. Annars tas de rader bort som
-- inte längre är bland de 50 bästa i listan.
create or replace function public.topplista_efter_nytt(p_familj text, p_spel text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  huvuden json := nullif(current_setting('request.headers', true), '')::json;
  v_nyckel text;
begin
  v_nyckel := encode(sha256(convert_to('topplista:' || btrim(coalesce(
    huvuden->>'cf-connecting-ip',
    huvuden->>'x-real-ip',
    split_part(huvuden->>'x-forwarded-for', ',', 1),
    '')), 'UTF8')), 'hex');

  delete from public.topplista_anrop a where a.tid < now() - interval '1 day';

  if (select count(*) from public.topplista_anrop a where a.nyckel = v_nyckel and a.tid > now() - interval '1 hour') >= 100 then
    raise exception 'För många resultat från samma anslutning. Försök igen senare.';
  end if;
  -- Räkna bara det senaste dygnet (borttagningen ovan görs inte om anropet stoppas)
  if (select count(*) from public.topplista_anrop a where a.tid > now() - interval '1 day') >= 3000 then
    raise exception 'För många resultat i dag. Försök igen i morgon.';
  end if;
  if (select count(*) from public.topplista) > 50000 then
    raise exception 'Topplistan är full.';
  end if;

  insert into public.topplista_anrop (nyckel) values (v_nyckel);

  delete from public.topplista r
  where r.familj = upper(p_familj) and r.spel = p_spel
    and r.id not in (
      select b.id from public.topplista b
      where b.familj = upper(p_familj) and b.spel = p_spel
      order by b.poang desc, b.tid asc, b.id asc
      limit 50
    );
end;
$$;

-- Sparar ett resultat. p_niva kan utelämnas.
create or replace function public.spara_resultat(p_familj text, p_spel text, p_namn text, p_poang integer, p_tid bigint, p_niva smallint default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  antal integer;
begin
  insert into public.topplista (familj, spel, namn, poang, tid, niva)
  values (upper(p_familj), p_spel, btrim(p_namn), p_poang, p_tid, p_niva)
  on conflict (familj, spel, tid, namn) do nothing;
  get diagnostics antal = row_count;
  -- Samma resultat igen (enheten skickade det en gång till) räknas inte
  if antal > 0 then
    perform public.topplista_efter_nytt(p_familj, p_spel);
  end if;
end;
$$;

-- Sparar en spelares resultat. Spelaren har bara en rad: det bästa resultatet
-- behålls, och namnet uppdateras (om spelaren har bytt namn).
create or replace function public.spara_spelare(p_familj text, p_spel text, p_spelare text, p_namn text, p_poang integer, p_tid bigint)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  ny boolean;
begin
  insert into public.topplista (familj, spel, spelare, namn, poang, tid)
  values (upper(p_familj), p_spel, p_spelare, btrim(p_namn), p_poang, p_tid)
  on conflict (familj, spel, spelare) where spelare is not null do update
    set namn = excluded.namn,
        tid = case when excluded.poang > public.topplista.poang then excluded.tid else public.topplista.tid end,
        poang = greatest(public.topplista.poang, excluded.poang)
  returning (xmax = 0) into ny;
  -- Bara en ny spelare räknas (en spelare som redan finns uppdaterar sin egen rad)
  if ny then
    perform public.topplista_efter_nytt(p_familj, p_spel);
  end if;
end;
$$;

-- Hämtar de 50 bästa i varje spel för en familj (spelen visar 10 och resten med "Visa alla")
-- Spelarens id är hemligt: den som vet det kan ändra spelarens rad med spara_spelare.
-- Därför skickas aldrig själva id:t, bara en kontrollsumma (sha256) av det. Spelen
-- känner igen sina egna spelare med den, men det går inte att räkna tillbaka till id:t.
create or replace function public.hamta_topplista(p_familj text)
returns table (spel text, namn text, poang integer, tid bigint, niva smallint, spelare text)
language sql
stable
security definer
set search_path = ''
as $$
  select t.spel, t.namn, t.poang, t.tid, t.niva,
         pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(t.spelare, 'UTF8')), 'hex') as spelare
  from (
    select r.spel, r.namn, r.poang, r.tid, r.niva, r.spelare,
           row_number() over (partition by r.spel order by r.poang desc, r.tid asc) as plats
    from public.topplista r
    where r.familj = upper(p_familj)
  ) t
  where t.plats <= 50
  order by t.spel, t.plats;
$$;

revoke all on function public.spara_resultat(text, text, text, integer, bigint, smallint) from public;
revoke all on function public.hamta_topplista(text) from public;
grant execute on function public.spara_resultat(text, text, text, integer, bigint, smallint) to anon, authenticated;
grant execute on function public.hamta_topplista(text) to anon, authenticated;
revoke all on function public.spara_spelare(text, text, text, text, integer, bigint) from public;
grant execute on function public.spara_spelare(text, text, text, text, integer, bigint) to anon, authenticated;
-- Hjälpfunktionen får bara anropas av spara-funktionerna, inte av spelen direkt
revoke all on function public.topplista_efter_nytt(text, text) from public, anon, authenticated;
