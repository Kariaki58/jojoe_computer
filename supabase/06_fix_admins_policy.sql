-- ============================================================================
-- JoJoe Computer Services — 06. Fix the admins policy (recursion)
-- Run this in the SQL Editor. Safe to run at any time.
--
-- WHY THIS EXISTS
-- The SELECT policy on public.admins in 02_policies.sql checked membership by
-- querying public.admins — the same table the policy is attached to. Postgres
-- applies the policy again while evaluating that subquery, which is infinite
-- recursion (error 42P17), so the query fails instead of returning a row.
--
-- The symptom was a redirect loop on /dashboard: the app could not confirm the
-- signed-in user was an admin, sent them to /login, and the middleware sent
-- them straight back.
--
-- THE FIX
-- A user may read their OWN row. That is not recursive, and it is all the
-- membership check needs. It also makes the `exists (select 1 from admins …)`
-- subqueries in every other table's policy work correctly.
-- ============================================================================

drop policy if exists "admins readable by admins" on public.admins;

create policy "admins can read their own row"
  on public.admins for select
  to authenticated
  using (email = (auth.jwt() ->> 'email'));
