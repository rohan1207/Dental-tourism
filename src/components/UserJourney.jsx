import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Frown, Search, Video, Plane, Smile, Heart, Bell } from 'lucide-react'

const journeySteps = [
  {
    icon: Frown,
    title: 'Patient in Pain',
    description: 'Patient experiences dental pain in their home country (USA/UK/UAE)',
    location: 'Abroad',
    color: 'from-rose-500/90 to-amber-400/90',
  },
  {
    icon: Search,
    title: 'Discovers High Costs',
    description: 'Finds treatment cost too expensive locally - $3,000-$5,000 for implants',
    location: 'Research',
    color: 'from-amber-400/90 to-lime-400/90',
  },
  {
    icon: Search,
    title: 'Finds Beyond Smiles',
    description: 'Discovers our website, sees 70% cost savings, reads reviews from 1000+ patients',
    location: 'Online',
    color: 'from-lime-400/90 to-emerald-400/90',
  },
  {
    icon: Video,
    title: 'Virtual Consultation',
    description: 'Free video call, treatment estimate, and concierge brief tailored to travel dates.',
    location: 'Virtual',
    color: 'from-emerald-400/90 to-teal-400/90',
  },
  {
    icon: Plane,
    title: 'Travels to India',
    description: 'Gets visa assistance, books flight, arrives in India with airport pickup arranged',
    location: 'India',
    color: 'from-emerald-500/90 to-teal-500/90',
  },
  {
    icon: Smile,
    title: 'Treatment & Tourism',
    description: 'Receives world-class treatment, explores nearby tourist attractions, enjoys local culture',
    location: 'Clinic',
    color: 'from-emerald-500/90 to-cyan-400/90',
  },
  {
    icon: Heart,
    title: 'Returns Home Happy',
    description: 'Post-op kit, travel back home, and a digital smile reveal for family & friends.',
    location: 'Home',
    color: 'from-emerald-500/90 to-emerald-300/90',
  },
  {
    icon: Bell,
    title: 'Follow-up Care',
    description: 'Receives monthly check-in emails, video consultations, and ongoing support',
    location: 'Ongoing',
    color: 'from-emerald-400/90 to-lime-300/90',
  },
]

export default function UserJourney() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="patient-journey"
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/40 to-white" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.1),_transparent_55%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-emerald-600/70 mb-3">
            Your Smile Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Your Complete Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From first ache to final smile—our concierge team stays with you at every milestone.
          </p>
        </motion.div>

        {/* Journey Timeline */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {journeySteps.map((step, index) => {
              const Icon = step.icon
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                >
                  <div className="relative h-full bg-white border border-emerald-100 rounded-2xl p-6 shadow-[0_20px_55px_rgba(16,185,129,0.05)] hover:shadow-[0_20px_55px_rgba(16,185,129,0.1)] transition-all duration-300">
                    {/* Step Number */}
                    <div className="absolute -top-4 left-6">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold shadow-lg`}>
                        {index + 1}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className={`mt-4 mb-6 w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm text-center mb-4 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="text-center mt-4">
                      <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                        {step.location}
                      </span>
                    </div>

                    {/* Hover Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
                  </div>

                  {/* Arrow (Desktop) */}
                  {index < journeySteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-emerald-400/80"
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
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-400 text-white rounded-full font-semibold text-lg shadow-[0_15px_40px_rgba(16,185,129,0.25)] hover:shadow-[0_15px_50px_rgba(16,185,129,0.35)] transition-all"
          >
            Start Your Journey Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
