-- Students on the same campus Wi-Fi can share a public IP. Keep the RPC and
-- email uniqueness constraint, but stop throttling or storing signup IPs.
create or replace function public.waitlist_signup(p_email text, p_college text)
returns void
language plpgsql security definer set search_path = public as $$
begin
  insert into public.waitlist_signups (email, college_name)
  values (lower(trim(p_email)), trim(p_college));
end;
$$;
