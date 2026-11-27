-- Profile identity, role, tenant, canteen, and balance are server-managed.
REVOKE INSERT, UPDATE, DELETE ON public.profiles FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS profiles_insert ON public.profiles;

-- Device subscriptions remain writable by their owner under profiles_update RLS.
GRANT UPDATE (fcm_token, push_subscription) ON public.profiles TO authenticated;
