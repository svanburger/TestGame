-- =====================================================================
--  SPELARNAS BILAR I ETT KÄRL TILL
--
--  Klistra in allt det här i Supabase: SQL Editor → New query → Run.
--  Kör supabase.sql först om den inte redan är körd.
--  Det går bra att köra filen igen om man har ändrat i den.
--
--  Topplistan visar hur varje spelares sopbil ser ut. Utseendet är en
--  kort text med lack, mönster, takpynt och märken (se sopbil/utseende.js).
--  Bara den som redan finns på topplistan kan spara en bil, och varje
--  spelare har bara en rad. Därför går det inte att fylla databasen.
-- =====================================================================

create table if not exists public.sopbilar (
  spelare text primary key check (spelare ~ '^[a-z0-9]{8,32}$'),
  utseende text not null check (char_length(utseende) <= 900),
  uppdaterad timestamptz not null default now()
);

-- Ingen kommer åt tabellen direkt, bara genom funktionerna här nedanför
alter table public.sopbilar enable row level security;
revoke all on table public.sopbilar from anon, authenticated;

-- Sparar hur en spelares bil ser ut. Svarar true om det gick.
create or replace function public.spara_sopbil(p_spelare text, p_utseende text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_spelare is null or p_utseende is null or char_length(p_utseende) > 900
    or p_utseende !~ '^[a-z]{2,12}\.[a-z]{2,12}\.[a-z]{2,12}(\.[0-9]{1,3}){4}(\|[a-z]{2,12},(flak|hytt)[HV](,-?[0-9]{1,2}(\.[0-9]{1,2})?){4}){0,16}$' then
    return false;
  end if;
  if not exists (
    select 1 from public.topplista t
    where t.familj = 'GLOBAL00' and t.spel in ('sopbil', 'sopskola', 'sopnatt', 'sopsno', 'sopstrand') and t.spelare = p_spelare
  ) then
    return false;
  end if;
  insert into public.sopbilar (spelare, utseende) values (p_spelare, p_utseende)
  on conflict (spelare) do update set utseende = excluded.utseende, uppdaterad = now()
    where public.sopbilar.utseende <> excluded.utseende;
  return true;
end;
$$;

-- Hämtar bilarna för dem som är med på topplistan. Spelarens id är hemligt,
-- så här skickas bara samma kontrollsumma som hamta_topplista skickar.
create or replace function public.hamta_sopbilar()
returns table (spelare text, utseende text)
language sql
stable
security definer
set search_path = ''
as $$
  select pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(b.spelare, 'UTF8')), 'hex'), b.utseende
  from public.sopbilar b
  where exists (
    select 1 from public.topplista t
    where t.familj = 'GLOBAL00' and t.spel in ('sopbil', 'sopskola', 'sopnatt', 'sopsno', 'sopstrand') and t.spelare = b.spelare
  );
$$;

revoke all on function public.spara_sopbil(text, text) from public;
revoke all on function public.hamta_sopbilar() from public;
grant execute on function public.spara_sopbil(text, text) to anon, authenticated;
grant execute on function public.hamta_sopbilar() to anon, authenticated;
