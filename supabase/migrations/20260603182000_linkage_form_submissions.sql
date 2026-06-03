-- Linkage VA Hub form submissions.
-- Rollback, if needed:
--   drop table if exists public.training_signups;
--   drop table if exists public.va_applications;
--   drop table if exists public.business_intake_submissions;
--   drop table if exists public.job_post_submissions;

create extension if not exists pgcrypto;

create table if not exists public.job_post_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  work_email text not null,
  company text,
  roles text[] not null default '{}',
  va_count text not null,
  hours_per_week text not null,
  budget_rate text,
  description text,
  source_path text,
  payload jsonb not null default '{}'::jsonb
);

alter table public.job_post_submissions enable row level security;

drop policy if exists "Allow public job post submissions" on public.job_post_submissions;
create policy "Allow public job post submissions"
  on public.job_post_submissions
  for insert
  to anon
  with check (true);

create table if not exists public.business_intake_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  work_email text not null,
  company text,
  roles text[] not null default '{}',
  va_count text not null,
  hours_per_week text not null,
  budget_rate text,
  description text,
  source_path text,
  payload jsonb not null default '{}'::jsonb
);

alter table public.business_intake_submissions enable row level security;

drop policy if exists "Allow public business intake submissions" on public.business_intake_submissions;
create policy "Allow public business intake submissions"
  on public.business_intake_submissions
  for insert
  to anon
  with check (true);

create table if not exists public.va_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  location text not null,
  primary_role text not null,
  years_experience text not null,
  key_skills text,
  availability_type text not null,
  hourly_rate text,
  certification text not null,
  source_path text,
  payload jsonb not null default '{}'::jsonb
);

alter table public.va_applications enable row level security;

drop policy if exists "Allow public VA applications" on public.va_applications;
create policy "Allow public VA applications"
  on public.va_applications
  for insert
  to anon
  with check (true);

create table if not exists public.training_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  city text not null,
  experience_level text not null,
  role_track text not null,
  weekly_availability text,
  primary_goal text not null,
  source_path text,
  payload jsonb not null default '{}'::jsonb
);

alter table public.training_signups enable row level security;

drop policy if exists "Allow public training signups" on public.training_signups;
create policy "Allow public training signups"
  on public.training_signups
  for insert
  to anon
  with check (true);
