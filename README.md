# Duit Decoded: official website

**Making Money Make Sense.** A financial literacy site for Malaysian university students, built with React, TypeScript, Tailwind CSS and Vite.

## What's inside

| Page | Route | Highlights |
|---|---|---|
| Home | `/` | Hero, "What's going on with your money?" shortcuts, site search, Reality Check, topics, games, calculators, Reels, poll |
| Decode Your Money | `/decode`, `/decode/:slug` | 20 guides with search (`?q=`) and categories (`?cat=`). Each guide has four parts: Learn, See it, Use it, Check. Progress is **saved only in the visitor's browser** |
| Money Tools | `/tools` (`#budget`, `#instalment`, `#epf`, `#subscriptions`) | 4 live calculators. **Inputs are never saved or sent** |
| Money IQ | `/quiz` | 19 questions one at a time, instant feedback, saved progress, score by topic, share, restart |
| What Would You Do? | `/scenarios` | 6 story-style scenarios × 3 choices, consequences, the more informed choice and why, a takeaway |
| Money Reality Check | `/reality-check` | Before-you-buy check: four example students, what's left, total cost, monthly payment, month-by-month cash flow, buy now vs save first, trade-offs. Runs in the browser; nothing saved or sent |
| My Money Dashboard | `/dashboard` | Monthly income, expenses, savings, breakdown chart, six-month history, what-if slider. **Saved only in the visitor's browser** |
| Money Forecast | `/forecast` | Estimates if money lasts until the next income, from the dashboard's numbers. Plain arithmetic in `src/lib/forecast.ts`, what-if, purchase log. **Saved only in the visitor's browser** |
| Goal Getter | `/goals` | Savings goals with monthly and weekly amounts and progress. **Saved only in the visitor's browser** |
| Challenges | `/challenges` (`#rm50`, `#spot-the-scam`, …) | Five challenges, a weekly challenge and badges. Saved only in the browser |
| Money Multiverse | `/multiverse` | Branching month-long story, five endings, rewind to any decision |
| Money Mirror | `/money-mirror` | Ten questions, four money personalities, a downloadable share card. **Answers are never saved or sent** |
| Search | `/search?q=` | Searches guides, tools, money words, challenges and stories. Not listed on search engines |
| Money Slang Decoder | `/glossary` | 26 money terms with search and groups (`?q=`, `?group=`) |
| About | `/about` | Mission, who it's for, non-affiliation and educational disclaimer (`#disclaimer`) |
| Privacy notice | `/privacy` | What is and isn't collected |

There is **no public dashboard**. To see campaign totals privately, sign in to Supabase and run `select public.campaign_stats();` in the SQL Editor.

Key files:
- `src/config.ts`: **Instagram username**, the date sources were checked, and environment settings
- `src/data/topics.ts`: topic content and official sources
- `src/data/reels.ts`: Reel cards. **Paste each Reel's Instagram URL here**
- `src/data/quiz.ts`, `src/data/scenarios.ts`: quiz questions and scenarios
- `src/data/nav.ts`: menu groups (Learn, Plan, Play) and the list of routes built for GitHub Pages
- `src/data/challenges.ts`: challenges, scam messages and weekly challenges
- `src/lib/money.ts`, `goals.ts`, `challenges.ts`, `search.ts`: logic for the new pages (pure functions, unit-tested)
- `src/lib/storage.ts`: everything saved in the visitor's browser (also listed on the Privacy page)
- `src/data/glossary.ts`: Money Slang Decoder terms
- `src/lib/calc.ts`, `src/lib/reality.ts`: calculator and Reality Check maths (pure functions, unit-tested)
- `src/features/multiverse/`: **Money Multiverse** story and engine; see its README to edit the story
- `src/features/mirror/`: **Money Mirror** questions and points (`questions.ts`), result text (`personalities.ts`), scoring (`engine.ts`), drawings (`art.tsx`) and share card (`card.ts`)
- `src/index.css`: **the Liquid Glass design system**. Colours, fonts and glass settings are at the top (`@theme`, `:root`); shared pieces follow: `.card`, `.glass`, `.deep` (dark green), `.tile`, `.btn-primary`, `.option`, `.chip-btn`, `.field`, `.figure` (big numbers). Use these on new pages instead of one-off styles
- `src/lib/glass.ts`: scroll reveals, pointer light and counting numbers. All switch off when a visitor prefers reduced motion
- `src/components/InstalmentBreakdown.tsx`: the homepage RM100 × 6 visual
- `src/lib/analytics.ts`: GA4 and Supabase event tracking
- `supabase/schema.sql`: database tables, security rules and the stats function

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # calculation and content tests
npm run build      # production build in dist/
npm run preview    # serve the production build
```

The site runs fully without any keys. Analytics simply stay off.

## Configuration placeholders

1. **Instagram:** in `src/config.ts`, set `instagramUsername: 'your_handle'` (without @). Until then, links show "Instagram link coming soon".
2. **Reel links:** in `src/data/reels.ts`, set each `url` to the Reel's `https://www.instagram.com/reel/...` link. Empty URLs show "Reel link coming soon".
3. **Environment variables:** copy `.env.example` to `.env.local` and fill in:

| Variable | Where to find it |
|---|---|
| `VITE_GA_MEASUREMENT_ID` | Google Analytics → Admin → Data streams → your web stream → Measurement ID (`G-XXXXXXX`) |
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → `anon` `public` key |

> 🔐 **Never** put the Supabase `service_role` key, database password or any other secret in this project. Every `VITE_` variable is bundled into public JavaScript. The anon key is designed to be public: the database rules in `schema.sql` only let it **insert** anonymous rows and call the aggregate stats function. `.env` files are git-ignored.

## Supabase setup (about 5 minutes)

