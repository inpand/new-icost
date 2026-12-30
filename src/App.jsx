import { Routes, Route, Link } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import { routes } from './routes/routes'
export default function App() {
  return (
    <Routes>
      {routes.map(({ path, title, parent, Page }) => (
        <Route
          key={path}
          path={path}
          element={
            <SiteLayout title={title} parent={parent}>
              <Page verify={path === '/verify'} />
            </SiteLayout>
          }
        />
      ))}
      <Route
        path="*"
        element={
          <main>
            Page not found. <Link to="/">Home</Link>
          </main>
        }
      />
    </Routes>
  )
}
