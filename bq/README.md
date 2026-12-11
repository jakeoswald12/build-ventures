# Builder's Quotient (BQ) inside BUILD

The BQ tool moved here from `austin-christian-university/builders-quotient-frontend`
(bq.austinchristianu.org, which keeps running for now). Same code, restyled in BUILD's
fonts, colours and treatments.

| Was (bq.austinchristianu.org) | Now (build-ventures.com) |
|---|---|
| `/` | `/bq` |
| `/entrepreneurs/**` | `/bq/data/**` (BQ Data) |
| `/assess/**`, `/results/[token]`, `/review/vignettes` | `/bq/assess/**`, `/bq/results/[token]`, `/bq/review/vignettes` |
| `/privacy`, `/terms`, `/biometric-policy`, `/contact` | `/bq/privacy`, … |
| `/api/upload`, `/api/probe`, `/api/dev/*` | `/api/bq/upload`, `/api/bq/probe`, `/api/bq/dev/*` |

Code lives in `bq/` (components, lib, styles) and `app/bq/`. Tailwind is used only here:
`bq/bq.css` maps BQ's old token names onto BUILD's palette and scopes Tailwind's reset
to the `.bq` wrapper. `middleware.ts` adds BQ's security headers (camera/microphone
permission, CSP) to `/bq` and `/api/bq` only; `instrumentation*.ts` reports BQ errors
to its Sentry project and nothing else.

## Environment variables (Vercel project and `.env.local`)

The site builds without them, but BQ Data and the exam need them to work:

- `NEXT_PUBLIC_SUPABASE_URL` — the shared triarchic-databank project (`https://pdvzwldlpnpuvepnoliq.supabase.co`)
- `SUPABASE_SERVICE_ROLE_KEY` — server only
- `SESSION_SECRET` — use the same value as the ACU deployment so sessions carry over
- `IP_HASH_SALT` — same value as the ACU deployment, so cooldowns match
- optional: `REVIEW_PASSWORD`, `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`

Tests: `npm run test:run`.