1. Create a free project at supabase.com.
2. Open **SQL Editor → New query**, paste all of `supabase/schema.sql`, and click **Run**.
3. Copy the Project URL and anon key into `.env.local` (and into your hosting provider's environment variables).
4. Restart `npm run dev` and browse the site. To see totals, run `select public.campaign_stats();` in the Supabase SQL Editor (private, signed in).

**Tables**

| Table | Columns | Purpose |
|---|---|---|
| `events` | `session_id`, `name`, `path`, `topic`, `tool`, `score`, `total`, `choice`, `referrer`, `created_at` | Page and topic views, quiz starts and completions (score %), calculator interactions and completions, scenario choices, Instagram clicks |
| `poll_responses` | `session_id`, `topic`, `created_at` | "What should we decode next?" votes |
| `feedback` | `session_id`, `page`, `helpful`, `learned`, `rating` 1–5, `next_topic`, `comment` ≤ 500, `created_at` | Anonymous feedback |

- Row Level Security is on for all three tables. Visitors can only insert rows.
- `campaign_stats()` returns totals only and never individual rows or comments. Visitors can't call it; only you can, in the SQL Editor.
- To read comments, use the Supabase **Table Editor** (your private login).
- `session_id` is a random UUID made in the visitor's browser. No names, emails, phone numbers, IC, bank details, passwords or OTPs are ever collected. The comment box also blocks obvious phone numbers, emails and 6-digit codes.

## GA4 events

When `VITE_GA_MEASUREMENT_ID` is set, these events are sent to GA4:

- `page_view`, `topic_view`, `quiz_start`
- `quiz_complete` (score)
- `calculator_interaction`, `calculator_complete` (tool)
- `scenario_select` (choice)
- `poll_submit`, `feedback_submit`
- `instagram_click` (placement)

To measure Instagram referrals reliably, add `?utm_source=instagram` to the link in your bio and stories, for example `https://your-site.com/?utm_source=instagram`.

## Search engines (SEO)

- **Titles and descriptions:** `src/data/seo.ts`
- **Sitemap:** `public/sitemap.xml` (published at `/sitemap.xml`)
- **Crawler rules:** `public/robots.txt`
- **Sharing image:** `public/og-image.png` (1200 × 630)
- **Google Search Console tag:** the two `google-site-verification` lines in the `<head>` of `index.html` (old address first, then duitdecoded.my). Keep both.

Adding a page? Add it to `src/data/seo.ts` and `public/sitemap.xml`. `npm test` fails if either is missing.

## Scam Shield (`/scam-shield`)

- **Message check:** `src/features/shield/message.ts` puts the layers together: single warning signs (same file), whole-message stories and pressure (`stories.ts`), wording (`wording.ts`), links (`link.ts`), then the risk result (`levels.ts`).
- **Wording model:** a small word list learned from `tests/shield/cases.ts` and `everyday.ts`. It runs in the browser: no AI service, no key. After adding examples, run `npm run train:shield`. `npm run train:shield -- --check` marks it on messages it hasn't seen.
- **Found a scam it missed?** Add it (with names, numbers and links changed) to `WORK` in `tests/shield/cases.ts`, run `npm run train:shield`, then `npm test`. Never add to or train on `CHECK`: it's the exam that shows how well unseen scams are caught.
- **Picture tests:** `tests/shield/README.md`
- **Link rules and the list of real brand addresses:** `src/features/shield/link.ts`
- **Alerts:** `src/features/shield/alerts.ts` (steps for adding one are at the top of the file)
- **Hotlines and emergency steps:** `src/features/shield/sources.ts`. Re-check these often and update `shieldCheckedOn` in `src/config.ts`.
- **Screenshot reader:** Tesseract, served from this site. `scripts/copy-ocr.mjs` copies it into `public/ocr` before every build.
- **Privacy:** nothing a visitor checks is saved or sent. No API keys and no paid services are used.

## Deploy

**GitHub Pages (current live site)**

Live address: **https://duitdecoded.my/** (repository `duitdecoded/duitdecoded.github.io`)

**Custom domain:** `public/CNAME` holds the domain and is uploaded with every publish. Don't delete it: GitHub Pages would drop the domain. GitHub sends visitors from the old `duitdecoded.github.io` address to the new one. The domain is registered with Exabytes, and its DNS records point to GitHub Pages.

To publish your latest changes:

```bash
npm run deploy:pages
```

- This builds the site and uploads it to the `gh-pages` branch.
- GitHub republishes within 1–2 minutes.
- `scripts/pages-routes.mjs` creates a page for every address, so links like `/scenarios` work when opened directly or refreshed. It also gives each page its own title, description, canonical link and sharing tags.
- Repository Settings → Pages must be set to **Deploy from a branch → gh-pages → / (root)**.
- GitHub Pages on a free account needs the repository to be public.

**Vercel (recommended)**
1. Push this folder to a GitHub repo, then go to vercel.com → **Add New Project** → import it.
2. Framework preset: Vite. Build command: `npm run build`. Output: `dist`.
3. Under **Environment Variables**, add the three `VITE_` variables, then deploy.
4. `vercel.json` already rewrites all routes to `index.html`, so links like `/decode/credit-cards` work.

**Netlify:** build `npm run build`, publish directory `dist`, and add the same environment variables. `public/_redirects` handles routing.

After deploying, add your live domain to the GA4 data stream if you use one.

## Content accuracy

- Sources were last checked on the date in `src/config.ts` (`sourcesCheckedOn`).
- Rates, quotas and rules change, so re-check the linked official pages before each campaign push and update that date.
- All examples are labelled illustrative. The calculators never promise returns. The EPF projection only runs with a dividend rate the user chooses, and is labelled "not guaranteed".
