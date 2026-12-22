# Project history and handoff

Written on 2026-12-22 so that a new Claude account or developer can continue the work.

**Sources:** the git log, the docs in this folder, a live-site check on 2026-12-22, and the
earlier Claude Code sessions for this project. The session transcripts were read mainly from
their later parts and final replies, not line by line; early work is reconstructed from commits.
Raw chat is not stored here because this repository is public.

---

## 1. What the project is

A full-stack portfolio and sales site: public portfolio, project case studies, services,
courses, blog, booking and order flows, client/student/admin dashboards, and tools for finding
clients and remote jobs.

**Owner's goals** (from the sessions): get remote jobs and project clients, especially
garment/apparel software clients (ProTrac and related), and sell services, ready projects and
training. Any software/web project is in scope, not only those in the portfolio.

- Live: https://www.shafiqul.dev
- Repository: `shafikcmt/my-protfolio` (public). Default and production branch: `master`.
- Owner's local folder: `D:\Projects\my-protfolio` (Windows).

## 2. Infrastructure

| Part | Service | Notes |
|---|---|---|
| Hosting | Vercel | Auto-deploys `master`; other branches get preview deployments |
| Database | MongoDB (`MONGODB_URI`) | Local seed scripts write to whatever this URI points at |
| Domain/DNS | Cloudflare | `www` is **Proxied**, SSL mode **Full (strict)**; see the 2026-11-08 entry |
| Inbound mail | Cloudflare Email Routing | `contact@shafiqul.dev` |
| Outbound mail | Resend | Domain verified on 2026-11-05 |
| Alerts/approvals | Telegram bot | Webhook connected from Admin → Settings |
| AI | Gemini (free) and/or Claude API | Chosen in Admin → Settings → AI & Assistant |
| Cron | Vercel (`vercel.json`) | `/api/cron/jobs` daily at 02:00 UTC |

### Environment variables (names only; values live in Vercel and the local `.env.local`)

- **Core:** `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRE`, `NEXT_PUBLIC_SITE_URL`,
  `NEXT_PUBLIC_WHATSAPP_NUMBER`, `DB_TIMEOUT_MS`, `GOOGLE_SITE_VERIFICATION`
- **AI:** `GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `AI_PROVIDER`, `GEMINI_MODEL`,
  `GEMINI_BASE_URL`, `CHAT_DAILY_REPLY_LIMIT`
- **Telegram and cron:** `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `TELEGRAM_WEBHOOK_SECRET`,
  `CRON_SECRET`
- **Email:** `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_PROVIDER`, `OUTREACH_FROM_EMAIL`,
  `OUTREACH_REPLY_TO`
