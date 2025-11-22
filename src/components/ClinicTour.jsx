import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Maximize2, MapPin, Clock, Shield, Microscope } from 'lucide-react'

const tourSections = [
  {
    name: 'Reception Area',
    description: 'Warm reception with international patient assistance and cozy seating.',
    image: '/hero1.png', 
  },
  {
    name: 'Treatment Rooms',
    description: 'Advanced dental operatories designed for comfort and precision treatment.',
    image: '/hero1.png',
  },
  {
    name: 'Sterilization Room',
    description: 'Fully equipped sterilization area following WHO and CDC protocols.',
    image: '/hero2.png',
  },
  {
    name: 'In-House Laboratory',
    description: 'Modern dental lab for crowns, veneers, aligners with quick turnarounds.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
  },
  {
    name: '3D Imaging Center',
    description: 'CBCT scanning & digital imaging for accurate diagnosis and planning.',
    image: '/hero3.png',
  },
  {
    name: 'Recovery Lounge',
    description: 'Relaxing recovery lounge with refreshments and entertainment.',
    image: '/hero4.png',
  },
]

export default function ClinicTour() {
  const [selectedSection, setSelectedSection] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="clinic-tour"
      className="py-24 bg-gradient-to-b from-emerald-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Virtual Clinic Tour
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our world-class dental facility from anywhere in the world.
          </p>

          {/* 360 Tour Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all mb-8"
          >
            <Maximize2 className="w-5 h-5" />
            <span>Start 360° Virtual Tour</span>
          </motion.button>
        </motion.div>

        {/* Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16 relative rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="aspect-video bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center relative group cursor-pointer">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="relative z-10 text-center text-white">
              <div className="w-24 h-24 mx-auto mb-4 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-12 h-12 ml-1" />
              </div>
              <h3 className="text-3xl font-bold mb-2">Clinic Walkthrough Video</h3>
              <p className="text-emerald-100">Click to watch full tour</p>
            </div>
          </div>
        </motion.div>

        {/* Clinic Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {tourSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => setSelectedSection(section)}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={section.image}
                  alt={section.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{section.name}</h3>
                  <p className="text-sm text-emerald-100">{section.description}</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { icon: Shield, title: 'ISO Certified', description: 'International safety & hygiene standards' },
            { icon: Microscope, title: 'Advanced Technology', description: 'Cutting-edge dental equipment' },
            { icon: MapPin, title: 'Prime Location', description: 'Easy access from airport & major hotels' },
          ].map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 text-center border border-emerald-100"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Modal */}
        {selectedSection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedSection(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden"
            >
              <div className="relative aspect-video">
                <img
                  src={selectedSection.image}
                  alt={selectedSection.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedSection(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:bg-white transition-colors"
                >
                  ×
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{selectedSection.name}</h3>
                <p className="text-gray-700 text-lg">{selectedSection.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
