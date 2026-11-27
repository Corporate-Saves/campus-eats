# Open Task and Bug Audit

Track requested work here until each item is verified and closed. Add new reports with an ID, status, evidence, and acceptance checks. Keep completed items in this file for audit history.

## Decisions

- **D-001 — One profile table.** Keep `public.profiles` as the shared profile table for students, staff, owners, and admins. Role-specific pages do not require separate databases or profile tables. Revisit only if roles need substantial distinct data or users need multiple simultaneous roles.

## Open requests

### SEC-001 — Prevent users from assigning themselves privileged roles

- **Status:** Implemented in code; database deployment and live verification pending
- **Priority:** Critical
- **Reported:** 2026-11-25
- **Request:** Fix profile role escalation.
- **Evidence:** `supabase/migrations/001_initial_schema.sql` allows an authenticated user to insert or update their own `profiles` row without restricting `role`, `institution_id`, `canteen_id`, or `wallet_balance`. `src/app/api/auth/register-profile/route.ts` accepts a client-supplied `userId` and uses the service role to upsert that profile, including overwriting an existing profile.
- **Acceptance checks:** Users cannot create or change their own privileged role, tenant, canteen, or wallet balance through direct Supabase calls or the registration API. Legitimate student signup still works with and without an immediate session. Authorized admin role assignment and institution invites still work. Add a focused regression check for unauthorized profile writes.
- **Implementation:** `supabase/migrations/015_lock_profile_writes.sql` revokes direct identity and balance writes while preserving owner-scoped notification updates. Student signup now validates and creates the profile server-side without accepting a client user ID. `supabase/tests/015_profile_permissions.sql` checks database grants after deployment.
- **Remaining check:** Apply migration 015, run the SQL permission check, and test student signup against a Supabase project.

### AUTH-001 — Separate entry pages for student, staff, owner, and admin

- **Status:** Implemented in code; invitation smoke test pending
- **Priority:** High
- **Reported:** 2026-11-25
- **Request:** Provide distinct login and registration/onboarding pages for staff, owners, and admins instead of sending every role through the student pages.
- **Previous behavior:** `/login` was shared; `/register` created student accounts. Institution admins were invited by a super admin. Owners were assigned by an institution admin after account creation. No dedicated staff onboarding flow existed.
- **Acceptance checks:** Each role gets a clearly labeled entry path and an appropriate onboarding flow. Student self-registration remains student-only. Staff, owner, and admin accounts require an authorized invite or assignment; selecting a page or role cannot grant privilege. Successful login routes users by their stored profile role. Unknown or mismatched roles receive a clear error without changing account data.
- **Implementation:** Added `/student`, `/staff`, `/owner`, and `/admin` login and registration routes. Staff, owner, and admin registration uses invitations and stored roles; institution admins can assign or invite staff and owners from the canteens page. Kept `/login` and `/register` for existing links.
- **Remaining check:** Allow role registration URLs in Supabase Auth redirect settings, then test invitation activation and wrong-role login against a Supabase project.

## Change log

- **2026-11-25:** Created audit; recorded D-001, SEC-001, and AUTH-001.
- **2026-11-25:** Implemented both requests. TypeScript, targeted ESLint, and standard Next production build passed. Live Supabase checks pending; local Docker unavailable.
