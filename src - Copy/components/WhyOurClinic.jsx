import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Shield, Microscope, Award, Globe2, Plane, Languages } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Top Doctors with 10+ Years',
    description: 'Our internationally trained dentists have over a decade of experience treating patients from 50+ countries.',
    stat: '10+',
    statLabel: 'Years Experience',
  },
  {
    icon: Shield,
    title: 'International Sterilization Standards',
    description: 'We follow WHO and CDC guidelines for infection control. Every instrument is sterilized using autoclave technology.',
    stat: '100%',
    statLabel: 'Sterilized',
  },
  {
    icon: Microscope,
    title: 'In-House Lab + Advanced Equipment',
    description: 'Our state-of-the-art laboratory ensures quick turnaround times and perfect custom-fit restorations.',
    stat: '24hr',
    statLabel: 'Lab Turnaround',
  },
  {
    icon: Award,
    title: '1000+ International Patients',
    description: 'Join thousands of satisfied patients from USA, UK, UAE, Australia, and more who trusted us with their smiles.',
    stat: '1000+',
    statLabel: 'Happy Patients',
  },
  {
    icon: Languages,
    title: 'Multi-Language Support',
    description: 'Our team speaks English, Arabic, French, Russian, and Hindi to ensure seamless communication.',
    stat: '5+',
    statLabel: 'Languages',
  },
  {
    icon: Plane,
    title: 'Airport Pickup & Stay Packages',
    description: 'Complete travel assistance including airport transfers, hotel bookings, and local transportation.',
    stat: '24/7',
    statLabel: 'Support',
  },
]

export default function WhyOurClinic() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id="why-our-clinic"
      className="py-24 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Beyond Smiles?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're not just a dental clinic. We're your complete dental tourism partner,
            ensuring a seamless experience from consultation to recovery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                {/* Icon with Gradient */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity" />
                  <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Stat Badge */}
                <div className="flex items-center space-x-2">
                  <div className="text-3xl font-bold text-blue-600">
                    {feature.stat}
                  </div>
                  <div className="text-sm text-gray-500">
                    {feature.statLabel}
                  </div>
                </div>

                {/* Hover Effect Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </motion.div>
            )
          })}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'ISO Certified', icon: '🏆' },
            { label: 'JCI Accredited', icon: '⭐' },
            { label: 'WHO Guidelines', icon: '🌍' },
            { label: 'CDC Standards', icon: '🛡️' },
          ].map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-100"
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <div className="text-sm font-semibold text-gray-700">{badge.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

