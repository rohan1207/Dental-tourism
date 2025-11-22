import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Frown, Search, Video, Plane, Smile, Heart, Bell } from 'lucide-react'

const journeySteps = [
  {
    icon: Frown,
    title: 'Patient in Pain',
    description: 'Patient experiences dental pain in their home country (USA/UK/UAE)',
    location: 'Abroad',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: Search,
    title: 'Discovers High Costs',
    description: 'Finds treatment cost too expensive locally - $3,000-$5,000 for implants',
    location: 'Research',
    color: 'from-orange-500 to-yellow-500',
  },
  {
    icon: Search,
    title: 'Finds Beyond Smiles',
    description: 'Discovers our website, sees 70% cost savings, reads reviews from 1000+ patients',
    location: 'Online',
    color: 'from-yellow-500 to-green-500',
  },
  {
    icon: Video,
    title: 'Online Consultation',
    description: 'Books free video consultation, sends X-rays, gets treatment plan and quote',
    location: 'Virtual',
    color: 'from-green-500 to-blue-500',
  },
  {
    icon: Plane,
    title: 'Travels to India',
    description: 'Gets visa assistance, books flight, arrives in India with airport pickup arranged',
    location: 'India',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Smile,
    title: 'Treatment & Tourism',
    description: 'Receives world-class treatment, explores nearby tourist attractions, enjoys local culture',
    location: 'Clinic',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Heart,
    title: 'Returns Home Happy',
    description: 'Returns to home country with perfect smile, saves thousands of dollars',
    location: 'Home',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Bell,
    title: 'Follow-up Care',
    description: 'Receives monthly check-in emails, video consultations, and ongoing support',
    location: 'Ongoing',
    color: 'from-pink-500 to-rose-500',
  },
]

export default function UserJourney() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Complete Journey
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            From pain to perfect smile - see how we transform lives, one patient at a time
          </p>
        </motion.div>

        {/* Journey Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-teal-500 to-pink-500 transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {journeySteps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative ${isEven ? 'md:mt-0' : 'md:mt-20'}`}
                >
                  {/* Step Card */}
                  <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold shadow-lg`}>
                        {index + 1}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className={`mt-4 mb-4 w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 text-center">
                      {step.title}
                    </h3>
                    <p className="text-blue-200 text-sm text-center mb-4">
                      {step.description}
                    </p>
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs text-white">
                        {step.location}
                      </span>
                    </div>

                    {/* Glow Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300 blur-xl`} />
                  </div>

                  {/* Arrow (Desktop) */}
                  {index < journeySteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-white"
                      >
                        →
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full font-semibold text-lg shadow-2xl hover:shadow-blue-500/50 transition-all"
          >
            Start Your Journey Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

