-- Developer deck lab only. Run in Supabase SQL Editor.
-- Public reads expose only deck metadata; screenshots remain on the device.
-- Anonymous Auth must be enabled for registration.
create table if not exists public.deck_lab_dev (
 id uuid primary key,
 owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 name text not null default '' check (char_length(name)<=60),
 content text not null check (content in ('보스 등반','자동 사냥','승급','용의 협곡','훈련일지','시공의 균열','수련동굴','잠자는 화염의 은신처','순환의 숲','기타')),
 grade text not null default '' check(char_length(grade)<=40),
 stage text not null default '' check(char_length(stage)<=30),
 skills text[] not null check(cardinality(skills) between 1 and 10),
 updated_at timestamptz not null default now(),
 unique(owner_id,content,grade,skills)
);
alter table public.deck_lab_dev enable row level security;
revoke all on public.deck_lab_dev from anon, authenticated;
grant select on public.deck_lab_dev to anon,authenticated;
grant insert(id,name,content,grade,stage,skills), update(name,content,grade,stage,skills), delete on public.deck_lab_dev to authenticated;
drop policy if exists deck_lab_read on public.deck_lab_dev;
create policy deck_lab_read on public.deck_lab_dev for select using (true);
drop policy if exists deck_lab_insert on public.deck_lab_dev;
create policy deck_lab_insert on public.deck_lab_dev for insert to authenticated with check(auth.uid()=owner_id);
drop policy if exists deck_lab_update on public.deck_lab_dev;
create policy deck_lab_update on public.deck_lab_dev for update to authenticated using(auth.uid()=owner_id) with check(auth.uid()=owner_id);
drop policy if exists deck_lab_delete on public.deck_lab_dev;
create policy deck_lab_delete on public.deck_lab_dev for delete to authenticated using(auth.uid()=owner_id);
create or replace function public.deck_lab_dev_touch() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=now();return new;end;$$;
drop trigger if exists deck_lab_dev_touch on public.deck_lab_dev;
create trigger deck_lab_dev_touch before update on public.deck_lab_dev for each row execute function public.deck_lab_dev_touch();
create index if not exists deck_lab_dev_time on public.deck_lab_dev(updated_at desc);
do $$ begin if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='deck_lab_dev') then alter publication supabase_realtime add table public.deck_lab_dev;end if;end $$;
