create table profiles(id uuid primary key references auth.users on delete cascade, username text not null check(username ~ '^\w{3,16}$'));
create table player_progress(user_id uuid primary key references profiles on delete cascade, data jsonb not null);
create table leaderboard_scores(id bigint generated always as identity primary key, user_id uuid not null references profiles on delete cascade, mode text not null check(mode in('adv','time','relax','daily','end','classic','chal')), score int not null check(score between 0 and 1000000), created_at timestamptz not null default now());
alter table profiles enable row level security;
alter table player_progress enable row level security;
alter table leaderboard_scores enable row level security;
create policy baca_profil on profiles for select using(true);
create policy progres_sendiri on player_progress for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
create policy baca_skor on leaderboard_scores for select using(true);
create policy tambah_skor on leaderboard_scores for insert with check(auth.uid()=user_id and created_at=now());
create function new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into profiles values(new.id, coalesce(substring(new.raw_user_meta_data->>'username' from '^\w{3,16}$'),'pemain')); return new; end $$;
create trigger on_signup after insert on auth.users for each row execute function new_user();
