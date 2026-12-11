import Database from 'better-sqlite3'

// Opens (or creates) the SQLite database and ensures the notes table exists.
// Pass ':memory:' for an isolated in-memory database (used by tests).
export function openDb(filename = process.env.NOTES_DB ?? 'server/notes.db') {
  const db = new Database(filename)
  db.pragma('journal_mode = WAL')
  db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    )
  `)
  return db
}
