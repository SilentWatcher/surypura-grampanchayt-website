import { motion } from 'framer-motion'
import { GraduationCap, Sun, Landmark, Heart, Droplets, Wheat } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const showcases = [
  {
    icon: GraduationCap, title: 'स्मार्ट स्कूल', subtitle: 'Smart School',
    desc: 'डिजिटल कक्षाओं और आधुनिक शिक्षा सुविधाओं से युक्त स्मार्ट स्कूल।',
    img: '/showcase-school.png',
    gradient: 'from-blue-500/10 to-cyan-500/10',
    border: 'border-blue-200/50 dark:border-blue-800/30',
    iconBg: 'bg-blue-100 dark:bg-blue-500/20',
  },
  {
    icon: Sun, title: 'सोलर एनर्जी प्लांट', subtitle: 'Solar Energy Plant',
    desc: 'गांव की ऊर्जा जरूरतों को पूरा करने वाला सौर ऊर्जा संयंत्र।',
    img: '/showcase-solar.png',
    gradient: 'from-yellow-500/10 to-orange-500/10',
    border: 'border-yellow-200/50 dark:border-yellow-800/30',
    iconBg: 'bg-yellow-100 dark:bg-yellow-500/20',
  },
  {
    icon: Landmark, title: 'डिजिटल पंचायत', subtitle: 'Digital Panchayat',
    desc: 'पूरी तरह डिजिटलीकृत पंचायत कार्यालय और ऑनलाइन सेवाएं।',
    img: '/showcase-panchayat.png',
    gradient: 'from-indigo-500/10 to-purple-500/10',
    border: 'border-indigo-200/50 dark:border-indigo-800/30',
    iconBg: 'bg-indigo-100 dark:bg-indigo-500/20',
  },
  {
    icon: Heart, title: 'सामुदायिक स्वास्थ्य केंद्र', subtitle: 'Community Health Center',
    desc: 'टेलीमेडिसिन और आधुनिक चिकित्सा सुविधाओं वाला स्वास्थ्य केंद्र।',
    img: '/showcase-health.png',
    gradient: 'from-red-500/10 to-pink-500/10',
    border: 'border-red-200/50 dark:border-red-800/30',
    iconBg: 'bg-red-100 dark:bg-red-500/20',
  },
  {
    icon: Droplets, title: 'जल प्रबंधन प्रणाली', subtitle: 'Water Management',
    desc: 'स्मार्ट जल संसाधन प्रबंधन और शुद्ध पेयजल व्यवस्था।',
    img: '/showcase-water.png',
    gradient: 'from-cyan-500/10 to-blue-500/10',
    border: 'border-cyan-200/50 dark:border-cyan-800/30',
    iconBg: 'bg-cyan-100 dark:bg-cyan-500/20',
  },
  {
    icon: Wheat, title: 'आधुनिक कृषि', subtitle: 'Modern Agriculture',
    desc: 'स्मार्ट फार्मिंग तकनीक और डिजिटल कृषि सलाह प्रणाली।',
    img: '/showcase-farming.jpg',
    gradient: 'from-green-500/10 to-emerald-500/10',
    border: 'border-green-200/50 dark:border-green-800/30',
    iconBg: 'bg-green-100 dark:bg-green-500/20',
  },
]

export default function Showcase() {
  const { ref } = useScrollAnimation()

  return (
    <section id="sewayein" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden bg-white dark:bg-gray-950" ref={ref}>
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-saffron/10 dark:bg-saffron/20 text-saffron text-xs sm:text-sm font-semibold mb-3 sm:mb-4 border border-saffron/20">
            स्मार्ट विलेज शोकेस
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 dark:text-white">
            स्मार्ट विलेज <span className="text-saffron">शोकेस</span>
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            सूर्यपुरा की आधुनिक सुविधाओं और विकास परियोजनाओं की एक झलक
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {showcases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`group relative rounded-2xl overflow-hidden border ${item.border} bg-gradient-to-br ${item.gradient} bg-white dark:bg-gray-800/30 shadow-md hover:shadow-xl transition-all duration-400`}
            >
              {/* Image */}
              <div className="relative h-36 sm:h-44 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 dark:from-gray-900/80 to-transparent" />
              </div>
              <div className="p-5 sm:p-6 lg:p-8 relative">
                {/* Icon */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${item.iconBg} rounded-xl flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-400 -mt-12 sm:-mt-14 shadow-lg`}>
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700 dark:text-gray-300" />
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-[11px] sm:text-xs text-gray-400 dark:text-gray-500 mb-2">{item.subtitle}</p>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
              {/* Bottom accent bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-saffron to-royal-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
