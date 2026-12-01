# Session State

**Status (2026-12-01, second End Today):** ShortStack is live at https://shortstack.lawrenceamlangomes.com on Render Free + Neon Free + Upstash Free. Usage-limit code is written and verified locally but **not committed and not deployed**, so production does not have it yet. The co-founder role may run in Codex or Claude Code; both use this repository and its shared handoff state. Standing rule: do the agent's work automatically and end each update with a recommendation for his next task today; recommend `End Today` when neither side has work left.

**Strict rule (2026-12-01):** the project must not cost Lawrence any money, directly or potentially. See `CLAUDE.md`.

**Project:** ShortStack is an Express/React URL shortener with PostgreSQL, Redis caching, BullMQ click recording, multi-tenant auth, and a Docker build.

**Production:** Render Free Docker service `srv-db4iet2d0e5s73cfh5p0`, Neon Free project `twilight-fire-74293725`, and Upstash Free Redis `8143338d-d9ae-4fa0-9dd4-ce56c3538b93`, all in Singapore. Porkbun CNAME points the original hostname to Render. Last recorded deploy: `dep-dbjc4qvlk1mc738r0u0g` at commit `12d7df9`.

**Completed this session (2026-12-01):**
- Quota fix verified: 1,281–2,172 commands/day for 11-24..11-30, monthly total 47,491 (`mcp__upstash__redis_get_stats`; output is huge, read the saved file with `jq '{total_monthly_requests, dailyrequests}'`).
- Upstash advisory (published 2026-11-30): ShortStack has no `@upstash/*` packages; rechecked, server and client builds passed. `Clients/BDCODES` has `@upstash/redis` 1.38.4 and a header-trusting `getClientIp`; handoff note given to Lawrence, that repo untouched.
- Cost audit. Upstash verified live: Redis `free`, `auto_upgrade: false`; QStash `free`, Prod Pack off; no Vector or Search indexes. GitHub repo is public with no `.github` workflows. `render.yaml` says `plan: free`.
- Code: global daily caps (`src/budgets.ts`, `src/middleware/dailyBudget.ts`), slug format guard, 10kb body limit, URL/email/app/password max lengths, BullMQ finished-job retention of 100.
- Verified: `npm run build` and test type-check passed; a stubbed script (fake Redis/Postgres/queue, 18 checks) passed. The Jest integration suite was not run.

**Not verified:** Render and Neon plan and billing. Both CLI sessions have expired (`render login`, `neon login --profile DEFAULT`). Records from 2026-10-09 say Free plans, no card entered.

**Exact next action:** With Lawrence's go-ahead, commit and push (`skill_gitAddCommitPush.md`), `render login` (Lawrence authorizes in the browser), `render deploys create srv-db4iet2d0e5s73cfh5p0 --commit <SHA> --wait --confirm`, then check `/health`, one link creation and redirect, and that the click is recorded. While logged in, confirm Render and Neon are on Free with no payment method.

**Before 2027-01-15:** the domain expires then (confirmed by WHOIS); renewal costs money, so under the $0 rule do not renew. Set `BASE_URL` to https://shortstack-lawrence.onrender.com in the Render env and `render.yaml`, and tell Lawrence that short links on the custom hostname will stop working. Auto-renew was off at last check (2026-10; not rechecked, Porkbun not connected).

**After that:** "my links" (`GET /api/links/mine` behind strict `authenticate`, registered before `/:slug`, with a daily cap; then login UI). Lawrence types feature code, one line at a time.

**Open constraints, debt, and risks:**
- Daily caps are in memory: they reset on restart or after a Render sleep, so they reduce quota risk but do not guarantee it. Abuse can exhaust the day's allowance for everyone.
- The 40-commands-per-click figure behind the caps is an unmeasured upper estimate; compare with real Upstash stats after deploy.
- Per-IP limiters likely key on the proxy address (`trust proxy` unset; production sits behind Cloudflare and Render). Not verified or changed.
- Bull Board polls Redis while its tab is open; close it after use.
- Local dev shares the production Upstash Redis. `.env` has no `PORT`: start with `PORT=4000 npm run dev`.
- Render deploys are manual (public Git URL has no auto-deploy).
- `npm test` needs local Redis and Postgres, neither installed. The unknown-slug test uses a 15-character slug, so it now stops at the format guard; shorten it to keep covering the database path.
- Do not commit `.env` or provider secrets. Porkbun MCP remains intentionally absent from global startup config.
