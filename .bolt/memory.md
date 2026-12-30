# Project memory

## Product intent & audience

- Personal finance / life-organization app ("tudo" = everything) built with Vite + React + Supabase.
- Audience: individual users (Portuguese-speaking, PT-BR UI) managing goals (metas), accounts/cards (contas), contributions, plus demo pages for other life areas (financeiro, trabalho, veículos, relatórios).
- Clear separation between real persisted data (accounts, goals, contributions) and demo-only pages.

## Brand personality & voice

- Friendly, encouraging, non-technical tone in PT-BR; onboarding-style guidance ("convite para criar a primeira").
- Named palette: graphite (grafite) + emerald identity.
- Graceful degradation messaging: "conexão pendente" notice instead of errors when env not configured.

## Visual design & UX direction

- Sidebar app-shell navigation; sidebar shows real user name/email when logged in.
- Login screen with sign-in + sign-up forms in graphite/emerald style; form fields styled in main CSS (styles appended at end of file).
- Goal progress shown as visual progress bar based on real contribution amounts; status "concluída" when reserved amount ≥ target.
- Empty states invite first creation (no fake data in real-data pages).
- Destructive actions (delete goals) require confirmation.
- Auth-gated pages; RequireAuth shows friendly warning when Supabase not configured.

## Decisions, constraints & rationale

- Supabase backend with 4 tables: profiles, accounts, goals, goal contributions; RLS locked to the authenticated user (each user sees only own data).
- Goal `current_value` recalculated automatically on each contribution; completion derived from reserved vs target amount.
- Account types: corrente, carteira, poupança, dinheiro; each with initial balance.
- Code is resilient to missing env vars: app renders with friendly warning instead of crashing until `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set; `.env.example` provided for reference.
- Never store actual keys in memory; user supplies them via `.env` (already instructed in `.bolt/prompt` context). SQL schema already applied on the user's Supabase project.
- Build and tests validated green after Phase 2.

## Open questions & assumptions

- Env keys still pending from user (app in "pending connection" state until provided).
- Demo pages (Financeiro, Trabalho, Veículos, Relatórios) are placeholders — eventual migration to real data undecided.
- Phase 2 complete; later phases (scope TBD) not yet defined.