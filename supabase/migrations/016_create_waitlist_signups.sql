-- Stores pre-launch interest submissions from the public landing page.
create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  college_name text not null,
  created_at timestamptz not null default now(),
  constraint waitlist_signups_email_key unique (email),
  constraint waitlist_signups_email_not_blank check (char_length(trim(email)) > 3),
  constraint waitlist_signups_college_name_not_blank check (char_length(trim(college_name)) > 1)
);

comment on table public.waitlist_signups is 'Early-access registrations from the campusEats landing page.';

alter table public.waitlist_signups enable row level security;

-- The landing page only needs to create sign-ups. It must never be able to
-- read other students' addresses or modify existing registrations.
create policy "Anyone can join the waitlist"
  on public.waitlist_signups
  for insert
  to anon
  with check (true);

create index if not exists waitlist_signups_created_at_idx
  on public.waitlist_signups (created_at desc);
