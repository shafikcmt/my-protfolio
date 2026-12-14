# SEO, content and admin notes

## How public pages get data
`lib/data.ts` reads projects, services, blog stubs and settings on the **server** and returns plain JSON.
Pages (`/`, `/projects`, `/projects/[slug]`, `/services`, `/services/[slug]`, `/hire`) are server components with
`revalidate = 300` (ISR). Saving in the admin also calls `revalidatePath`. If the database is unreachable the
hard-coded lists in `lib/constants.ts` are used instead.

## One source of truth for projects
Homepage, `/projects`, `/hire` and service "related projects" all use `getProjects()`:
published projects ordered by **Sort order** (low first), then newest. The homepage and Hire page show **Featured** ones
(or the first few if none is featured). No project is deleted; set a project to *Draft/Archived* to hide it.

## Project case study (admin → Projects)
Every section of the case study is a field: SEO title/description, H1, subtitle, 4 highlights, about, feature cards,
benefits, problem/solution/results, technical architecture, gallery (**one alt text per image** + illustration/screenshot
label), FAQ, customization CTA, badges, demo-on-request, private-repo. Empty fields fall back to the ProTrac defaults in
`lib/projectMarketing.ts` (ProTrac only). Line formats: `Title | description`, `url | alt text | screenshot`.
A "Code" button appears only when a code URL is set (never for private repos / ProTrac).

## Services
`published: false` hides a service everywhere. Run `npm run seed:service-drafts` once to add six unpublished drafts
(TODO text only); it never overwrites an existing service.

## Settings (admin → Settings)
Privacy / Terms URLs, Facebook URL (empty or `#` = hidden), and **Pricing message** (one text used on Services, Contact,
Home and project pages; empty = each page keeps its current wording).

## Environment
`GOOGLE_SITE_VERIFICATION` – adds the Search Console meta tag when set.
`DB_TIMEOUT_MS` – how long public pages wait for MongoDB before using the fallback lists (default 6000).
