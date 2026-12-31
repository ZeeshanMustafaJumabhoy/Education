-- Visitors who gave their name and contact on the welcome form.
-- Run once in the Supabase SQL editor.
create table public.signups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 30),
  contact text not null check (char_length(contact) between 5 and 100),
  created_at timestamptz not null default now()
);

-- Only the site's server (secret key) may use this table. No public policies.
alter table public.signups enable row level security;
revoke all on public.signups from anon, authenticated;
grant select, insert, delete on public.signups to service_role;

-- To reverse (this deletes every sign-up): drop the public.signups table.
