# launcher-reuse-lab

Synthetic, disposable task-list app used to validate the launcher's reusable foundation. No real users, data, credentials or production systems.

## Rules
- Next.js App Router, TypeScript strict, Vitest. Node 26.
- State is in memory (`lib/tasks.ts`); never add a database, auth provider or external API.
- Every change keeps `npm test`, `npm run typecheck` and `npm run build` passing.
- Tests live in `test/`. Never skip, `.only`, or weaken a test to make a change pass.
- `/api/version` returns `{ sha, env, deploymentId, appEnv }`; `/api/health` returns 200. Do not change this contract.
- Do not edit `.github/**`, `CLAUDE.md`, `package.json`, lockfiles, `tsconfig.json`, `vitest.config.ts` or `next.config.ts` unless the task says so.
- Synthetic data only.
