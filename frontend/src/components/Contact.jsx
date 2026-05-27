import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, MapPin, Briefcase, Send, Github, Linkedin, Instagram, Youtube } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Contact() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('/api/contact', form)
      toast.success(t('contact.success'), {
        style: {
          background: isDark ? '#0D1528' : '#fff',
          color: isDark ? '#F0EDE6' : '#0A0F1E',
          border: '1px solid rgba(212,175,55,0.3)'
        }
      })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      toast.error(t('contact.error'))
    } finally {
      setLoading(false)
    }
  }

  const inputClass = `w-full px-4 py-3 rounded-xl font-body text-sm outline-none transition-all border focus:border-gold-500/60 focus:ring-1 focus:ring-gold-500/30 ${
    isDark
      ? 'bg-navy-800/60 border-gold-500/15 text-gray-200 placeholder-gray-600'
      : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:bg-white'
  }`

  const socials = [
    { icon: Github, href: 'https://github.com/RajGenStack', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/rajan-kumar42', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/rajansxarma', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/@rajgenstack', label: 'YouTube' },
  ]

  return (
    <section id="contact" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-950' : 'bg-slate-50'}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="section-subtitle">{t('contact.label')}</p>
          <h2 className="section-title">
            <span className={isDark ? 'text-white' : 'text-navy-900'}>{t('contact.title')}</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
          <p className={`mt-4 max-w-lg mx-auto font-body text-base ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {t('contact.description')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}>

            <div className="space-y-6 mb-10">
              {[
                { icon: Mail, label: 'Email', value: t('contact.info.email'), href: `mailto:${t('contact.info.email')}` },
                { icon: MapPin, label: 'Location', value: t('contact.info.location'), href: null },
                { icon: Briefcase, label: 'Availability', value: t('contact.info.availability'), href: null },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-gold-500" />
                  </div>
                  <div>
                    <p className={`text-xs font-mono mb-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {item.label.toUpperCase()}
                    </p>
                    {item.href ? (
                      <a href={item.href} className={`font-body text-sm hover:text-gold-500 transition-colors ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        {item.value}
                      </a>
                    ) : (
                      <p className={`font-body text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p className={`text-xs font-mono mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>FIND ME ON</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    aria-label={label}
                    className={`p-3 rounded-xl border transition-all duration-300 hover:border-gold-500 hover:-translate-y-1 hover:text-gold-500 ${
                      isDark ? 'border-white/10 text-gray-400' : 'border-black/10 text-gray-500'
                    }`}>
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-mono mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {t('contact.name').toUpperCase()}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder={t('contact.name')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-mono mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {t('contact.email').toUpperCase()}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder={t('contact.email')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-mono mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {t('contact.subject').toUpperCase()}
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  placeholder={t('contact.subject')}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={`block text-xs font-mono mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {t('contact.message').toUpperCase()}
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder={t('contact.message')}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                    {t('contact.sending')}
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    {t('contact.send')}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
