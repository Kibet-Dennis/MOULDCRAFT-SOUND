create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 120),
  email text not null check (
    char_length(email) between 3 and 254
    and email = lower(email)
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  ),
  phone text check (phone is null or char_length(phone) <= 40),
  service text not null check (
    service in (
      'Professional Audio',
      'Visual Production',
      'Electrical Solutions',
      'Multiple services',
      'Something else'
    )
  ),
  event_date date,
  venue text check (venue is null or char_length(venue) <= 300),
  message text not null check (char_length(btrim(message)) between 10 and 5000),
  status text not null default 'new' check (
    status in ('new', 'contacted', 'in_progress', 'completed', 'archived')
  ),
  created_at timestamptz not null default now()
);

create index if not exists quote_requests_created_at_idx
  on public.quote_requests (created_at desc);
create index if not exists quote_requests_status_created_at_idx
  on public.quote_requests (status, created_at desc);

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.quote_requests enable row level security;
alter table public.admins enable row level security;

revoke all on public.quote_requests from public, anon, authenticated;
revoke all on public.admins from public, anon, authenticated;

grant insert (name, email, phone, service, event_date, venue, message)
  on public.quote_requests to anon, authenticated;
grant select on public.quote_requests to authenticated;
grant update (status) on public.quote_requests to authenticated;
grant select on public.admins to authenticated;

create policy "Anyone can submit a quote request"
  on public.quote_requests
  for insert
  to anon, authenticated
  with check (status = 'new');

create policy "Admins can read quote requests"
  on public.quote_requests
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admins
      where admins.user_id = (select auth.uid())
    )
  );

create policy "Admins can update quote status"
  on public.quote_requests
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admins
      where admins.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.admins
      where admins.user_id = (select auth.uid())
    )
  );

create policy "Admins can read their own membership"
  on public.admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));
