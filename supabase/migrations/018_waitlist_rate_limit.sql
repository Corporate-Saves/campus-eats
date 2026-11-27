-- Per-IP throttle on waitlist signups. A burst of real students (e.g. a
-- professor sharing the link in class) is unaffected — only a single IP
-- spamming fake emails gets blocked.
alter table public.waitlist_signups add column if not exists ip_address text;

-- Inserts now only happen through waitlist_signup() below, which runs as
-- the table owner (security definer) and enforces the throttle first.
-- Anon can no longer insert into the table directly.
drop policy if exists "Anyone can join the waitlist" on public.waitlist_signups;

-- ponytail: 5 signups / 10 min per IP is a placeholder, tune with real abuse data
create or replace function public.waitlist_signup(p_email text, p_college text)
returns void
language plpgsql security definer set search_path = public as $$
declare
  v_ip text;
  v_recent_count int;
begin
  v_ip := split_part(current_setting('request.headers', true)::json->>'x-forwarded-for', ',', 1);

  select count(*) into v_recent_count
  from public.waitlist_signups
  where ip_address = v_ip
    and created_at > now() - interval '10 minutes';

  if v_recent_count >= 5 then
    raise exception 'rate_limited' using errcode = '42901';
  end if;

  insert into public.waitlist_signups (email, college_name, ip_address)
  values (p_email, p_college, v_ip);
end;
$$;

grant execute on function public.waitlist_signup(text, text) to anon;
