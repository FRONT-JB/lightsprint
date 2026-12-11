import { describe, it, expect } from 'vitest'
import { nextCount } from './counter.js'

describe('nextCount', () => {
  it('adds one by default', () => {
    expect(nextCount(0)).toBe(1)
  })
  it('adds the given step', () => {
    expect(nextCount(2, 3)).toBe(5)
  })
})
