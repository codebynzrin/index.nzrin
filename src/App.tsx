import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { ToastProvider } from './components/Toast'
import { AuthProvider } from './lib/auth'
import { ContentProvider } from './lib/content'
import { About } from './pages/About'
import { Account } from './pages/Account'
import { Admin } from './pages/Admin'
import { Login, Register } from './pages/Auth'
import { Contact } from './pages/Contact'
import { DestinationPage } from './pages/Destination'
import { Destinations } from './pages/Destinations'
import { Home } from './pages/Home'
import { Hotels } from './pages/Hotels'
import { NotFound } from './pages/NotFound'
import { TourPage } from './pages/Tour'
import { Tours } from './pages/Tours'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) return void setTimeout(() => el.scrollIntoView(), 380)
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="mekanlar" element={<Destinations />} />
          <Route path="mekanlar/:slug" element={<DestinationPage />} />
          <Route path="turlar" element={<Tours />} />
          <Route path="turlar/:slug" element={<TourPage />} />
          <Route path="oteller" element={<Hotels />} />
          <Route path="haqqimizda" element={<About />} />
          <Route path="elaqe" element={<Contact />} />
          <Route path="hesab" element={<Account />} />
          <Route path="rezervasiyalarim" element={<Account initialTab="orders" />} />
          <Route path="admin" element={<Admin />} />
          <Route path="giris" element={<Login />} />
          <Route path="qeydiyyat" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <ContentProvider>
            <ToastProvider>
              <ScrollToTop />
              <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
                Məzmuna keç
              </a>
              <div className="flex min-h-svh flex-col">
                <Pages />
                <Footer />
              </div>
            </ToastProvider>
          </ContentProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
