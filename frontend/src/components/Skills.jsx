import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills } from '../data'

export default function Skills() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-950' : 'bg-slate-50'}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="section-subtitle">{t('skills.label')}</p>
          <h2 className="section-title">
            <span className={isDark ? 'text-white' : 'text-navy-900'}>{t('skills.title')}</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([key, category], idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? 'bg-navy-800/50 border-gold-500/10 hover:border-gold-500/30'
                  : 'bg-white border-gray-200 hover:border-gold-400/50'
              }`}
              style={{ boxShadow: isDark ? 'none' : '0 2px 20px rgba(0,0,0,0.05)' }}>

              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${category.color}15`, border: `1px solid ${category.color}30` }}>
                  {category.icon}
                </div>
                <h3 className={`font-display text-base font-semibold ${isDark ? 'text-white' : 'text-navy-900'}`}>
                  {category.label}
                </h3>
              </div>

              {/* Skills tags */}
              <div className="flex flex-wrap gap-2">
                {category.items.map(skill => (
                  <span key={skill}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${
                      isDark
                        ? 'bg-white/5 text-gray-300 hover:bg-gold-500/15 hover:text-gold-400'
                        : 'bg-gray-100 text-gray-600 hover:bg-gold-500/10 hover:text-gold-600'
                    }`}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className={`mt-12 p-6 rounded-2xl border grid grid-cols-2 md:grid-cols-4 gap-6 ${
            isDark ? 'bg-navy-800/30 border-gold-500/10' : 'bg-white border-gray-200'
          }`}>
          {[
            { number: '15+', label: 'AWS Services' },
            { number: '8+', label: 'Projects Deployed' },
            { number: '4', label: 'Certifications' },
            { number: '1+', label: 'Year Experience' }
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold gold-text">{stat.number}</div>
              <div className={`text-sm font-body mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
