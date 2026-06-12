import { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, Polygon, Polyline, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const CENTER: [number, number] = [27.3944, 80.1279]

const locations = [
  { pos: [27.3955, 80.1288] as [number, number], label: 'School', hindi: 'स्मार्ट स्कूल', desc: 'डिजिटल कक्षाओं से युक्त आधुनिक स्कूल', color: '#3B82F6' },
  { pos: [27.3940, 80.1268] as [number, number], label: 'Panchayat', hindi: 'डिजिटल पंचायत', desc: 'पूर्ण डिजिटलीकृत पंचायत कार्यालय', color: '#8B5CF6' },
  { pos: [27.3958, 80.1270] as [number, number], label: 'Health Center', hindi: 'स्वास्थ्य केंद्र', desc: 'टेलीमेडिसिन सुविधाओं वाला स्वास्थ्य केंद्र', color: '#EF4444' },
  { pos: [27.3935, 80.1282] as [number, number], label: 'Market', hindi: 'ग्राम बाजार', desc: 'डिजिटल भुगतान से सुसज्जित बाजार', color: '#F59E0B' },
  { pos: [27.3950, 80.1260] as [number, number], label: 'Community Center', hindi: 'सामुदायिक केंद्र', desc: 'स्वयं सहायता समूहों का प्रशिक्षण केंद्र', color: '#EC4899' },
  { pos: [27.3930, 80.1272] as [number, number], label: 'Farms', hindi: 'जैविक खेत', desc: 'स्मार्ट फार्मिंग तकनीक से सिंचित खेत', color: '#10B981' },
]

const villageBoundary: [number, number][] = [
  [27.3965, 80.1295],
  [27.3935, 80.1300],
  [27.3920, 80.1285],
  [27.3925, 80.1260],
  [27.3945, 80.1250],
  [27.3960, 80.1265],
  [27.3965, 80.1295],
]

const roads: [number, number][][] = [
  [[27.3920, 80.1290], [27.3940, 80.1285], [27.3955, 80.1288], [27.3970, 80.1285]],
  [[27.3940, 80.1255], [27.3940, 80.1275], [27.3940, 80.1285], [27.3940, 80.1300]],
  [[27.3925, 80.1265], [27.3940, 80.1275], [27.3960, 80.1270]],
]

function createIcon(color: string) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width: 44px; height: 44px;
      background: ${color};
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px ${color}55, 0 0 0 4px white, 0 0 0 5px ${color}33;
      transition: transform 0.2s;
      cursor: pointer;
    ">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        ${iconPaths[color]}
      </svg>
    </div>
    <div style="
      width: 8px; height: 8px;
      background: ${color};
      border-radius: 50%;
      margin: -2px auto 0;
      border: 2px solid white;
    "></div>`,
    iconSize: [44, 54],
    iconAnchor: [22, 54],
    popupAnchor: [0, -54],
  })
}

const iconPaths: Record<string, string> = {
  '#3B82F6': `<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"/>`,
  '#8B5CF6': `<rect x="4" y="10" width="16" height="10"/><path d="M2 20h20"/><path d="M12 3L2 10h20z"/>`,
  '#EF4444': `<path d="M19 14c1.5-1.5 2.5-3 2.5-5A4.5 4.5 0 0 0 12 6.5 4.5 4.5 0 0 0 2.5 9c0 2 1 3.5 2.5 5l7 7 7-7z"/>`,
  '#F59E0B': `<path d="M3 9h18l-2 12H5L3 9z"/><path d="M6 9V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4"/><rect x="9" y="15" width="6" height="4"/>`,
  '#EC4899': `<rect x="4" y="2" width="16" height="20"/><path d="M9 22v-4h6v4"/><path d="M8 6h2"/><path d="M8 10h2"/><path d="M14 6h2"/><path d="M14 10h2"/>`,
  '#10B981': `<path d="M12 2L6 12h4l-2 6h8l-2-6h4z"/><path d="M12 18v4"/>`,
}

function TileLayerController() {
  const map = useMap()
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const check = () => setDark(document.documentElement.classList.contains('dark'))
    check()
    const observer = new MutationObserver(check)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) map.removeLayer(layer)
    })
    L.tileLayer(dark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      { maxZoom: 19, attribution: '&copy; <a href="https://osm.org">OpenStreetMap</a>' }
    ).addTo(map)
  }, [dark, map])

  return null
}

function MapAnimator() {
  const map = useMap()
  useEffect(() => {
    setTimeout(() => {
      map.flyTo(CENTER, 15.5, { duration: 2.5 })
    }, 300)
  }, [map])
  return null
}

function Markers() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <>
      {locations.map((loc, i) => (
        <Marker
          key={loc.label}
          position={loc.pos}
          icon={createIcon(loc.color)}
          eventHandlers={{ click: () => setActive(i) }}
        >
          <Popup>
            <div className="text-center min-w-[180px]">
              <div className="font-bold text-base text-gray-900">{loc.hindi}</div>
              <div className="text-xs text-gray-500 mb-1">{loc.label}</div>
              <div className="text-xs text-gray-600 mt-1">{loc.desc}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  )
}

export default function MapSection() {
  return (
    <section id="map" className="relative py-20 sm:py-28 overflow-hidden bg-white dark:bg-gray-950 z-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-bharat-green/10 dark:bg-bharat-green/20 text-bharat-green text-sm font-semibold mb-4 border border-bharat-green/20">
            इंटरैक्टिव मानचित्र
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            गांव का <span className="text-bharat-green">भौगोलिक मानचित्र</span>
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            सूर्यपुरा गांव की प्रमुख सुविधाओं और स्थानों का वास्तविक मानचित्र — मार्कर पर क्लिक करें
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700/50 shadow-xl"
        >
          <div className="h-[400px] sm:h-[500px] lg:h-[600px]">
            <MapContainer
              center={CENTER}
              zoom={14}
              zoomControl={false}
              scrollWheelZoom={true}
              className="w-full h-full"
            >
              <TileLayerController />
              <MapAnimator />
              <Polygon
                positions={villageBoundary}
                pathOptions={{
                  color: '#0F9D58',
                  weight: 2.5,
                  fillColor: '#0F9D58',
                  fillOpacity: 0.08,
                  dashArray: '8 4',
                }}
              />
              {roads.map((road, i) => (
                <Polyline
                  key={i}
                  positions={road}
                  pathOptions={{
                    color: '#FF7A00',
                    weight: 3,
                    opacity: 0.6,
                    dashArray: '6 3',
                  }}
                />
              ))}
              <Markers />
            </MapContainer>
          </div>

          {/* Legend overlay */}
          <div className="absolute bottom-3 left-3 z-[1000] bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-xl p-3 border border-gray-200 dark:border-gray-700 shadow-lg max-w-[180px]">
            <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">स्थान</p>
            <div className="space-y-1.5">
              {locations.map((loc) => (
                <div key={loc.label} className="flex items-center gap-1.5 text-[10px] text-gray-700 dark:text-gray-300">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: loc.color }} />
                  {loc.hindi}
                </div>
              ))}
            </div>
            <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700 flex items-center gap-1 text-[10px] text-gray-400">
              <MapPin size={10} className="text-saffron" /> क्लिक करें जानकारी के लिए
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
