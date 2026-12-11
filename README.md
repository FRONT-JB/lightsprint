# Lightsprint test app

A tiny Vite + React app with a small Express notes API, used only to try out an AI coding workflow.

```sh
npm install
npm run dev    # API on :3001 + Vite on http://localhost:5173 (binds 0.0.0.0)
npm test       # vitest (frontend + API tests)
npm run build
```

## Notes API (`server/`)

- `GET /api/notes` — list notes, newest first.
- `POST /api/notes` with `{ "text": "..." }` — create a note (1–1000 chars). Returns `201` with the note.

Notes live in SQLite (`better-sqlite3`), at `server/notes.db` by default. Override with `NOTES_DB`.
The API port defaults to `3001`. Override with `API_PORT` (Vite reads it too for the `/api` proxy).
