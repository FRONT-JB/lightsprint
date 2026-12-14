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
      </button>{' '}
      <button data-testid="decrement-button" onClick={() => setCount((c) => nextCount(c, -1))}>
        −1
      </button>{' '}
      <button data-testid="add-ten-button" onClick={() => setCount((c) => nextCount(c, 10))}>
        +10
      </button>
      <NotesPanel />
    </main>
  )
}
