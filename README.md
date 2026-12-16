# Mouldcraft Sound

Premium, responsive company website built with Next.js, TypeScript, React,
Tailwind CSS, Lucide React, Framer Motion and React Hook Form. Supabase provides
quote-request storage and authenticated enquiry management.

## Run locally

Install Node.js 20.9 or newer, then:

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run typecheck` and `npm run build` to
validate a production deployment. Website media is stored in `public/assets`.

## Connect Supabase

1. Create a Supabase project and open its SQL Editor.
2. Run [`supabase/migrations/20260702090000_create_quote_requests.sql`](./supabase/migrations/20260702090000_create_quote_requests.sql).
   It creates the request and admin tables, indexes, grants and row-level
   security policies. Public visitors can submit new requests; only explicitly
   listed admins can read requests and change their status.
3. In Supabase Authentication, create an account for each team member allowed
   to access the dashboard. Public sign-up is not implemented.
4. Add each approved user's Auth UUID to `public.admins` in the SQL Editor:

   ```sql
   insert into public.admins (user_id)
   values ('AUTH_USER_UUID');
   ```

5. Copy the project's URL and anon/public key from Supabase into `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-public-anon-key
   ```

   Never put a Supabase service-role key in this app or in a `NEXT_PUBLIC_`
   variable. The database policies are the access-control boundary.
6. Start the app and visit `/admin/login`. The authorized dashboard at `/admin`
   lists the latest 100 requests and lets admins update request status.

The quote form posts to a server-side route, validates the submitted values,
and saves them through Supabase. It does not claim success if Supabase is
unconfigured or the database write fails.

## Deploy to Vercel

Import the project into Vercel as a Next.js app. Add
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the required
Vercel environments, then deploy. Keep the Supabase migration applied to the
same project used by the deployment. Set the Supabase Auth Site URL to the
deployed site URL.

Service content and portfolio media are modular under `src/features/services`
and `public/assets`. Contact information and brand styling remain editable in
the app source and stylesheet.
