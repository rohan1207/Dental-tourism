import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Clock, DollarSign, CheckCircle } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const treatments = [
  {
    id: 1,
    name: 'Dental Implants',
    description: 'Permanent solution for missing teeth with 95% success rate',
    price: '₹60,000 - ₹90,000',
    duration: '3-6 months',
    savings: 'Save 70% vs USA',
    image: '/tooth1.png',
    features: ['Titanium implants', 'Lifetime warranty', '3D planning', 'Immediate loading option'],
    comparison: { usa: '$3,000-$5,000', uk: '£2,500-£4,500', india: '₹60,000-₹90,000' },
  },
  {
    id: 2,
    name: 'Smile Makeover',
    description: 'Complete transformation with veneers, whitening, and alignment',
    price: '₹45,000 - ₹1,20,000',
    duration: '2-4 weeks',
    savings: 'Save 75% vs UK',
    image: '/tooth2.png',
    features: ['Digital smile design', 'Porcelain veneers', 'Teeth whitening', 'Gum contouring'],
    comparison: { usa: '$8,000-$15,000', uk: '£6,000-£12,000', india: '₹45,000-₹1,20,000' },
  },
  {
    id: 3,
    name: 'Cosmetic Dentistry',
    description: 'Enhance your smile with advanced cosmetic procedures',
    price: '₹25,000 - ₹80,000',
    duration: '1-3 weeks',
    savings: 'Save 65% vs UAE',
    image: '/tooth3.png',
    features: ['Composite bonding', 'Porcelain crowns', 'Teeth reshaping', 'Gum lift'],
    comparison: { usa: '$500-$2,000', uk: '£400-£1,500', india: '₹25,000-₹80,000' },
  },
  {
    id: 4,
    name: 'Invisible Braces',
    description: 'Straighten teeth discreetly with clear aligners',
    price: '₹75,000 - ₹1,50,000',
    duration: '12-18 months',
    savings: 'Save 60% vs USA',
    image: '/tooth4.png',
    features: ['Clear aligners', '3D treatment plan', 'Removable', 'Comfortable'],
    comparison: { usa: '$3,500-$7,000', uk: '£2,500-£5,000', india: '₹75,000-₹1,50,000' },
  },
  {
    id: 5,
    name: 'Full Mouth Rehabilitation',
    description: 'Complete restoration of all teeth and function',
    price: '₹1,50,000 - ₹2,50,000',
    duration: '6-12 months',
    savings: 'Save 70% vs USA',
    image: '/tooth5.png',
    features: ['All-on-4/6 implants', 'Full arch restoration', 'Bite correction', 'TMJ treatment'],
    comparison: { usa: '$20,000-$40,000', uk: '£15,000-£30,000', india: '₹1,50,000-₹2,50,000' },
  },
  {
    id: 6,
    name: 'Root Canal + Crowns',
    description: 'Save your natural teeth with advanced root canal treatment',
    price: '₹8,000 - ₹15,000',
    duration: '2-3 visits',
    savings: 'Save 80% vs UK',
    image: '/tooth1.png',
    features: ['Painless procedure', 'Single visit option', 'Porcelain crown', 'Lifetime care'],
    comparison: { usa: '$800-$1,500', uk: '£600-£1,200', india: '₹8,000-₹15,000' },
  },
  {
    id: 7,
    name: 'Teeth Whitening',
    description: 'Professional whitening for a brighter smile',
    price: '₹8,000 - ₹15,000',
    duration: '1-2 sessions',
    savings: 'Save 70% vs USA',
    image: '/tooth2.png',
    features: ['Laser whitening', 'Take-home kit', 'Instant results', 'Long-lasting'],
    comparison: { usa: '$400-$800', uk: '£300-£600', india: '₹8,000-₹15,000' },
  },
  {
    id: 8,
    name: 'Veneers',
    description: 'Transform your smile with custom porcelain veneers',
    price: '₹15,000 - ₹25,000',
    duration: '2-3 weeks',
    savings: 'Save 75% vs UAE',
    image: '/tooth3.png',
    features: ['Porcelain material', 'Natural look', 'Stain resistant', '10+ years warranty'],
    comparison: { usa: '$1,000-$2,500', uk: '£800-£2,000', india: '₹15,000-₹25,000' },
  },
  {
    id: 9,
    name: 'Gummy Smile Treatment',
    description: 'Correct excessive gum display for a balanced smile',
    price: '₹20,000 - ₹40,000',
    duration: '2-4 weeks',
    savings: 'Save 65% vs USA',
    image: '/tooth4.png',
    features: ['Laser gum contouring', 'Crown lengthening', 'Botox option', 'Minimal discomfort'],
    comparison: { usa: '$1,500-$3,000', uk: '£1,200-£2,500', india: '₹20,000-₹40,000' },
  },
]

export default function Treatments() {
  const [selectedTreatment, setSelectedTreatment] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="treatments"
      ref={ref}
      className="py-24 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Premium Treatments
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            World-class dental procedures at a fraction of international costs
          </p>
        </motion.div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => setSelectedTreatment(treatment)}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-teal-100 flex items-center justify-center">
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="w-32 h-32 object-contain transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {treatment.name}
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                {treatment.description}
              </p>

              {/* Price & Duration */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 text-blue-600">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold">{treatment.price}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{treatment.duration}</span>
                </div>
              </div>

              {/* Savings Badge */}
              <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold mb-4">
                {treatment.savings}
              </div>

              {/* Features Preview */}
              <div className="space-y-2 mb-4">
                {treatment.features.slice(0, 2).map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>

              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-teal-500/0 group-hover:from-blue-500/5 group-hover:to-teal-500/5 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Treatment Detail Modal */}
        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedTreatment(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <h3 className="text-3xl font-bold text-gray-900">
                    {selectedTreatment.name}
                  </h3>
                  <button
                    onClick={() => setSelectedTreatment(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div>
                    <div className="mb-6">
                      <img
                        src={selectedTreatment.image}
                        alt={selectedTreatment.name}
                        className="w-full h-64 object-contain rounded-xl bg-gradient-to-br from-blue-100 to-teal-100 p-8"
                      />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">What's Included:</h4>
                        <ul className="space-y-2">
                          {selectedTreatment.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-gray-600">
                              <CheckCircle className="w-5 h-5 text-green-500" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Cost Comparison</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">USA</span>
                          <span className="font-semibold text-gray-900">{selectedTreatment.comparison.usa}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">UK</span>
                          <span className="font-semibold text-gray-900">{selectedTreatment.comparison.uk}</span>
                        </div>
                        <div className="flex justify-between items-center bg-white rounded-lg p-3 border-2 border-green-500">
                          <span className="text-gray-900 font-semibold">India (Us)</span>
                          <span className="font-bold text-green-600">{selectedTreatment.comparison.india}</span>
                        </div>
                      </div>
                      <div className="mt-4 text-center">
                        <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
                          {selectedTreatment.savings}
                        </span>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">Treatment Timeline</h4>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock className="w-5 h-5" />
                        <span>{selectedTreatment.duration}</span>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="block w-full text-center px-6 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      Book Free Consultation
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

