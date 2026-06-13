import { motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  PhoneCall,
  Heart,
  Globe2,
  Link2,
  Share2,
  ExternalLink,
} from 'lucide-react'

const quickLinks = [
  { label: 'विकास योजनाएं', id: 'yojanayein' },
  { label: 'ग्राम प्रोफाइल', id: 'map' },
  { label: 'सरकारी योजनाएं', id: 'yojanayein' },
  { label: 'डिजिटल सेवाएं', id: 'sewayein' },
  { label: 'संपर्क करें', id: 'sampark' },
]

const emergencyNumbers = [
  { service: 'पुलिस', number: '100' },
  { service: 'एम्बुलेंस', number: '108' },
  { service: 'अग्निशमन', number: '101' },
  { service: 'ग्राम स्वास्थ्य', number: '1800-123-4567' },
]

export default function Footer({ onNavigate }: { onNavigate?: (id: string) => void }) {
  return (
    <footer className="relative bg-gray-900 dark:bg-gray-950 text-gray-300">
      {/* Top decorative bar */}
      <div className="h-1.5 bg-gradient-to-r from-saffron via-bharat-green to-royal-blue" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white mb-4">
              <span className="text-saffron">सूर्यपुरा</span> ग्राम विकास
            </h3>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              डिजिटल भारत की ओर बढ़ता आत्मनिर्भर गांव। शिक्षा, कृषि, स्वास्थ्य और तकनीक के माध्यम से स्मार्ट विलेज बनाने का संकल्प।
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-saffron flex items-center justify-center transition-colors">
                <Globe2 size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-saffron flex items-center justify-center transition-colors">
                <Link2 size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-saffron flex items-center justify-center transition-colors">
                <Share2 size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-saffron flex items-center justify-center transition-colors">
                <Globe2 size={16} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-base font-bold text-white mb-4">त्वरित लिंक</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button onClick={() => onNavigate?.(link.id)} className="text-sm text-gray-400 hover:text-saffron transition-colors flex items-center gap-1.5 cursor-pointer">
                    <span className="w-1 h-1 bg-saffron rounded-full" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Emergency Numbers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-base font-bold text-white mb-4">आपातकालीन नंबर</h4>
            <ul className="space-y-3">
              {emergencyNumbers.map((item) => (
                <li key={item.service} className="flex items-center justify-between bg-gray-800/50 rounded-lg p-2.5">
                  <span className="text-sm text-gray-300">{item.service}</span>
                  <span className="text-sm font-bold text-saffron">{item.number}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-base font-bold text-white mb-4">संपर्क करें</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-saffron mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">
                  ग्राम पंचायत कार्यालय, सूर्यपुरा, जिला - भारत
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-saffron shrink-0" />
                <span className="text-sm text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-saffron shrink-0" />
                <span className="text-sm text-gray-400">suryapura@gramvikas.in</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              © 2024 सूर्यपुरा ग्राम विकास पोर्टल | सर्वाधिकार सुरक्षित
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-gray-500 hover:text-saffron transition-colors flex items-center gap-1">
                <ExternalLink size={12} />
                डेवलपमेंट डैशबोर्ड
              </a>
              <span className="text-gray-700">|</span>
              <span className="text-xs text-gray-600 flex items-center gap-1">
                Made with <Heart size={10} className="text-red-500" /> for सूर्यपुरा.
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
