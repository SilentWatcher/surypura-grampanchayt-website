import { motion } from 'framer-motion'
import { ArrowRight, Send, Sparkles } from 'lucide-react'

export default function CTA({ onNavigate }: { onNavigate?: (id: string) => void }) {
  return (
    <section id="sampark" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-saffron via-royal-blue to-bharat-green dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />

      {/* Animated village skyline */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
        <motion.div
          animate={{ x: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-0 right-0 h-24 opacity-10"
        >
          <svg viewBox="0 0 1200 100" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,100 L0,60 L50,60 L50,30 L100,30 L100,60 L150,60 L150,40 L180,40 L180,60 L250,60 L250,20 L300,20 L300,60 L350,60 L350,50 L400,50 L400,60 L450,60 L450,35 L500,35 L500,60 L600,60 L600,25 L650,25 L650,60 L700,60 L700,45 L750,45 L750,60 L800,60 L800,30 L850,30 L850,60 L900,60 L900,50 L950,50 L950,60 L1000,60 L1000,35 L1050,35 L1050,60 L1100,60 L1100,40 L1150,40 L1150,60 L1200,60 L1200,100 Z" fill="white" />
          </svg>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex mb-6"
          >
            <Sparkles className="w-8 h-8 text-golden-glow" />
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            आइए मिलकर सूर्यपुरा को भारत का आदर्श डिजिटल गांव बनाएं
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            आपका सहयोग और सुझाव हमारे विकास की दिशा को और मजबूत बनाएंगे। आइए, इस बदलाव का हिस्सा बनें।
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.('sewayein')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              नागरिक पंजीकरण
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate?.('sampark')}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300 cursor-pointer"
            >
              सुझाव भेजें
              <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
