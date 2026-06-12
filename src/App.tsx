import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, Globe } from 'lucide-react'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Pillars from './components/Pillars'
import Timeline from './components/Timeline'
import Showcase from './components/Showcase'
import Carousel from './components/Carousel'
import MapSection from './components/MapSection'
import Schemes from './components/Schemes'
import Leadership from './components/Leadership'
import CTA from './components/CTA'
import Marquee from './components/Marquee'
import CertificateServices from './components/CertificateServices'
import Gallery from './components/Gallery'
import ContactForm from './components/ContactForm'
import AppMockup from './components/AppMockup'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'

const scrollToSection = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

const navItems = [
  { label: 'होम', id: 'home' },
  { label: 'योजनाएं', id: 'yojanayein' },
  { label: 'सेवाएं', id: 'sewayein' },
  { label: 'संपर्क', id: 'sampark' },
]

function Navbar({ darkMode, setDarkMode }: { darkMode: boolean; setDarkMode: (v: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleNav = useCallback((id: string) => {
    scrollToSection(id)
    setMobileOpen(false)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-lg'
          : 'bg-white/70 dark:bg-gray-950/80 backdrop-blur-md'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button onClick={() => handleNav('home')} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-saffron to-royal-blue flex items-center justify-center text-white text-xs font-bold">
              SV
            </div>
            <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white">
              सूर्यपुरा पोर्टल
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.id)}
                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-saffron transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            {/* Language toggle */}
            <button
              onClick={() => {}}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-saffron/10"
              title="भाषा बदलें"
            >
              <Globe size={16} />
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-saffron/10"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-xl relative z-50"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNav(item.id)}
                  className="block w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-saffron/10 hover:text-saffron transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Marquee />
      <main>
        <Hero onNavigate={scrollToSection} />
        <Stats />
        <Pillars />
        <Timeline />
        <Showcase />
        <CertificateServices />
        <Carousel />
        <MapSection />
        <Schemes />
        <Leadership />
        <CTA onNavigate={scrollToSection} />
        <Gallery />
        <ContactForm />
        <AppMockup />
      </main>
      <Footer onNavigate={scrollToSection} />
      <ScrollToTop />
    </div>
  )
}
