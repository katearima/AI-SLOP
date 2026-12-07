-- =====================================================================
-- AI Reality Lab — initial schema (optional Supabase mode)
--
-- The app is local-first: everything works with no database. This schema
-- is used only when NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
-- are set. See docs/DATABASE.md for the rationale behind every policy.
--
-- Privacy principles encoded here:
--   * Minimal personal data: a display alias, a role and an age band.
--     Email addresses live only in auth.users and are never copied.
--   * Row Level Security is enabled on every table. Nothing is readable
--     unless a policy below says so.
--   * Students own their progress, bookmarks, journal and submissions.
--   * Educators see aggregates for their own classrooms, never journals,
--     and never free-text reflections unless a student explicitly shares one.
--   * Researchers get no automatic access to any student data.
--   * Only admins write published content (scenarios, versions, forecasts).
--
-- Ordering: extensions -> enums -> utility functions -> tables ->
-- helper functions (SQL functions are validated against existing tables)
-- -> triggers -> RLS + policies -> RPC functions -> grants.
-- =====================================================================

-- gen_random_uuid() is built into PostgreSQL 13+, so no extension is needed.

-- ---------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------

create type public.app_role as enum ('student', 'educator', 'researcher', 'admin', 'guest');
create type public.age_band as enum ('under-13', '13-17', '18-plus');
create type public.evidence_status as enum ('documented', 'hypothetical', 'possible-future', 'research', 'forecast', 'policy');
create type public.source_kind as enum ('primary', 'government', 'academic', 'court', 'company', 'journalism', 'analysis');
create type public.publication_status as enum ('draft', 'published', 'archived');
create type public.classroom_level as enum ('middle-school', 'high-school', 'university', 'adult');
create type public.assignment_mode as enum ('individual', 'group');
create type public.submission_status as enum ('in_progress', 'submitted');

-- ---------------------------------------------------------------------
-- Utility: updated_at maintenance
--
-- Synced tables receive client-supplied updated_at values so that
-- last-write-wins works across devices. This trigger therefore only
-- fills updated_at when the client did not change it, and clamps values
-- more than five minutes in the future (a skewed or malicious clock must
-- not be able to "win" every future conflict).
-- ---------------------------------------------------------------------

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Nested (not "and"): OLD is NULL on INSERT and PL/pgSQL evaluates
  -- expression parameters eagerly, so never touch OLD unless updating.
  if tg_op = 'UPDATE' then
    if new.updated_at is not distinct from old.updated_at then
      new.updated_at := now();
    end if;
  end if;
  if new.updated_at is null then
    new.updated_at := now();
  end if;
  if new.updated_at > now() + interval '5 minutes' then
    new.updated_at := now();
  end if;
  return new;
end;
$$;

-- =====================================================================
-- Tables
-- =====================================================================

-- Profiles: one row per auth user. No email, no real name.
create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  display_alias text check (display_alias is null or char_length(display_alias) between 1 and 40),
  role          public.app_role not null default 'student',
  age_band      public.age_band,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.profiles is 'Minimal profile. Email stays in auth.users only.';

