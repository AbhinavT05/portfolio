import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Loader from './components/ui/Loader'
import ScrollProgress from './components/ui/ScrollProgress'
import ScrollToTop from './components/ui/ScrollToTop'
import CustomCursor from './components/ui/CustomCursor'

function Router() {
  const path = window.location.pathname
  if (path === '/' || path === '') return <Home />
  return <NotFound />
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [ready, setReady]     = useState(false)

  useEffect(() => {
    // Minimum 1.8s loader to match animation
    const timer = setTimeout(() => setReady(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const onLoaderDone = () => {
    if (ready) setLoading(false)
    else {
      const wait = setInterval(() => {
        if (ready) { clearInterval(wait); setLoading(false) }
      }, 100)
    }
  }

  return (
    <>
      <CustomCursor />
      <ScrollProgress />

      <AnimatePresence>
        {loading && <Loader key="loader" onDone={onLoaderDone} />}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-[#080b14] text-slate-200">
          <Navbar />
          <main>
            <Router />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      )}
    </>
  )
}
