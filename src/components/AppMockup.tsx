import { motion } from 'framer-motion'
import { Smartphone, ScanQrCode, Star, GraduationCap, Heart, MapPin, Home, FileText, MessageSquare, Image as ImageIcon, Map, Sparkles } from 'lucide-react'

const statColors = [
  { bg: 'from-saffron to-orange-500', dot: 'bg-saffron' },
  { bg: 'from-bharat-green to-emerald-500', dot: 'bg-bharat-green' },
  { bg: 'from-royal-blue to-blue-500', dot: 'bg-royal-blue' },
]

const menuItems = [
  { label: 'योजनाएं', icon: Home, color: '#FF7A00', bg: 'from-saffron/20 to-orange-500/10' },
  { label: 'प्रमाण पत्र', icon: FileText, color: '#1565C0', bg: 'from-royal-blue/20 to-blue-500/10' },
  { label: 'सुझाव', icon: MessageSquare, color: '#0F9D58', bg: 'from-bharat-green/20 to-emerald-500/10' },
  { label: 'गैलरी', icon: ImageIcon, color: '#8B5CF6', bg: 'from-purple-500/20 to-pink-500/10' },
  { label: 'मानचित्र', icon: Map, color: '#EC4899', bg: 'from-pink-500/20 to-rose-500/10' },
]

const bottomNav = [
  { icon: Home, label: 'होम', active: true },
  { icon: Star, label: 'योजना', active: false },
  { icon: Heart, label: 'स्वास्थ्य', active: false },
  { icon: MapPin, label: 'मैप', active: false },
]

