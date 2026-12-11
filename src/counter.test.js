import { describe, it, expect } from 'vitest'
import { nextCount, resetCount } from './counter.js'

describe('nextCount', () => {
  it('adds one by default', () => {
    expect(nextCount(0)).toBe(1)
  })
  it('adds the given step', () => {
    expect(nextCount(2, 3)).toBe(5)
  })
})

describe('resetCount', () => {
  it('returns 0', () => {
    expect(resetCount()).toBe(0)
  })
  it('returns 0 after the count increases', () => {
    const count = nextCount(nextCount(0, 5))
    expect(count).toBe(6)
    expect(resetCount(count)).toBe(0)
  })
})
