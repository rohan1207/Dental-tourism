import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'

const galleryItems = [
  {
    id: 1,
    name: 'Sarah M. - USA',
    treatment: 'Full Smile Makeover',
    before: 'https://images.unsplash.com/photo-1606811971618-4486c8d3e0b6?w=800',
    after: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    testimonial: 'I saved $12,000 and got the smile of my dreams! The entire experience was seamless.',
    rating: 5,
    country: '🇺🇸 USA',
  },
  {
    id: 2,
    name: 'James K. - UK',
    treatment: 'Dental Implants (All-on-4)',
    before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800',
    after: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    testimonial: 'Best decision I ever made. The quality is outstanding and the cost savings incredible.',
    rating: 5,
    country: '🇬🇧 UK',
  },
  {
    id: 3,
    name: 'Fatima A. - UAE',
    treatment: 'Cosmetic Veneers',
    before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800',
    after: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    testimonial: 'Professional service, beautiful results, and amazing hospitality throughout my stay.',
    rating: 5,
    country: '🇦🇪 UAE',
  },
  {
    id: 4,
    name: 'Michael R. - Australia',
    treatment: 'Invisible Braces',
    before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800',
    after: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    testimonial: 'The aligners worked perfectly. I\'m so happy with my straight teeth!',
    rating: 5,
    country: '🇦🇺 Australia',
  },
  {
    id: 5,
    name: 'Emma L. - Canada',
    treatment: 'Teeth Whitening + Veneers',
    before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800',
    after: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    testimonial: 'From consultation to completion, everything was perfect. Highly recommend!',
    rating: 5,
    country: '🇨🇦 Canada',
  },
  {
    id: 6,
    name: 'Ahmed S. - Saudi Arabia',
    treatment: 'Full Mouth Rehabilitation',
    before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800',
    after: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800',
    testimonial: 'Life-changing experience. The doctors are experts and the facilities are world-class.',
    rating: 5,
    country: '🇸🇦 Saudi Arabia',
  },
]

export default function BeforeAfterGallery() {
  const [selectedItem, setSelectedItem] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Before & After Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real patients. See the transformations we've created.
          </p>
        </motion.div>

        {/* Swiper Gallery */}
        <div className="mb-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{ clickable: true }}
            navigation={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            className="before-after-swiper"
          >
            {galleryItems.map((item) => (
              <SwiperSlide key={item.id} className="!w-[90%] md:!w-[70%]">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  {/* Before/After Comparison */}
                  <div className="grid grid-cols-2 gap-0">
                    <div className="relative">
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                        Before
                      </div>
                      <img
                        src={item.before}
                        alt="Before"
                        className="w-full h-96 object-cover"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                        After
                      </div>
                      <img
                        src={item.after}
                        alt="After"
                        className="w-full h-96 object-cover"
                      />
                    </div>
                  </div>

                  {/* Patient Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.country}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-blue-600 font-semibold mb-3">{item.treatment}</p>
                    <p className="text-gray-600 text-sm italic">"{item.testimonial}"</p>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Video Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[1, 2, 3].map((video) => (
            <motion.div
              key={video}
              whileHover={{ scale: 1.05 }}
              className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer group"
            >
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
                <Play className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="text-white text-center">
                  <p className="font-semibold mb-1">Patient Video Testimonial</p>
                  <p className="text-sm opacity-90">Click to watch</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Detail Modal */}
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative">
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-semibold z-10">
                    Before
                  </div>
                  <img
                    src={selectedItem.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative">
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full font-semibold z-10">
                    After
                  </div>
                  <img
                    src={selectedItem.after}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedItem.name}</h3>
                    <p className="text-gray-500">{selectedItem.country}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(selectedItem.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-blue-600 font-semibold text-lg mb-4">{selectedItem.treatment}</p>
                <p className="text-gray-700 text-lg italic mb-6">"{selectedItem.testimonial}"</p>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Book Similar Treatment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

