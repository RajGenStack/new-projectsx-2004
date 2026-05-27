import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Sun, Moon, Globe, Menu, X, Download } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const languages = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hi', label: 'हि', name: 'Hindi' },
  { code: 'ta', label: 'த', name: 'Tamil' }
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { isDark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navItems = ['about', 'skills', 'experience', 'projects', 'certifications', 'ai', 'contact']

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-xl border-b border-gold-500/10 bg-navy-950/80'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-xl font-bold">
          <span className="gold-text">RK</span>
          <span className={`ml-2 text-sm font-mono font-normal ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            .dev
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map(item => (
            <button key={item} onClick={() => scrollTo(item)}
              className={`font-body text-sm font-medium transition-colors duration-200 hover:text-gold-500 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}>
              {t(`nav.${item}`)}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language */}
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-mono transition-all ${
                isDark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-600 hover:bg-black/5'
              }`}>
              <Globe size={15} />
              {languages.find(l => l.code === i18n.language)?.label || 'EN'}
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className={`absolute right-0 mt-2 w-32 rounded-xl border overflow-hidden shadow-xl ${
                    isDark
                      ? 'bg-navy-800 border-gold-500/20'
                      : 'bg-white border-gray-200'
                  }`}>
                  {languages.map(lang => (
                    <button key={lang.code}
                      onClick={() => { i18n.changeLanguage(lang.code); setLangOpen(false) }}
                      className={`w-full px-4 py-2.5 text-left text-sm font-body flex items-center gap-2 transition-colors ${
                        i18n.language === lang.code
                          ? 'text-gold-500 bg-gold-500/10'
                          : isDark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-600 hover:bg-black/5'
                      }`}>
                      <span className="font-mono text-xs w-5">{lang.label}</span>
                      {lang.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme */}
          <button onClick={toggle}
            className={`p-2 rounded-lg transition-all ${
              isDark ? 'text-gray-300 hover:bg-white/5' : 'text-gray-600 hover:bg-black/5'
            }`}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Resume */}
          <a href="/api/resume/download" target="_blank" rel="noopener noreferrer"
            className="btn-primary flex items-center gap-2 text-sm py-2 px-4">
            <Download size={14} />
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-t border-gold-500/10 ${
              isDark ? 'bg-navy-950/95' : 'bg-white/95'
            } backdrop-blur-xl`}>
            <div className="px-6 py-4 flex flex-col gap-1">
              {navItems.map(item => (
                <button key={item} onClick={() => scrollTo(item)}
                  className={`text-left py-3 px-4 rounded-lg font-body font-medium transition-colors ${
                    isDark ? 'text-gray-300 hover:text-gold-500 hover:bg-white/5' : 'text-gray-600 hover:text-gold-600 hover:bg-black/5'
                  }`}>
                  {t(`nav.${item}`)}
                </button>
              ))}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gold-500/10">
                {languages.map(lang => (
                  <button key={lang.code}
                    onClick={() => i18n.changeLanguage(lang.code)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-mono transition-colors ${
                      i18n.language === lang.code
                        ? 'bg-gold-500/20 text-gold-500'
                        : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800'
                    }`}>
                    {lang.label}
                  </button>
                ))}
                <button onClick={toggle} className={`ml-auto p-2 rounded-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>
              <a href="/api/resume/download" className="btn-primary text-center text-sm mt-2">
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
