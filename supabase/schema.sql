-- TRIC Sports Academy Supabase schema
-- Run this file in the Supabase SQL editor after creating the project.
-- Public users authenticate with Google. Admin/staff access hidden /admin routes.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  role text not null default 'parent',
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint profiles_role_check check (role in ('parent', 'admin', 'staff', 'viewer'))
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  dob date,
  age integer,
  gender text,
  photo_url text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  application_no text unique not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  application_type text not null,
  status text not null default 'new',
  preferred_batch text,
  preferred_time text,
  preferred_date date,
  session_month text,
  skill_level text,
  membership_type text,
  form_data jsonb not null default '{}'::jsonb,
  admin_notes text,
  submitted_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  student_name_key text,
  student_dob date,
  duplicate_key text not null default '',
  constraint applications_type_check check (
    application_type in ('summer', 'membership', 'hourly')
  ),
  constraint applications_status_check check (
    status in ('new', 'reviewed', 'approved', 'rejected', 'joined', 'payment_pending')
  )
);

create table if not exists public.admin_activity_log (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references auth.users(id) on delete set null,
  application_id uuid references public.applications(id) on delete cascade,
  action text not null,
  created_at timestamp with time zone not null default now()
);

create unique index if not exists applications_duplicate_guard_idx
on public.applications (
  user_id,
  application_type,
  student_name_key,
  student_dob,
  duplicate_key
)
where application_type in ('summer', 'membership')
  and student_name_key is not null
  and student_dob is not null;

create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists students_user_id_idx on public.students (user_id);
create index if not exists students_full_name_idx on public.students (lower(full_name));
create index if not exists applications_user_id_idx on public.applications (user_id);
create index if not exists applications_student_id_idx on public.applications (student_id);
create index if not exists applications_type_idx on public.applications (application_type);
create index if not exists applications_status_idx on public.applications (status);
create index if not exists applications_submitted_at_idx on public.applications (submitted_at desc);
create index if not exists admin_activity_application_idx on public.admin_activity_log (application_id);

create or replace function public.is_admin_or_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('admin', 'staff')
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, avatar_url, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.email,
    new.raw_user_meta_data ->> 'avatar_url',
    coalesce(new.raw_user_meta_data ->> 'role', 'parent')
  )
  on conflict (id) do update set
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    email = coalesce(excluded.email, public.profiles.email),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_students_updated_at on public.students;
create trigger set_students_updated_at before update on public.students
for each row execute function public.set_updated_at();

drop trigger if exists set_applications_updated_at on public.applications;
create trigger set_applications_updated_at before update on public.applications
for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.applications enable row level security;
alter table public.admin_activity_log enable row level security;

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
on public.profiles for insert to authenticated
with check (id = auth.uid());

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles for select to authenticated
using (id = auth.uid());

drop policy if exists "Users can update own parent profile" on public.profiles;
create policy "Users can update own parent profile"
on public.profiles for update to authenticated
using (id = auth.uid())
with check (id = auth.uid() and role = 'parent');

drop policy if exists "Staff can read profiles" on public.profiles;
create policy "Staff can read profiles"
on public.profiles for select to authenticated
using (public.is_admin_or_staff());

drop policy if exists "Staff can update profiles" on public.profiles;
create policy "Staff can update profiles"
on public.profiles for update to authenticated
using (public.is_admin_or_staff())
with check (public.is_admin_or_staff());

drop policy if exists "Parents can insert own students" on public.students;
create policy "Parents can insert own students"
on public.students for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists "Parents can read own students" on public.students;
create policy "Parents can read own students"
on public.students for select to authenticated
using (user_id = auth.uid());

drop policy if exists "Staff can read students" on public.students;
create policy "Staff can read students"
on public.students for select to authenticated
using (public.is_admin_or_staff());

drop policy if exists "Staff can update students" on public.students;
create policy "Staff can update students"
on public.students for update to authenticated
using (public.is_admin_or_staff())
with check (public.is_admin_or_staff());

drop policy if exists "Parents can insert own applications" on public.applications;
create policy "Parents can insert own applications"
on public.applications for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists "Parents can read own applications" on public.applications;
create policy "Parents can read own applications"
on public.applications for select to authenticated
using (user_id = auth.uid());

drop policy if exists "Staff can read applications" on public.applications;
create policy "Staff can read applications"
on public.applications for select to authenticated
using (public.is_admin_or_staff());

drop policy if exists "Staff can update applications" on public.applications;
create policy "Staff can update applications"
on public.applications for update to authenticated
using (public.is_admin_or_staff())
with check (public.is_admin_or_staff());

drop policy if exists "Staff can insert activity logs" on public.admin_activity_log;
create policy "Staff can insert activity logs"
on public.admin_activity_log for insert to authenticated
with check (public.is_admin_or_staff());

drop policy if exists "Staff can read activity logs" on public.admin_activity_log;
create policy "Staff can read activity logs"
on public.admin_activity_log for select to authenticated
using (public.is_admin_or_staff());

comment on table public.profiles is
  'TRIC Auth profiles. Roles: parent, admin, staff, viewer.';

comment on table public.students is
  'Student/member identity records connected to authenticated parent users.';

comment on table public.applications is
  'Unified application table for summer, membership, and hourly enquiry flows.';

comment on table public.admin_activity_log is
  'Lightweight audit log for admin status changes and future admin actions.';

-- Storage setup notes:
-- 1. Create a Supabase Storage bucket named student-photos.
-- 2. Recommended production setting: private bucket.
-- 3. Current browser helper stores files at:
--    {user_id}/{student_id}/student-photo.{ext}
-- 4. Keep frontend validation at JPG, PNG, WEBP and max 2 MB.
-- 5. If using a private bucket, replace public URL reads with signed URLs.
