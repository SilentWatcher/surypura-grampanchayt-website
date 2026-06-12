import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Filter, Sparkles, Eye, Heart, MapPin } from 'lucide-react'

const images = [
  { src: '/showcase-school.png', title: 'स्मार्ट स्कूल', cat: 'शिक्षा', sub: 'Education', h: 'h-72' },
  { src: '/showcase-solar.png', title: 'सोलर एनर्जी प्लांट', cat: 'ऊर्जा', sub: 'Energy', h: 'h-96' },
  { src: '/showcase-panchayat.png', title: 'डिजिटल पंचायत', cat: 'प्रशासन', sub: 'Administration', h: 'h-80' },
  { src: '/showcase-health.png', title: 'स्वास्थ्य केंद्र', cat: 'स्वास्थ्य', sub: 'Healthcare', h: 'h-64' },
  { src: '/showcase-water.png', title: 'जल प्रबंधन', cat: 'जल', sub: 'Water', h: 'h-72' },
  { src: '/showcase-farming.jpg', title: 'आधुनिक कृषि', cat: 'कृषि', sub: 'Farming', h: 'h-96' },
  { src: '/hero-village.png', title: 'सूर्यपुरा गांव', cat: 'ग्राम दृश्य', sub: 'Village View', h: 'h-80' },
  { src: '/leadership.png', title: 'ग्राम विकास अध्यक्ष', cat: 'नेतृत्व', sub: 'Leadership', h: 'h-72' },
  { src: '/story-farmer.png', title: 'जैविक किसान', cat: 'किसान', sub: 'Farmer', h: 'h-96' },
  { src: '/story-woman.png', title: 'स्वयं सहायता समूह', cat: 'महिला सशक्तिकरण', sub: 'Women Empowerment', h: 'h-64' },
  { src: '/story-young-entrepreneur.jpg', title: 'युवा उद्यमी', cat: 'उद्यमिता', sub: 'Entrepreneurship', h: 'h-80' },
  { src: '/story-digital-farmer.jpg', title: 'डिजिटल किसान', cat: 'डिजिटल', sub: 'Digital', h: 'h-72' },
]

const categories = Array.from(new Set(images.map((i) => i.cat)))