export default function AppMockup() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-soft-gray dark:bg-gray-900/30">
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-royal-blue/10 dark:bg-royal-blue/20 text-royal-blue text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-royal-blue/20">
            मोबाइल ऐप
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            सूर्यपुरा <span className="text-royal-blue">मोबाइल ऐप</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            अब अपने मोबाइल पर पाएं सभी ग्राम सेवाएं — डाउनलोड करें और जुड़ें
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 justify-center">
          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative shrink-0"
          >
            {/* Phone frame */}
            <div className="relative w-[260px] h-[530px] sm:w-[280px] sm:h-[560px] rounded-[3rem] border-[3px] border-black dark:border-black bg-gray-900 shadow-2xl overflow-hidden">
              {/* Glow behind phone */}
              <div className="absolute -inset-4 bg-gradient-to-r from-saffron/20 via-royal-blue/20 to-bharat-green/20 rounded-[4rem] blur-2xl -z-10" />

              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-gray-900 rounded-b-2xl z-20 flex items-center justify-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gray-700" />
                <div className="w-16 h-1.5 rounded-full bg-gray-800" />
              </div>

              {/* Status bar */}
              <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 pt-2 text-[10px] text-white/70">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-2 border border-white/60 rounded-sm relative overflow-hidden">
                    <span className="absolute inset-0 bg-white/80 m-[1px] rounded-sm" />
                  </span>
                  <div className="w-2 h-2 rounded-full bg-bharat-green animate-pulse" />
                </div>
              </div>

              {/* App content — vivid gradient background */}
              <div className="absolute inset-0 pt-10 bg-gradient-to-br from-purple-900 via-royal-blue to-teal-800">
                {/* Animated orbs */}
                <div className="absolute -top-16 -right-16 w-40 h-40 bg-saffron/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-bharat-green/20 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl" />

                <div className="px-4 pt-3 relative z-10">
                  {/* App header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-saffron to-royal-blue flex items-center justify-center text-white text-[8px] font-bold shadow-lg shadow-saffron/30">SV</div>
                      <span className="text-white text-[11px] font-semibold tracking-wide">सूर्यपुरा</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-bharat-green animate-pulse" />
                      <span className="text-[8px] text-white/60 font-medium">ऑनलाइन</span>
                    </div>
                  </div>

                  {/* Welcome card — gradient */}
                  <div className="bg-gradient-to-r from-saffron/30 via-royal-blue/30 to-bharat-green/30 backdrop-blur-md rounded-2xl p-4 mb-4 border border-white/10 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron to-orange-400 ring-2 ring-white/20 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                        RK
                      </div>
                      <div className="flex-1">
                        <p className="text-white/60 text-[8px] font-medium mb-0.5">स्वागत है 🙏</p>
                        <p className="text-white text-sm font-bold leading-tight">राजेश कुमार</p>
                        <p className="text-white/50 text-[8px]">ग्राम विकास अध्यक्ष</p>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3].map((i) => (
                          <Sparkles key={i} size={10} className="text-golden-glow" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Quick stats — each with own gradient */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { label: '98%', sub: 'साक्षरता', color: statColors[0] },
                      { label: '5K+', sub: 'निवासी', color: statColors[1] },
                      { label: '6', sub: 'सेवाएं', color: statColors[2] },
                    ].map((item, i) => (
                      <div
                        key={item.sub}
                        className={`rounded-xl p-2.5 text-center bg-gradient-to-b ${item.color.bg} shadow-inner border border-white/10`}
                      >
                        <p className="text-white text-xs font-bold drop-shadow-sm">{item.label}</p>
                        <p className="text-white/60 text-[7px] font-medium tracking-wide">{item.sub}</p>
                      </div>
                    ))}
                  </div>

                  {/* Menu items — each with own icon color */}
                  <div className="space-y-1.5 mb-4">
                    {menuItems.map((item, i) => {
                      const Icon = item.icon
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2.5 border border-white/5 hover:bg-white/15 transition-colors"
                        >
                          <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: item.color + '25' }}>
                            <Icon size={12} style={{ color: item.color }} />
                          </div>
                          <span className="text-white text-[11px] font-medium flex-1">{item.label}</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-bharat-green shadow-sm shadow-bharat-green/50' : 'bg-white/20'}`} />
                        </div>
                      )
                    })}
                  </div>

                  {/* Feature carousel dots */}
                  <div className="flex items-center justify-center gap-1 mb-3">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className={`rounded-full transition-all duration-300 ${i === 0 ? 'w-5 h-1.5 bg-saffron' : 'w-1.5 h-1.5 bg-white/20'}`} />
                    ))}
                  </div>
                </div>

                {/* Bottom nav with gradient active tab */}
                <div className="absolute bottom-4 left-3 right-3">
                  <div className="flex items-center justify-around bg-gray-900/60 backdrop-blur-xl rounded-2xl py-2 px-1 border border-white/10 shadow-xl">
                    {bottomNav.map((item, i) => {
                      const Icon = item.icon
                      const active = i === 0
                      return (
                        <div
                          key={item.label}
                          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-300 ${
                            active ? 'bg-gradient-to-r from-saffron/40 to-royal-blue/40 shadow-lg shadow-saffron/20 scale-105' : ''
                          }`}
                        >
                          <Icon size={14} className={`${active ? 'text-saffron' : 'text-white/40'}`} />
                          <span className={`text-[7px] font-medium ${active ? 'text-white' : 'text-white/30'}`}>{item.label}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Home indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[130px] h-[5px] bg-white/30 rounded-full" />
            </div>
          </motion.div>

          {/* Download info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-md text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-saffron/10 via-royal-blue/10 to-bharat-green/10 text-royal-blue text-xs font-semibold mb-4 border border-royal-blue/20">
              <Smartphone size={14} />
              अभी डाउनलोड करें
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              सभी सेवाएं, एक ऐप में
            </h3>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              सूर्यपुरा मोबाइल ऐप के माध्यम से अब आप घर बैठे सभी ग्राम पंचायत सेवाओं का लाभ उठा सकते हैं। प्रमाण पत्र से लेकर शिकायत दर्ज करने तक, सब कुछ आपकी उंगलियों पर।
            </p>

            {/* Feature list with colored icons */}
            <div className="space-y-2.5 mb-8">
              {[
                { text: 'ऑनलाइन प्रमाण पत्र आवेदन', color: '#FF7A00' },
                { text: 'ग्राम विकास योजनाओं की जानकारी', color: '#1565C0' },
                { text: 'शिकायत एवं सुझाव दर्ज करें', color: '#0F9D58' },
                { text: 'गांव का लाइव मानचित्र देखें', color: '#8B5CF6' },
                { text: 'सरकारी योजनाओं की स्थिति जांचें', color: '#EC4899' },
              ].map((feature) => (
                <div key={feature.text} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: feature.color + '15' }}>
                    <svg className="w-3 h-3" style={{ color: feature.color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Download buttons — colorful */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button className="inline-flex items-center gap-2.5 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-semibold text-sm hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors cursor-pointer shadow-lg shadow-gray-900/20">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.04 12.36c-.01-1.57.7-2.82 2.08-3.72-.78-1.13-1.95-1.75-3.5-1.87-1.46-.12-3.05.83-3.63.83-.6 0-2.02-.8-3.24-.8C6.26 6.8 3.8 8.96 3.8 13.3c0 1.3.24 2.64.7 4.02.63 1.7 2.9 5.86 5.25 5.8 1.24-.03 2.05-.85 3.5-.85 1.44 0 2.32.85 3.5.85 2.38-.03 4.38-3.74 4.98-5.44-3.16-1.5-3.69-4.87-3.69-5.32zM14.2 5.7c.92-1.1.83-2.1.77-2.57-.81.05-1.7.48-2.25 1.06-.63.66-1.03 1.54-.92 2.43.82.04 1.58-.38 2.4-.92z" />
                </svg>
                App Store
              </button>
              <button className="inline-flex items-center gap-2.5 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-semibold text-sm hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors cursor-pointer shadow-lg shadow-gray-900/20">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 3v18l18-9L3 3zm3.5 5.5L14.5 12l-8 3.5V8.5z" />
                </svg>
                Google Play
              </button>
            </div>

            {/* QR Code with gradient */}
            <div className="mt-6 flex items-center gap-3 justify-center lg:justify-start">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-saffron/10 via-royal-blue/10 to-bharat-green/10 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-sm">
                <ScanQrCode size={28} className="text-royal-blue" />
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-gray-900 dark:text-white">QR कोड स्कैन करें</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">ऐप डाउनलोड करने के लिए</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
