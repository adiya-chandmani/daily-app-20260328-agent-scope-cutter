import { describe, expect, it } from 'vitest'
import { generatePlan } from './planner'

describe('generatePlan', () => {
  it('creates a stable MVP plan with three features and scope cuts', () => {
    const plan = generatePlan({
      idea: 'Inbox copilot for founders',
      audience: 'solo founders',
      urgency: 'high',
      delivery: 'web app',
    })

    expect(plan.title).toContain('Inbox Copilot')
    expect(plan.coreFeatures).toHaveLength(3)
    expect(plan.scopeCuts).toHaveLength(3)
    expect(plan.oneDayBuildPlan.length).toBeGreaterThanOrEqual(4)
  })

  it('falls back to safe defaults when inputs are blank', () => {
    const plan = generatePlan({
      idea: '',
      audience: '',
      urgency: 'low',
      delivery: 'api',
    })

    expect(plan.summary).toContain('small product teams')
    expect(plan.problem).toContain('small product teams')
  })
})
