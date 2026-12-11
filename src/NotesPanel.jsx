import { useEffect, useState } from 'react'

export default function NotesPanel() {
  const [notes, setNotes] = useState([])
  const [text, setText] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/notes')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load notes (${res.status})`)
        return res.json()
      })
      .then(setNotes)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!text.trim()) return
    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      const body = await res.json()
      if (!res.ok) throw new Error(body.error ?? `Failed to save note (${res.status})`)
      setNotes((prev) => [body, ...prev])
      setText('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section data-testid="notes-panel" style={{ marginTop: 32, maxWidth: 480 }}>
      <h2>Notes</h2>
      <form data-testid="note-form" onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          data-testid="note-input"
          aria-label="New note"
          placeholder="Write a note…"
          value={text}
          maxLength={1000}
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: 4 }}
        />
        <button data-testid="note-submit" type="submit" disabled={saving || !text.trim()}>
          {saving ? 'Adding…' : 'Add note'}
        </button>
      </form>
      {error && (
        <p data-testid="notes-error" role="alert" style={{ color: 'crimson' }}>
          {error}
        </p>
      )}
      {loading ? (
        <p>Loading notes…</p>
      ) : notes.length === 0 ? (
        <p data-testid="notes-empty">No notes yet.</p>
      ) : (
        <ul data-testid="notes-list">
          {notes.map((note) => (
            <li key={note.id} data-testid="note-item">
              {note.text}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
