import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote, Globe, Calendar } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const reviews = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    country: '🇺🇸 USA',
    rating: 5,
    date: '2 months ago',
    source: 'Google Reviews',
    text: 'Absolutely amazing experience! I saved over $12,000 on my smile makeover. The clinic is world-class, and Dr. Kumar is incredibly skilled. The entire team made me feel comfortable throughout my stay in India.',
    treatment: 'Smile Makeover',
  },
  {
    id: 2,
    name: 'James Thompson',
    country: '🇬🇧 UK',
    rating: 5,
    date: '1 month ago',
    source: 'TrustPilot',
    text: 'Best decision I ever made. The dental implants are perfect, and the cost savings were incredible. The clinic follows all international standards, and the follow-up care has been excellent.',
    treatment: 'Dental Implants',
  },
  {
    id: 3,
    name: 'Fatima Al-Rashid',
    country: '🇦🇪 UAE',
    rating: 5,
    date: '3 months ago',
    source: 'WhatClinic',
    text: 'Professional service from start to finish. The veneers look natural and beautiful. The team speaks Arabic, which made communication easy. Highly recommend Beyond Smiles!',
    treatment: 'Porcelain Veneers',
  },
  {
    id: 4,
    name: 'Michael Chen',
    country: '🇦🇺 Australia',
    rating: 5,
    date: '2 weeks ago',
    source: 'Dental Departures',
    text: 'I was skeptical at first, but the results exceeded my expectations. The invisible braces treatment worked perfectly, and I saved thousands compared to Australia. Great value!',
    treatment: 'Invisible Braces',
  },
  {
    id: 5,
    name: 'Emma Wilson',
    country: '🇨🇦 Canada',
    rating: 5,
    date: '1 week ago',
    source: 'Google Reviews',
    text: 'From consultation to completion, everything was seamless. The clinic is modern, clean, and the doctors are experts. The monthly follow-ups show they truly care about their patients.',
    treatment: 'Full Mouth Rehab',
  },
  {
    id: 6,
    name: 'Ahmed Hassan',
    country: '🇸🇦 Saudi Arabia',
    rating: 5,
    date: '4 months ago',
    source: 'TrustPilot',
    text: 'Life-changing experience! The full mouth rehabilitation transformed my smile completely. The cost was 70% less than what I would have paid in Saudi Arabia. Excellent service!',
    treatment: 'Full Mouth Rehab',
  },
]

const reviewStats = [
  { platform: 'Google Reviews', rating: 4.9, count: 487, icon: '⭐' },
  { platform: 'TrustPilot', rating: 4.8, count: 234, icon: '⭐' },
  { platform: 'WhatClinic', rating: 4.9, count: 156, icon: '⭐' },
  { platform: 'Dental Departures', rating: 4.7, count: 89, icon: '⭐' },
]

export default function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="reviews"
      ref={ref}
      className="py-24 bg-gradient-to-b from-white to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real reviews from patients across the globe who trusted us with their smiles
          </p>
        </motion.div>

        {/* Review Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {reviewStats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center border border-gray-100"
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.rating}</div>
              <div className="text-sm text-gray-600 mb-2">{stat.platform}</div>
              <div className="text-xs text-gray-500">{stat.count} reviews</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews Swiper */}
        <div className="mb-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            className="reviews-swiper"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl p-6 shadow-lg h-full border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-1">{review.name}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{review.country}</span>
                        <span>•</span>
                        <span>{review.date}</span>
                      </div>
                    </div>
                    <Quote className="w-8 h-8 text-blue-200 flex-shrink-0" />
                  </div>

                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">"{review.text}"</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm font-semibold text-blue-600">{review.treatment}</span>
                    <span className="text-xs text-gray-500 flex items-center space-x-1">
                      <Globe className="w-3 h-3" />
                      <span>{review.source}</span>
                    </span>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Video Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Video Testimonials</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((video) => (
              <motion.div
                key={video}
                whileHover={{ scale: 1.05 }}
                className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer group aspect-video"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-2xl">▶</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
                  <p className="font-semibold">Patient Video {video}</p>
                  <p className="text-sm opacity-90">Click to watch</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

