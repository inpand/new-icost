import { useLayoutEffect, useRef, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
export default function SiteLayout({ title, parent, children }) {
  const { key } = useLocation()
  const content = useRef(null)
  useLayoutEffect(() => {
    document.title = title + ' | iCost Academy'
    window.scrollTo({top: 0, behavior: 'instant'})
  }, [title, key])
  return (
    <div className="academy">
      <button
        className="skip-link"
        onClick={() => {
          content.current.focus()
          content.current.scrollIntoView()
        }}
      >
        Skip to content
      </button>
      <Header key={key} parent={parent} />
      <div ref={content} tabIndex={-1} className="page-content">
        <Suspense
          key={key}
          fallback={
            <main className="page" aria-busy="true">
              Loading...
            </main>
          }
        >
          {children}
        </Suspense>
      </div>
      <Footer />
    </div>
  )
}
