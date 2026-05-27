import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Bot, FileSearch, FileText, Target, Lightbulb, Send, Copy, Check, ChevronDown } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { projects } from '../data'

const tabs = [
  { id: 'chat', icon: Bot, labelKey: 'ai.chat.title' },
  { id: 'jd_matcher', icon: FileSearch, labelKey: 'ai.jd_matcher.title' },
  { id: 'cover_letter', icon: FileText, labelKey: 'ai.cover_letter.title' },
  { id: 'skill_gap', icon: Target, labelKey: 'ai.skill_gap.title' },
  { id: 'project_explainer', icon: Lightbulb, labelKey: 'ai.project_explainer.title' },
]

// ─── Chat ───────────────────────────────────────────────────────
function AskRajan({ isDark }) {
  const { t } = useTranslation()
  const [messages, setMessages] = useState([
    { role: 'assistant', content: t('ai.chat.greeting') }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setError('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await axios.post('/api/ai/chat', { message: userMsg, history: messages })
      const reply = res?.data?.reply?.trim() || t('ai.chat.error')
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      console.error('Chat request failed', err)
      setMessages(prev => [...prev, { role: 'assistant', content: t('ai.chat.error') }])
      setError(t('ai.chat.error'))
    } finally {
      setLoading(false)
    }
  }

  const resetChat = () => {
    setMessages([{ role: 'assistant', content: t('ai.chat.greeting') }])
    setInput('')
    setError('')
  }

  return (
    <div className="flex flex-col min-h-[24rem]">
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] lg:max-w-xl px-4 py-3 rounded-3xl text-sm font-body leading-relaxed shadow-sm ${
              msg.role === 'user'
                ? 'bg-gold-500 text-navy-950 rounded-br-sm'
                : isDark
                  ? 'bg-navy-700/80 text-gray-200 rounded-bl-sm border border-gold-500/10'
                  : 'bg-gray-100 text-gray-700 rounded-bl-sm'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className={`px-4 py-3 rounded-3xl rounded-bl-sm ${isDark ? 'bg-navy-700/80 border border-gold-500/10' : 'bg-gray-100'}`}>
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-2 rounded-full bg-gold-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && <p className="text-xs text-rose-400 mb-3">{error}</p>}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder={t('ai.chat.placeholder')}
          aria-label={t('ai.chat.placeholder')}
          className={`flex-1 px-4 py-3 rounded-xl text-sm font-body outline-none border transition-all ${
            isDark
              ? 'bg-navy-800/60 border-gold-500/15 text-gray-200 placeholder-gray-600 focus:border-gold-500/40'
              : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-gold-400'
          }`}
        />
        <div className="flex gap-3">
          <button type="button" onClick={resetChat} className="btn-outline disabled:opacity-50">
            Reset
          </button>
          <button type="button" onClick={send} disabled={loading || !input.trim()} className="btn-primary disabled:opacity-50">
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── JD Matcher ─────────────────────────────────────────────────
function JDMatcher({ isDark }) {
  const { t } = useTranslation()
  const [jd, setJd] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyze = async () => {
    if (!jd.trim()) return
    setLoading(true)
    try {
      const res = await axios.post('/api/ai/jd-match', { jobDescription: jd })
      setResult(res.data)
    } catch { toast.error('Analysis failed. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <div className="space-y-4">
      <textarea
        value={jd}
        onChange={e => setJd(e.target.value)}
        rows={5}
        placeholder={t('ai.jd_matcher.placeholder')}
        className={`w-full px-4 py-3 rounded-xl text-sm font-body outline-none border transition-all resize-none ${
          isDark ? 'bg-navy-800/60 border-gold-500/15 text-gray-200 placeholder-gray-600 focus:border-gold-500/40' : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
        }`}
      />
      <button onClick={analyze} disabled={loading || !jd.trim()} className="btn-primary disabled:opacity-50 flex items-center gap-2">
        {loading ? <><span className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />{t('ai.jd_matcher.analyzing')}</> : t('ai.jd_matcher.analyze')}
      </button>
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Score */}
          <div className={`p-4 rounded-xl border ${isDark ? 'bg-navy-800/50 border-gold-500/15' : 'bg-gray-50 border-gray-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm font-mono ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t('ai.jd_matcher.match_score')}</span>
              <span className="font-display text-2xl font-bold gold-text">{result.score}%</span>
            </div>
            <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-navy-700' : 'bg-gray-200'}`}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${result.score}%` }} transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold-400" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-navy-800/50 border-green-400/15' : 'bg-green-50 border-green-200'}`}>
              <p className="text-xs font-mono text-green-400 mb-2">✅ {t('ai.jd_matcher.strengths')}</p>
              <ul className="space-y-1">
                {result.strengths?.map((s, i) => <li key={i} className={`text-xs font-body ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>• {s}</li>)}
              </ul>
            </div>
            <div className={`p-4 rounded-xl border ${isDark ? 'bg-navy-800/50 border-gold-500/15' : 'bg-amber-50 border-amber-200'}`}>
              <p className="text-xs font-mono text-gold-400 mb-2">⚡ {t('ai.jd_matcher.gaps')}</p>
              <ul className="space-y-1">
                {result.gaps?.map((g, i) => <li key={i} className={`text-xs font-body ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>• {g}</li>)}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ─── Cover Letter ────────────────────────────────────────────────
function CoverLetter({ isDark }) {
  const { t } = useTranslation()
  const [form, setForm] = useState({ company: '', role: '' })
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    if (!form.company || !form.role) return
    setLoading(true)
    try {
      const res = await axios.post('/api/ai/cover-letter', form)
      setResult(res.data.letter)
    } catch { toast.error('Generation failed. Please try again.') }
    finally { setLoading(false) }
  }

  const copy = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm font-body outline-none border transition-all ${
    isDark ? 'bg-navy-800/60 border-gold-500/15 text-gray-200 placeholder-gray-600 focus:border-gold-500/40' : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
  }`

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input value={form.company} onChange={e => setForm(p => ({...p, company: e.target.value}))} placeholder={t('ai.cover_letter.company')} className={inputClass} />
        <input value={form.role} onChange={e => setForm(p => ({...p, role: e.target.value}))} placeholder={t('ai.cover_letter.role')} className={inputClass} />
      </div>
      <button onClick={generate} disabled={loading || !form.company || !form.role} className="btn-primary disabled:opacity-50 flex items-center gap-2">
        {loading ? <><span className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />{t('ai.cover_letter.generating')}</> : t('ai.cover_letter.generate')}
      </button>
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className={`relative p-4 rounded-xl border text-sm font-body leading-relaxed whitespace-pre-wrap ${isDark ? 'bg-navy-800/50 border-gold-500/15 text-gray-300' : 'bg-gray-50 border-gray-200 text-gray-600'}`}
            style={{ maxHeight: '250px', overflowY: 'auto' }}>
            {result}
          </div>
          <button onClick={copy} className="btn-outline flex items-center gap-2 mt-3 text-sm py-2 px-4">
            {copied ? <><Check size={14} />{t('ai.cover_letter.copied')}</> : <><Copy size={14} />{t('ai.cover_letter.copy')}</>}
          </button>
        </motion.div>
      )}
    </div>
  )
}

// ─── Skill Gap ───────────────────────────────────────────────────
function SkillGap({ isDark }) {
  const { t } = useTranslation()
  const [role, setRole] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyze = async () => {
    if (!role.trim()) return
    setLoading(true)
    try {
      const res = await axios.post('/api/ai/skill-gap', { targetRole: role })
      setResult(res.data)
    } catch { toast.error('Analysis failed. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input value={role} onChange={e => setRole(e.target.value)} onKeyDown={e => e.key === 'Enter' && analyze()}
          placeholder={t('ai.skill_gap.role_placeholder')}
          className={`flex-1 px-4 py-3 rounded-xl text-sm font-body outline-none border transition-all ${isDark ? 'bg-navy-800/60 border-gold-500/15 text-gray-200 placeholder-gray-600 focus:border-gold-500/40' : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'}`} />
        <button onClick={analyze} disabled={loading || !role.trim()} className="btn-primary disabled:opacity-50">
          {loading ? <span className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" /> : t('ai.skill_gap.analyze')}
        </button>
      </div>
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          {[
            { key: 'current', label: t('ai.skill_gap.current'), items: result.current, color: 'green' },
            { key: 'missing', label: t('ai.skill_gap.missing'), items: result.missing, color: 'gold' },
            { key: 'path', label: t('ai.skill_gap.path'), items: result.learningPath, color: 'blue' },
          ].map(section => (
            <div key={section.key} className={`p-4 rounded-xl border ${isDark ? 'bg-navy-800/50 border-gold-500/10' : 'bg-gray-50 border-gray-200'}`}>
              <p className={`text-xs font-mono mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{section.label}</p>
              <div className="flex flex-wrap gap-2">
                {section.items?.map((item, i) => (
                  <span key={i} className="tag text-xs">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  )
}

// ─── Project Explainer ───────────────────────────────────────────
function ProjectExplainer({ isDark }) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const explain = async () => {
    if (!selected) return
    setLoading(true)
    try {
      const project = projects.find(p => p.id === parseInt(selected))
      const res = await axios.post('/api/ai/explain-project', { projectId: selected, projectTitle: project?.title })
      setResult(res.data.explanation)
    } catch { toast.error('Explanation failed. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <select value={selected} onChange={e => setSelected(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl text-sm font-body outline-none border transition-all appearance-none ${isDark ? 'bg-navy-800/60 border-gold-500/15 text-gray-200 focus:border-gold-500/40' : 'bg-gray-50 border-gray-200 text-gray-800'}`}>
            <option value="">{t('ai.project_explainer.select')}</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
          <ChevronDown size={14} className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
        </div>
        <button onClick={explain} disabled={loading || !selected} className="btn-primary disabled:opacity-50">
          {loading ? <span className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" /> : t('ai.project_explainer.explain')}
        </button>
      </div>
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border text-sm font-body leading-relaxed ${isDark ? 'bg-navy-800/50 border-gold-500/15 text-gray-300' : 'bg-gray-50 border-gray-200 text-gray-600'}`}>
          {result}
        </motion.div>
      )}
    </div>
  )
}

// ─── Main AI Section ─────────────────────────────────────────────
export default function AISection() {
  const { t } = useTranslation()
  const { isDark } = useTheme()
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [activeTab, setActiveTab] = useState('chat')

  const components = { chat: AskRajan, jd_matcher: JDMatcher, cover_letter: CoverLetter, skill_gap: SkillGap, project_explainer: ProjectExplainer }
  const ActiveComponent = components[activeTab]

  return (
    <section id="ai" ref={ref} className={`py-32 relative ${isDark ? 'bg-navy-900' : 'bg-white'}`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <p className="section-subtitle">{t('ai.label')}</p>
          <h2 className="section-title"><span className={isDark ? 'text-white' : 'text-navy-900'}>{t('ai.title')}</span></h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-gold-600 to-gold-400 mx-auto mt-4" />
          <p className={`mt-4 text-sm max-w-2xl mx-auto leading-7 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {t('ai.description')}
          </p>
          <p className={`mt-3 text-xs font-mono ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Powered by Groq AI · Secure · Career-focused</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}
          className={`rounded-2xl border overflow-hidden ${isDark ? 'bg-navy-800/40 border-gold-500/15' : 'bg-white border-gray-200 shadow-sm'}`}>

          {/* Tabs */}
          <div className={`flex overflow-x-auto border-b ${isDark ? 'border-gold-500/10' : 'border-gray-200'}`}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-4 text-xs font-mono whitespace-nowrap transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-gold-500 text-gold-500'
                    : `border-transparent ${isDark ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`
                }`}>
                <tab.icon size={14} />
                {t(tab.labelKey)}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6">
            <div className={`mb-5 text-sm leading-7 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {t(`ai.${activeTab}.description`)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                <ActiveComponent isDark={isDark} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
