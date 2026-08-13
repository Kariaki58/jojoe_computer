# Supabase setup

Run these files **in order** in the Supabase SQL Editor
(Dashboard → SQL Editor → New query → paste → Run).

| # | File | What it does |
| --- | --- | --- |
| 1 | `01_schema.sql` | Creates the 7 tables |
| 2 | `02_policies.sql` | Enables Row Level Security and adds the policies |
| 3 | `03_storage.sql` | Creates the public `media` bucket for image uploads |
| 4 | `04_seed.sql` | Loads the starting content and adds your admin email |

No trigger functions are used anywhere. `updated_at` is written by the app on
every update.

## Then

1. Copy the keys into `.env.local` (see `.env.example` in the project root).
2. Restart `npm run dev`.
3. Go to `/login` and **Sign up** using the email you put in `public.admins`
   (step 1 of `04_seed.sql` — change it from the default before running).
4. You now have `/dashboard`.

If Supabase email confirmation is on, confirm the address from the email before
signing in — or turn it off under Authentication → Sign In / Providers → Email
while you are setting up.

## Adding another admin

```sql
insert into public.admins (email, full_name)
values ('someone@example.com', 'Their Name')
on conflict (email) do nothing;
```

Then have them sign up at `/login` with that exact address.

## Removing an admin

```sql
delete from public.admins where email = 'someone@example.com';
```

Their login still exists but `/dashboard` will refuse them. To kill the account
entirely, delete the user under Authentication → Users.

## How access works

- The **public key** is used in the browser. RLS lets it read only rows where
  `published = true`, and it cannot write anything, anywhere.
- The **secret key** is used only inside Server Actions on the server. It
  bypasses RLS, so every action checks for a signed-in admin before it runs.
- Customer submissions (contact form, shop orders) are inserted server-side.
  There is deliberately no public INSERT policy — otherwise anyone could write
  straight into your tables from a browser console.

## Changing the schema later

Add a new numbered file here (`05_...sql`, `06_...sql`) rather than editing the
existing ones, so the run order stays reproducible.
