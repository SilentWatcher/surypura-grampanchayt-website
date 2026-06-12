import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

export default function Leadership() {
  return (
    <section id="netritva" className="relative py-20 sm:py-28 overflow-hidden bg-white dark:bg-gray-950">
      <div className="absolute inset-0 bg-gradient-to-br from-saffron/5 via-royal-blue/5 to-bharat-green/5 dark:from-saffron/10 dark:via-royal-blue/10 dark:to-bharat-green/10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-golden-glow/20 text-amber-700 dark:text-amber-400 text-sm font-semibold mb-4 border border-golden-glow/30">
              नेतृत्व संदेश
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              हमारे <span className="text-saffron">नेतृत्व</span> का संदेश
            </h2>
          </motion.div>

          <div className="relative bg-gradient-to-br from-white to-cream dark:from-gray-800/50 dark:to-gray-900/50 rounded-3xl p-8 sm:p-12 shadow-2xl border border-gray-100 dark:border-gray-700/50">
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-saffron/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-bharat-green/10 rounded-full blur-xl" />

            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              {/* Leader portrait */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative shrink-0"
              >
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-saffron/20 via-royal-blue/20 to-bharat-green/20 p-1">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img src="/leadership.png" alt="ग्राम प्रधान" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-bharat-green text-white px-3 py-1 rounded-lg text-xs font-bold shadow-lg">
                  ग्राम प्रधान
                </div>
              </motion.div>

              {/* Quote */}
              <div className="flex-1 text-center lg:text-left">
                <Quote className="w-10 h-10 text-saffron/30 dark:text-saffron/20 mb-4 mx-auto lg:mx-0" />
                <blockquote className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800 dark:text-gray-200 leading-relaxed mb-6">
                  "विकास केवल सड़क और भवन नहीं, बल्कि हर नागरिक के जीवन में अवसर और सम्मान लाने का माध्यम है।"
                </blockquote>
                <div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">राजेश कुमार</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">ग्राम विकास अध्यक्ष, सूर्यपुरा</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
