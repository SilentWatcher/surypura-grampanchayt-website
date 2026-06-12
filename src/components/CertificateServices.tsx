import { motion } from 'framer-motion'
import { FileText, Users, MapPin, Baby, Heart, ScrollText } from 'lucide-react'

const services = [
  { icon: FileText, title: 'आय प्रमाण पत्र', subtitle: 'Income Certificate', desc: 'आय प्रमाण पत्र हेतु ऑनलाइन आवेदन करें', gradient: 'from-blue-500/10 to-cyan-500/10', border: 'border-blue-200/50 dark:border-blue-800/30', iconBg: 'bg-blue-100 dark:bg-blue-500/20' },
  { icon: Users, title: 'जाति प्रमाण पत्र', subtitle: 'Caste Certificate', desc: 'जाति प्रमाण पत्र के लिए तत्काल आवेदन', gradient: 'from-purple-500/10 to-pink-500/10', border: 'border-purple-200/50 dark:border-purple-800/30', iconBg: 'bg-purple-100 dark:bg-purple-500/20' },
  { icon: MapPin, title: 'निवास प्रमाण पत्र', subtitle: 'Domicile Certificate', desc: 'निवास प्रमाण पत्र हेतु ऑनलाइन फॉर्म', gradient: 'from-green-500/10 to-emerald-500/10', border: 'border-green-200/50 dark:border-green-800/30', iconBg: 'bg-green-100 dark:bg-green-500/20' },
  { icon: Baby, title: 'जन्म प्रमाण पत्र', subtitle: 'Birth Certificate', desc: 'जन्म पंजीकरण एवं प्रमाण पत्र प्राप्त करें', gradient: 'from-yellow-500/10 to-orange-500/10', border: 'border-yellow-200/50 dark:border-yellow-800/30', iconBg: 'bg-yellow-100 dark:bg-yellow-500/20' },
  { icon: Heart, title: 'मृत्यु प्रमाण पत्र', subtitle: 'Death Certificate', desc: 'मृत्यु पंजीकरण एवं प्रमाण पत्र के लिए आवेदन', gradient: 'from-red-500/10 to-rose-500/10', border: 'border-red-200/50 dark:border-red-800/30', iconBg: 'bg-red-100 dark:bg-red-500/20' },
  { icon: ScrollText, title: 'विवाह प्रमाण पत्र', subtitle: 'Marriage Certificate', desc: 'विवाह पंजीकरण एवं प्रमाण पत्र प्राप्त करें', gradient: 'from-pink-500/10 to-fuchsia-500/10', border: 'border-pink-200/50 dark:border-pink-800/30', iconBg: 'bg-pink-100 dark:bg-pink-500/20' },
]

export default function CertificateServices() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-white dark:bg-gray-950">
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '48px 48px' }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-royal-blue/10 dark:bg-royal-blue/20 text-royal-blue text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-royal-blue/20">
            ऑनलाइन सेवाएं
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            प्रमाण पत्र <span className="text-royal-blue">सेवाएं</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            अब घर बैठे ऑनलाइन आवेदन करें और प्रमाण पत्र प्राप्त करें
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className={`group relative rounded-2xl p-5 sm:p-6 border ${service.border} bg-gradient-to-br ${service.gradient} bg-white dark:bg-gray-800/30 shadow-md hover:shadow-xl transition-all duration-400`}
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${service.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-400`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700 dark:text-gray-300" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">{service.title}</h3>
                <p className="text-[11px] sm:text-xs text-gray-400 dark:text-gray-500 mb-2">{service.subtitle}</p>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{service.desc}</p>
                <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-blue hover:text-royal-blue-dark transition-colors group/btn cursor-pointer">
                  ऑनलाइन आवेदन करें
                  <svg className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-royal-blue to-bharat-green scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
