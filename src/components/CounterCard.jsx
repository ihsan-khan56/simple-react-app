import { useState } from 'react'

const STEP_OPTIONS = [1, 5, 10]

export function CounterCard() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  return (
    <section className="card" aria-label="Counter practice">
      <div className="card-header">
        <h2 className="card-title">Interactive Counter</h2>
        <span className="badge">useState</span>
      </div>

      <div className="counter-display" data-testid="counter-value">
        {count}
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn"
          onClick={() => setCount((c) => c - step)}
        >
          - {step}
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setCount((c) => c + step)}
        >
          + {step}
        </button>
      </div>

      <div className="step-row">
        <span>Step size</span>
        <div className="step-pills">
          {STEP_OPTIONS.map((value) => (
            <button
              key={value}
              type="button"
              className={`pill ${step === value ? 'active' : ''}`}
              onClick={() => setStep(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
