import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  DollarSign,
  Award,
  Zap,
  Clock,
  Globe2,
  ShieldCheck,
  Building,
  Landmark,
  Banknote,
  Plane,
} from 'lucide-react'

const benefits = [
  {
    icon: DollarSign,
    title: '70-80% Cost Advantage',
    description: 'World-class care with transparent pricing that beats USA, UK, and GCC quotes.',
    color: 'from-emerald-500/90 to-teal-400/90',
  },
  {
    icon: Award,
    title: 'International Accreditations',
    description: 'Clinicians trained across India, USA, and Europe with ISO & NABH certified facilities.',
    color: 'from-emerald-400/90 to-emerald-300/90',
  },
  {
    icon: Zap,
    title: 'Advanced Technology',
    description: '3D CBCT imaging, smile design studios, and in-house CAD/CAM prosthetics.',
    color: 'from-teal-400/90 to-cyan-400/90',
  },
  {
    icon: Clock,
    title: 'No Waitlists',
    description: 'Visa support, priority scheduling, and concierge teams mean zero downtime.',
    color: 'from-emerald-500/90 to-lime-400/90',
  },
  {
    icon: Globe2,
    title: 'Tourism + Care',
    description: 'Curated city itineraries, wellness add-ons, and multilingual care managers.',
    color: 'from-emerald-400/90 to-teal-400/90',
  },
  {
    icon: ShieldCheck,
    title: 'Door-to-Door Support',
    description: 'Airport pickups, hotel partnerships, and 12-month virtual follow-ups included.',
    color: 'from-emerald-500/90 to-emerald-300/90',
  },
]

const costComparison = [
  {
    region: 'United States',
    short: 'USA',
    cost: '$3,000 – $5,000',
    icon: Building,
  },
  {
    region: 'United Kingdom',
    short: 'UK',
    cost: '£2,500 – £4,500',
    icon: Landmark,
  },
  {
    region: 'United Arab Emirates',
    short: 'UAE',
    cost: 'AED 8,000 – 12,000',
    icon: Plane,
  },
  {
    region: 'India (Beyond Smiles)',
    short: 'India',
    cost: '₹60,000 – ₹90,000',
    icon: Banknote,
    highlight: true,
  },
]

export default function WhyIndia() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id="why-india"
      ref={ref}
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/40 to-white" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.2),_transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-600/70 mb-3">
            Dental Tourism Capital
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Why Patients Fly to India for Dentistry
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Precision dentistry, curated travel experiences, and concierge care—delivered at a
            fraction of Western pricing without compromising quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl bg-white border border-emerald-100 p-8 shadow-[0_20px_55px_rgba(16,185,129,0.08)] overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-15 transition-opacity duration-300`}
                />

                <div
                  className={`relative mb-6 w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="relative text-2xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="relative text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>

                <div
                  className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br ${benefit.color} opacity-10 rounded-full -mr-10 -mb-10 blur-2xl`}
                />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 rounded-3xl bg-gradient-to-br from-white via-emerald-50/50 to-white border border-emerald-100 p-10 md:p-14 shadow-[0_30px_80px_rgba(16,185,129,0.08)]"
        >
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.5em] text-emerald-600/70">
              Benchmark Pricing
            </p>
            <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-2">
              Dental Implant Cost Comparison
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {costComparison.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.region}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.08 }}
                  className={`rounded-2xl p-6 text-center border ${
                    item.highlight
                      ? 'bg-white text-[#052720] border-emerald-200 shadow-emerald-100'
                      : 'bg-emerald-50 text-emerald-900 border-emerald-100'
                  }`}
                >
                  <div
                    className={`mx-auto mb-4 w-14 h-14 rounded-2xl flex items-center justify-center ${
                      item.highlight
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-white text-emerald-500 shadow-inner'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <p
                    className={`text-sm uppercase tracking-[0.3em] mb-2 ${
                      item.highlight ? 'text-emerald-600' : 'text-emerald-500'
                    }`}
                  >
                    {item.short}
                  </p>
                  <h4
                    className={`text-xl font-semibold mb-1 ${
                      item.highlight ? 'text-[#052720]' : 'text-gray-900'
                    }`}
                  >
                    {item.region}
                  </h4>
                  <p
                    className={`text-base ${
                      item.highlight ? 'text-emerald-700' : 'text-emerald-600'
                    }`}
                  >
                    {item.cost}
                  </p>
                  {item.highlight && (
                    <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wide">
                      Save 70%+
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

