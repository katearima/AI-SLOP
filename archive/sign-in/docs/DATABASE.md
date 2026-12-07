# Database & accounts

AI Reality Lab is **local-first**. Every educational feature works with no
database, no accounts and no API keys. Supabase is an *optional* add-on for
cross-device sync and (later) server-backed classrooms.

> **Testing status, honestly:** the Supabase path has **not** been run against a
> live Supabase instance or a real PostgreSQL server. Neither the Supabase CLI
> nor Docker nor Postgres was available in the development environment. Here is
> what *was* verified:
>
> - The SQL was reviewed line by line twice: table/RLS counts, policy coverage,
>   PL/pgSQL variable conflicts, and `OLD` access in INSERT triggers.
> - The sync engine (`src/lib/store/sync.ts`) passed unit tests against an
>   in-memory fake of the Supabase query builder. The tests covered first-link
>   merge, additions and deletions in both directions, last-write-wins
>   conflicts, the shared-computer "blocked" case, and the guarantee that
>   clearing local data never wipes the cloud.
> - The account page and `/auth/callback` were checked against the running dev
>   server in local mode.
>
> Before you rely on it, run `supabase db reset` locally and try the policy
> checks in [Verifying the policies](#verifying-the-policies).

---

## Two modes

| | Local mode (default) | Supabase mode (optional) |
|---|---|---|
| Enabled when | `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` unset | both set |
| Where data lives | `localStorage` in this browser (`arl:*` keys) | `localStorage` **and** your Supabase project |
| Accounts | none | email magic link (`/account`) |
| Network calls | none for user data | only to your Supabase project |
| Export / delete | `/account` → Export my data / Delete all my local data | same, plus optional "delete my synced copy" |

### How local mode works

`src/lib/store/local.ts` is a small reactive store over `localStorage`.
`src/lib/store/hooks.ts` exposes domain hooks such as `useProfile`,
`useProgress`, `useSaved` and `useJournal`. The UI only ever reads from this
store, in both modes.

### How Supabase mode works

- `src/lib/supabase/config.ts`: `isSupabaseConfigured()` and `getSupabaseConfig()`.
  They never throw; missing or malformed env vars just mean local mode.
- `src/lib/supabase/client.ts`: `getSupabaseBrowserClient()` uses
  `createBrowserClient` and returns `null` in local mode.
- `src/lib/supabase/server.ts`: `getSupabaseServerClient()` uses
  `createServerClient` with `next/headers` cookies and returns `null` in local
  mode.
- `src/app/auth/callback/route.ts` is where the magic link lands. It exchanges
  the PKCE `code` (or `token_hash`) for a session cookie and validates `next`
  against open redirects. It is rate-limited with `src/lib/rate-limit.ts`, which
  is an in-memory limiter held per server instance.
- `src/lib/store/sync.ts` plus `<SyncProvider/>` (`src/components/SyncProvider.tsx`)
  mirror four keys while a user is signed in:

  | localStorage key | table | conflict rule |
  |---|---|---|
  | `profile` (role, displayName, ageBand) | `profiles` | last write wins; on the first link the device's choices win and gaps are filled from the cloud |
  | `progress` | `scenario_progress` | per-scenario `updatedAt`, last write wins |
  | `saved` | `saved_scenarios` | set merge |
  | `journal` | `journal_entries` | per entry; the newer of the row's `updated_at` and the local change time wins |

  Sync is a three-way merge against the last-synced snapshot, which is stored
  in the `arl:sync-meta` key. That is why both additions *and* deletions
  propagate. Local changes are detected by polling every 5 s and on
  focus/visibility/storage events. The engine pulls on sign-in, on each page
  load, and when the tab regains focus (at most once a minute).

  Safety rules:
  - **Never push before a successful pull.** An unknown remote is never
    overwritten.
  - **Different account on the same browser means sync pauses** (status
    "blocked"). One student's local data is never merged into another
    student's account on a shared classroom computer.
  - **Clearing local data never deletes cloud data.** `clearAll()` also wipes
    `sync-meta`, so the next pull restores the cloud copy. For that reason the
    account page signs the user out before clearing. It offers a separate,
    explicit "also delete my synced copy" checkbox.
  - Admin roles are never pushed from or overwritten by a device.

  `quiz`, `my-forecasts`, `classrooms`, `memberships`, `research-notes`,
  `hypotheses` and `annotations` are **not synced yet**. They stay local.

---

## Schema overview

Migration file: `supabase/migrations/0001_init.sql`. Seed file: `supabase/seed.sql`
(the 12 "AI in Your Life" categories).

**People**
- `profiles`: one row per `auth.users` row, holding `display_alias`, `role`
  (`student | educator | researcher | admin | guest`) and `age_band`
  (`under-13 | 13-17 | 18-plus`). Nothing else. **Emails are never copied out
  of `auth.users`.** The signup trigger copies no metadata.

**Published content** (admin-written, publicly readable when published)
- `scenario_categories`
- `scenarios`: the database copy of curated content, with `publication` set to
  draft, published or archived.
- `scenario_versions`: immutable history (`scenario_id`, `version`, `content`
  jsonb, `published_by`, `published_at`, `note`).
- `scenario_nodes`, `scenario_sources`
- `forecasts`, `forecast_updates`: curated forecast questions and their
  probability history.
- `lesson_plans`: authored by educators, public once `is_published`.

**Student-owned data** (owner only)
- `scenario_progress`, `saved_scenarios`, `journal_entries`
- `assignment_submissions`: the student writes these. Educators reach them only
  through a function (see below).

**Classrooms**
- `classrooms`: owned by an educator. Has a 6–10 character `join_code` drawn
  from the same no-0/O/1/I alphabet as `classroomCode()`.
- `classroom_members`: rows are created **only** by `join_classroom()`.
- `assignments`
- `classroom_join_attempts`: internal brute-force throttle with no client access.

**Research**
- `research_projects`: private to their owner.
- `research_annotations`: private to their author unless `is_shared`.

User-state tables reference scenarios by **slug without a foreign key**,
because the app currently ships scenario content from `src/content`, not from
the `scenarios` table. Progress can therefore sync even while `scenarios` is
empty. Add FKs once the database becomes the content source of truth.

Every table has `created_at` and (where it is mutable) `updated_at`. The
`touch_updated_at` trigger keeps client-supplied timestamps, which
last-write-wins needs. It fills a timestamp in when the client didn't change
it, and clamps anything more than 5 minutes in the future so a skewed clock
can't win every conflict.

---

## Row Level Security: rationale

RLS is **enabled on every table** (19 of 19). With no matching policy, the
answer is "no rows".

| Who | Can read | Can write |
|---|---|---|
| Anyone (anon) | published scenarios, versions, nodes and sources; all categories; published forecasts and updates; published lesson plans | nothing |
| Student | the above, plus **their own** profile, progress, bookmarks, journal and submissions; classrooms they joined and their assignments | their own rows only; joining a class happens only via `join_classroom()` |
| Educator | the above, plus classrooms **they own**: the roster (aliases only) and assignments | their own classrooms, assignments and lesson plans |
| Researcher | the above, plus their own projects and annotations, and annotations other researchers marked `is_shared` | their own projects and annotations |
| Admin | all content, plus drafts and profiles (alias, role, age band) | scenarios, versions, nodes, sources, categories, forecasts and updates |

Key decisions:

1. **Journals are private, full stop.** `journal_entries` has one policy:
   `user_id = auth.uid()`. There is no educator, researcher or admin policy, and
   no function exposes journal text. (The project owner's service-role key
   bypasses RLS. That is inherent to Postgres, so guard that key.)

2. **Educators get aggregates, not surveillance.** Educators have no SELECT
   policy on `scenario_progress` or `assignment_submissions`. Instead there are
   two functions:
   - `class_progress_summary(classroom_id)` is `SECURITY DEFINER`, restricted to
     the owner, and returns **counts only**: members, started, completed and
     submitted, for each **assigned** scenario. It never returns paths,
     saved-path names or any free text.
   - `assignment_submission_status(assignment_id)` is restricted to the owner and
     returns, per student **alias**, the status, completion, ending and
     submitted time. Reflection text is returned **only** when the student
     submitted with `share_reflection = true`.

   Both use functions rather than views, because plain views run with their
   owner's rights and would bypass RLS for everyone.

3. **Researchers get nothing automatic.** No policy grants the researcher
   role any access to progress, journals, submissions or rosters. Research on
   student data needs a separate, consented, de-identified export pipeline.
   That is a deliberate non-feature.

4. **Joining a class can't be used to find classes.** There is no INSERT
   policy on `classroom_members`, and no SELECT on `classrooms` for
   non-members. `join_classroom(code, alias)` is a `SECURITY DEFINER` function
   for signed-in users only. It normalises the code and returns **only** the
   id and name of the class joined, or **zero rows** for a wrong code. It
   refuses after 10 failed attempts per user per hour. A wrong code returns zero
   rows instead of raising an exception, because raising would roll back the
   attempt log. There are 32⁶ ≈ 1 billion six-character codes, so throttled
   guessing is impractical.

5. **No self-promotion to admin.** A trigger blocks any change of `role` to
   `admin` unless an existing admin, the service role or the database owner
   makes it. Users may switch among student, educator, researcher and guest,
   just as they can in local mode. The educator role only lets you create
   classrooms, and a classroom grants nothing until students choose to join.

6. **No RLS recursion.** Cross-table checks such as `is_admin()`,
   `is_classroom_owner()`, `is_classroom_member()`, `is_assignment_member()`,
   `is_published_scenario()` and `current_app_role()` are `SECURITY DEFINER
   STABLE` functions with `search_path = ''`. Each one answers a question about
   the **caller** only.

7. **Minimal personal data.** The schema holds an alias, a role and an age
   band. The UI encourages nicknames and rejects aliases that look like email
   addresses. For `under-13`, the account page does not offer email sign-in. It
   explains that a teacher, parent or guardian should manage any account.

---

## Running the migrations

You need the [Supabase CLI](https://supabase.com/docs/guides/cli) (`npx supabase …`
works without a global install) and, for a local stack, Docker.

```bash
# Local development stack (Postgres + Auth + Studio in Docker)
npx supabase init            # once; creates supabase/config.toml (keep our migrations/ and seed.sql)
npx supabase start           # prints the local API URL and anon key
npx supabase db reset        # applies supabase/migrations/* then supabase/seed.sql

# Point the app at it
cp .env.example .env.local   # fill NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

Hosted project:

```bash
npx supabase link --project-ref <your-project-ref>
npx supabase db push         # applies pending migrations
# seed (optional): run supabase/seed.sql in the SQL editor, or:
psql "$DATABASE_URL" -f supabase/seed.sql
```

In the Supabase dashboard, under **Authentication → URL configuration**, add
`https://<your-site>/auth/callback` (and `http://localhost:3000/auth/callback`
for development) to the redirect allow-list. The magic link uses
`emailRedirectTo: <origin>/auth/callback?next=/account`.

