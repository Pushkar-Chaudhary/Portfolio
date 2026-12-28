-- One row per visitor per day (Nepal time). No names, addresses or IPs:
-- `visitor` is a random id the browser makes up.
create table if not exists public.visits (
  visitor uuid not null,
  day date not null default (now() at time zone 'Asia/Kathmandu')::date,
  country text check (country ~ '^[A-Z]{2}$'),
  views integer not null default 0,
  last_seen timestamptz not null default now(),
  primary key (visitor, day)
);

create index if not exists visits_day_idx on public.visits (day);
create index if not exists visits_last_seen_idx on public.visits (last_seen desc);

-- Nobody reads or writes the table directly, only through the two functions.
alter table public.visits enable row level security;
revoke all on public.visits from anon, authenticated;

create or replace function public.record_visit(p_visitor uuid, p_country text, p_view boolean)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from public.visits where day < (now() at time zone 'Asia/Kathmandu')::date - 60;
  insert into public.visits as v (visitor, country, views)
  values (p_visitor, p_country, case when p_view then 1 else 0 end)
  on conflict (visitor, day) do update set
    country = coalesce(excluded.country, v.country),
    views = v.views + excluded.views,
    last_seen = now();
$$;

-- `p_me` is the person looking, who should not be their own "last visitor".
create or replace function public.visitor_numbers(p_me uuid default null)
returns json
language sql
stable
security definer
set search_path = ''
as $$
  with recent as (
    select *, day = (now() at time zone 'Asia/Kathmandu')::date as is_today
    from public.visits
    where day > (now() at time zone 'Asia/Kathmandu')::date - 30
  )
  select json_build_object(
    'active', (select count(distinct visitor) from recent where last_seen > now() - interval '5 minutes'),
    'today', (select json_build_object('visitors', count(*), 'views', coalesce(sum(views), 0)) from recent where is_today),
    'month', (select json_build_object('visitors', count(distinct visitor), 'views', coalesce(sum(views), 0)) from recent),
    'last', (
      select json_build_object('country', country, 'at', floor(extract(epoch from last_seen) * 1000))
      from recent
      where country is not null and visitor is distinct from p_me
      order by last_seen desc
      limit 1
    )
  );
$$;

revoke all on function public.record_visit(uuid, text, boolean) from public;
revoke all on function public.visitor_numbers(uuid) from public;
grant execute on function public.record_visit(uuid, text, boolean) to anon, authenticated;
grant execute on function public.visitor_numbers(uuid) to anon, authenticated;
