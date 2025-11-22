import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, ArrowRight, MessageCircle, Quote, CheckCircle2, Globe } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Sarah M.',
    location: 'New York, USA',
    rating: 5,
    date: '2 weeks ago',
    title: 'Life-Changing Smile Makeover',
    content: 'I traveled from the US for a full smile makeover and the results are beyond my expectations. The entire team made me feel comfortable throughout the process. The quality of care is exceptional, and I saved over 70% compared to US prices!',
    image: '/patient1.jpg',
    treatment: 'Full Smile Makeover with Veneers'
  },
  {
    id: 2,
    name: 'John D.',
    location: 'London, UK',
    rating: 5,
    date: '3 weeks ago',
    title: 'Exceptional Dental Care',
    content: 'I had a root canal treatment and was amazed by the care and expertise of the team. The facility is spotless, and the staff is very friendly and professional. Highly recommend for anyone in need of dental care.',
    image: '/patient2.jpg',
    treatment: 'Root Canal Treatment'
  },
  {
    id: 3,
    name: 'Emily R.',
    location: 'Sydney, Australia',
    rating: 5,
    date: '2 months ago',
    title: 'Beautiful Smile Transformation',
    content: 'I received a complete smile makeover and the results are absolutely stunning. The team was very patient and thorough, and the final result exceeded my expectations. I would highly recommend this clinic to anyone looking for top-notch dental care.',
    image: '/patient3.jpg',
    treatment: 'Full Smile Makeover with Porcelain Veneers'
  },
  {
    id: 4,
    name: 'Michael L.',
    location: 'New York, USA',
    rating: 5,
    date: '2 weeks ago',
    title: 'Life-Changing Smile Makeover',
    content: 'I traveled from the US for a full smile makeover and the results are beyond my expectations. The entire team made me feel comfortable throughout the process. The quality of care is exceptional, and I saved over 70% compared to US prices!',
    image: '/patient1.jpg',
    treatment: 'Full Smile Makeover with Veneers'
  },
  {
    id: 5,
    name: 'Emily R.',
    location: 'Sydney, Australia',
    rating: 5,
    date: '2 months ago',
    title: 'Beautiful Smile Transformation',
    content: 'I received a complete smile makeover and the results are absolutely stunning. The team was very patient and thorough, and the final result exceeded my expectations. I would highly recommend this clinic to anyone looking for top-notch dental care.',
    image: '/patient3.jpg',
    treatment: 'Full Smile Makeover with Porcelain Veneers'
  },
  {
    id: 6,
    name: 'Michael L.',
    location: 'New York, USA',
    rating: 5,
    date: '2 weeks ago',
    title: 'Life-Changing Smile Makeover',
    content: 'I traveled from the US for a full smile makeover and the results are beyond my expectations. The entire team made me feel comfortable throughout the process. The quality of care is exceptional, and I saved over 70% compared to US prices!',
    image: '/patient1.jpg',
    treatment: 'Full Smile Makeover with Veneers'
  },
  // ... other review objects
]

export default function Reviews() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id="reviews"
      ref={ref}
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-emerald-50/40 to-white" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.1),_transparent_55%)]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600/70 mb-3">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            What Our Patients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Real stories from patients who transformed their smiles with us
          </p>
        </motion.div>

        {/* Review Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {[
            { value: '4.9/5', label: 'Average Rating', icon: <Star className="w-5 h-5" /> },
            { value: '1,200+', label: 'Happy Patients', icon: <MessageCircle className="w-5 h-5" /> },
            { value: '98%', label: 'Success Rate', icon: <CheckCircle2 className="w-5 h-5" /> },
            { value: '50+', label: 'Countries Served', icon: <Globe className="w-5 h-5" /> }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-3 mx-auto">
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 20px 50px rgba(16, 185, 129, 0.1)' }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-emerald-100 transition-all"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-semibold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.name}</h4>
                      <p className="text-sm text-gray-500">{review.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center bg-emerald-50 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="ml-1 text-sm font-medium text-gray-900">{review.rating}</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-semibold text-lg text-gray-900 mb-2">{review.title}</h3>
                  <div className="relative">
                    <Quote className="absolute -top-2 left-0 w-5 h-5 text-emerald-100" />
                    <p className="text-gray-600 pl-6 relative z-10 text-sm leading-relaxed">
                      {review.content}
                    </p>
                  </div>
                </div>
                
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">
                    <span className="font-medium text-gray-700">Treatment:</span> {review.treatment}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ x: 5 }}
            className="inline-flex items-center text-emerald-600 font-medium group"
          >
            Read more success stories
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}