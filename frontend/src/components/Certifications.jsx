import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { certifications } from '../data'
import { CheckCircle2, Clock } from 'lucide-react'

export default function Certifications() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="certifications" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-900' : 'bg-white'}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="section-subtitle">{t('certifications.label')}</p>
          <h2 className="section-title">
            <span className={isDark ? 'text-white' : 'text-navy-900'}>{t('certifications.title')}</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? 'bg-navy-800/50 border-gold-500/10 hover:border-gold-500/30'
                  : 'bg-white border-gray-200 hover:border-gold-400/40 shadow-sm'
              }`}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${cert.color}15`, border: `1px solid ${cert.color}30` }}>
                  {cert.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`font-display text-base font-bold leading-snug mb-1 ${isDark ? 'text-white' : 'text-navy-900'}`}>
                    {cert.title}
                  </h3>
                  <p className={`text-sm font-body mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {cert.issuer}
                  </p>
                  <div className="flex items-center gap-1.5">
                    {cert.status === 'completed' ? (
                      <>
                        <CheckCircle2 size={13} className="text-green-400" />
                        <span className="text-xs font-mono text-green-400">Completed</span>
                      </>
                    ) : (
                      <>
                        <Clock size={13} className="text-gold-400" />
                        <span className="text-xs font-mono text-gold-400">{t('certifications.in_progress')}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Upskilling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className={`mt-10 p-6 rounded-2xl border ${isDark ? 'bg-navy-800/30 border-gold-500/10' : 'bg-gray-50 border-gray-200'}`}>
          <h3 className={`font-display text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-navy-900'}`}>
            🚀 Currently Upskilling
          </h3>
          <p className={`text-sm font-body leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Actively preparing for AWS SAA-C03 through 40+ hours of structured labs on StarAgile and Udemy. Simultaneously deepening skills in Kubernetes administration, Terraform advanced modules, and MLOps — all applied through personal GitHub projects.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {['AWS SAA-C03', 'Kubernetes Administration', 'Terraform Advanced', 'MLOps', 'Platform Engineering', 'SRE'].map(skill => (
              <span key={skill} className="tag">{skill}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
