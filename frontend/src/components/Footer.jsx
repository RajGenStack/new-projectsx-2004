import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { Github, Linkedin, Instagram, Youtube, Heart } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  const socials = [
    { icon: Github, href: 'https://github.com/RajGenStack' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/rajan-kumar42' },
    { icon: Instagram, href: 'https://www.instagram.com/rajansxarma' },
    { icon: Youtube, href: 'https://youtube.com/@rajgenstack' },
  ]

  return (
    <footer className={`border-t py-10 ${
      isDark ? 'bg-navy-950 border-gold-500/10' : 'bg-white border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-display text-xl font-bold gold-text">RK</span>
          <span className={`ml-2 font-mono text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>.dev</span>
          <p className={`text-xs font-body mt-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            {t('footer.built_with')}
          </p>
        </div>

        <div className={`text-xs font-body flex items-center gap-1 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
          © {new Date().getFullYear()} Rajan Kumar. {t('footer.rights')}
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
              className={`p-2 rounded-lg transition-all hover:text-gold-500 hover:-translate-y-0.5 ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}>
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
