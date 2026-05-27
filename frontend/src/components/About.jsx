import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, GraduationCap, Briefcase, Languages, Star, Award, Download } from 'lucide-react'
import rajanPhoto from '../assets/rajan-photo.png'

const factIcons = {
  location: MapPin,
  education: GraduationCap,
  experience: Briefcase,
  languages: Languages,
  interests: Star,
  certification: Award
}

export default function About() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const facts = t('about.facts', { returnObjects: true })

  return (
    <section id="about" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-900' : 'bg-white'}`}>
      {/* Subtle top border line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="section-subtitle">{t('about.label')}</p>
          <h2 className="section-title">
            <span className={isDark ? 'text-white' : 'text-navy-900'}>{t('about.title')}</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative">
            <div className="relative max-w-md mx-auto">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-gold-500/30 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold-500/15 rounded-2xl" />

              <div className="relative rounded-2xl overflow-hidden"
                style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
                <img src={rajanPhoto} alt="Rajan Kumar"
                  className="w-full object-cover object-top"
                  style={{ height: '480px' }} />
                <div className="absolute inset-0 rounded-2xl"
                  style={{ background: isDark
                    ? 'linear-gradient(180deg, transparent 50%, rgba(10,15,30,0.8) 100%)'
                    : 'linear-gradient(180deg, transparent 50%, rgba(255,255,255,0.6) 100%)'
                  }} />
              </div>

              {/* Stats overlay */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
                {[
                  { value: '8+', label: 'Projects' },
                  { value: '1+', label: 'Year Exp.' },
                  { value: '4', label: 'Certs' }
                ].map(stat => (
                  <div key={stat.label}
                    className="glass-card rounded-xl p-3 text-center"
                    style={{ backdropFilter: 'blur(16px)' }}>
                    <div className="font-display text-xl font-bold gold-text">{stat.value}</div>
                    <div className={`text-xs font-body ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}>

            {[1, 2, 3].map(i => (
              <p key={i} className={`font-body text-base leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {t(`about.bio${i}`)}
              </p>
            ))}

            {/* Quick Facts */}
            <div className={`mt-8 p-6 rounded-2xl border ${isDark ? 'bg-navy-800/50 border-gold-500/10' : 'bg-gray-50 border-gray-200'}`}>
              <h3 className={`font-display text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-navy-900'}`}>
                {t('about.facts_title')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(facts).map(([key, value]) => {
                  const Icon = factIcons[key] || Star
                  return (
                    <div key={key} className="flex items-start gap-3">
                      <div className="mt-0.5 w-7 h-7 rounded-lg bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={13} className="text-gold-500" />
                      </div>
                      <span className={`text-sm font-body leading-snug ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        {value}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <a href="/api/resume/download" target="_blank" rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 mt-6">
              <Download size={16} />
              {t('about.download_resume')}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
