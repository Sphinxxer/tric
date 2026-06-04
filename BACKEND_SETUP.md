# TRIC Sports Academy Backend Setup

This project is prepared for Supabase on Vercel Hobby. The approved public frontend should stay visually stable while backend flows are connected and tested.

## Stack

- Frontend: Next.js on Vercel
- Auth: Supabase Auth with Google OAuth
- Database: Supabase Postgres
- Storage: Supabase Storage bucket for student photos
- Parent area: `/login`, `/dashboard`, `/applications`
- Admin area: hidden `/admin`, `/admin/login`, `/admin/dashboard`, `/admin/applications`
- Print: browser print pages under `/admin/applications/[id]/print`

## Environment Variables

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Add the same variables in Vercel Project Settings.

Never expose a Supabase service-role key in browser code.

## Supabase Project Setup

1. Create a Supabase project.
2. Add the project URL and anon key to `.env.local`.
3. Run `supabase/schema.sql` in the Supabase SQL editor.
4. Enable Google as an auth provider in Supabase Auth.
5. Add local and production callback URLs:
   - `http://localhost:3000/auth/callback`
   - `https://YOUR_DOMAIN/auth/callback`
6. Create the `student-photos` storage bucket.
7. Create the first admin user by logging in once with Google.
8. Update that user profile role to `admin`.

Example admin role update:

```sql
update public.profiles
set role = 'admin'
where email = 'admin@example.com';
```

## Database Tables

The schema creates:

- `profiles`
- `students`
- `applications`
- `admin_activity_log`

The `applications` table is unified for:

- `summer`
- `membership`
- `hourly`

Application statuses:

- `new`
- `reviewed`
- `approved`
- `rejected`
- `joined`
- `payment_pending`

Duplicate prevention is prepared for summer and membership using:

- logged-in `user_id`
- application type
- lowercase student/member name
- date of birth
- duplicate key such as preferred batch or timing

Hourly enquiries are not strictly duplicate-blocked.

## Storage Bucket

Create:

```text
student-photos
```

Recommended production setting: private bucket.

Current upload path:

```text
{user_id}/{student_id}/student-photo.{ext}
```

Frontend validation remains:

- JPG, PNG, WEBP
- max 2 MB

If the bucket is private, replace public photo URLs with signed URLs in a later hardening phase.

## RLS Direction

Security intent:

- Public visitors can browse the website.
- Parents must log in before submitting forms.
- Parents can insert and read only their own students/applications.
- Public users cannot read application records.
- Admin/staff users can read and update all records.
- Admin activity logs are insert/read for admin/staff only.

## Current Connected Flow

The form service layer is prepared in:

```text
lib/services/applications.ts
lib/services/unifiedApplications.js
lib/storage/studentPhotos.ts
```

The browser flow:

1. Checks Supabase env variables.
2. Checks that the user is logged in.
3. Runs existing frontend validation.
4. Inserts a `students` row.
5. Uploads summer student photo when supplied.
6. Inserts an `applications` row.
7. Shows success/error states without redesigning the frontend.

## Admin Routes

Unified admin routes:

```text
/admin
/admin/login
/admin/dashboard
/admin/applications
/admin/applications/[id]
/admin/applications/[id]/print
```

Legacy admin routes for the older separated table model may still exist in the codebase, but the new dashboard navigation uses the unified application model.

## Next Phase

Before production:

1. Run the schema in Supabase.
2. Configure Google OAuth.
3. Test parent Google login.
4. Test summer submission with photo.
5. Test membership submission.
6. Test hourly enquiry.
7. Test admin role access.
8. Test status updates.
9. Test A4 print output.
10. Decide whether the storage bucket should stay private and implement signed URLs if needed.
