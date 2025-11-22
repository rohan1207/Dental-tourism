import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X, Calculator, Hotel, Plane, Stethoscope, Calendar, MapPin, ChevronDown, MessageCircle } from 'lucide-react'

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
    excludes: ['Flight tickets', 'Meals', 'Tourist activities'],
    popular: false,
    color: 'from-emerald-500 to-teal-500',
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
    excludes: ['Flight tickets', 'Meals', 'Additional procedures'],
    popular: true,
    color: 'from-emerald-500 to-teal-500',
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
    excludes: ['Flight tickets', 'Meals', 'Extended stay'],
    popular: false,
    color: 'from-emerald-500 to-teal-500',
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
    excludes: ['Flight tickets', 'Meals', 'Additional aligners'],
    popular: false,
    color: 'from-emerald-500 to-teal-500',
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
            Transparent Pricing
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            All-Inclusive Treatment Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive dental care packages that include everything you need for a comfortable treatment journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(16, 185, 129, 0.2)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCalculatorOpen(true)}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-all shadow-md"
            >
              <Calculator className="w-5 h-5" />
              <span>Cost Calculator</span>
            </motion.button>
            <motion.button
              whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white border border-gray-200 hover:border-emerald-300 text-gray-700 hover:text-emerald-700 rounded-lg font-medium transition-all shadow-sm"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Consultation</span>
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 50px rgba(16, 185, 129, 0.15)' }}
              onClick={() => setSelectedPackage(pkg)}
              className={`relative bg-white rounded-2xl overflow-hidden border ${
                pkg.popular ? 'border-emerald-300 shadow-[0_10px_50px_rgba(16,185,129,0.15)]' : 'border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)]'
              } transition-all duration-300 cursor-pointer group`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4">
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-6 shadow-md`}>
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">{pkg.name}</h3>

                <div className="mb-6">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-gray-900">{pkg.price}</span>
                    <span className="text-base text-gray-400 line-through">
                      {pkg.originalPrice}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
                    <div className="flex items-center space-x-1.5 bg-gray-50 px-3 py-1.5 rounded-lg">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 bg-gray-50 px-3 py-1.5 rounded-lg">
                      <Hotel className="w-4 h-4 text-emerald-500" />
                      <span>{pkg.stay}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="space-y-4 mb-6">
                  <div className="space-y-3">
                    {pkg.includes.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  {pkg.includes.length > 3 && (
                    <button className="text-emerald-600 text-sm font-medium flex items-center space-x-1 group">
                      <span>+{pkg.includes.length - 3} more included</span>
                      <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </button>
                  )}
                </div>

                <button 
                  onClick={() => setSelectedPackage(pkg)}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    pkg.popular 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow-md hover:shadow-lg' 
                      : 'bg-gray-50 text-emerald-600 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300'
                  }`}
                >
                  View Package Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedPackage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{selectedPackage.name}</h3>
                  <div className="flex items-baseline mt-1">
                    <span className="text-3xl font-bold text-emerald-600">{selectedPackage.price}</span>
                    <span className="ml-2 text-lg text-gray-400 line-through">{selectedPackage.originalPrice}</span>
                    <span className="ml-3 px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-medium rounded-full">
                      Save {Math.round((1 - parseInt(selectedPackage.price.replace(/[^0-9]/g, '')) / parseInt(selectedPackage.originalPrice.replace(/[^0-9]/g, ''))) * 100)}%
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPackage(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 mb-6">
                    <h4 className="text-lg font-semibold text-emerald-800 mb-4 flex items-center">
                      <Check className="w-5 h-5 mr-2 text-emerald-500" />
                      What's Included
                    </h4>
                    <ul className="space-y-3">
                      {selectedPackage.includes.map((item, i) => (
                        <li key={i} className="flex items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedPackage.excludes && selectedPackage.excludes.length > 0 && (
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
                      <h4 className="text-lg font-semibold text-amber-800 mb-4 flex items-center">
                        <X className="w-5 h-5 mr-2 text-amber-500" />
                        Not Included
                      </h4>
                      <ul className="space-y-2">
                        {selectedPackage.excludes.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-600">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h4 className="text-lg font-semibold text-gray-900 mb-6">Package Details</h4>
                  
                  <div className="space-y-4">
                    <div className="flex items-center p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                      <div className="p-2.5 bg-emerald-100 rounded-lg mr-4 text-emerald-600">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Treatment Duration</p>
                        <p className="font-medium text-gray-900">{selectedPackage.duration}</p>
                      </div>
                    </div>

                    <div className="flex items-center p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                      <div className="p-2.5 bg-emerald-100 rounded-lg mr-4 text-emerald-600">
                        <Hotel className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Accommodation</p>
                        <p className="font-medium text-gray-900">{selectedPackage.stay} stay included</p>
                      </div>
                    </div>

                    <div className="flex items-center p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                      <div className="p-2.5 bg-emerald-100 rounded-lg mr-4 text-emerald-600">
                        <Plane className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Airport Transfers</p>
                        <p className="font-medium text-gray-900">Complimentary pickup & drop</p>
                      </div>
                    </div>

                    <div className="flex items-center p-4 bg-white rounded-lg border border-gray-100 shadow-sm">
                      <div className="p-2.5 bg-emerald-100 rounded-lg mr-4 text-emerald-600">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="font-medium text-gray-900">New Delhi, India</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <button className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg">
                      Book This Package Now
                    </button>
                    <button className="w-full py-3 border border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-medium rounded-lg transition-colors flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat with our Team
                    </button>
                  </div>

                  <div className="mt-6 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-emerald-700">
                          Need help deciding? Our dental tourism experts are available 24/7 to assist you.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {calculatorOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setCalculatorOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">Cost Calculator</h3>
                  <p className="text-gray-500">Compare prices and see your potential savings</p>
                </div>
                <button
                  onClick={() => setCalculatorOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Treatment
                  </label>
                  <div className="relative">
                    <select
                      value={calculatorValues.treatment}
                      onChange={(e) =>
                        setCalculatorValues({ ...calculatorValues, treatment: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 appearance-none pr-10"
                    >
                      <option value="">Select a treatment</option>
                      <option value="Dental Implants">Dental Implants</option>
                      <option value="Smile Makeover">Smile Makeover</option>
                      <option value="Full Mouth Rehab">Full Mouth Rehabilitation</option>
                      <option value="Invisible Braces">Invisible Braces</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Country
                  </label>
                  <div className="relative">
                    <select
                      value={calculatorValues.country}
                      onChange={(e) =>
                        setCalculatorValues({ ...calculatorValues, country: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 appearance-none pr-10"
                    >
                      <option value="">Select your country</option>
                      <option value="usa">United States</option>
                      <option value="uk">United Kingdom</option>
                      <option value="uae">UAE</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration of Stay: <span className="font-semibold text-emerald-600">{calculatorValues.nights} {calculatorValues.nights === 1 ? 'night' : 'nights'}</span>
                  </label>
                  <div className="mt-2">
                    <input
                      type="range"
                      min="3"
                      max="14"
                      value={calculatorValues.nights}
                      onChange={(e) =>
                        setCalculatorValues({
                          ...calculatorValues,
                          nights: parseInt(e.target.value),
                        })
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>3 nights</span>
                      <span>14 nights</span>
                    </div>
                  </div>
                </div>

                {savings && (
                  <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
                    <h4 className="text-lg font-semibold text-emerald-800 mb-4 flex items-center">
                      <Calculator className="w-5 h-5 mr-2 text-emerald-600" />
                      Your Estimated Savings
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                        <p className="text-sm text-gray-500 mb-1">Cost in {calculatorValues.country.toUpperCase()}</p>
                        <p className="text-2xl font-bold text-gray-900">${savings.foreignCost.toLocaleString()}</p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-emerald-100 shadow-sm relative">
                        <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs font-semibold px-2 py-1 rounded">
                          Save {savings.savingsPercent}%
                        </div>
                        <p className="text-sm text-gray-500 mb-1">Cost in India</p>
                        <p className="text-2xl font-bold text-emerald-600">₹{savings.indiaCost.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border border-emerald-100">
                      <div className="flex flex-col sm:flex-row justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-500">Total Savings</p>
                          <p className="text-2xl font-bold text-emerald-600">${savings.savings.toLocaleString()}</p>
                        </div>
                        <div className="mt-3 sm:mt-0">
                          <p className="text-xs text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                            That's {Math.floor(savings.savings / 70)}% of a return flight!
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
                  <button
                    onClick={() => setCalculatorOpen(false)}
                    className="px-5 py-2.5 border border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    Close
                  </button>
                  <button
                    className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Get Free Quote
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