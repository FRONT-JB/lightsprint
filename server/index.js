import { openDb } from './db.js'
import { createApp } from './app.js'

const port = Number(process.env.API_PORT ?? 3001)
const app = createApp(openDb())

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`)
})
