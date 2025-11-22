import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { DollarSign, Award, Zap, Clock, Globe, Heart } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const benefits = [
  {
    icon: DollarSign,
    title: '70-80% Cost Savings',
    description: 'Get world-class dental treatment at a fraction of the cost compared to USA, UK, or UAE.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Award,
    title: 'High Medical Expertise',
    description: 'Our doctors are internationally trained with 10+ years of experience and global certifications.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Zap,
    title: 'Modern Technology',
    description: 'State-of-the-art equipment including 3D imaging, digital smile design, and advanced sterilization.',
    color: 'from-purple-500 to-pink-600',
  },
  {
    icon: Clock,
    title: 'Zero Waiting Time',
    description: 'No long waiting lists. Get your treatment scheduled within days, not months.',
    color: 'from-orange-500 to-red-600',
  },
  {
    icon: Globe,
    title: 'Tourist-Friendly Culture',
    description: 'Experience India\'s rich culture, heritage, and hospitality while getting your treatment.',
    color: 'from-teal-500 to-blue-600',
  },
  {
    icon: Heart,
    title: 'Comprehensive Care',
    description: 'From airport pickup to post-treatment follow-ups, we take care of everything.',
    color: 'from-rose-500 to-pink-600',
  },
]

export default function WhyIndia() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id="why-india"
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
            Why Choose India for Dental Tourism?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            India has emerged as the leading destination for medical tourism, offering
            exceptional quality at unbeatable prices.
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
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`relative mb-6 w-16 h-16 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Decorative Element */}
                <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${benefit.color} opacity-5 rounded-full -mr-16 -mb-16`} />
              </motion.div>
            )
          })}
        </div>

        {/* Cost Comparison Chart */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-gradient-to-br from-blue-600 to-teal-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            Cost Comparison: Dental Implants
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { country: 'USA', cost: '$3,000 - $5,000', flag: '🇺🇸' },
              { country: 'UK', cost: '£2,500 - £4,500', flag: '🇬🇧' },
              { country: 'UAE', cost: 'AED 8,000 - 12,000', flag: '🇦🇪' },
              { country: 'India (Us)', cost: '₹60,000 - ₹90,000', flag: '🇮🇳', highlight: true },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className={`text-center p-6 rounded-xl ${
                  item.highlight
                    ? 'bg-white text-blue-900 shadow-2xl scale-110'
                    : 'bg-white/20 backdrop-blur-sm'
                }`}
              >
                <div className="text-4xl mb-2">{item.flag}</div>
                <div className="font-bold text-xl mb-2">{item.country}</div>
                <div className={`text-lg ${item.highlight ? 'text-blue-600' : 'text-blue-100'}`}>
                  {item.cost}
                </div>
                {item.highlight && (
                  <div className="mt-3 text-sm font-semibold text-green-600">
                    Save 70-80%
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

