-- =====================================================================
-- Duit Decoded: anonymous engagement schema for Supabase (Postgres)
-- Run once in Supabase Dashboard → SQL Editor → New query → Run.
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE / DROP POLICY IF EXISTS.
--
-- Privacy design
--   • No personal data: no names, emails, phone, IC, bank or card details.
--   • session_id is a random UUID generated in the visitor's browser.
--   • The public "anon" role can only INSERT rows. It cannot read, update or
--     delete anything. Campaign totals come from campaign_stats(), which only
--     you can run in the Supabase SQL Editor. Visitors cannot read any data.
--   • Read raw feedback comments in the Supabase dashboard (Table Editor),
--     which uses your private login, not the website.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- 1. Events ------------------------------------------------
create table if not exists public.events (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  session_id  uuid not null,
  name        text not null check (name in (
                'page_view','topic_view','quiz_start','quiz_complete',
                'calculator_interaction','calculator_complete',
                'scenario_select','instagram_click')),
  path        text check (char_length(path) <= 200),
  topic       text check (char_length(topic) <= 80),
  tool        text check (char_length(tool) <= 40),
  score       smallint check (score between 0 and 100),
  total       smallint check (total between 0 and 500),
  choice      text check (char_length(choice) <= 120),
  referrer    text check (referrer in ('instagram','other','direct'))
);
create index if not exists events_name_idx on public.events (name);
create index if not exists events_created_idx on public.events (created_at);

-- ---------- 2. Poll responses ---------------------------------------
create table if not exists public.poll_responses (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  session_id  uuid not null,
  topic       text not null check (char_length(topic) between 1 and 80)
);

-- ---------- 3. Feedback ---------------------------------------------
create table if not exists public.feedback (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  session_id  uuid not null,
  page        text not null check (char_length(page) between 1 and 80),
  helpful     boolean,
  learned     boolean,
  rating      smallint check (rating between 1 and 5),
  next_topic  text check (char_length(next_topic) <= 80),
  comment     text check (char_length(comment) <= 500)
);

-- ---------- 4. Row Level Security: insert-only for visitors -------------
alter table public.events          enable row level security;
alter table public.poll_responses  enable row level security;
alter table public.feedback        enable row level security;

revoke all on public.events, public.poll_responses, public.feedback from anon, authenticated;
grant insert on public.events, public.poll_responses, public.feedback to anon;

drop policy if exists "anon can insert events"   on public.events;
drop policy if exists "anon can insert poll"     on public.poll_responses;
drop policy if exists "anon can insert feedback" on public.feedback;
create policy "anon can insert events"   on public.events          for insert to anon with check (true);
create policy "anon can insert poll"     on public.poll_responses  for insert to anon with check (true);
create policy "anon can insert feedback" on public.feedback        for insert to anon with check (true);
-- No SELECT/UPDATE/DELETE policies exist, so visitors cannot read or change data.

-- ---------- 5. Aggregate stats (private: run in the Supabase SQL Editor) ---------
-- select public.campaign_stats();
create or replace function public.campaign_stats()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object(
    'total_visitors',          (select count(distinct session_id) from events where name = 'page_view'),
    'total_page_views',        (select count(*) from events where name = 'page_view'),
    'instagram_visitors',      (select count(distinct session_id) from events where name = 'page_view' and referrer = 'instagram'),
    'instagram_clicks',        (select count(*) from events where name = 'instagram_click'),
    'quiz_starts',             (select count(*) from events where name = 'quiz_start'),
    'quiz_completions',        (select count(*) from events where name = 'quiz_complete'),
    'average_quiz_score',      (select round(avg(score)::numeric, 1) from events where name = 'quiz_complete'),
    'calculator_interactions', (select count(*) from events where name = 'calculator_interaction'),
    'calculator_completions',  (select count(*) from events where name = 'calculator_complete'),
    'scenario_selections',     (select count(*) from events where name = 'scenario_select'),
    'poll_responses',          (select count(*) from poll_responses),
    'feedback_submissions',    (select count(*) from feedback),
    'average_rating',          (select round(avg(rating)::numeric, 2) from feedback where rating is not null),
    'top_topics', coalesce((
        select json_agg(t order by t.views desc) from (
          select topic, count(*)::int as views from events
          where name = 'topic_view' and topic is not null
          group by topic order by views desc limit 8) t), '[]'::json),
    'calculators', coalesce((
        select json_agg(c order by c.interactions desc) from (
          select tool,
                 count(*) filter (where name = 'calculator_interaction')::int as interactions,
                 count(*) filter (where name = 'calculator_complete')::int   as completions
          from events where tool is not null and name in ('calculator_interaction','calculator_complete')
          group by tool) c), '[]'::json),
    'poll_breakdown', coalesce((
        select json_agg(p order by p.votes desc) from (
          select topic, count(*)::int as votes from poll_responses group by topic) p), '[]'::json),
    'since', (select min(created_at) from events)
  );
$$;

revoke all on function public.campaign_stats() from public, anon, authenticated;
-- Not granted to anon: the public website cannot read campaign totals.
