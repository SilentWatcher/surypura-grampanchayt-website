import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Sprout, Road, Monitor, BookOpen, Heart, Wheat, Trophy, Car } from 'lucide-react'

const milestones = [
  { year: '2018', title: 'Foundation', hindi: 'नींव', desc: 'सूर्यपुरा विकास मिशन की शुरुआत', icon: Sprout, status: 'complete' },
  { year: '2019', title: 'Road Expansion', hindi: 'सड़क विस्तार', desc: 'गांव की मुख्य सड़कों का निर्माण और मरम्मत', icon: Road, status: 'complete' },
  { year: '2020', title: 'Digital Panchayat', hindi: 'डिजिटल पंचायत', desc: 'ई-गवर्नेंस और डिजिटल रिकॉर्ड की शुरुआत', icon: Monitor, status: 'complete' },
  { year: '2021', title: 'Smart Education', hindi: 'स्मार्ट शिक्षा', desc: 'डिजिटल कक्षाएं और ऑनलाइन शिक्षा की शुरुआत', icon: BookOpen, status: 'complete' },
  { year: '2022', title: 'Healthcare', hindi: 'स्वास्थ्य सेवाएं', desc: 'टेलीमेडिसिन और स्वास्थ्य शिविरों की शुरुआत', icon: Heart, status: 'complete' },
  { year: '2023', title: 'Farmer Tech', hindi: 'किसान तकनीक', desc: 'स्मार्ट फार्मिंग और डिजिटल कृषि सेवाएं', icon: Wheat, status: 'complete' },
  { year: '2024', title: 'Model Village', hindi: 'मॉडल विलेज', desc: 'राज्य स्तर पर आदर्श गांव के रूप में मान्यता', icon: Trophy, status: 'current' },
]

const trafficStates = { complete: [false, false, true], current: [false, true, false], future: [true, false, false] }

const statusColors = { complete: '#0F9D58', current: '#FF7A00', future: '#EF4444' }

const lightColors = ['#EF4444', '#FBBF24', '#0F9D58']

function CarIcon({ color = '#FF7A00', size = 20 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 17h14M5 17a2 2 0 01-2-2V9a2 2 0 012-2h1l2-3h8l2 3h1a2 2 0 012 2v6a2 2 0 01-2 2M5 17a2 2 0 002 2h1a2 2 0 002-2M5 17H3m16 0h2M7 17a2 2 0 012 2h6a2 2 0 012-2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill={color + '20'} />
      <circle cx="8" cy="14" r="1.5" fill={color} />
      <circle cx="16" cy="14" r="1.5" fill={color} />
    </svg>
  )
}

