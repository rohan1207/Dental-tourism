import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Clock, DollarSign, CheckCircle, Calendar, Smile, Activity, Zap, Award, Heart, Shield, Star } from 'lucide-react'

// Using placeholder images from a free dental stock photo service
const treatments = [
  {
    id: 1,
    name: 'Dental Implants',
    description: 'Permanent solution for missing teeth with 95% success rate',
    price: '₹60,000 - ₹90,000',
    duration: '3-6 months',
    savings: 'Save 70% vs USA',
    image: '/a1.png',
    features: ['Titanium implants', 'Lifetime warranty', '3D planning', 'Immediate loading'],
    comparison: { usa: '$3,000-$5,000', uk: '£2,500-£4,500', india: '₹60,000-₹90,000' },
  },
  {
    id: 2,
    name: 'Smile Makeover',
    description: 'Complete transformation with veneers, whitening, and alignment',
    price: '₹45,000 - ₹1,20,000',
    duration: '2-4 weeks',
    savings: 'Save 75% vs UK',
    image: '/a2.png',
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
    image: '/a3.png',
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
    image: '/a4.png',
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
    image: '/a5.png',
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
    image: '/a6.png',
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
    image: '/a1.png',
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
    image: '/a2.png',
    features: ['Porcelain material', 'Natural look', 'Stain resistant', '10+ years warranty'],
    comparison: { usa: '$1,000-$2,500', uk: '£800-£2,000', india: '₹15,000-₹25,000' },
  },
  {
    id: 9,
    name: 'Gum Treatment',
    description: 'Correct gum issues for a healthier smile',
    price: '₹20,000 - ₹40,000',
    duration: '2-4 weeks',
    savings: 'Save 65% vs USA',
    image: '/a3.png',
    features: ['Laser treatment', 'Gum contouring', 'Periodontal care', 'Minimal discomfort'],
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
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/40 to-white" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.1),_transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600/70 mb-3">
            Our Services
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Premium Dental Treatments
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            World-class dental care with concierge support, transparent pricing, and exceptional results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedTreatment(treatment)}
              className="group relative cursor-pointer rounded-2xl border border-emerald-100 bg-white p-6 text-gray-800 shadow-[0_10px_50px_rgba(16,185,129,0.1)] hover:shadow-[0_15px_60px_rgba(16,185,129,0.15)] transition-all duration-300 overflow-hidden"
            >
              {/* Treatment Image */}
              <div className="relative h-48 mb-6 rounded-xl overflow-hidden">
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                
                {/* Price Tag */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md">
                  <span className="text-emerald-700 font-semibold text-sm">{treatment.price}</span>
                </div>
              </div>

              {/* Treatment Content */}
              <div className="relative">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{treatment.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {treatment.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-emerald-600 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{treatment.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{treatment.savings}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {treatment.features.slice(0, 2).map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center text-emerald-600 font-medium group-hover:text-emerald-700 transition-colors">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Hover Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-teal-500/0 group-hover:from-emerald-500/5 group-hover:to-teal-500/5 transition-all duration-300 pointer-events-none rounded-2xl" />
            </motion.div>
          ))}
        </div>

        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedTreatment(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#041511] text-white shadow-[0_35px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.5em] text-emerald-200/70 mb-2">
                      Treatment Detail
                    </p>
                    <h3 className="text-3xl font-semibold">{selectedTreatment.name}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedTreatment(null)}
                    className="text-white/60 hover:text-white text-2xl leading-none"
                  >
                    ×
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div>
                    <div className="mb-6 rounded-2xl overflow-hidden">
                      <img
                        src={selectedTreatment.image}
                        alt={selectedTreatment.name}
                        className="w-full h-64 object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold mb-3">What’s Included</h4>
                      <ul className="space-y-2">
                        {selectedTreatment.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2 text-emerald-100/80"
                          >
                            <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                      <h4 className="text-lg font-semibold mb-4">Cost Comparison</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between text-emerald-100/80">
                          <span>USA</span>
                          <span className="font-semibold text-white">
                            {selectedTreatment.comparison.usa}
                          </span>
                        </div>
                        <div className="flex justify-between text-emerald-100/80">
                          <span>UK</span>
                          <span className="font-semibold text-white">
                            {selectedTreatment.comparison.uk}
                          </span>
                        </div>
                        <div className="flex justify-between items-center bg-emerald-500/10 border border-emerald-400/50 rounded-xl px-3 py-2">
                          <span className="font-semibold">India (Us)</span>
                          <span className="font-bold text-emerald-300">
                            {selectedTreatment.comparison.india}
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-sm font-semibold">
                          <CheckCircle className="w-4 h-4 text-emerald-300" />
                          {selectedTreatment.savings}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex items-center gap-3">
                      <Clock className="w-6 h-6 text-emerald-300" />
                      <div>
                        <p className="text-sm uppercase tracking-[0.4em] text-emerald-100/70">
                          Timeline
                        </p>
                        <p className="text-lg font-semibold">{selectedTreatment.duration}</p>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="block w-full text-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-4 font-semibold shadow-[0_25px_60px_rgba(16,185,129,0.35)] transition-transform hover:-translate-y-1"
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

