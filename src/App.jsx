import { useState } from 'react'
import { nextCount } from './counter.js'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 32 }}>
      <h1>Lightsprint test app</h1>
      <button onClick={() => setCount((c) => nextCount(c))}>count: {count}</button>
    </main>
  )
}
