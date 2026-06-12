import { motion } from 'framer-motion'
import {
  GraduationCap, Sprout, Road, Heart, Users, Building2,
} from 'lucide-react'

const pillars = [
  {
    icon: GraduationCap, title: 'शिक्षा', subtitle: 'Education',
    gradient: 'from-blue-600 to-cyan-500',
    bgLight: 'bg-gradient-to-br from-blue-50 to-cyan-50',
    bgDark: 'dark:from-blue-500/10 dark:to-cyan-500/5',
    iconBg: 'bg-blue-100 dark:bg-blue-500/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
    desc: 'डिजिटल कक्षाएं, छात्रवृत्तियां, पुस्तकालय और गुणवत्तापूर्ण शिक्षा की व्यवस्था।',
  },
  {
    icon: Sprout, title: 'कृषि', subtitle: 'Agriculture',
    gradient: 'from-green-600 to-emerald-500',
    bgLight: 'bg-gradient-to-br from-green-50 to-emerald-50',
    bgDark: 'dark:from-green-500/10 dark:to-emerald-500/5',
    iconBg: 'bg-green-100 dark:bg-green-500/20',
    iconColor: 'text-green-600 dark:text-green-400',
    desc: 'स्मार्ट फार्मिंग, उन्नत सिंचाई, मौसम अपडेट और किसान सहायता।',
  },
  {
    icon: Road, title: 'सड़क एवं बुनियादी ढांचा', subtitle: 'Infrastructure',
    gradient: 'from-orange-600 to-red-500',
    bgLight: 'bg-gradient-to-br from-orange-50 to-red-50',
    bgDark: 'dark:from-orange-500/10 dark:to-red-500/5',
    iconBg: 'bg-orange-100 dark:bg-orange-500/20',
    iconColor: 'text-orange-600 dark:text-orange-400',
    desc: 'पक्की सड़कें, जल निकासी, सार्वजनिक सुविधाएं और आधुनिक बुनियादी ढांचा।',
  },
  {
    icon: Heart, title: 'स्वास्थ्य', subtitle: 'Healthcare',
    gradient: 'from-red-600 to-pink-500',
    bgLight: 'bg-gradient-to-br from-red-50 to-pink-50',
    bgDark: 'dark:from-red-500/10 dark:to-pink-500/5',
    iconBg: 'bg-red-100 dark:bg-red-500/20',
    iconColor: 'text-red-600 dark:text-red-400',
    desc: 'स्वास्थ्य शिविर, टेलीमेडिसिन और सभी के लिए बेहतर स्वास्थ्य सुविधाएं।',
  },
  {
    icon: Users, title: 'महिला सशक्तिकरण', subtitle: 'Women Empowerment',
    gradient: 'from-purple-600 to-pink-500',
    bgLight: 'bg-gradient-to-br from-purple-50 to-pink-50',
    bgDark: 'dark:from-purple-500/10 dark:to-pink-500/5',
    iconBg: 'bg-purple-100 dark:bg-purple-500/20',
    iconColor: 'text-purple-600 dark:text-purple-400',
    desc: 'स्वयं सहायता समूह, उद्यमिता और महिलाओं के लिए विशेष योजनाएं।',
  },
  {
    icon: Building2, title: 'डिजिटल गवर्नेंस', subtitle: 'Digital Governance',
    gradient: 'from-indigo-600 to-blue-500',
    bgLight: 'bg-gradient-to-br from-indigo-50 to-blue-50',
    bgDark: 'dark:from-indigo-500/10 dark:to-blue-500/5',
    iconBg: 'bg-indigo-100 dark:bg-indigo-500/20',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    desc: 'प्रमाण पत्र, रिकॉर्ड, ऑनलाइन सेवाएं और पारदर्शी प्रशासन।',
  },
]

function PillarCard({ pillar, index }: { pillar: typeof pillars[0]; index: number }) {
  const Icon = pillar.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative rounded-2xl p-6 sm:p-8 border border-gray-100 dark:border-gray-700/50 shadow-lg hover:shadow-2xl transition-all duration-400 overflow-hidden bg-white dark:bg-gray-800/30"
    >
      {/* Hover gradient overlay */}
      <div className={`absolute inset-0 ${pillar.bgLight} ${pillar.bgDark} opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl`} />

      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent rounded-2xl pointer-events-none" />

      <div className="relative z-10">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 ${pillar.iconBg} rounded-xl flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-400`}>
          <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${pillar.iconColor}`} />
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1">{pillar.title}</h3>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 mb-2 sm:mb-3">{pillar.subtitle}</p>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{pillar.desc}</p>
      </div>

      {/* Animated bottom bar */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${pillar.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl`} />
    </motion.div>
  )
}

export default function Pillars() {
  return (
    <section id="vikas-ke-stambh" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-white dark:bg-gray-950">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '48px 48px' }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-bharat-green/10 dark:bg-bharat-green/20 text-bharat-green text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-bharat-green/20">
            <span className="w-1.5 h-1.5 bg-bharat-green rounded-full" />
            विकास के स्तंभ
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            ग्राम विकास के <span className="text-bharat-green">प्रमुख स्तंभ</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            इन छह प्रमुख क्षेत्रों पर ध्यान केंद्रित करके हम सूर्यपुरा को एक आदर्श गांव बना रहे हैं
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
