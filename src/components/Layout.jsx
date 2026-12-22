import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import { useRevele } from './ui'

export default function Layout() {
  const { pathname } = useLocation()
  useRevele(pathname)
  return (
    <div className="min-h-screen flex flex-col bg-nuit text-slate-100 selection:bg-soleil selection:text-nuit">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