const catColors: Record<string, { dot: string; bg: string; text: string }> = {
  'शिक्षा': { dot: '#FF7A00', bg: 'rgba(255,122,0,0.12)', text: '#FF7A00' },
  'ऊर्जा': { dot: '#1565C0', bg: 'rgba(21,101,192,0.12)', text: '#1565C0' },
  'प्रशासन': { dot: '#0F9D58', bg: 'rgba(15,157,88,0.12)', text: '#0F9D58' },
  'स्वास्थ्य': { dot: '#EC4899', bg: 'rgba(236,72,153,0.12)', text: '#EC4899' },
  'जल': { dot: '#14B8A6', bg: 'rgba(20,184,166,0.12)', text: '#14B8A6' },
  'कृषि': { dot: '#84CC16', bg: 'rgba(132,204,22,0.12)', text: '#84CC16' },
  'ग्राम दृश्य': { dot: '#8B5CF6', bg: 'rgba(139,92,246,0.12)', text: '#8B5CF6' },
  'नेतृत्व': { dot: '#F59E0B', bg: 'rgba(245,158,11,0.12)', text: '#F59E0B' },
  'किसान': { dot: '#6366F1', bg: 'rgba(99,102,241,0.12)', text: '#6366F1' },
  'महिला सशक्तिकरण': { dot: '#D946EF', bg: 'rgba(217,70,239,0.12)', text: '#D946EF' },
  'उद्यमिता': { dot: '#06B6D4', bg: 'rgba(6,182,212,0.12)', text: '#06B6D4' },
  'डिजिटल': { dot: '#EF4444', bg: 'rgba(239,68,68,0.12)', text: '#EF4444' },
}

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const [activeCat, setActiveCat] = useState<string | null>(null)

  const filtered = useMemo(
    () => (activeCat ? images.filter((i) => i.cat === activeCat) : images),
    [activeCat]
  )

  const openLightbox = useCallback(
    (index: number) => {
      const globalIndex = activeCat
        ? images.findIndex((img) => img.src === filtered[index].src)
        : index
      setSelected(globalIndex)
    },
    [activeCat, filtered]
  )

  const closeLightbox = useCallback(() => setSelected(null), [])

  const goNext = useCallback(() => {
    setSelected((prev) => (prev !== null ? (prev + 1) % images.length : null))
  }, [])

  const goPrev = useCallback(() => {
    setSelected((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    )
  }, [])

  return (
    <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-soft-gray via-white to-soft-gray dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Background — subtle radial tricolor orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-saffron/3 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-royal-blue/3 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-bharat-green/2 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 relative">
          <div className="flex items-center justify-center gap-1.5 mb-4">
            <div className="w-8 h-1 rounded-full bg-saffron" />
            <div className="w-8 h-1 rounded-full bg-royal-blue" />
            <div className="w-8 h-1 rounded-full bg-bharat-green" />
          </div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/10 dark:bg-saffron/20 text-saffron text-xs sm:text-sm font-semibold mb-4 border border-saffron/20 backdrop-blur-sm"
          >
            <Sparkles size={14} />
            फोटो गैलरी
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white leading-tight"
          >
            गांव की{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-royal-blue to-bharat-green">
              तस्वीरें
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            सूर्यपुरा के विकास, संस्कृति और गौरव की झलक — हर तस्वीर में बसी है एक कहानी
          </motion.p>
        </div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          <button
            onClick={() => setActiveCat(null)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 border cursor-pointer ${
              activeCat === null
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white shadow-lg'
                : 'bg-white/70 dark:bg-gray-800/70 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-gray-400 backdrop-blur-sm'
            }`}
          >
            <Filter size={12} />
            सभी
            <span className="text-[10px] opacity-60 ml-0.5">({images.length})</span>
          </button>
          {categories.map((cat) => {
            const cc = catColors[cat] || { dot: '#999', bg: 'rgba(0,0,0,0.2)', text: '#999' }
            const count = images.filter((i) => i.cat === cat).length
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(activeCat === cat ? null : cat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 border cursor-pointer ${
                  activeCat === cat
                    ? 'text-white border-transparent shadow-lg'
                    : 'bg-white/70 dark:bg-gray-800/70 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-gray-400 backdrop-blur-sm'
                }`}
                style={activeCat === cat ? { background: cc.dot, borderColor: cc.dot } : {}}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: cc.dot }} />
                {cat}
                <span className="text-[10px] opacity-60 ml-0.5">({count})</span>
              </button>
            )
          })}
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4 lg:gap-5 space-y-3 sm:space-y-4 lg:space-y-5">
          {filtered.map((img, index) => {
            const cc = catColors[img.cat] || { dot: '#999', bg: 'rgba(0,0,0,0.2)', text: '#999' }
            const isHero = index === 0 || index % 5 === 0

            return (
              <motion.button
                key={img.src}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.5,
                  delay: (index % 8) * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                whileHover={{ scale: 1.02, y: -3 }}
                onClick={() => openLightbox(index)}
                className={`group relative w-full overflow-hidden rounded-2xl bg-gray-200 dark:bg-gray-800 shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer break-inside-avoid block text-left ${img.h}`}
              >
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Gradient overlay base */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category badge top */}
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-[-8px] group-hover:translate-y-0"
                  style={{ background: cc.bg, color: cc.text }}
                >
                  {img.cat}
                </div>

                {/* View button top right */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                  <Eye size={14} className="text-white" />
                </div>

                {/* Bottom info panel */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black/80 via-black/30 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sm sm:text-base font-bold text-white drop-shadow-lg leading-tight mb-0.5">
                    {img.title}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-white/70">
                    <MapPin size={10} />
                    <span>{img.sub}</span>
                  </div>
                </div>

                {/* Tricolor bottom bar — appears on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 flex scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left">
                  <div className="flex-1 bg-saffron" />
                  <div className="flex-1 bg-royal-blue" />
                  <div className="flex-1 bg-bharat-green" />
                </div>

                {/* Image number */}
                <div className="absolute bottom-14 right-4 text-[40px] font-black text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none leading-none">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
              <Filter size={24} className="text-gray-400" />
            </div>
            <p className="text-gray-400 text-sm font-medium">इस श्रेणी में कोई तस्वीर नहीं है</p>
            <button
              onClick={() => setActiveCat(null)}
              className="mt-3 text-xs text-saffron hover:underline font-semibold cursor-pointer"
            >
              सभी तस्वीरें देखें
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4"
            onClick={closeLightbox}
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
              onClick={closeLightbox}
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
                    src={images[selected].src}
                    alt={images[selected].title}
                    className="w-full h-auto max-h-[72vh] object-contain"
                  />
                </div>

                <div className="relative px-5 sm:px-7 py-4 sm:py-5 bg-gradient-to-r from-gray-900 via-gray-900/95 to-gray-900 border-t border-white/5">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-base sm:text-lg font-bold text-white truncate">
                          {images[selected].title}
                        </span>
                        <span
                          className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                          style={{
                            background: (catColors[images[selected].cat] || {}).bg || 'rgba(255,255,255,0.1)',
                            color: (catColors[images[selected].cat] || {}).text || '#999',
                          }}
                        >
                          {images[selected].cat}
                        </span>
                      </div>
                      <p className="text-xs text-white/50">{images[selected].sub}</p>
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

              {/* Thumbnails */}
              <div className="flex justify-center gap-1.5 mt-3 overflow-x-auto px-2 py-1">
                {images.map((thumb, i) => (
                  <button
                    key={thumb.src}
                    onClick={() => setSelected(i)}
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
        )}
      </AnimatePresence>
    </section>
  )
}
