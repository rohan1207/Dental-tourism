import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X, Calculator, Hotel, Plane, Stethoscope } from 'lucide-react'

const packages = [
  {
    id: 1,
    name: 'Dental Implants Package',
    price: '₹60,000',
    originalPrice: '₹75,000',
    duration: '3-5 days',
    stay: '3 nights',
    includes: [
      'Single dental implant',
      'Abutment & crown',
      '3 nights hotel stay',
      'Airport pickup & drop',
      'All consultations',
      'X-rays & 3D scans',
      'Post-op medications',
      'Follow-up care',
    ],
    excludes: [
      'Flight tickets',
      'Meals',
      'Tourist activities',
    ],
    popular: false,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Smile Makeover Package',
    price: '₹45,000',
    originalPrice: '₹60,000',
    duration: '5-7 days',
    stay: '5 nights',
    includes: [
      '8-10 Porcelain veneers',
      'Teeth whitening',
      'Gum contouring',
      '5 nights hotel stay',
      'Airport transfers',
      'All consultations',
      'Digital smile design',
      'Post-treatment care',
    ],
    excludes: [
      'Flight tickets',
      'Meals',
      'Additional procedures',
    ],
    popular: true,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Full Mouth Rehab Package',
    price: '₹1,50,000',
    originalPrice: '₹2,00,000',
    duration: '10-14 days',
    stay: '7 nights',
    includes: [
      'All-on-4/6 implants',
      'Full arch restoration',
      '7 nights hotel stay',
      'Airport pickup & drop',
      'All consultations',
      '3D planning & scans',
      'All medications',
      '6 months follow-up',
    ],
    excludes: [
      'Flight tickets',
      'Meals',
      'Extended stay',
    ],
    popular: false,
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    name: 'Invisible Braces Package',
    price: '₹75,000',
    originalPrice: '₹90,000',
    duration: '3-4 days',
    stay: '3 nights',
    includes: [
      'Clear aligner treatment',
      '3D treatment plan',
      'All aligner sets',
      '3 nights hotel stay',
      'Airport transfers',
      'Regular check-ups',
      'Retainers included',
      '12-month follow-up',
    ],
    excludes: [
      'Flight tickets',
      'Meals',
      'Additional aligners',
    ],
    popular: false,
    color: 'from-orange-500 to-red-500',
  },
]

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [calculatorOpen, setCalculatorOpen] = useState(false)
  const [calculatorValues, setCalculatorValues] = useState({
    treatment: '',
    country: '',
    nights: 3,
  })
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const calculateSavings = () => {
    const baseCosts = {
      'Dental Implants': { usa: 4000, uk: 3500, uae: 10000, india: 60000 },
      'Smile Makeover': { usa: 12000, uk: 9000, uae: 30000, india: 45000 },
      'Full Mouth Rehab': { usa: 30000, uk: 25000, uae: 80000, india: 150000 },
      'Invisible Braces': { usa: 5000, uk: 4000, uae: 12000, india: 75000 },
    }

    if (!calculatorValues.treatment || !calculatorValues.country) return null

    const costs = baseCosts[calculatorValues.treatment]
    if (!costs) return null

    const foreignCost = costs[calculatorValues.country.toLowerCase()]
    const indiaCost = costs.india
    const savings = foreignCost - indiaCost
    const savingsPercent = ((savings / foreignCost) * 100).toFixed(0)

    return { foreignCost, indiaCost, savings, savingsPercent }
  }

  const savings = calculateSavings()

  return (
    <section
      id="packages"
      ref={ref}
      className="py-24 bg-gradient-to-b from-blue-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Treatment Packages & Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            All-inclusive packages designed for international patients
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCalculatorOpen(true)}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Calculator className="w-5 h-5" />
            <span>Cost Calculator</span>
          </motion.button>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => setSelectedPackage(pkg)}
              className={`relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 ${
                pkg.popular ? 'border-blue-500' : 'border-gray-100'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-6`}>
                <Stethoscope className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>

              <div className="mb-6">
                <div className="flex items-baseline space-x-2">
                  <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                  <span className="text-lg text-gray-500 line-through">{pkg.originalPrice}</span>
                </div>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Hotel className="w-4 h-4" />
                    <span>{pkg.stay}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Plane className="w-4 h-4" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {pkg.includes.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>{item}</span>
                  </div>
                ))}
                <div className="text-sm text-blue-600 font-semibold">
                  +{pkg.includes.length - 4} more
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                View Details
              </button>
            </motion.div>
          ))}
        </div>

        {/* Package Detail Modal */}
        {selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedPackage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedPackage.name}</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-bold text-gray-900">{selectedPackage.price}</span>
                      <span className="text-xl text-gray-500 line-through">{selectedPackage.originalPrice}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedPackage(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>What's Included</span>
                    </h4>
                    <ul className="space-y-2">
                      {selectedPackage.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-gray-600">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                      <X className="w-5 h-5 text-red-500" />
                      <span>Not Included</span>
                    </h4>
                    <ul className="space-y-2">
                      {selectedPackage.excludes.map((item, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-gray-600">
                          <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="mt-8 block w-full text-center px-6 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Book This Package
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Cost Calculator Modal */}
        {calculatorOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setCalculatorOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-gray-900">Cost Calculator</h3>
                <button
                  onClick={() => setCalculatorOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Treatment
                  </label>
                  <select
                    value={calculatorValues.treatment}
                    onChange={(e) => setCalculatorValues({ ...calculatorValues, treatment: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Choose treatment...</option>
                    <option value="Dental Implants">Dental Implants</option>
                    <option value="Smile Makeover">Smile Makeover</option>
                    <option value="Full Mouth Rehab">Full Mouth Rehab</option>
                    <option value="Invisible Braces">Invisible Braces</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Country
                  </label>
                  <select
                    value={calculatorValues.country}
                    onChange={(e) => setCalculatorValues({ ...calculatorValues, country: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Choose country...</option>
                    <option value="usa">USA</option>
                    <option value="uk">UK</option>
                    <option value="uae">UAE</option>
                  </select>
                </div>

                {savings && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200"
                  >
                    <h4 className="font-semibold text-gray-900 mb-4">Your Savings</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cost in {calculatorValues.country.toUpperCase()}:</span>
                        <span className="font-bold text-gray-900">${savings.foreignCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cost in India:</span>
                        <span className="font-bold text-gray-900">₹{savings.indiaCost.toLocaleString()}</span>
                      </div>
                      <div className="pt-3 border-t border-green-300">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-900">You Save:</span>
                          <span className="text-2xl font-bold text-green-600">
                            ${savings.savings.toLocaleString()} ({savings.savingsPercent}%)
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <a
                  href="#contact"
                  className="block w-full text-center px-6 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Book Consultation
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

