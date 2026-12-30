export default function Estimator() {
  return (
    <main className="page tool-page">
      <section className="page-hero">
        <h1>iCost AI</h1>
        <a href="/estimator.html" target="_blank" rel="noopener">
          Open in new tab
        </a>{' '}
        &middot;{' '}
        <a href="/estimator.html" download>
          Download standalone tool
        </a>
      </section>
      <iframe
        title="iCost AI estimator"
        src="/estimator.html"
        style={{ width: '100%', height: '85vh', border: 0 }}
      />
    </main>
  )
}