function TrafficLight({ status, index, total }: { status: string; index: number; total: number }) {
  const state = trafficStates[status as keyof typeof trafficStates] || [true, false, false]

  return (
    <div className="relative flex flex-col items-center gap-0.5">
      {/* Pole */}
      <div className="w-1 h-4 sm:h-6 bg-gray-600 dark:bg-gray-500 rounded-full" />
      {/* Light box */}
      <div className="bg-gray-800 dark:bg-gray-700 rounded-lg sm:rounded-xl p-1 sm:p-1.5 flex flex-col gap-0.5 sm:gap-1 shadow-lg border border-gray-600/50">
        {lightColors.map((color, i) => (
          <div key={i} className="relative">
            <div
              className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full transition-all duration-700 ${
                state[i] ? 'shadow-lg' : 'opacity-20'
              }`}
              style={{
                backgroundColor: state[i] ? color : '#4B5563',
                boxShadow: state[i] ? `0 0 8px ${color}66, 0 0 20px ${color}33` : 'none',
              }}
            />
            {state[i] && (
              <div
                className="absolute inset-0 rounded-full animate-ping"
                style={{ backgroundColor: color, opacity: 0.3 }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="w-1 h-4 sm:h-6 bg-gray-600 dark:bg-gray-500 rounded-full" />
    </div>
  )
}

function MilestoneCard({ milestone, side }: { milestone: typeof milestones[0]; side: 'left' | 'right' }) {
  const Icon = milestone.icon
  const color = statusColors[milestone.status as keyof typeof statusColors]

  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -40 : 40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`group relative ${side === 'right' ? 'lg:text-left' : 'lg:text-right'} text-left`}
    >
      <div className={`relative p-4 sm:p-6 rounded-xl sm:rounded-2xl border bg-white dark:bg-gray-800/60 shadow-md hover:shadow-xl transition-all duration-400 ${
        milestone.status === 'current'
          ? 'border-saffron/40 dark:border-saffron/40 ring-1 ring-saffron/20'
          : 'border-gray-100 dark:border-gray-700/50 hover:border-gray-200 dark:hover:border-gray-600'
      }`}>
        {/* Status color top bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 rounded-t-xl sm:rounded-t-2xl"
          style={{ backgroundColor: color }}
        />

        <div className={`flex items-start gap-3 ${side === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          <div
            className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border ${
              milestone.status === 'current'
                ? 'bg-saffron/10 border-saffron/20'
                : 'bg-gray-100 dark:bg-gray-700/50 border-gray-200 dark:border-gray-700'
            }`}
          >
            <Icon size={20} className={milestone.status === 'current' ? 'text-saffron' : 'text-gray-600 dark:text-gray-400'} />
          </div>

          <div className={`flex-1 min-w-0 ${side === 'right' ? 'lg:text-right' : ''}`}>
            <div className={`flex items-center gap-2 mb-1 flex-wrap ${side === 'right' ? 'lg:flex-row-reverse' : ''}`}>
              <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-400">
                {milestone.year}
              </span>
              {milestone.status === 'current' && (
                <span className="text-[10px] sm:text-xs font-medium text-saffron bg-saffron/10 px-2 py-0.5 rounded-full">
                  वर्तमान
                </span>
              )}
              {/* Road sign icon */}
              <span className="ml-auto sm:ml-0">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600/40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
                </svg>
              </span>
            </div>

            <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 dark:text-white mb-0.5">
              {milestone.hindi}
            </h3>
            <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 mb-1">{milestone.title}</p>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{milestone.desc}</p>
          </div>
        </div>

        {/* Bottom right year indicator */}
        <div className="absolute -bottom-1.5 right-3 text-[10px] font-black text-gray-200 dark:text-gray-700 select-none">
          {milestone.year}
        </div>
      </div>
    </motion.div>
  )
}

function MovingCar({ delay = 0, side = 'left', color = '#FF7A00' }: { delay?: number; side?: 'left' | 'right'; color?: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startTime = Date.now() + delay * 1000
    let frame: number

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000
      if (elapsed < 0) {
        frame = requestAnimationFrame(animate)
        return
      }
      const p = ((elapsed * 0.15) % 1)
      setProgress(p)
      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [delay])

  const y = 8 + progress * 84
  const xOffset = side === 'left' ? -28 : 28
  const wobble = Math.sin(progress * Math.PI * 4) * 6

  return (
    <div
      className="absolute z-20 transition-all duration-300 pointer-events-none hidden lg:block"
      style={{
        top: `${y}%`,
        left: `calc(50% + ${xOffset + wobble}px)`,
        transform: `translate(-50%, -50%) rotate(${side === 'left' ? -5 : 5}deg)`,
      }}
    >
      <CarIcon color={color} size={24} />
    </div>
  )
}

function DesktopTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <div ref={sectionRef} className="relative hidden lg:block">
      {/* Road SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        viewBox="0 0 1000 1200"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="road-grad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#5C4033" />
            <stop offset="25%" stopColor="#7B6B5C" />
            <stop offset="50%" stopColor="#6B7280" />
            <stop offset="75%" stopColor="#4B5563" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
          <linearGradient id="road-edge-grad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#3E2723" />
            <stop offset="25%" stopColor="#5D4037" />
            <stop offset="50%" stopColor="#4B5563" />
            <stop offset="75%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>
          <filter id="road-shadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Road edge shadow */}
        <path
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="58"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#road-shadow)"
        />

        {/* Road surface */}
        <path
          id="road-path"
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="url(#road-grad)"
          strokeWidth="50"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Road edges (white lines) */}
        <path
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="white"
          strokeWidth="52"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0"
        />
        <path
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="url(#road-grad)"
          strokeWidth="50"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left edge line */}
        <path
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
          transform="translate(-23, 0)"
        />

        {/* Right edge line */}
        <path
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.5"
          transform="translate(23, 0)"
        />

        {/* Dashed center line — animated */}
        <motion.path
          d="M500,20 C650,80 730,160 650,240 C570,320 430,360 350,440 C270,520 270,600 350,680 C430,760 570,800 650,880 C730,960 650,1080 500,1160"
          fill="none"
          stroke="#FFD700"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="12 16"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 3, ease: 'easeInOut' }}
        />

        {/* Milestone marker circles on road */}
        {milestones.map((m, i) => {
          const yPct = [8, 20, 33, 46, 59, 72, 85]
          return (
            <g key={m.year}>
              <motion.circle
                cx={500}
                cy={yPct[i] * 12 - 20}
                r={6}
                fill="white"
                stroke={statusColors[m.status as keyof typeof statusColors]}
                strokeWidth="3"
                initial={{ r: 0, opacity: 0 }}
                animate={isInView ? { r: 6, opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.3 }}
              />
              <motion.circle
                cx={500}
                cy={yPct[i] * 12 - 20}
                r={m.status === 'current' ? 12 : 8}
                fill="none"
                stroke={statusColors[m.status as keyof typeof statusColors]}
                strokeWidth="0.5"
                opacity="0.3"
                animate={m.status === 'current' ? { r: [8, 14, 8], opacity: [0.3, 0.1, 0.3] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </g>
          )
        })}
      </svg>

      {/* Milestone rows */}
      <div className="relative max-w-6xl mx-auto px-8">
        {milestones.map((milestone, i) => {
          const isLeft = i % 2 === 1
          return (
            <div key={milestone.year} className="relative grid grid-cols-[1fr_80px_1fr] items-center py-8 sm:py-12 last:pb-4">
              {/* Left card */}
              <div className={isLeft ? '' : 'col-start-3'}>
                {isLeft ? (
                  <MilestoneCard milestone={milestone} side="left" />
                ) : (
                  <div />
                )}
              </div>

              {/* Traffic light center */}
              <div className="flex justify-center col-start-2">
                <motion.div
                  initial={{ scale: 0, y: -20 }}
                  whileInView={{ scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: i * 0.1, type: 'spring', stiffness: 200 }}
                >
                  <TrafficLight status={milestone.status} index={i} total={milestones.length} />
                </motion.div>
              </div>

              {/* Right card */}
              <div className={!isLeft ? '' : 'col-start-3'}>
                {!isLeft ? (
                  <MilestoneCard milestone={milestone} side="right" />
                ) : (
                  <div />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Animated cars on road */}
      <MovingCar delay={0} side="left" color="#FF7A00" />
      <MovingCar delay={3} side="right" color="#1565C0" />
    </div>
  )
}

function MobileTimeline() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <div ref={sectionRef} className="lg:hidden">
      <div className="relative max-w-lg mx-auto">
        {/* Mobile road SVG */}
        <svg
          className="absolute left-[15px] top-0 bottom-0 w-8 pointer-events-none select-none"
          viewBox="0 0 40 1000"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="m-road" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#5C4033" />
              <stop offset="30%" stopColor="#7B6B5C" />
              <stop offset="60%" stopColor="#6B7280" />
              <stop offset="100%" stopColor="#374151" />
            </linearGradient>
          </defs>

          {/* Road */}
          <path
            d="M20,-20 C20,80 35,160 20,240 C5,320 5,450 20,550 C35,650 35,750 20,850 C5,950 20,1020 20,1020"
            fill="none"
            stroke="url(#m-road)"
            strokeWidth="22"
            strokeLinecap="round"
          />

          {/* Left edge */}
          <path
            d="M20,-20 C20,80 35,160 20,240 C5,320 5,450 20,550 C35,650 35,750 20,850 C5,950 20,1020 20,1020"
            fill="none"
            stroke="white"
            strokeWidth="0.8"
            opacity="0.3"
            transform="translate(-10, 0)"
          />

          {/* Right edge */}
          <path
            d="M20,-20 C20,80 35,160 20,240 C5,320 5,450 20,550 C35,650 35,750 20,850 C5,950 20,1020 20,1020"
            fill="none"
            stroke="white"
            strokeWidth="0.8"
            opacity="0.3"
            transform="translate(10, 0)"
          />

          {/* Yellow center line */}
          <motion.path
            d="M20,-20 C20,80 35,160 20,240 C5,320 5,450 20,550 C35,650 35,750 20,850 C5,950 20,1020 20,1020"
            fill="none"
            stroke="#FFD700"
            strokeWidth="1.5"
            strokeDasharray="6 10"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </svg>

        {/* Milestones */}
        <div className="space-y-6 sm:space-y-8">
          {milestones.map((milestone, i) => (
            <div key={milestone.year} className="relative flex items-start gap-4 pl-10">
              {/* Traffic light on the road */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1, type: 'spring', stiffness: 200 }}
                className="absolute left-0 -translate-x-1/2 z-10"
              >
                <TrafficLight status={milestone.status} index={i} total={milestones.length} />
              </motion.div>

              <div className="flex-1 min-w-0 pt-1">
                <MilestoneCard milestone={milestone} side="left" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Timeline() {
  return (
    <section id="vikas-yatra" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-amber-50 via-soft-gray to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Subtle asphalt texture background */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '4px 4px' }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-16 lg:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-amber-200/50 dark:border-amber-800/30 backdrop-blur-sm">
            <Car size={14} />
            विकास यात्रा
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            हमारी विकास <span className="text-amber-600 dark:text-amber-400">यात्रा</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            2018 से लेकर आज तक — गांव की तरक्की का सफर
          </p>
          {/* Road sign decoration */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600/30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
            </svg>
            <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-amber-600/30 to-transparent" />
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600/30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
            </svg>
          </div>
        </motion.div>

        <DesktopTimeline />
        <MobileTimeline />
      </div>
    </section>
  )
}
