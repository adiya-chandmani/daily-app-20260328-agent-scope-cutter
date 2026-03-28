import { useMemo, useState } from 'react'
import './App.css'
import { generatePlan, type PlannerInput } from './planner'

const defaultInput: PlannerInput = {
  idea: 'Turn messy support requests into a scoped internal AI copilot',
  audience: 'lean startup operators',
  urgency: 'high',
  delivery: 'web app',
}

function App() {
  const [input, setInput] = useState<PlannerInput>(defaultInput)
  const plan = useMemo(() => generatePlan(input), [input])

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">Trend-picked build</p>
        <h1>Agent Scope Cutter</h1>
        <p className="lede">
          AI coding agents and agent workflows are hot, but most ideas are still too big to ship.
          This planner turns a vague concept into a one-day MVP with features, scope cuts, and a build plan.
        </p>
      </section>

      <section className="grid">
        <form className="panel form-panel">
          <label>
            <span>Idea</span>
            <textarea
              value={input.idea}
              onChange={(event) => setInput({ ...input, idea: event.target.value })}
              rows={5}
              placeholder="Describe the workflow you want to build"
            />
          </label>

          <label>
            <span>Audience</span>
            <input
              value={input.audience}
              onChange={(event) => setInput({ ...input, audience: event.target.value })}
              placeholder="Who needs this?"
            />
          </label>

          <div className="row">
            <label>
              <span>Urgency</span>
              <select
                value={input.urgency}
                onChange={(event) =>
                  setInput({ ...input, urgency: event.target.value as PlannerInput['urgency'] })
                }
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label>
              <span>Delivery</span>
              <select
                value={input.delivery}
                onChange={(event) =>
                  setInput({ ...input, delivery: event.target.value as PlannerInput['delivery'] })
                }
              >
                <option value="web app">Web app</option>
                <option value="internal tool">Internal tool</option>
                <option value="api">API</option>
                <option value="chrome extension">Chrome extension</option>
              </select>
            </label>
          </div>
        </form>

        <section className="panel output-panel">
          <div className="output-header">
            <p className="eyebrow">Generated MVP</p>
            <h2>{plan.title}</h2>
            <p>{plan.summary}</p>
          </div>

          <div className="output-section">
            <h3>Why now</h3>
            <p>{plan.whyNow}</p>
          </div>

          <div className="output-section">
            <h3>Problem</h3>
            <p>{plan.problem}</p>
          </div>

          <div className="output-section">
            <h3>Core features</h3>
            <ul>
              {plan.coreFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="output-section">
            <h3>Scope cuts</h3>
            <ul>
              {plan.scopeCuts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="output-section">
            <h3>One-day build plan</h3>
            <ol>
              {plan.oneDayBuildPlan.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="output-section">
            <h3>Landing copy</h3>
            <p>{plan.landingCopy}</p>
          </div>

          <div className="output-section">
            <h3>Risk notes</h3>
            <ul>
              {plan.riskNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