To make the first admin, run this in the SQL editor:
`update public.profiles set role = 'admin' where id = '<auth user uuid>';`.
The editor runs as `postgres`, so the role guard allows it.

### Verifying the policies

After `db reset`, sign up two users (A, a student, and T, an educator) and check:

- A cannot `select` T's rows in `journal_entries` or `scenario_progress`. The
  query should return 0 rows, not an error.
- T creates a classroom. A calls `rpc('join_classroom', { code, alias })` and
  gets one row back. A wrong code returns 0 rows. After 10 wrong codes the
  function raises "Too many attempts".
- T calls `rpc('class_progress_summary', { p_classroom_id })` and gets counts.
  A calling the same function gets error 42501.
- `update profiles set role = 'admin' where id = auth.uid()` as A fails with
  42501.
- `select * from classrooms` as a user with no memberships returns 0 rows.

---

## Follow-ups (not done yet)

- **Session refresh in `proxy.ts`** (Next 16's replacement for middleware):
  refresh the Supabase session once per request. It is not strictly needed
  today, because auth is resolved client-side and the browser client refreshes
  tokens itself. It becomes necessary once Server Components read the session.
- Generated TypeScript types (`npx supabase gen types typescript`) for typed
  clients.
- Server-backed classrooms: wire `classrooms` and `memberships` to the tables
  and RPCs above.
- A shared rate-limit store, if the app is deployed on more than one instance.
