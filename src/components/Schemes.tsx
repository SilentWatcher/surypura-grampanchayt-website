import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Home, Droplets, Wheat, Monitor, GraduationCap, Heart } from 'lucide-react'

const schemes = [
  {
    icon: Home,
    name: 'PM Awas Yojana',
    hindi: 'प्रधानमंत्री आवास योजना',
    status: 'Active',
    color: 'from-orange-500/20 to-red-500/20',
    borderColor: 'border-orange-200 dark:border-orange-800',
    beneficiaries: '250+ परिवार',
  },
  {
    icon: Droplets,
    name: 'Jal Jeevan Mission',
    hindi: 'जल जीवन मिशन',
    status: 'Active',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
    beneficiaries: '100% घरों तक पाइप जल',
  },
  {
    icon: Wheat,
    name: 'PM Kisan',
    hindi: 'प्रधानमंत्री किसान सम्मान निधि',
    status: 'Active',
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'border-green-200 dark:border-green-800',
    beneficiaries: '1200+ किसान',
  },
  {
    icon: Monitor,
    name: 'Digital India',
    hindi: 'डिजिटल इंडिया',
    status: 'Active',
    color: 'from-indigo-500/20 to-blue-500/20',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
    beneficiaries: '100% डिजिटल सेवाएं',
  },
  {
    icon: GraduationCap,
    name: 'Skill India',
    hindi: 'स्किल इंडिया',
    status: 'Active',
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-200 dark:border-purple-800',
    beneficiaries: '500+ युवा प्रशिक्षित',
  },
  {
    icon: Heart,
    name: 'Ayushman Bharat',
    hindi: 'आयुष्मान भारत',
    status: 'Active',
    color: 'from-red-500/20 to-rose-500/20',
    borderColor: 'border-red-200 dark:border-red-800',
    beneficiaries: '2000+ लाभार्थी',
  },
]

function SchemeCard({ scheme, index }: { scheme: typeof schemes[0]; index: number }) {
  const Icon = scheme.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`group relative bg-white dark:bg-gray-800/40 rounded-2xl p-6 border ${scheme.borderColor} bg-gradient-to-br ${scheme.color} shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden`}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-white/60 dark:bg-gray-900/60 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
          <Icon className="w-6 h-6 text-gray-700 dark:text-gray-200" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-base font-bold text-gray-900 dark:text-white truncate">{scheme.name}</h3>
            <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-bharat-green/10 text-bharat-green border border-bharat-green/30">
              {scheme.status}
            </span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{scheme.hindi}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{scheme.beneficiaries}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Schemes() {
  const { ref } = useScrollAnimation()

  return (
    <section id="yojanayein" className="relative py-20 sm:py-28 overflow-hidden bg-soft-gray dark:bg-gray-900/50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-royal-blue/10 dark:bg-royal-blue/20 text-royal-blue text-sm font-semibold mb-4 border border-royal-blue/20">
            सरकारी योजनाएं
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            सरकारी <span className="text-royal-blue">योजनाएं</span>
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            सूर्यपुरा में लागू प्रमुख केंद्र और राज्य सरकार की योजनाएं
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {schemes.map((scheme, index) => (
            <SchemeCard key={scheme.name} scheme={scheme} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
