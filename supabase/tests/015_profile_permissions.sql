-- Run after migration 015 as a database admin. No data changes.
DO $$
DECLARE
  protected_column text;
BEGIN
  IF has_table_privilege('authenticated', 'public.profiles', 'INSERT')
    OR has_table_privilege('authenticated', 'public.profiles', 'DELETE')
    OR has_table_privilege('anon', 'public.profiles', 'INSERT')
    OR has_table_privilege('anon', 'public.profiles', 'UPDATE') THEN
    RAISE EXCEPTION 'Authenticated users can insert or delete profiles';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_insert'
  ) THEN
    RAISE EXCEPTION 'Client profile insert policy still exists';
  END IF;

  FOREACH protected_column IN ARRAY ARRAY['id', 'role', 'institution_id', 'canteen_id', 'wallet_balance', 'student_id'] LOOP
    IF has_column_privilege('authenticated', 'public.profiles', protected_column, 'UPDATE') THEN
      RAISE EXCEPTION 'Authenticated users can update protected profile column %', protected_column;
    END IF;
  END LOOP;

  IF NOT has_column_privilege('authenticated', 'public.profiles', 'fcm_token', 'UPDATE')
    OR NOT has_column_privilege('authenticated', 'public.profiles', 'push_subscription', 'UPDATE') THEN
    RAISE EXCEPTION 'Notification subscription updates lost access';
  END IF;

  IF NOT has_table_privilege('service_role', 'public.profiles', 'INSERT')
    OR NOT has_table_privilege('service_role', 'public.profiles', 'UPDATE') THEN
    RAISE EXCEPTION 'Trusted profile provisioning lost access';
  END IF;
END $$;
