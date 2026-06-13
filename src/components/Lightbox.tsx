import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react'

type LightboxImage = {
  src: string
  title: string
  cat: string
  sub: string
}

const catColors: Record<string, { bg: string; text: string }> = {
  'शिक्षा': { bg: 'rgba(255,122,0,0.12)', text: '#FF7A00' },
  'ऊर्जा': { bg: 'rgba(21,101,192,0.12)', text: '#1565C0' },
  'प्रशासन': { bg: 'rgba(15,157,88,0.12)', text: '#0F9D58' },
  'स्वास्थ्य': { bg: 'rgba(236,72,153,0.12)', text: '#EC4899' },
  'जल': { bg: 'rgba(20,184,166,0.12)', text: '#14B8A6' },
  'कृषि': { bg: 'rgba(132,204,22,0.12)', text: '#84CC16' },
  'ग्राम दृश्य': { bg: 'rgba(139,92,246,0.12)', text: '#8B5CF6' },
  'नेतृत्व': { bg: 'rgba(245,158,11,0.12)', text: '#F59E0B' },
  'किसान': { bg: 'rgba(99,102,241,0.12)', text: '#6366F1' },
  'महिला सशक्तिकरण': { bg: 'rgba(217,70,239,0.12)', text: '#D946EF' },
  'उद्यमिता': { bg: 'rgba(6,182,212,0.12)', text: '#06B6D4' },
  'डिजिटल': { bg: 'rgba(239,68,68,0.12)', text: '#EF4444' },
}

export default function Lightbox({
  images,
  selected,
  onClose,
  onNavigate,
}: {
  images: LightboxImage[]
  selected: number
  onClose: () => void
  onNavigate: (index: number) => void
}) {
  const goPrev = () => onNavigate((selected - 1 + images.length) % images.length)
  const goNext = () => onNavigate((selected + 1) % images.length)
  const img = images[selected]
  const cc = catColors[img.cat] || { bg: 'rgba(255,255,255,0.1)', text: '#999' }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-saffron/25 via-gray-900/97 to-bharat-green/25 backdrop-blur-2xl" />

        <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" viewBox="0 0 1200 800">
          <defs>
            <pattern id="lb-dots" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#lb-dots)" />
        </svg>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all z-10 cursor-pointer border border-white/10"
        >
          <X size={18} />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); goPrev() }}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all z-10 cursor-pointer border border-white/10"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); goNext() }}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all z-10 cursor-pointer border border-white/10"
        >
          <ChevronRight size={22} />
        </button>

        <motion.div
          key={selected}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative max-w-6xl w-full max-h-[88vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl shadow-black/60 border border-white/10">
            <div className="absolute top-0 left-0 right-0 h-1 z-10 flex">
              <div className="flex-1 bg-saffron" />
              <div className="flex-1 bg-royal-blue" />
              <div className="flex-1 bg-bharat-green" />
            </div>

            <div className="relative flex items-center justify-center bg-gray-950/90 min-h-[40vh] sm:min-h-[50vh]">
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-auto max-h-[72vh] object-contain"
              />
            </div>

            <div className="relative px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-gray-900 via-gray-900/95 to-gray-900 border-t border-white/5">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base sm:text-lg font-bold text-white truncate">
                      {img.title}
                    </span>
                    <span
                      className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                      style={{ background: cc.bg, color: cc.text }}
                    >
                      {img.cat}
                    </span>
                  </div>
                  <p className="text-xs text-white/50">{img.sub}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5 text-white/40">
                    <Heart size={13} />
                    <span className="text-xs">24</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-saffron" />
                    <div className="w-2 h-2 rounded-full bg-royal-blue" />
                    <div className="w-2 h-2 rounded-full bg-bharat-green" />
                  </div>
                  <span className="text-xs text-white/30 font-mono bg-white/5 px-2 py-0.5 rounded-md">
                    {selected + 1}/{images.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-1.5 mt-3 overflow-x-auto px-2 py-1">
            {images.map((thumb, i) => (
              <button
                key={thumb.src}
                onClick={() => onNavigate(i)}
                className={`shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                  i === selected
                    ? 'border-saffron ring-2 ring-saffron/40 scale-110 shadow-lg shadow-saffron/20'
                    : 'border-white/10 opacity-50 hover:opacity-80 hover:border-white/30'
                }`}
              >
                <img src={thumb.src} alt="" className="w-full h-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
