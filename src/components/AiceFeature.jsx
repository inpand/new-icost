export default function AiceFeature({ children }) {
  return (
    <section className="aice-feature">
      <div className="aice-copy">
        <span className="eyebrow">Special mentorship program</span>
        <h2>
          AICE™
          <br />
          <span>AI-Enabled Cost Engineering</span>
        </h2>
        <p>
          A 12-month program for professionals ready to integrate AI into their
          cost engineering work.
        </p>
        <div className="actions">{children}</div>
      </div>
      <div className="aice-facts">
        <div className="aice-metrics">
          <div>
            <strong>12</strong>
            <span>Months</span>
          </div>
          <div>
            <strong>20</strong>
            <span>Planned modules</span>
          </div>
        </div>
        <div className="phase">
          <span>Phase 1 · 6 months</span>
          <h3>Mentorship</h3>
          <p>
            Structured learning, workflows, assignments and practical guidance.
          </p>
        </div>
        <div className="phase">
          <span>Phase 2 · 6 months</span>
          <h3>Execution</h3>
          <p>Applied projects, mentor reviews and final assessment.</p>
        </div>
      </div>
    </section>
  )
}
