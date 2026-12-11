import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import { openDb } from './db.js'
import { createApp } from './app.js'

describe('notes API', () => {
  let app

  beforeEach(() => {
    app = createApp(openDb(':memory:'))
  })

  it('GET /api/notes returns an empty list at first', async () => {
    const res = await request(app).get('/api/notes')
    expect(res.status).toBe(200)
    expect(res.body).toEqual([])
  })

  it('POST /api/notes creates a note that GET then returns', async () => {
    const created = await request(app).post('/api/notes').send({ text: '  Buy milk  ' })
    expect(created.status).toBe(201)
    expect(created.body).toMatchObject({ id: 1, text: 'Buy milk' })
    expect(typeof created.body.createdAt).toBe('string')

    await request(app).post('/api/notes').send({ text: 'Second' })

    const res = await request(app).get('/api/notes')
    expect(res.status).toBe(200)
    expect(res.body.map((n) => n.text)).toEqual(['Second', 'Buy milk'])
  })

  it('POST /api/notes rejects empty or missing text', async () => {
    for (const body of [{}, { text: '' }, { text: '   ' }, { text: 42 }]) {
      const res = await request(app).post('/api/notes').send(body)
      expect(res.status).toBe(400)
      expect(res.body.error).toMatch(/text/)
    }
    const res = await request(app).get('/api/notes')
    expect(res.body).toEqual([])
  })

  it('POST /api/notes rejects text over 1000 characters', async () => {
    const res = await request(app).post('/api/notes').send({ text: 'x'.repeat(1001) })
    expect(res.status).toBe(400)
  })
})
