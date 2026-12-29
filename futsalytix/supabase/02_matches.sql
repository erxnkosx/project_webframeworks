-- Futsalytix: wedstrijden, aanwezigheden en spelers per wedstrijd
-- Plak dit in de SQL Editor van Supabase en klik op Run.

-- Is de ingelogde gebruiker admin van zijn groep?
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

-- De wedstrijden van een groep
create table matches (
  id bigint generated always as identity primary key,
  group_id bigint not null references groups on delete cascade,
  starts_at timestamptz not null,
  location text not null,
  hall_reserved boolean not null default false
);

-- Wie komt (in) en wie niet (out)?
create table attendances (
  match_id bigint not null references matches on delete cascade,
  user_id uuid not null references profiles on delete cascade,
  status text not null check (status in ('in', 'out')),
  primary key (match_id, user_id)
);

-- Wie speelde in welk team, met hoeveel doelpunten en assists?
create table match_players (
  match_id bigint not null references matches on delete cascade,
  user_id uuid not null references profiles on delete cascade,
  team text check (team in ('lime', 'white')),
  goals int not null default 0,
  assists int not null default 0,
  primary key (match_id, user_id)
);

-- Row Level Security
alter table matches enable row level security;
alter table attendances enable row level security;
alter table match_players enable row level security;

-- matches: iedereen van de groep mag lezen, enkel de admin mag schrijven
create policy "Wedstrijden lezen" on matches
  for select to authenticated using (group_id = (select public.my_group_id()));
create policy "Wedstrijden toevoegen" on matches
  for insert to authenticated with check (group_id = (select public.my_group_id()) and (select public.is_admin()));
create policy "Wedstrijden aanpassen" on matches
  for update to authenticated using (group_id = (select public.my_group_id()) and (select public.is_admin()));
create policy "Wedstrijden verwijderen" on matches
  for delete to authenticated using (group_id = (select public.my_group_id()) and (select public.is_admin()));

-- attendances: iedereen van de groep mag lezen, je meldt enkel jezelf aan of af
create policy "Aanwezigheden lezen" on attendances
  for select to authenticated using (
    exists (select 1 from matches where matches.id = match_id and matches.group_id = (select public.my_group_id()))
  );
create policy "Zelf aanmelden" on attendances
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Aanmelding aanpassen" on attendances
  for update to authenticated using ((select auth.uid()) = user_id);
create policy "Aanmelding verwijderen" on attendances
  for delete to authenticated using ((select auth.uid()) = user_id);

-- match_players: iedereen van de groep mag lezen, enkel de admin mag schrijven
create policy "Spelers per wedstrijd lezen" on match_players
  for select to authenticated using (
    exists (select 1 from matches where matches.id = match_id and matches.group_id = (select public.my_group_id()))
  );
create policy "Spelers per wedstrijd toevoegen" on match_players
  for insert to authenticated with check ((select public.is_admin()));
create policy "Spelers per wedstrijd aanpassen" on match_players
  for update to authenticated using ((select public.is_admin()));
create policy "Spelers per wedstrijd verwijderen" on match_players
  for delete to authenticated using ((select public.is_admin()));

-- Voorbeelddata: 3 gespeelde wedstrijden en 1 die nog moet komen
insert into matches (group_id, starts_at, location, hall_reserved) values
  (1, '2026-11-28 19:00:00+01', 'Sporthal Puurs Sint-Amands', true),
  (1, '2026-12-05 19:00:00+01', 'Sporthal Puurs Sint-Amands', true),
  (1, '2026-12-12 19:00:00+01', 'Sporthal Puurs Sint-Amands', true),
  (1, '2027-01-09 19:00:00+01', 'Sporthal Puurs Sint-Amands', false);

-- Iedereen die nu in de groep zit, speelde de 3 eerste wedstrijden mee:
-- de eerste helft in team Lime, de rest in team Wit, met willekeurige doelpunten en assists
insert into match_players (match_id, user_id, team, goals, assists)
select m.id, p.id,
  case when row_number() over (partition by m.id order by p.name) % 2 = 1 then 'lime' else 'white' end,
  floor(random() * 4)::int,
  floor(random() * 3)::int
from matches m
cross join profiles p
where m.starts_at < now() and p.group_id = m.group_id;
