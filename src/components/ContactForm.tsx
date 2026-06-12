import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, User, Phone, Mail, MessageSquare, FileText } from 'lucide-react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', phone: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-white dark:bg-gray-950">
      <div className="absolute inset-0 bg-gradient-to-br from-saffron/5 via-royal-blue/5 to-bharat-green/5 dark:from-saffron/10 dark:via-royal-blue/10 dark:to-bharat-green/10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-bharat-green/10 dark:bg-bharat-green/20 text-bharat-green text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-bharat-green/20">
            नागरिक सुझाव
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            अपना <span className="text-bharat-green">सुझाव</span> दें
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            आपके सुझाव हमारे विकास की दिशा तय करते हैं। कृपया अपनी राय साझा करें।
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-10 sm:p-16 rounded-2xl bg-bharat-green/5 dark:bg-bharat-green/10 border-2 border-bharat-green/20"
            >
              <CheckCircle className="w-16 h-16 text-bharat-green mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">धन्यवाद!</h3>
              <p className="text-gray-600 dark:text-gray-400">
                आपका सुझाव सफलतापूर्वक प्राप्त हो गया है। हम जल्द ही इस पर कार्यवाही करेंगे।
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="आपका नाम"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bharat-green/40 focus:border-bharat-green transition-all"
                  />
                </div>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="मोबाइल नंबर"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bharat-green/40 focus:border-bharat-green transition-all"
                  />
                </div>
              </div>

              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="ईमेल (वैकल्पिक)"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bharat-green/40 focus:border-bharat-green transition-all"
                />
              </div>

              <div className="relative">
                <FileText size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <select
                  value={form.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-bharat-green/40 focus:border-bharat-green transition-all appearance-none"
                >
                  <option value="">विषय चुनें</option>
                  <option value="सड़क एवं बुनियादी ढांचा">सड़क एवं बुनियादी ढांचा</option>
                  <option value="पानी एवं स्वच्छता">पानी एवं स्वच्छता</option>
                  <option value="स्वास्थ्य सेवाएं">स्वास्थ्य सेवाएं</option>
                  <option value="शिक्षा">शिक्षा</option>
                  <option value="डिजिटल सेवाएं">डिजिटल सेवाएं</option>
                  <option value="अन्य">अन्य</option>
                </select>
              </div>

              <div className="relative">
                <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-gray-400" />
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="आपका सुझाव..."
                  rows={5}
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-bharat-green/40 focus:border-bharat-green transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-bharat-green to-emerald-600 text-white rounded-xl font-semibold text-base shadow-lg shadow-bharat-green/30 hover:shadow-xl hover:shadow-bharat-green/40 transition-all duration-300 cursor-pointer"
              >
                <Send size={18} />
                सुझाव भेजें
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
