# CLAUDE.md

Portfolio and client-acquisition site of Md Shafiqul Islam: https://www.shafiqul.dev

**Before doing any work, read `docs/PROJECT_HISTORY.md`.** It records what was built, why,
the current state and the open tasks. Older UI/content rules are in `app/.claude/CLAUDE.md`.

## Stack
Next.js 14 (App Router) · React 18 · TypeScript · Tailwind · MongoDB/Mongoose · framer-motion, gsap.
Hosted on Vercel; DNS on Cloudflare.

## Commands
```
npm ci
npx tsc --noEmit
npm run lint
npm run build
```
There are no automated tests.

## Working rules
- The owner writes in Bangla or Banglish. Reply the same way, in plain step-by-step language.
  Website copy stays in English.
- `master` is production: a push deploys the live site. Work on a branch and push `master`
  only when the owner asks for it in the current task.
- This repository is **public**. Never commit secrets, `.env*` files, personal data,
  client names, buyer names or private network details.
- Do not invent client names, results or numbers in website copy.
- Do not change routes, folder names, auth or database logic without approval, and do not add
  packages or change versions without approval.

## Keep the history current
After a meaningful piece of work, add a short entry to the timeline in
`docs/PROJECT_HISTORY.md` and update "Current state" and "Open tasks".
