import { motion } from 'framer-motion'
import { type ReactNode } from 'react'
import { ArrowRight, MapPin, Play, Shield, Zap, TrendingUp, Trophy, ChartNoAxesColumn, Sprout, Wheat, Radio, Heart, Smartphone, Sun, GraduationCap, Star } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function FloatingBadge({ icon, label, x, y, delay }: { icon: ReactNode; label: string; x: number; y: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 + delay, duration: 0.5, ease: 'easeOut' }}
      className="absolute hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg border border-white/50 dark:border-gray-700/50 text-xs font-medium text-gray-700 dark:text-gray-300"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {icon}
      {label}
    </motion.div>
  )
}

function FloatingIcon({ icon, x, y, delay }: { icon: ReactNode; x: number; y: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -8, 0] }}
      transition={{ opacity: { delay: 1.5 + delay, duration: 0.5 }, y: { duration: 3, delay, repeat: Infinity, ease: 'easeInOut' } }}
      className="absolute w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white dark:bg-gray-800 shadow-xl flex items-center justify-center border border-gray-100 dark:border-gray-700"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {icon}
    </motion.div>
  )
}

export default function Hero({ onNavigate }: { onNavigate?: (id: string) => void }) {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center overflow-hidden bg-gradient-to-br from-cream via-white to-soft-gray dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img src="/hero-village.png" alt="" className="w-full h-full object-cover opacity-10 dark:opacity-[0.06]" />
        <div className="absolute inset-0 bg-gradient-to-br from-cream/90 via-white/80 to-soft-gray/90 dark:from-gray-950/90 dark:via-gray-900/85 dark:to-gray-950/90" />
      </div>

      {/* Top tricolor bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-saffron via-white via-bharat-green to-royal-blue dark:from-saffron dark:via-gray-700 dark:to-royal-blue" />

      {/* Floating badges */}
      <FloatingBadge icon={<Trophy size={14} />} label="मॉडल विलेज" x={5} y={20} delay={0} />
      <FloatingBadge icon={<ChartNoAxesColumn size={14} />} label="100% डिजिटल" x={78} y={15} delay={0.2} />
      <FloatingBadge icon={<Sprout size={14} />} label="स्मार्ट फार्मिंग" x={85} y={75} delay={0.4} />

      <div className="container relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-saffron/10 dark:bg-saffron/20 text-saffron text-xs sm:text-sm font-medium mb-4 sm:mb-6 border border-saffron/20 backdrop-blur-sm">
              <MapPin size={14} className="sm:w-4 sm:h-4" />
              <span>भारत का आदर्श डिजिटल गांव</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-4 sm:mb-6"
            >
              <span className="text-gray-900 dark:text-white">सूर्यपुरा</span>
              <br />
              <span className="text-gradient">
                ग्राम विकास पोर्टल
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2"
            >
              "डिजिटल भारत की ओर बढ़ता आत्मनिर्भर गांव"
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10 leading-relaxed"
            >
              शिक्षा, कृषि, सड़क, स्वास्थ्य, पंचायत और तकनीक के माध्यम से सूर्यपुरा गांव को एक स्मार्ट और विकसित मॉडल ग्राम बनाने का संकल्प।
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate?.('yojanayein')}
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-saffron text-white rounded-xl font-semibold text-base sm:text-lg shadow-lg shadow-saffron/30 hover:shadow-xl hover:shadow-saffron/40 transition-all duration-300 active:scale-95"
              >
                विकास योजनाएं
                <ArrowRight size={18} className="sm:w-5 sm:h-5 group-hover:translate-x-1.5 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate?.('map')}
                className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-semibold text-base sm:text-lg border-2 border-gray-200 dark:border-gray-700 hover:border-saffron/40 dark:hover:border-saffron/40 shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
              >
                <Play size={18} className="sm:w-5 sm:h-5 text-saffron" />
                ग्राम प्रोफाइल
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={itemVariants}
              className="mt-8 sm:mt-12 pt-6 sm:pt-0 flex flex-wrap items-center gap-6 sm:gap-8 justify-center lg:justify-start border-t sm:border-t-0 border-gray-200 dark:border-gray-800"
            >
              {[
                { icon: Shield, label: 'डिजिटल', sub: 'पंजीकृत' },
                { icon: Zap, label: 'स्मार्ट विलेज', sub: 'मिशन' },
                { icon: TrendingUp, label: 'आत्मनिर्भर', sub: 'भारत' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-center">
                  <item.icon size={20} className="text-saffron hidden sm:block" />
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{item.label}</div>
                    <div className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{item.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Hero Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative max-w-md mx-auto">
              {/* Main card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10"
              >
                <div className="relative bg-gradient-to-br from-saffron/15 via-royal-blue/15 to-bharat-green/15 dark:from-saffron/8 dark:via-royal-blue/8 dark:to-bharat-green/8 rounded-2xl sm:rounded-3xl p-4 sm:p-8 backdrop-blur-md border border-white/30 dark:border-white/10 shadow-2xl">
                  {/* Indian flag subtle watermark */}
                  <div className="absolute inset-0 opacity-[0.04] rounded-2xl sm:rounded-3xl bg-[radial-gradient(ellipse_at_top,_#FF7A00_0%,_transparent_50%),radial-gradient(ellipse_at_center,_#0F9D58_0%,_transparent_50%),radial-gradient(ellipse_at_bottom,_#1565C0_0%,_transparent_50%)]" />

                  <div className="flex flex-col items-center relative">
                    {/* Avatar */}
                    <div className="relative mb-3 sm:mb-4">
                      <div className="w-28 h-28 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 ring-4 ring-white dark:ring-gray-800 shadow-xl flex items-center justify-center overflow-hidden">
                        <img src="/hero-leader.png" alt="ग्राम विकास अध्यक्ष" className="w-full h-full object-cover" />
                      </div>
                      {/* Online indicator */}
                      <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-4 h-4 sm:w-5 sm:h-5 bg-bharat-green rounded-full ring-2 ring-white dark:ring-gray-800" />
                    </div>

                    {/* Info card */}
                    <div className="w-full glass rounded-xl sm:rounded-2xl p-3 sm:p-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white truncate">राजेश कुमार</p>
                          <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">ग्राम विकास अध्यक्ष</p>
                        </div>
                        <div className="flex gap-0.5 sm:gap-1">
                          {[Wheat, Radio, Heart].map((Icon, i) => (
                            <Icon key={i} size={18} className="text-gray-500" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute -top-3 -right-2 sm:-top-4 sm:-right-4 bg-bharat-green text-white px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-bold shadow-lg whitespace-nowrap inline-flex items-center gap-1">
                    <Star size={12} /> स्मार्ट विलेज
                  </div>
                  <div className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 flex gap-1 sm:gap-2">
                    <span className="inline-flex items-center gap-1 bg-royal-blue text-white px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-bold shadow-lg whitespace-nowrap">
                      <Smartphone size={12} /> 100% डिजिटल
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating icons */}
              <FloatingIcon icon={<ChartNoAxesColumn size={20} />} x={-12} y={10} delay={0} />
              <FloatingIcon icon={<Sprout size={20} />} x={88} y={15} delay={0.4} />
              <FloatingIcon icon={<Sun size={20} />} x={-8} y={65} delay={0.8} />
              <FloatingIcon icon={<GraduationCap size={20} />} x={85} y={70} delay={1.2} />

              {/* Bottom feature tags */}
              <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-1.5 sm:gap-2">
                {[
                  { icon: GraduationCap, text: 'स्मार्ट स्कूल' },
                  { icon: Sprout, text: 'स्मार्ट फार्मिंग' },
                  { icon: Heart, text: 'डिजिटल हेल्थ' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.text} className="glass rounded-lg sm:rounded-xl px-1.5 py-2 sm:px-2 sm:py-2.5 text-center">
                      <span className="inline-flex items-center justify-center gap-1 text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 leading-tight">
                        <Icon size={14} />
                        {item.text}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 sm:gap-2 text-gray-400 dark:text-gray-500"
        >
          <span className="text-[10px] sm:text-xs font-medium">स्क्रॉल करें</span>
          <div className="w-4 h-6 sm:w-5 sm:h-8 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center pt-1">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1.5 sm:h-2 bg-saffron rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
