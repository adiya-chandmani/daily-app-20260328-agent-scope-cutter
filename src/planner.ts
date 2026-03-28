export type PlannerInput = {
  idea: string
  audience: string
  urgency: 'low' | 'medium' | 'high'
  delivery: 'web app' | 'internal tool' | 'api' | 'chrome extension'
}

export type PlanOutput = {
  title: string
  summary: string
  problem: string
  whyNow: string
  coreFeatures: string[]
  scopeCuts: string[]
  oneDayBuildPlan: string[]
  landingCopy: string
  riskNotes: string[]
}

const pick = <T,>(items: T[], indexSeed: number): T => items[indexSeed % items.length]

const titleize = (value: string) =>
  value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(' ')

export function generatePlan(input: PlannerInput): PlanOutput {
  const normalizedIdea = input.idea.trim() || 'AI workflow helper'
  const normalizedAudience = input.audience.trim() || 'small product teams'
  const seed = normalizedIdea.length + normalizedAudience.length + input.urgency.length + input.delivery.length

  const title = `${titleize(normalizedIdea)} Pilot`
  const problem = `${normalizedAudience} are getting pitched oversized agent products, but they usually need one narrow workflow that can ship this week.`
  const whyNowSignals = [
    'AI coding agents are surging across Product Hunt and GitHub, which means teams are actively testing workflow tools right now.',
    'Agentic workflow discussions are everywhere, but most teams still need smaller, safer first steps.',
    'The market is rewarding practical AI utilities that remove setup friction instead of promising full autonomy.',
  ]

  const featurePool = [
    `Convert a rough idea into a scoped ${input.delivery} concept with a clear user, trigger, and outcome.`,
    'Auto-generate three must-have features ordered by build priority.',
    'Recommend explicit scope cuts so the MVP stays shippable in one day.',
    'Produce a launch-ready one-day build checklist covering setup, implementation, and QA.',
    'Create landing-page copy that explains the value in plain English.',
    'Flag delivery risks like missing integrations, data quality, or review bottlenecks.',
  ]

  const scopeCutPool = [
    'No authentication, billing, or team workspaces in v1.',
    'No external AI API requirement; the planner uses local heuristics only.',
    'No background jobs, scraping, or third-party integrations for the first release.',
    'No mobile app or browser extension companion in v1.',
    'No analytics dashboard beyond the generated output itself.',
  ]

  const buildPlan = [
    'Define the user, pain point, and success metric from the idea input.',
    'Generate the scoped concept, core features, and scope cuts.',
    'Render a clean shareable output card that can be copied into a README or task tracker.',
    'Run basic tests on planner logic and verify the production build.',
  ]

  const riskPool = [
    'If the idea depends on proprietary data, manual review will still be needed before launch.',
    'Teams may ask for direct integrations immediately; keep those requests out of the first milestone.',
    'Very broad inputs will produce broader plans, so the best results come from concrete workflows.',
  ]

  return {
    title,
    summary: `${title} helps ${normalizedAudience} turn “${normalizedIdea}” into a one-day MVP instead of an overbuilt agent project.`,
    problem,
    whyNow: pick(whyNowSignals, seed),
    coreFeatures: [0, 1, 2].map((offset) => pick(featurePool, seed + offset)),
    scopeCuts: [0, 1, 2].map((offset) => pick(scopeCutPool, seed + offset)),
    oneDayBuildPlan: buildPlan,
    landingCopy: `From vague agent idea to buildable MVP for ${normalizedAudience} in minutes.`,
    riskNotes: [0, 1].map((offset) => pick(riskPool, seed + offset)),
  }
}
