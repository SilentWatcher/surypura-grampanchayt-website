import { motion } from 'framer-motion'
import { type ComponentType } from 'react'
import { Users, BookOpen, Wheat, Monitor, Building2, Smartphone } from 'lucide-react'
import { useScrollAnimation, useCountUp } from '../hooks/useScrollAnimation'

const stats = [
  { value: 5000, suffix: '+', label: 'निवासी', sub: 'Residents', icon: Users, color: 'from-saffron/10 to-saffron/5' },
  { value: 98, suffix: '%', label: 'साक्षरता', sub: 'Literacy', icon: BookOpen, color: 'from-bharat-green/10 to-bharat-green/5' },
  { value: 2500, suffix: '+', label: 'किसान', sub: 'Farmers', icon: Wheat, color: 'from-royal-blue/10 to-royal-blue/5' },
  { value: 100, suffix: '%', label: 'डिजिटल रिकॉर्ड', sub: 'Digital Records', icon: Monitor, color: 'from-purple-500/10 to-purple-500/5' },
  { value: 50, suffix: '+', label: 'विकास परियोजनाएं', sub: 'Dev Projects', icon: Building2, color: 'from-amber-500/10 to-amber-500/5' },
  { value: 20, suffix: '+', label: 'स्मार्ट सेवाएं', sub: 'Smart Services', icon: Smartphone, color: 'from-cyan-500/10 to-cyan-500/5' },
]

function StatCard({ value, suffix, label, sub, icon: Icon, color, index }: {
  value: number; suffix: string; label: string; sub: string
  icon: ComponentType<{ className?: string }>; color: string; index: number
}) {
  const { count, ref } = useCountUp(value, 2.5)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6 }}
      className="group relative bg-white dark:bg-gray-800/40 rounded-2xl p-5 sm:p-6 text-center border border-gray-100 dark:border-gray-700/50 shadow-md hover:shadow-xl transition-all duration-400 overflow-hidden"
    >
      {/* Hover gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl`} />

      {/* Ice effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent rounded-2xl pointer-events-none" />

      <div className="relative z-10">
        <Icon className="w-8 h-8 mx-auto mb-2 text-gray-700 dark:text-gray-300" />
        <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-0.5 tracking-tight">
          <span>{count}</span>
          <span>{suffix}</span>
        </div>
        <p className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200">{label}</p>
        <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>
      </div>

      {/* Bottom accent */}
      <div className={`absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r ${color.replace('/10', '').replace('/5', '')} scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left rounded-full`} />
    </motion.div>
  )
}

export default function Stats() {
  const { ref } = useScrollAnimation()

  return (
    <section id="stats" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-soft-gray dark:bg-gray-900/30" ref={ref}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-saffron/10 dark:bg-saffron/20 text-saffron text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-saffron/20">
            <span className="w-1.5 h-1.5 bg-saffron rounded-full animate-pulse" />
            हमारी उपलब्धियां
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            सूर्यपुरा के <span className="text-saffron">आंकड़े</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            विकास की हमारी यात्रा में हमने ये महत्वपूर्ण उपलब्धियां हासिल की हैं
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
