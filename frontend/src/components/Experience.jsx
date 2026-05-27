import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Calendar, CheckCircle2, ExternalLink } from 'lucide-react'

export default function Experience() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const points = t('experience.internship.points', { returnObjects: true })

  return (
    <section id="experience" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-900' : 'bg-white'}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="section-subtitle">{t('experience.label')}</p>
          <h2 className="section-title">
            <span className={isDark ? 'text-white' : 'text-navy-900'}>{t('experience.title')}</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-gold-500/50 via-gold-500/20 to-transparent" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative pl-20">

            {/* Timeline dot */}
            <div className="absolute left-5 top-6 w-6 h-6 rounded-full border-2 border-gold-500 bg-navy-950 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-gold-500 animate-pulse" />
            </div>

            {/* Card */}
            <div className={`rounded-2xl border p-8 ${
              isDark
                ? 'bg-navy-800/50 border-gold-500/15'
                : 'bg-white border-gray-200 shadow-sm'
            }`}>
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h3 className={`font-display text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-navy-900'}`}>
                    {t('experience.internship.role')}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-body text-xl font-semibold gold-text">
                      {t('experience.internship.company')}
                    </span>
                    <ExternalLink size={14} className="text-gold-500/60" />
                  </div>
                </div>
                <div className={`flex flex-col gap-2 text-sm font-body ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-gold-500" />
                    {t('experience.internship.period')}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-gold-500" />
                    {t('experience.internship.location')}
                  </div>
                </div>
              </div>

              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-400/10 border border-green-400/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-mono text-green-400">{t('experience.present')}</span>
              </div>

              {/* Bullet points */}
              <div className="space-y-4">
                {points.map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                    className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                    <p className={`text-sm font-body leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      {point}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tech stack used */}
              <div className="mt-6 pt-6 border-t border-gold-500/10">
                <p className={`text-xs font-mono mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  TOOLS USED
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Terraform', 'AWS EKS', 'Jenkins', 'Prometheus', 'Grafana', 'Trivy', 'SonarQube', 'IAM', 'Kubernetes'].map(tool => (
                    <span key={tool} className="tag">{tool}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Education block below */}
            <div className="relative mt-8 pl-0">
              <div className="absolute -left-12 top-6 w-6 h-6 rounded-full border-2 border-gold-500/40 bg-navy-950 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-gold-500/50" />
              </div>

              <div className={`rounded-2xl border p-6 ${
                isDark
                  ? 'bg-navy-800/30 border-gold-500/10'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <h3 className={`font-display text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-navy-900'}`}>
                  Bachelor of Business Administration — Computer Applications
                </h3>
                <p className="gold-text font-body font-semibold">SNS Institutions</p>
                <div className={`flex items-center gap-2 mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <Calendar size={13} className="text-gold-500" />
                  2022 – 2025 · Coimbatore, Tamil Nadu
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
