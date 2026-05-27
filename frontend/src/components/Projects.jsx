import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, ChevronDown, ChevronUp, Star } from 'lucide-react'
import { projects } from '../data'

const filterButtons = ['all', 'aws', 'devops', 'kubernetes', 'ml']

export default function Projects() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true })
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedId, setExpandedId] = useState(null)

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter))

  return (
    <section id="projects" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-950' : 'bg-slate-50'}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <p className="section-subtitle">{t('projects.label')}</p>
          <h2 className="section-title">
            <span className={isDark ? 'text-white' : 'text-navy-900'}>{t('projects.title')}</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12">
          {filterButtons.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-mono font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/25'
                  : isDark
                    ? 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200 border border-white/10'
                    : 'bg-white text-gray-500 hover:bg-gold-50 hover:text-gold-700 border border-gray-200'
              }`}>
              {t(`projects.${filter}`)}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`group relative rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col ${
                  isDark
                    ? 'bg-navy-800/50 border-gold-500/10 hover:border-gold-500/30'
                    : 'bg-white border-gray-200 hover:border-gold-400/50 shadow-sm hover:shadow-md'
                }`}>

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gold-500/20 border border-gold-500/30">
                      <Star size={10} className="text-gold-400 fill-gold-400" />
                      <span className="text-xs font-mono text-gold-400">Featured</span>
                    </div>
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  {/* Icon + title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-3xl">{project.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-display text-base font-bold leading-tight ${isDark ? 'text-white' : 'text-navy-900'}`}>
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`text-sm font-body leading-relaxed mb-4 flex-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {project.description}
                  </p>

                  {/* Expanded description */}
                  <AnimatePresence>
                    {expandedId === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden">
                        <p className={`text-sm font-body leading-relaxed mb-4 pt-2 border-t border-gold-500/10 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {project.longDescription}
                        </p>
                        {/* Metrics */}
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {project.metrics.map(metric => (
                            <div key={metric}
                              className={`text-xs font-mono px-2 py-1.5 rounded-lg text-center ${
                                isDark ? 'bg-gold-500/10 text-gold-400' : 'bg-gold-50 text-gold-700'
                              }`}>
                              {metric}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.slice(0, 5).map(tag => (
                      <span key={tag} className="tag text-xs">{tag}</span>
                    ))}
                    {project.tags.length > 5 && (
                      <span className={`text-xs px-2 py-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                        +{project.tags.length - 5} more
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gold-500/10">
                    <div className="flex gap-3">
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className={`flex items-center gap-1.5 text-xs font-mono transition-colors hover:text-gold-500 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Github size={13} />
                        {t('projects.view_github')}
                      </a>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer"
                          className={`flex items-center gap-1.5 text-xs font-mono transition-colors hover:text-gold-500 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          <ExternalLink size={13} />
                          {t('projects.view_demo')}
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                      className={`flex items-center gap-1 text-xs font-mono transition-colors hover:text-gold-500 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {expandedId === project.id ? (
                        <><ChevronUp size={13} /> Less</>
                      ) : (
                        <><ChevronDown size={13} /> More</>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12">
          <a href="https://github.com/RajGenStack" target="_blank" rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2">
            <Github size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