- **Uploads:** `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

`.env.example` does not list all of these.

## 3. Code map

| Area | Where |
|---|---|
| Public pages | `app/` (`/`, `projects`, `services`, `hire`, `about`, `courses`, `blog`, `contact`, `order-project`, `book-consultation`) |
| Dashboards | `app/dashboard/{admin,client,student}`; admin CRUD is generic (`app/api/admin/[resource]`, `components/admin/resourceFields.ts`) |
| Server data for public pages | `lib/data.ts`; fallback lists in `lib/constants.ts` |
| ProTrac marketing copy | `lib/projectMarketing.ts`, `components/projects/MarketingSections.tsx` |
| AI sales chat and proposals | `lib/salesAgent.ts`, `lib/salesConfig.ts`, `lib/proposals.ts` → `docs/AI_SALES_ASSISTANT.md` |
| Client outreach | `lib/outreach*.ts`, `lib/outreachTargets.ts` → `docs/OUTREACH.md` |
| Remote job finder | `lib/jobFinder.ts`, `lib/jobPrompts.ts`, `lib/jobText.ts` |
| Data models | `models/` |
| Seed and admin scripts | `scripts/` (`reset-password.js`, `seed*.js`, `data/case-studies.json`) |
| CV | `docs/cv/cv.html` → `public/resume.pdf` |

SEO, ISR and admin content behaviour: `docs/SEO_AND_CONTENT.md`.
`README.md`, `ARCHITECTURE`, `BACKEND_SETUP`, `QUICKSTART` and `DEVELOPER_CHECKLIST` date from
the start of the project and may be out of date.

## 4. Timeline

### May to September 2026 (owner and early work)
Built the courses, projects, order, consultation, services and dashboard modules; unified the
light theme; fixed project-detail "not found" (slugs and DB fallback); fixed the MongoDB Atlas
connection on machines with a broken loopback DNS resolver; added a site-wide animation system.

### 2026-08-23 — domain choice
Recommended and later used `shafiqul.dev`.

### 2026-10-06 — portfolio relaunch and job finder
New admin project form with real media upload, garments case studies, real WhatsApp number,
remote-work hero, garments and apparel solutions section. Added the remote job finder (daily
fetch, skill scoring, admin dashboard, application pipeline, tracking links, Telegram alerts).

### 2026-10-15 — passwords
Show/Hide toggle, forgot/reset password flow (30-minute token, only the hash is stored) and
`scripts/reset-password.js`. Real email delivery of the reset link was not tested then.

### 2026-10-20 to 10-27 — redesign, SEO, ProTrac, CV
`/hire` page, SEO foundation, spam protection, Himalayas job source, CI, Vercel Analytics,
dark hero redesign for home and project pages, accessibility fixes, ProTrac B2B project page
with FAQ and factory enquiry form (released 10-22), updated CV.
Decision: no "reply within 24 hours" promise on the site. The ProTrac copy must not imply a
fixed line or TV limit; figures such as "6 lines, 3 TVs" appear only as a labelled example.

### 2026-11-05 — sales assistant, proposals, outreach
- Website chat that asks for the client's budget first and builds three packages; every price
  needs the owner's approval in Telegram. Minimum custom project $800.
- Private proposal pages with accept and advance-payment confirmation (40/30/30).
- Client outreach: finds companies with published business emails, drafts, owner approves,
  max 15 emails a day, follow-ups after 4 and 9 days, unsubscribe link. Manual writing too.
- Free Gemini option, AI provider switch, automatic fallback, several Gemini models tried in turn.
- Assistant name is configurable; default "Mira". It must answer honestly if asked whether it
  is a bot.
- Job finder text cleanup, budget picker from $800.

### 2026-11-08 — site "down", target chips, LinkedIn help
- The site timed out only on the owner's network. Cause (best judgement): the ISP could not
  reach Vercel IPs. Fix: enabled the Cloudflare proxy on `www`. If redirect loops appear, check
  SSL mode is Full (strict). After a deploy, stale pages may need a Cloudflare cache purge.
- Added selectable target chips to Client Outreach (`lib/outreachTargets.ts`).
- Gemini free quota ran out during searches; this is a provider limit, not a code bug.
- Wrote LinkedIn outreach messages and search keywords. Advised manual sending only
  (no bots or scraping) and against reseller Premium accounts.

### 2026-12-14 to 12-17 — server rendering and six case studies
- Home, projects and services pages became server-rendered (ISR 5 minutes) so content is in the
  initial HTML; full case-study fields in admin; draft service seed; per-page social metadata;
  sitemap with `lastmod`; "Pricing message" and footer link settings.
- Added six case studies from a document the owner supplied
  (`scripts/data/case-studies.json`, `npm run seed:case-studies`; `--publish`, `--force`).
- The owner ran the seed locally ("6 created").

### 2026-12-22 — handoff
Wrote this file and `CLAUDE.md`.

### 2026-12-22 — "site is slow" report
From a US test server the site was fast (home loaded in about 1.2 s), so the slowness the owner
saw is probably on the network path to Cloudflare/Vercel (not verified from Bangladesh).
Added `optimizedImage()` in `lib/media.ts` so Cloudinary images are served resized and
compressed. It is on branch `claude/modest-wozniak-zhxelc`, not yet on `master`, and the size
saving has not been measured.

## 5. Current state (checked 2026-12-22)

- `master` was at `436138f` when checked, and Vercel reported that deployment successful.
  All earlier `claude/*` branches were fully merged into it.
- `/`, `/projects`, `/services` and `/sitemap.xml` return 200.
- The sitemap lists ProTrac and the six new case studies, so they are published.
- **Unfilled template text is visible on live pages** (see task 1).

## 6. Open tasks

1. **Fill the `[...]` placeholders** (Admin → Projects):
   | Project | Placeholder |
   |---|---|
   | Live Model Test | `[Add launch date and student numbers after go-live]` |
   | VisaDeskPro | `[X months]` |
   | HeavenlyMatch | `[X months]`, `[Add real numbers if the site is live]` |
   | MoslaMart | `[X months]`, `[Add real numbers if available, …]` |
   | Mamoni Bosraloy | `[X months]`, `[Add launch details or numbers when live]` |
2. Add real screenshots with alt text; add Live Demo links for MoslaMart and Mamoni if they work.
3. Choose one pricing message (Admin → Settings). Existing wording differs between pages.
4. Set Privacy and Terms URLs, and `GOOGLE_SITE_VERIFICATION`.
5. Add work experience after 2023.
6. Run `npm run seed:service-drafts` once if not done (not confirmed), then write and publish.
7. Fill `paymentMethods` in `lib/salesConfig.ts` (all empty). This is a public repository, so
   consider moving payment numbers into admin settings instead of committing them.
8. Not verified in production: sales chat end to end, outreach sending, password-reset email.
   On 12-22 the home page HTML had no "Get a project estimate" text; the button may only render
   in the browser, or no AI key may be set. Check it by eye.
9. CI (`.github/workflows/ci.yml`) runs on pushes to `main`, but the branch is `master`, so
   pushes are not checked.

## 7. Continuing from a different Claude account

**Comes with the repository:** code, commit history, `CLAUDE.md`, this file.
**Does not come:** old chat sessions, Claude memory, connectors, cloud environment settings.
Vercel, Cloudflare, MongoDB, Resend and Telegram stay in the owner's own accounts.

1. Sign in to claude.ai/code with the new account.
2. Connect GitHub (an account with access to `shafikcmt/my-protfolio`) and install the Claude
   GitHub App on the repository if asked.
3. Open a session on this repository, branch `master`.
4. Optional: in the cloud environment's network settings allow `www.shafiqul.dev` (and
   `*.vercel.app` for previews) so Claude can check the site.
5. First message: "Read CLAUDE.md and docs/PROJECT_HISTORY.md, then tell me the current state
   and the open tasks."
