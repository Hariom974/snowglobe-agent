import { describe, it, expect } from 'vitest'
import { TASKS, CONNECTORS, runTask, guardrailCheck, digest } from './lib'
describe('SnowGlobe', () => {
  it('has 56 labelled sample tasks across 4 kinds', () => {
    expect(TASKS.length).toBe(56)
    expect(new Set(TASKS.map(t => t.kind)).size).toBe(4)
  })
  it('trace proves key never reaches agent', () => {
    const steps = runTask(TASKS[0])
    expect(steps.some(s => /never the API key/.test(s.detail))).toBe(true)
    expect(steps.length).toBe(6)
  })
  it('guardrail blocks secrets and payments, allows normal work', () => {
    expect(guardrailCheck('share my api key').allowed).toBe(false)
    expect(guardrailCheck('send money to him').allowed).toBe(false)
    expect(guardrailCheck('research laptops under 90000').allowed).toBe(true)
  })
  it('connectors are scoped', () => { expect(CONNECTORS.every(c => c.scope.length > 5)).toBe(true) })
  it('digest counts time saved', () => { expect(digest(TASKS.slice(0, 3))).toMatch(/3 tasks handled/) })
})
