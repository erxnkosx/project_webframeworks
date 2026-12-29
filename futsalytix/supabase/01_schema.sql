-- Futsalytix: groepen en profielen
-- Plak dit in de SQL Editor van Supabase en klik op Run.

-- De groepen (bv. "Zaalvoetbal Zaterdag" met code ZAAL-4821)
create table groups (
  id bigint generated always as identity primary key,
  name text not null,
  code text not null unique
);

-- Eén profiel per gebruiker: naam, groep en rol
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null,
  group_id bigint not null references groups on delete cascade,
  role text not null default 'player' check (role in ('admin', 'player'))
);

-- Voorbeelddata
insert into groups (name, code) values
  ('Zaalvoetbal Zaterdag', 'ZAAL-4821');

-- Bestaat deze groepscode? Mag ook opgeroepen worden door wie nog niet ingelogd is
-- (op het registratiescherm), maar geeft enkel true of false terug.
create function public.group_code_exists(group_code text)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (select 1 from public.groups where code = group_code);
$$;

grant execute on function public.group_code_exists(text) to anon, authenticated;

-- Maak automatisch een profiel aan als er een gebruiker registreert.
-- De naam en de groepscode komen uit options.data van supabase.auth.signUp.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  found_group_id bigint;
begin
  select id into found_group_id
  from public.groups
  where code = new.raw_user_meta_data ->> 'group_code';

  if found_group_id is null then
    raise exception 'Ongeldige groepscode';
  end if;

  insert into public.profiles (id, name, group_id)
  values (new.id, new.raw_user_meta_data ->> 'name', found_group_id);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- De groep van de ingelogde gebruiker (gebruikt in de policies hieronder)
create function public.my_group_id()
returns bigint
language sql
stable
security definer
set search_path = ''
as $$
  select group_id from public.profiles where id = (select auth.uid());
$$;

-- Row Level Security
alter table groups enable row level security;
alter table profiles enable row level security;

-- Je mag enkel je eigen groep zien
create policy "Eigen groep lezen" on groups
  for select to authenticated using (id = (select public.my_group_id()));

-- Je mag de profielen van je eigen groep zien (voor de selectie)
create policy "Profielen van de groep lezen" on profiles
  for select to authenticated using (group_id = (select public.my_group_id()));

-- Je mag enkel je eigen profiel aanpassen
create policy "Eigen profiel aanpassen" on profiles
  for update to authenticated using ((select auth.uid()) = id);
