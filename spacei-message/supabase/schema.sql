-- SPΛCEI Message database schema for Supabase
create extension if not exists pgcrypto;
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,20}$'),
  display_name text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.conversation_members (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (conversation_id,user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);
create index if not exists conversation_members_user_idx on public.conversation_members(user_id);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id,created_at);

create or replace function private.is_conversation_member(target uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.conversation_members where conversation_id=target and user_id=auth.uid()); $$;

create or replace function private.is_conversation_creator(target uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.conversations where id=target and created_by=auth.uid()); $$;

create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path=public
as $$
declare uname text;
begin
  uname := lower(coalesce(new.raw_user_meta_data->>'username',''));
  if uname !~ '^[a-z0-9_]{3,20}$' then
    uname := 'user_' || substr(replace(new.id::text,'-',''),1,12);
  end if;
  insert into public.profiles(id,username,display_name)
  values(new.id,uname,coalesce(new.raw_user_meta_data->>'display_name',uname))
  on conflict(id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_spacei on auth.users;
create trigger on_auth_user_created_spacei after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();
revoke execute on function public.create_profile_for_new_user() from public, anon, authenticated;
revoke all on function private.is_conversation_member(uuid) from public, anon;
revoke all on function private.is_conversation_creator(uuid) from public, anon;
grant execute on function private.is_conversation_member(uuid) to authenticated;
grant execute on function private.is_conversation_creator(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Signed-in users can find profiles" on public.profiles;
create policy "Signed-in users can find profiles" on public.profiles for select to authenticated using (true);
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());

drop policy if exists "Members read conversations" on public.conversations;
create policy "Members read conversations" on public.conversations for select to authenticated using (private.is_conversation_member(id));
drop policy if exists "Signed-in users create conversations" on public.conversations;
create policy "Signed-in users create conversations" on public.conversations for insert to authenticated with check (created_by=auth.uid());

drop policy if exists "Members read memberships" on public.conversation_members;
create policy "Members read memberships" on public.conversation_members for select to authenticated using (public.is_conversation_member(conversation_id));
drop policy if exists "Creator adds members" on public.conversation_members;
-- Only the user who created a conversation may add its participants.
-- This prevents unrelated users from adding themselves to private conversations.
create policy "Creator adds members" on public.conversation_members
for insert to authenticated
with check (private.is_conversation_creator(conversation_id));

drop policy if exists "Members read messages" on public.messages;
create policy "Members read messages" on public.messages for select to authenticated using (public.is_conversation_member(conversation_id));
drop policy if exists "Members send own messages" on public.messages;
create policy "Members send own messages" on public.messages for insert to authenticated with check (sender_id=auth.uid() and public.is_conversation_member(conversation_id));

alter table public.messages replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null;
when undefined_object then null;
end $$;
