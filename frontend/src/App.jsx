import { Suspense, lazy, useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { useTheme } from './context/ThemeContext'
import { useCursor } from './hooks/useCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import AISection from './components/AISection'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { isDark } = useTheme()
  useCursor()

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo({ top: 0, left: 0 })
  }, [])

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <AISection />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
