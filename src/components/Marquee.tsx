import { motion } from 'framer-motion'
import { Megaphone, Sparkles } from 'lucide-react'

const announcements = [
  'नई डिजिटल सेवाएं शुरू — अब घर बैठे आवेदन करें',
  'स्मार्ट स्कूल में दाखिला शुरू — 15 जून तक आवेदन',
  'आयुष्मान कार्ड शिविर 20 जून को ग्राम पंचायत में',
  'जल जीवन मिशन के तहत हर घर जल कनेक्शन पूरा',
  'किसान सम्मान निधि की 12वीं किस्त जारी',
  'स्वच्छ भारत मिशन के तहत 100% शौचालय निर्माण पूरा',
  'महिला स्वयं सहायता समूह हेतु ऋण योजना में आवेदन आमंत्रित',
  'ग्राम सभा की बैठक आगामी रविवार को सुबह 10 बजे',
]

export default function Marquee() {
  return (
    <div className="relative top-16 sm:top-20 bg-gradient-to-r from-saffron/90 via-royal-blue/90 to-bharat-green/90 dark:from-saffron/80 dark:via-royal-blue/80 dark:to-bharat-green/80 text-white overflow-hidden">
      <div className="flex items-center">
        <div className="shrink-0 flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-white/15 backdrop-blur-sm">
          <Megaphone size={14} className="sm:w-4 sm:h-4 shrink-0" />
          <span className="text-[10px] sm:text-xs font-bold whitespace-nowrap">ताजा खबर</span>
          <Sparkles size={10} className="sm:w-3 sm:h-3 text-golden-glow" />
        </div>
        <div className="overflow-hidden flex-1">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8 whitespace-nowrap py-2"
            onMouseEnter={(e) => {
              const target = e.currentTarget
              target.style.animationPlayState = 'paused'
            }}
            onMouseLeave={(e) => {
              const target = e.currentTarget
              target.style.animationPlayState = 'running'
            }}
            style={{ animationPlayState: 'running' }}
          >
            {[...announcements, ...announcements].map((text, i) => (
              <span key={i} className="text-[11px] sm:text-sm font-medium flex items-center gap-2">
                <span className="w-1 h-1 bg-white/60 rounded-full shrink-0" />
                {text}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
