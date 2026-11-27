-- Exposes aggregate counts only (no rows/emails) for the public landing page.
create or replace function public.waitlist_total_count()
returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.waitlist_signups;
$$;

create or replace function public.waitlist_college_count(p_college text)
returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.waitlist_signups
  where lower(trim(college_name)) = lower(trim(p_college));
$$;

grant execute on function public.waitlist_total_count() to anon;
grant execute on function public.waitlist_college_count(text) to anon;
