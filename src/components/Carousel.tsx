import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, X, Check } from 'lucide-react'

const stories = [
  {
    name: 'रामप्रसाद यादव', role: 'जैविक किसान',
    image: '/story-farmer.png',
    achievement: 'उन्नत सिंचाई तकनीक से फसल उत्पादन में 200% वृद्धि',
    before: 'पारंपरिक तरीकों से सीमित उत्पादन',
    after: 'स्मार्ट फार्मिंग से भरपूर पैदावार और बेहतर आय',
    gradient: 'from-green-500/5 to-emerald-500/5',
    badge: 'कृषि सफलता',
  },
  {
    name: 'सुनीता देवी', role: 'स्वयं सहायता समूह प्रमुख',
    image: '/story-woman.png',
    achievement: 'स्वयं सहायता समूह के माध्यम से 50 महिलाओं को रोजगार',
    before: 'आर्थिक रूप से असक्षम और निर्भर',
    after: 'आत्मनिर्भर और दूसरों को रोजगार देने वाली उद्यमी',
    gradient: 'from-purple-500/5 to-pink-500/5',
    badge: 'महिला सशक्तिकरण',
  },
  {
    name: 'मोहन लाल', role: 'डिजिटल साक्षर किसान',
    image: '/story-digital-farmer.jpg',
    achievement: 'डिजिटल प्लेटफॉर्म से सीधे बाजार में उपज बेचना',
    before: 'बिचौलियों के कारण कम कीमत',
    after: 'सीधी बिक्री से 40% अधिक लाभ',
    gradient: 'from-blue-500/5 to-cyan-500/5',
    badge: 'डिजिटल सफलता',
  },
  {
    name: 'गीता शर्मा', role: 'युवा उद्यमी',
    image: '/story-young-entrepreneur.jpg',
    achievement: 'डिजिटल प्रशिक्षण प्राप्त कर शुरू किया ऑनलाइन व्यवसाय',
    before: 'रोजगार के अवसरों की कमी',
    after: 'सफल ऑनलाइन उद्यम और गांव की युवाओं को प्रशिक्षण',
    gradient: 'from-amber-500/5 to-orange-500/5',
    badge: 'युवा उद्यमिता',
  },
]

export default function Carousel() {
  const [[current, direction], setPage] = useState([0, 0])

  const paginate = useCallback((newDirection: number) => {
    setPage(([prev]) => [(prev + newDirection + stories.length) % stories.length, newDirection])
  }, [])

  const goTo = useCallback((index: number) => {
    setPage(([prev]) => [index, index > prev ? 1 : -1])
  }, [])

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 250 : -250, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -250 : 250, opacity: 0 }),
  }

  const story = stories[current]

  return (
    <section id="kahaniyan" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-soft-gray dark:bg-gray-900/30">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-bharat-green/3 dark:bg-bharat-green/5 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-bharat-green/10 dark:bg-bharat-green/20 text-bharat-green text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-bharat-green/20">
            किसानों की सफलता
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            किसानों की <span className="text-bharat-green">सफलता की कहानियां</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            सूर्यपुरा के किसानों और ग्रामीणों की प्रेरणादायक कहानियां
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Carousel card */}
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`relative bg-white dark:bg-gray-800/50 bg-gradient-to-br ${story.gradient} border border-gray-100 dark:border-gray-700/50 shadow-xl`}
              >
                {/* Badge */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-[10px] sm:text-xs font-medium px-2 py-1 rounded-full bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm text-gray-600 dark:text-gray-400">
                  {story.badge}
                </div>

                <div className="p-5 sm:p-8 lg:p-10">
                  <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-saffron/20 dark:text-saffron/10 mb-3 sm:mb-4" />

                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    {/* Avatar */}
                    <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-2 ring-white/50 dark:ring-gray-700/50 shadow-md">
                      <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white">{story.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-2 sm:mb-3">{story.role}</p>
                      <p className="text-sm sm:text-base lg:text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 sm:mb-5 leading-relaxed">
                        "{story.achievement}"
                      </p>

                      {/* Before / After */}
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        <div className="bg-red-50 dark:bg-red-500/8 rounded-xl p-2.5 sm:p-3 border border-red-100/50 dark:border-red-900/20">
                          <p className="text-[10px] sm:text-xs font-bold text-red-600 dark:text-red-400 mb-0.5"><X size={12} className="inline mr-0.5" />पहले</p>
                          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-snug">{story.before}</p>
                        </div>
                        <div className="bg-green-50 dark:bg-green-500/8 rounded-xl p-2.5 sm:p-3 border border-green-100/50 dark:border-green-900/20">
                          <p className="text-[10px] sm:text-xs font-bold text-green-600 dark:text-green-400 mb-0.5"><Check size={12} className="inline mr-0.5" />बाद में</p>
                          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-snug">{story.after}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-5 sm:mt-8">
            <button
              onClick={() => paginate(-1)}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-md hover:shadow-lg hover:border-saffron/40 hover:text-saffron transition-all duration-300 active:scale-90"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="flex gap-1.5 sm:gap-2">
              {stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === current
                      ? 'w-6 sm:w-8 h-2 sm:h-2.5 bg-saffron'
                      : 'w-2 h-2 sm:w-2.5 sm:h-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-saffron/50'
                  }`}
                  aria-label={`Go to story ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-md hover:shadow-lg hover:border-saffron/40 hover:text-saffron transition-all duration-300 active:scale-90"
              aria-label="Next story"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* Keyboard hint */}
          <p className="text-center mt-3 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">
            कीबोर्ड ← → का उपयोग करें
          </p>
        </div>
      </div>
    </section>
  )
}
