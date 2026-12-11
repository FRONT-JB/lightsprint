import express from 'express'

const MAX_NOTE_LENGTH = 1000

export function createApp(db) {
  const app = express()
  app.use(express.json())

  const listNotes = db.prepare(
    'SELECT id, text, created_at AS createdAt FROM notes ORDER BY id DESC',
  )
  const insertNote = db.prepare('INSERT INTO notes (text) VALUES (?)')
  const getNote = db.prepare(
    'SELECT id, text, created_at AS createdAt FROM notes WHERE id = ?',
  )

  app.get('/api/notes', (_req, res) => {
    res.json(listNotes.all())
  })

  app.post('/api/notes', (req, res) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : ''
    if (!text) {
      return res.status(400).json({ error: 'text is required' })
    }
    if (text.length > MAX_NOTE_LENGTH) {
      return res
        .status(400)
        .json({ error: `text must be at most ${MAX_NOTE_LENGTH} characters` })
    }
    const { lastInsertRowid } = insertNote.run(text)
    res.status(201).json(getNote.get(lastInsertRowid))
  })

  return app
}
