import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { TypeAnimation } from 'react-type-animation'
import { motion } from 'framer-motion'
import { MapPin, Github, Linkedin, Instagram, Youtube, ArrowDown, Download, Briefcase } from 'lucide-react'
import rajanPhoto from '../assets/rajan-photo.png'

export default function Hero() {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const roles = t('hero.roles', { returnObjects: true })
  const typeSequence = roles.flatMap(role => [role, 2000])

  const socials = [
    { icon: Github, href: 'https://github.com/RajGenStack', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/rajan-kumar42', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/rajansxarma', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/@rajgenstack', label: 'YouTube' },
  ]

  return (
    <section id="hero" className={`relative min-h-screen flex items-center overflow-hidden noise-bg ${
      isDark ? 'bg-navy-950' : 'bg-slate-50'
    }`}>
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-radial-gold opacity-60" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 animate-float"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-8 animate-float"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)', animationDelay: '-3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/30 bg-gold-500/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-mono text-gold-400">{t('hero.status')}</span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`font-body text-lg mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {t('hero.greeting')}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-display text-6xl md:text-7xl font-bold mb-4 leading-tight">
              <span className="gold-text">{t('hero.name')}</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-12 mb-6 flex items-center">
              <span className={`font-body text-2xl font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                <TypeAnimation
                  sequence={typeSequence}
                  wrapper="span"
                  speed={50}
                  deletionSpeed={70}
                  repeat={Infinity}
                  cursor={true}
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className={`font-body text-lg leading-relaxed mb-8 max-w-lg ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {t('hero.description')}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className={`flex items-center gap-2 mb-8 text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              <MapPin size={14} className="text-gold-500" />
              {t('hero.location')}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-10">
              <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary flex items-center gap-2">
                <Briefcase size={16} />
                {t('hero.cta_work')}
              </button>
              <a href="/api/resume/download" target="_blank" rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2">
                <Download size={16} />
                {t('hero.cta_resume')}
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label}
                  className={`p-2.5 rounded-xl border transition-all duration-300 hover:border-gold-500 hover:-translate-y-1 hover:text-gold-500 ${
                    isDark ? 'border-white/10 text-gray-400' : 'border-black/10 text-gray-500'
                  }`}>
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:flex justify-center items-center">
            <div className="relative">
              {/* Outer ring */}
              <div className="absolute -inset-4 rounded-full border border-gold-500/20 animate-spin"
                style={{ animationDuration: '20s' }} />
              <div className="absolute -inset-8 rounded-full border border-gold-500/10 animate-spin"
                style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

              {/* Gold glow */}
              <div className="absolute inset-0 rounded-full animate-glow" />

              {/* Photo */}
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-2 border-gold-500/40"
                style={{ boxShadow: '0 0 60px rgba(212,175,55,0.3)' }}>
                <img src={rajanPhoto} alt="Rajan Kumar"
                  className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 rounded-full"
                  style={{ background: 'linear-gradient(180deg, transparent 60%, rgba(10,15,30,0.4) 100%)' }} />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-8 top-1/4 glass-card rounded-xl px-4 py-3 shadow-xl">
                <div className="text-xs font-mono text-gold-400 mb-0.5">⚡ AWS</div>
                <div className={`text-xs font-body ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Cloud Engineer</div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -right-8 bottom-1/4 glass-card rounded-xl px-4 py-3 shadow-xl">
                <div className="text-xs font-mono text-gold-400 mb-0.5">☸️ K8s</div>
                <div className={`text-xs font-body ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>DevOps Expert</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className={`text-xs font-mono ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown size={16} className="text-gold-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
