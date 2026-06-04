# Vercel Deploy Notes

This folder is a clean GitHub/Vercel-ready copy of the TRIC Sports Academy website.

## Deploy

1. Create a new GitHub repository.
2. Upload or push everything inside this folder.
3. Import the repository into Vercel.
4. Vercel should auto-detect Next.js.

## Build Settings

Use Vercel defaults:

```text
Framework Preset: Next.js
Install Command: npm install
Build Command: npm run build
Output Directory: .next
```

## Environment Variables

For frontend-only preview, the site can build without Supabase variables.

For login, forms, dashboard, and admin flows, add:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Supabase

Backend setup instructions are in:

```text
BACKEND_SETUP.md
supabase/schema.sql
```

## Important

- Do not upload `node_modules`.
- Do not upload `.next`.
- Do not commit `.env.local`.
- Public frontend design is already approved.
- Admin routes are hidden under `/admin`.
