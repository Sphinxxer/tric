# TRIC Sports Academy Website

Frontend and backend-ready Next.js website for TRIC Sports Academy, Tirupur.

## Local Setup

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Supabase Setup

Copy environment variables into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Then follow `BACKEND_SETUP.md`.

The Supabase schema is in:

```text
supabase/schema.sql
```

## Main Routes

Public:

```text
/
/programs
/facilities
/about
/apply
/contact
```

Parent:

```text
/login
/dashboard
/applications
/applications/[id]
```

Admin:

```text
/admin
/admin/login
/admin/dashboard
/admin/applications
/admin/applications/[id]
/admin/applications/[id]/print
```

## Notes

- Public frontend design is approved and should not be redesigned during backend work.
- Google OAuth is the intended parent login method.
- Admin routes are intentionally not linked from the public header.
- Student photos use the `student-photos` Supabase Storage bucket.
- Print views use browser print and A4 CSS.