create table public.scenario_categories (
  id          text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title       text not null check (char_length(title) between 1 and 120),
  short_title text not null check (char_length(short_title) between 1 and 40),
  description text not null default '',
  track       text not null default 'life' check (track in ('life', 'decision', 'futures', 'investigation')),
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Scenarios: the database copy of curated content (a future CMS).
-- The app currently ships content from src/content; user-state tables
-- therefore reference scenarios by slug WITHOUT a foreign key, so
-- progress can sync even when this table is empty.
create table public.scenarios (
  id              text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category_id     text references public.scenario_categories (id) on update cascade on delete set null,
  track           text not null check (track in ('life', 'decision', 'futures', 'investigation')),
  title           text not null check (char_length(title) between 1 and 200),
  subtitle        text not null default '',
  description     text not null default '',
  status          public.evidence_status not null,
  difficulty      text not null check (difficulty in ('introductory', 'intermediate', 'advanced')),
  minutes         integer not null check (minutes between 1 and 600),
  publication     public.publication_status not null default 'draft',
  current_version integer not null default 1 check (current_version >= 1),
  content         jsonb not null default '{}'::jsonb,
  last_reviewed   date,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index scenarios_category_idx on public.scenarios (category_id);
create index scenarios_published_idx on public.scenarios (publication) where publication = 'published';

-- Immutable version history of published content.
create table public.scenario_versions (
  id           bigint generated always as identity primary key,
  scenario_id  text not null references public.scenarios (id) on update cascade on delete cascade,
  version      integer not null check (version >= 1),
  content      jsonb not null,
  published_by uuid references public.profiles (id) on delete set null,
  published_at timestamptz not null default now(),
  note         text check (note is null or char_length(note) <= 2000),
  unique (scenario_id, version)
);
create index scenario_versions_published_by_idx on public.scenario_versions (published_by);

create table public.scenario_nodes (
  scenario_id text not null references public.scenarios (id) on update cascade on delete cascade,
  node_id     text not null check (char_length(node_id) between 1 and 100),
  kind        text not null,
  title       text not null default '',
  body        jsonb not null default '[]'::jsonb,
  choices     jsonb not null default '[]'::jsonb,
  data        jsonb not null default '{}'::jsonb,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (scenario_id, node_id)
);

create table public.scenario_sources (
  scenario_id  text not null references public.scenarios (id) on update cascade on delete cascade,
  source_id    text not null check (char_length(source_id) between 1 and 100),
  title        text not null,
  publisher    text not null default '',
  url          text not null check (url ~* '^https?://'),
  published_on text check (published_on is null or published_on ~ '^\d{4}(-\d{2}(-\d{2})?)?$'),
  kind         public.source_kind not null,
  note         text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  primary key (scenario_id, source_id)
);

-- Per-user progress (synced from localStorage key "progress").
create table public.scenario_progress (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  scenario_id text not null check (char_length(scenario_id) between 1 and 120),
  path        jsonb not null default '[]'::jsonb check (jsonb_typeof(path) = 'array'),
  completed   boolean not null default false,
  endings     text[] not null default '{}',
  saved_paths jsonb not null default '[]'::jsonb check (jsonb_typeof(saved_paths) = 'array'),
  started_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (user_id, scenario_id)
);
create index scenario_progress_scenario_idx on public.scenario_progress (scenario_id);

-- Bookmarks (synced from "saved"). item_key is e.g. "scenario:<id>" or
-- "incident:<id>", so it is free text rather than a foreign key.
create table public.saved_scenarios (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  item_key   text not null check (char_length(item_key) between 1 and 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_key)
);

create table public.classrooms (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references public.profiles (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 120),
  level       public.classroom_level not null default 'high-school',
  -- Same alphabet as classroomCode() in src/lib/store/hooks.ts (no 0/O/1/I).
  join_code   text not null unique check (join_code ~ '^[A-HJ-NP-Z2-9]{6,10}$'),
  archived_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index classrooms_owner_idx on public.classrooms (owner_id);

-- Membership rows are created ONLY through public.join_classroom().
-- There is deliberately no INSERT policy on this table.
create table public.classroom_members (
  classroom_id uuid not null references public.classrooms (id) on delete cascade,
  student_id   uuid not null references public.profiles (id) on delete cascade,
  alias        text not null check (char_length(alias) between 1 and 40),
  joined_at    timestamptz not null default now(),
  primary key (classroom_id, student_id)
);
create index classroom_members_student_idx on public.classroom_members (student_id);

create table public.assignments (
  id           uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms (id) on delete cascade,
  scenario_id  text not null check (char_length(scenario_id) between 1 and 120),
  title        text not null check (char_length(title) between 1 and 200),
  instructions text check (instructions is null or char_length(instructions) <= 5000),
  mode         public.assignment_mode not null default 'individual',
  groups       jsonb not null default '[]'::jsonb check (jsonb_typeof(groups) = 'array'),
  due_at       timestamptz,
  created_by   uuid references public.profiles (id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index assignments_classroom_idx on public.assignments (classroom_id);
create index assignments_scenario_idx on public.assignments (scenario_id);
create index assignments_created_by_idx on public.assignments (created_by);

-- A submission is the act of handing work to the teacher. The reflection
-- text is only ever revealed to the educator when share_reflection = true
-- (and only through public.assignment_submission_status()).
create table public.assignment_submissions (
  id               uuid primary key default gen_random_uuid(),
  assignment_id    uuid not null references public.assignments (id) on delete cascade,
  student_id       uuid not null references public.profiles (id) on delete cascade,
  status           public.submission_status not null default 'in_progress',
  completed        boolean not null default false,
  ending           text check (ending is null or char_length(ending) <= 120),
  path             jsonb not null default '[]'::jsonb check (jsonb_typeof(path) = 'array'),
  reflection       text check (reflection is null or char_length(reflection) <= 10000),
  share_reflection boolean not null default false,
  submitted_at     timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  unique (assignment_id, student_id),
  check (status <> 'submitted' or submitted_at is not null)
);
create index assignment_submissions_student_idx on public.assignment_submissions (student_id);

create table public.lesson_plans (
  id               uuid primary key default gen_random_uuid(),
  author_id        uuid references public.profiles (id) on delete set null,
  scenario_id      text check (scenario_id is null or char_length(scenario_id) between 1 and 120),
  title            text not null check (char_length(title) between 1 and 200),
  level            public.classroom_level,
  duration_minutes integer check (duration_minutes is null or duration_minutes between 5 and 600),
  objectives       text[] not null default '{}',
  body             jsonb not null default '{}'::jsonb,
  is_published     boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index lesson_plans_author_idx on public.lesson_plans (author_id);
create index lesson_plans_scenario_idx on public.lesson_plans (scenario_id);

create table public.research_projects (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references public.profiles (id) on delete cascade,
  title       text not null check (char_length(title) between 1 and 200),
  description text check (description is null or char_length(description) <= 5000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index research_projects_owner_idx on public.research_projects (owner_id);

create table public.research_annotations (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references public.profiles (id) on delete cascade,
  project_id  uuid references public.research_projects (id) on delete set null,
  scenario_id text not null check (char_length(scenario_id) between 1 and 120),
  node_id     text check (node_id is null or char_length(node_id) <= 100),
  body        text not null check (char_length(body) between 1 and 10000),
  tags        text[] not null default '{}',
  is_shared   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index research_annotations_author_idx on public.research_annotations (author_id);
create index research_annotations_project_idx on public.research_annotations (project_id);
create index research_annotations_shared_idx on public.research_annotations (scenario_id) where is_shared;

-- Curated forecast questions (public content, admin-written).
create table public.forecasts (
  id                  text primary key check (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  question            text not null check (char_length(question) between 1 and 500),
  short_title         text not null check (char_length(short_title) between 1 and 120),
  resolution_date     date not null,
  resolution_criteria jsonb not null default '[]'::jsonb,
  content             jsonb not null default '{}'::jsonb,
  is_published        boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create table public.forecast_updates (
  id          bigint generated always as identity primary key,
  forecast_id text not null references public.forecasts (id) on update cascade on delete cascade,
  update_date date not null,
  probability numeric(5, 4) check (probability is null or probability between 0 and 1),
  note        text not null default '',
  source_id   text,
  created_at  timestamptz not null default now()
);
create index forecast_updates_forecast_idx on public.forecast_updates (forecast_id, update_date desc);

-- Private journal (synced from "journal"). Readable ONLY by its author.
create table public.journal_entries (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles (id) on delete cascade,
  client_id   text not null check (char_length(client_id) between 1 and 64),
  scenario_id text check (scenario_id is null or char_length(scenario_id) <= 120),
  prompt      text not null default '' check (char_length(prompt) <= 2000),
  body        text not null default '' check (char_length(body) <= 20000),
  entry_date  timestamptz not null default now(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (user_id, client_id)
);
create index journal_entries_user_date_idx on public.journal_entries (user_id, entry_date desc);

-- Failed join-code attempts, used to throttle brute-force enumeration of
-- classroom codes. Accessible only inside public.join_classroom().
create table public.classroom_join_attempts (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references auth.users (id) on delete cascade,
  attempted_at timestamptz not null default now()
);
create index classroom_join_attempts_user_idx on public.classroom_join_attempts (user_id, attempted_at desc);

-- =====================================================================
-- Helper functions
--
-- SECURITY DEFINER so policies can consult other tables without
-- triggering RLS recursion ("infinite recursion detected in policy").
-- Each one answers a question about the CALLER only, so exposing them
-- to anon/authenticated reveals nothing about other users.
-- =====================================================================

create or replace function public.current_app_role()
returns public.app_role
language sql
stable
security definer
set search_path = ''
as $$
  select p.role from public.profiles p where p.id = (select auth.uid());
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  );
$$;

create or replace function public.is_classroom_owner(p_classroom_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.classrooms c
    where c.id = p_classroom_id and c.owner_id = (select auth.uid())
  );
$$;

create or replace function public.is_classroom_member(p_classroom_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.classroom_members m
    where m.classroom_id = p_classroom_id and m.student_id = (select auth.uid())
  );
$$;

create or replace function public.is_assignment_member(p_assignment_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.assignments a
    join public.classroom_members m on m.classroom_id = a.classroom_id
    where a.id = p_assignment_id and m.student_id = (select auth.uid())
  );
$$;

create or replace function public.is_published_scenario(p_scenario_id text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.scenarios s
    where s.id = p_scenario_id and s.publication = 'published'
  );
$$;

-- =====================================================================
-- Triggers
-- =====================================================================

-- Create a profile row for every new auth user. Copies NOTHING from the
-- auth record (no email, no metadata) — role defaults to 'student'.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Nobody can make themselves an admin. Admin is granted only by an
-- existing admin, or by the project owner via the SQL editor / service role.
create or replace function public.guard_profile_role()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  becoming_admin boolean := false;
begin
  if new.role = 'admin' then
    if tg_op = 'INSERT' then
      becoming_admin := true;
    elsif old.role is distinct from 'admin' then
      becoming_admin := true;
    end if;
  end if;
  if becoming_admin
     and not public.is_admin()
     and coalesce((select auth.role()), '') <> 'service_role'
     and current_user not in ('postgres', 'supabase_admin') then
    raise exception 'Only an administrator can grant the admin role'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger profiles_guard_role
  before insert or update of role on public.profiles
  for each row execute function public.guard_profile_role();

create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger scenario_categories_touch before update on public.scenario_categories for each row execute function public.touch_updated_at();
create trigger scenarios_touch before update on public.scenarios for each row execute function public.touch_updated_at();
create trigger scenario_nodes_touch before update on public.scenario_nodes for each row execute function public.touch_updated_at();
create trigger scenario_sources_touch before update on public.scenario_sources for each row execute function public.touch_updated_at();
create trigger scenario_progress_touch before insert or update on public.scenario_progress for each row execute function public.touch_updated_at();
create trigger saved_scenarios_touch before insert or update on public.saved_scenarios for each row execute function public.touch_updated_at();
create trigger classrooms_touch before update on public.classrooms for each row execute function public.touch_updated_at();
create trigger assignments_touch before update on public.assignments for each row execute function public.touch_updated_at();
create trigger assignment_submissions_touch before update on public.assignment_submissions for each row execute function public.touch_updated_at();
create trigger lesson_plans_touch before update on public.lesson_plans for each row execute function public.touch_updated_at();
create trigger research_projects_touch before update on public.research_projects for each row execute function public.touch_updated_at();
create trigger research_annotations_touch before update on public.research_annotations for each row execute function public.touch_updated_at();
create trigger forecasts_touch before update on public.forecasts for each row execute function public.touch_updated_at();
create trigger journal_entries_touch before insert or update on public.journal_entries for each row execute function public.touch_updated_at();

-- =====================================================================
-- Row Level Security — enabled on EVERY table
-- =====================================================================

alter table public.profiles                 enable row level security;
alter table public.scenario_categories      enable row level security;
alter table public.scenarios                enable row level security;
alter table public.scenario_versions        enable row level security;
alter table public.scenario_nodes           enable row level security;
alter table public.scenario_sources         enable row level security;
alter table public.scenario_progress        enable row level security;
alter table public.saved_scenarios          enable row level security;
alter table public.classrooms               enable row level security;
alter table public.classroom_members        enable row level security;
alter table public.assignments              enable row level security;
alter table public.assignment_submissions   enable row level security;
alter table public.lesson_plans             enable row level security;
alter table public.research_projects        enable row level security;
alter table public.research_annotations     enable row level security;
alter table public.forecasts                enable row level security;
alter table public.forecast_updates         enable row level security;
alter table public.journal_entries          enable row level security;
alter table public.classroom_join_attempts  enable row level security;

-- ---------------- profiles ----------------
-- Users see and edit only their own profile. Admins can read all profiles
-- (alias, role, age band — there is nothing else to read).
create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check (id = (select auth.uid()));
create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()))
  with check (id = (select auth.uid()) or (select public.is_admin()));
-- No delete policy: deleting the auth user cascades to the profile.

-- ---------------- published content: public read, admin write ----------------
create policy categories_public_read on public.scenario_categories
  for select to anon, authenticated using (true);
create policy categories_admin_write on public.scenario_categories
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy scenarios_public_read on public.scenarios
  for select to anon, authenticated
  using (publication = 'published' or (select public.is_admin()));
create policy scenarios_admin_write on public.scenarios
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy scenario_versions_public_read on public.scenario_versions
  for select to anon, authenticated
  using (public.is_published_scenario(scenario_id) or (select public.is_admin()));
create policy scenario_versions_admin_write on public.scenario_versions
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy scenario_nodes_public_read on public.scenario_nodes
  for select to anon, authenticated
  using (public.is_published_scenario(scenario_id) or (select public.is_admin()));
create policy scenario_nodes_admin_write on public.scenario_nodes
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy scenario_sources_public_read on public.scenario_sources
  for select to anon, authenticated
  using (public.is_published_scenario(scenario_id) or (select public.is_admin()));
create policy scenario_sources_admin_write on public.scenario_sources
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy forecasts_public_read on public.forecasts
  for select to anon, authenticated
  using (is_published or (select public.is_admin()));
create policy forecasts_admin_write on public.forecasts
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy forecast_updates_public_read on public.forecast_updates
  for select to anon, authenticated
  using (
    exists (select 1 from public.forecasts f where f.id = forecast_id and f.is_published)
    or (select public.is_admin())
  );
create policy forecast_updates_admin_write on public.forecast_updates
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------- student-owned data: owner only ----------------
-- No educator, researcher or admin policies here. Educators reach
-- aggregates through public.class_progress_summary() only.
create policy scenario_progress_owner on public.scenario_progress
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy saved_scenarios_owner on public.saved_scenarios
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- The journal is private to its author. Full stop.
create policy journal_entries_owner on public.journal_entries
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- ---------------- classrooms ----------------
create policy classrooms_owner_or_member_read on public.classrooms
  for select to authenticated
  using (
    owner_id = (select auth.uid())
    or public.is_classroom_member(id)
    or (select public.is_admin())
  );
create policy classrooms_educator_insert on public.classrooms
  for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and (select public.current_app_role()) in ('educator', 'admin')
  );
create policy classrooms_owner_update on public.classrooms
  for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy classrooms_owner_delete on public.classrooms
  for delete to authenticated
  using (owner_id = (select auth.uid()));

-- ---------------- classroom_members ----------------
-- Students see their own membership; owners see the roster (aliases only).
-- No INSERT policy: joining happens only via public.join_classroom().
-- No UPDATE policy: re-joining with a new alias updates it.
create policy classroom_members_read on public.classroom_members
  for select to authenticated
  using (student_id = (select auth.uid()) or public.is_classroom_owner(classroom_id));
create policy classroom_members_leave_or_remove on public.classroom_members
  for delete to authenticated
  using (student_id = (select auth.uid()) or public.is_classroom_owner(classroom_id));

-- ---------------- assignments ----------------
create policy assignments_read on public.assignments
  for select to authenticated
  using (public.is_classroom_owner(classroom_id) or public.is_classroom_member(classroom_id));
create policy assignments_owner_insert on public.assignments
  for insert to authenticated
  with check (public.is_classroom_owner(classroom_id) and created_by = (select auth.uid()));
create policy assignments_owner_update on public.assignments
  for update to authenticated
  using (public.is_classroom_owner(classroom_id))
  with check (public.is_classroom_owner(classroom_id));
create policy assignments_owner_delete on public.assignments
  for delete to authenticated
  using (public.is_classroom_owner(classroom_id));

-- ---------------- assignment_submissions ----------------
-- Students manage their own submissions for classrooms they belong to.
-- Educators have NO direct read; they use assignment_submission_status(),
-- which hides reflection text unless share_reflection is true.
create policy submissions_student_read on public.assignment_submissions
  for select to authenticated
  using (student_id = (select auth.uid()));
create policy submissions_student_insert on public.assignment_submissions
  for insert to authenticated
  with check (student_id = (select auth.uid()) and public.is_assignment_member(assignment_id));
create policy submissions_student_update on public.assignment_submissions
  for update to authenticated
  using (student_id = (select auth.uid()))
  with check (student_id = (select auth.uid()) and public.is_assignment_member(assignment_id));
create policy submissions_student_delete_draft on public.assignment_submissions
  for delete to authenticated
  using (student_id = (select auth.uid()) and status = 'in_progress');

-- ---------------- lesson_plans ----------------
create policy lesson_plans_read on public.lesson_plans
  for select to anon, authenticated
  using (is_published or author_id = (select auth.uid()) or (select public.is_admin()));
create policy lesson_plans_educator_insert on public.lesson_plans
  for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and (select public.current_app_role()) in ('educator', 'admin')
  );
create policy lesson_plans_author_update on public.lesson_plans
  for update to authenticated
  using (author_id = (select auth.uid()) or (select public.is_admin()))
  with check (author_id = (select auth.uid()) or (select public.is_admin()));
create policy lesson_plans_author_delete on public.lesson_plans
  for delete to authenticated
  using (author_id = (select auth.uid()) or (select public.is_admin()));

-- ---------------- research ----------------
create policy research_projects_owner on public.research_projects
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

-- Private to the author unless is_shared; shared annotations are readable
-- by other researchers (and admins). Only the author can write.
create policy research_annotations_read on public.research_annotations
  for select to authenticated
  using (
    author_id = (select auth.uid())
    or (is_shared and (select public.current_app_role()) in ('researcher', 'admin'))
  );
create policy research_annotations_author_insert on public.research_annotations
  for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and (project_id is null or exists (
      select 1 from public.research_projects rp
      where rp.id = project_id and rp.owner_id = (select auth.uid())
    ))
  );
create policy research_annotations_author_update on public.research_annotations
  for update to authenticated
  using (author_id = (select auth.uid()))
  with check (author_id = (select auth.uid()));
create policy research_annotations_author_delete on public.research_annotations
  for delete to authenticated
  using (author_id = (select auth.uid()));

-- ---------------- classroom_join_attempts ----------------
-- RLS enabled with no policies: unreadable and unwritable by clients.

-- =====================================================================
-- RPC functions
-- =====================================================================

-- Join a classroom by code. The caller learns only the id and name of the
-- classroom they joined. A wrong code returns ZERO ROWS (not an exception:
-- raising would roll back the attempt log below), and more than 10 failed
-- attempts per hour per user are refused, so codes cannot be enumerated
-- (32^6 ≈ 1.07 billion possible six-character codes).
create or replace function public.join_classroom(code text, alias text)
returns table (classroom_id uuid, classroom_name text)
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_uid    uuid := auth.uid();
  v_code   text := upper(regexp_replace(coalesce(join_classroom.code, ''), '\s', '', 'g'));
  v_alias  text := btrim(coalesce(join_classroom.alias, ''));
  v_room   public.classrooms%rowtype;
  v_failed integer;
begin
  if v_uid is null then
    raise exception 'Sign in to join a classroom' using errcode = '42501';
  end if;
  if char_length(v_alias) < 1 or char_length(v_alias) > 40 then
    raise exception 'Alias must be 1-40 characters' using errcode = '22023';
  end if;

  select count(*) into v_failed
  from public.classroom_join_attempts a
  where a.user_id = v_uid and a.attempted_at > now() - interval '1 hour';
  if v_failed >= 10 then
    raise exception 'Too many attempts. Try again later.' using errcode = '54000';
  end if;

  if v_code !~ '^[A-HJ-NP-Z2-9]{6,10}$' then
    insert into public.classroom_join_attempts (user_id) values (v_uid);
    return; -- zero rows = not recognised
  end if;

  select * into v_room
  from public.classrooms c
  where c.join_code = v_code and c.archived_at is null;

  if not found then
    insert into public.classroom_join_attempts (user_id) values (v_uid);
    return; -- zero rows = not recognised
  end if;

  insert into public.classroom_members (classroom_id, student_id, alias)
  values (v_room.id, v_uid, v_alias)
  on conflict on constraint classroom_members_pkey do update set alias = excluded.alias;

  classroom_id := v_room.id;
  classroom_name := v_room.name;
  return next;
end;
$$;

-- Aggregate class progress for the classroom owner: counts only, and only
-- for scenarios that have been assigned to that classroom. Never returns
-- per-student rows, paths, saved-path names or any free text.
create or replace function public.class_progress_summary(p_classroom_id uuid)
returns table (
  assignment_id   uuid,
  scenario_id     text,
  title           text,
  member_count    integer,
  started_count   integer,
  completed_count integer,
  submitted_count integer
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not (public.is_classroom_owner(p_classroom_id) or public.is_admin()) then
    raise exception 'Not the owner of this classroom' using errcode = '42501';
  end if;

  return query
  with members as (
    select m.student_id from public.classroom_members m where m.classroom_id = p_classroom_id
  )
  select
    a.id,
    a.scenario_id,
    a.title,
    (select count(*) from members)::integer,
    (select count(*) from public.scenario_progress sp
       join members mm on mm.student_id = sp.user_id
      where sp.scenario_id = a.scenario_id)::integer,
    (select count(*) from public.scenario_progress sp
       join members mm on mm.student_id = sp.user_id
      where sp.scenario_id = a.scenario_id and sp.completed)::integer,
    (select count(*) from public.assignment_submissions s
       join members mm on mm.student_id = s.student_id
      where s.assignment_id = a.id and s.status = 'submitted')::integer
  from public.assignments a
  where a.classroom_id = p_classroom_id
  order by a.created_at;
end;
$$;

-- Per-student status for ONE assignment, for the classroom owner.
-- Identifies students by classroom alias only. Reflection text is returned
-- only when the student ticked share_reflection on a submitted piece of work.
create or replace function public.assignment_submission_status(p_assignment_id uuid)
returns table (
  student_alias text,
  status        public.submission_status,
  completed     boolean,
  ending        text,
  submitted_at  timestamptz,
  reflection    text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_classroom uuid;
begin
  select a.classroom_id into v_classroom from public.assignments a where a.id = p_assignment_id;
  if v_classroom is null or not (public.is_classroom_owner(v_classroom) or public.is_admin()) then
    raise exception 'Not the owner of this assignment' using errcode = '42501';
  end if;

  return query
  select
    m.alias,
    s.status,
    coalesce(s.completed, false),
    s.ending,
    s.submitted_at,
    case when s.status = 'submitted' and s.share_reflection then s.reflection else null end
  from public.classroom_members m
  left join public.assignment_submissions s
    on s.student_id = m.student_id and s.assignment_id = p_assignment_id
  where m.classroom_id = v_classroom
  order by m.alias;
end;
$$;

-- =====================================================================
-- Grants
--
-- Supabase grants table privileges to anon/authenticated by default and
-- relies on RLS (above) to filter rows. Function EXECUTE is tightened:
-- trigger functions are not callable, RPCs are for signed-in users only.
-- =====================================================================

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.guard_profile_role() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;

revoke execute on function public.join_classroom(text, text) from public, anon;
revoke execute on function public.class_progress_summary(uuid) from public, anon;
revoke execute on function public.assignment_submission_status(uuid) from public, anon;
grant execute on function public.join_classroom(text, text) to authenticated;
grant execute on function public.class_progress_summary(uuid) to authenticated;
grant execute on function public.assignment_submission_status(uuid) to authenticated;

-- Policy helpers must be executable by every role whose queries hit the
-- policies that call them (anon reads published content).
grant execute on function public.current_app_role() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_classroom_owner(uuid) to authenticated;
grant execute on function public.is_classroom_member(uuid) to authenticated;
grant execute on function public.is_assignment_member(uuid) to authenticated;
grant execute on function public.is_published_scenario(text) to anon, authenticated;

-- The join-attempt log is internal.
revoke all on table public.classroom_join_attempts from anon, authenticated;
