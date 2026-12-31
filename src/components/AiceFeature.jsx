export default function AiceFeature({ children }) {
  return (
    <section className="aice-feature-wrap">
      <div className="aice-divider">
        <span>SPECIAL PROGRAM</span>
      </div>
      <div className="aice-card">
        <header className="aice-card-header">
          <div>
            <span className="aice-card-eyebrow">
              SPECIAL PROGRAM · AI-ENABLED MENTORSHIP
            </span>
            <h2>AICE™ — AI-Enabled Cost Engineering</h2>
          </div>
          <div className="aice-card-duration">
            <strong>12</strong>
            <span>MONTHS</span>
          </div>
        </header>

        <div className="aice-card-body">
          <p className="aice-card-lead">
            A one-year professional mentorship program combining structured
            guidance with hands-on execution to apply AI in cost engineering.
            Live mentoring, recorded learning, assignments, project reviews and
            final examinations support competency-based certification.
          </p>

          <div className="aice-phases-grid">
            <div className="aice-phase-box">
              <span>PHASE 1 · 6 MONTHS</span>
              <h3>Mentorship</h3>
              <p>
                Build AI-enabled cost engineering capabilities through live
                mentorship, recorded lessons, workflows, tools, homework and
                guided practical projects.
              </p>
            </div>
            <div className="aice-phase-box">
              <span>PHASE 2 · 6 MONTHS</span>
              <h3>Execution</h3>
              <p>
                Execute AI-assisted cost modeling and automation projects with
                ongoing mentor guidance, project reviews and final assessment.
              </p>
            </div>
          </div>
        </div>

        <footer className="aice-card-footer">
          <p>
            <strong>Program outcome:</strong> Apply AI-enabled methods to
            practical cost engineering workflows and implementation projects.
          </p>
          <div className="aice-card-action">{children}</div>
        </footer>
      </div>
    </section>
  )
}
