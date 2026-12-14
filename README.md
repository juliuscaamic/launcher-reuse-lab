# launcher-reuse-lab

A small synthetic task list (create, complete, delete) built with Next.js App Router. It exists to test that the launcher's governance can be reused across projects. All data is made up and kept in memory.

- `GET /api/tasks`, `POST /api/tasks` `{ "title": "..." }`
- `PATCH /api/tasks/:id` (complete), `DELETE /api/tasks/:id`
- `GET /api/version`, `GET /api/health`

```
npm ci
npm test
npm run build
```
