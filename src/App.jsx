import { useState } from 'react'
import { nextCount, resetCount } from './counter.js'
import NotesPanel from './NotesPanel.jsx'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 32 }}>
      <h1>Lightsprint test app</h1>
      <button data-testid="count-button" onClick={() => setCount((c) => nextCount(c))}>
        count: {count}
      </button>{' '}
      <button data-testid="reset-button" onClick={() => setCount(resetCount())}>
        Reset
      </button>
      <NotesPanel />
    </main>
  )
}
