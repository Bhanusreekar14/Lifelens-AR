-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  blood_group text,
  allergies text,
  medical_conditions text,
  emergency_contact_name text,
  emergency_contact_phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users delete own profile" on public.profiles for delete using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Updated-at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Emergency sessions
create table public.emergency_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New emergency session',
  emergency_type text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.emergency_sessions enable row level security;

create policy "Users view own sessions" on public.emergency_sessions for select using (auth.uid() = user_id);
create policy "Users insert own sessions" on public.emergency_sessions for insert with check (auth.uid() = user_id);
create policy "Users update own sessions" on public.emergency_sessions for update using (auth.uid() = user_id);
create policy "Users delete own sessions" on public.emergency_sessions for delete using (auth.uid() = user_id);

create trigger emergency_sessions_set_updated_at
  before update on public.emergency_sessions
  for each row execute function public.set_updated_at();

create index emergency_sessions_user_idx on public.emergency_sessions(user_id, updated_at desc);

-- Session messages
create table public.session_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.emergency_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant','system')),
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.session_messages enable row level security;

create policy "Users view own messages" on public.session_messages for select using (auth.uid() = user_id);
create policy "Users insert own messages" on public.session_messages for insert with check (auth.uid() = user_id);
create policy "Users delete own messages" on public.session_messages for delete using (auth.uid() = user_id);

create index session_messages_session_idx on public.session_messages(session_id, created_at asc);