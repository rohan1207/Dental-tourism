import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play, Star, Globe, ArrowRight, X, CheckCircle, Sparkles } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    name: 'Sarah M.',
    treatment: 'Smile Makeover with Veneers',
    before: '/b1.png',
    after: '/a1.png',
    testimonial: 'I saved $12,000 and got the smile of my dreams! The entire experience was seamless and professional.',
    rating: 5,
    country: 'USA · New York',
    savings: '$12,000',
  },
  {
    id: 2,
    name: 'James K.',
    treatment: 'Dental Implants (All-on-4)',
    before: '/b2.png',
    after: '/a2.png',
    testimonial: 'Best decision I ever made. The quality is outstanding and the cost savings were incredible.',
    rating: 5,
    country: 'United Kingdom · London',
    savings: '$18,000',
  },
  {
    id: 3,
    name: 'Fatima A.',
    treatment: 'Cosmetic Veneers',
    before: '/b3.png',
    after: '/a3.png',
    testimonial: 'Professional service, beautiful results, and amazing hospitality throughout my stay.',
    rating: 5,
    country: 'UAE · Dubai',
    savings: '$9,500',
  },
  {
    id: 4,
    name: 'Michael R.',
    treatment: 'Invisible Braces',
    before: '/b4.png',
    after: '/a4.png',
    testimonial: 'The clear aligners worked perfectly. I\'m so happy with my straight teeth and natural-looking results!',
    rating: 5,
    country: 'Australia · Sydney',
    savings: '$6,800',
  },
  {
    id: 5,
    name: 'Emma L.',
    treatment: 'Teeth Whitening & Bonding',
    before: '/b5.png',
    after: '/a5.png',
    testimonial: 'From consultation to completion, everything was perfect. The whitening results were amazing!',
    rating: 5,
    country: 'Canada · Toronto',
    savings: '$4,200',
  },
  {
    id: 6,
    name: 'Ahmed S.',
    treatment: 'Full Mouth Rehabilitation',
    before: '/b6.png',
    after: '/a6.png',
    testimonial: 'Life-changing experience. The doctors are experts and the facilities are world-class.',
    rating: 5,
    country: 'Saudi Arabia · Riyadh',
    savings: '$22,000',
  },
]

export default function BeforeAfterGallery() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.05),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(20,184,166,0.05),_transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600/70 mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Smile Transformations</span>
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Real Patient Results
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Witness the life-changing transformations of our international patients. Every smile tells a story of confidence restored.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 hover:border-emerald-200 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Before/After Comparison */}
              <div className="relative h-72 overflow-hidden bg-gray-900">
                {/* Before Image */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    clipPath: hoveredId === item.id 
                      ? 'inset(0 100% 0 0)' 
                      : 'inset(0 0 0 0)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={item.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-gray-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs font-semibold border border-white/20">
                    Before
                  </div>
                </motion.div>

                {/* After Image */}
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    clipPath: hoveredId === item.id 
                      ? 'inset(0 0 0 0)' 
                      : 'inset(0 0 0 100%)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={item.after}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg">
                    After
                  </div>
                </motion.div>

                {/* Savings Badge */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-emerald-600 px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg border border-emerald-100">
                  Saved {item.savings}
                </div>

                {/* Hover Instruction */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/30">
                    Click to view details
                  </div>
                </div>
              </div>

              {/* Patient Info */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-emerald-500" />
                      {item.country}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3.5 h-3.5 ${i < item.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} 
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full mb-3">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span className="line-clamp-1">{item.treatment}</span>
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-3">
                  "{item.testimonial}"
                </p>
                
                <button 
                  className="group/btn flex items-center text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItem(item);
                  }}
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-3xl font-semibold text-gray-900 mb-3">Hear From Our Patients</h3>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Watch real testimonials from patients who traveled to India for their dental care
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah\'s Journey', location: 'USA', duration: '3:24' },
              { name: 'James\' Experience', location: 'UK', duration: '2:45' },
              { name: 'Fatima\'s Story', location: 'UAE', duration: '4:12' }
            ].map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 20px 50px rgba(16, 185, 129, 0.15)' }}
                className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group border border-gray-100 hover:border-emerald-200 transition-all"
              >
                <div className="aspect-video bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 flex items-center justify-center relative">
                  {/* Play Button */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative z-10"
                  >
                    <div className="w-16 h-16 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl group-hover:bg-white transition-colors">
                      <Play className="w-7 h-7 text-emerald-600 ml-1" fill="currentColor" />
                    </div>
                  </motion.div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Video Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <h4 className="font-bold text-lg mb-1">{video.name}</h4>
                        <p className="text-sm text-emerald-100 flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5" />
                          {video.location}
                        </p>
                      </div>
                      <div className="bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-medium border border-white/20">
                        {video.duration}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Detail Modal */}
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Images */}
              <div className="grid md:grid-cols-2 gap-0 bg-gray-900">
                <div className="relative aspect-square">
                  <img
                    src={selectedItem.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 left-6 bg-gray-900/90 backdrop-blur-sm text-white px-4 py-2 rounded-xl font-semibold border border-white/20">
                    Before
                  </div>
                </div>
                <div className="relative aspect-square">
                  <img
                    src={selectedItem.after}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-6 right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-xl font-semibold shadow-lg">
                    After
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedItem.name}</h3>
                    <p className="text-gray-600 flex items-center gap-2 mb-3">
                      <Globe className="w-4 h-4 text-emerald-500" />
                      {selectedItem.country}
                    </p>
                    <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm font-medium px-4 py-2 rounded-full">
                      <CheckCircle className="w-4 h-4" />
                      <span>{selectedItem.treatment}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(selectedItem.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-lg font-bold text-sm border border-emerald-100">
                      Saved {selectedItem.savings}
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-100">
                  <p className="text-gray-700 text-lg leading-relaxed italic">
                    "{selectedItem.testimonial}"
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
                    Book Similar Treatment
                  </button>
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}