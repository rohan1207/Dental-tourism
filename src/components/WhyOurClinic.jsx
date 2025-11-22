import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Users,
  ShieldCheck,
  Microscope,
  Award,
  Globe2,
  Plane,
  Languages,
  BadgeCheck,
} from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Global Faculty',
    description: 'Internationally trained dentists with 10+ years of smile design and implant expertise.',
    stat: '10+',
    statLabel: 'Years Avg Experience',
  },
  {
    icon: ShieldCheck,
    title: 'Sterilization Protocols',
    description: 'CDC, WHO, and NABH aligned infection control for every operatory and instrument.',
    stat: '100%',
    statLabel: 'Track Record',
  },
  {
    icon: Microscope,
    title: 'Digital Lab & Tech',
    description: 'Chairside scanners, microsurgical suites, and in-house CAD/CAM for precision fit.',
    stat: '24 hr',
    statLabel: 'Lab Turnaround',
  },
  {
    icon: Award,
    title: 'Global Patient Trust',
    description: '1000+ overseas patients hosted from the US, UK, EU, Middle East, and Australia.',
    stat: '1000+',
    statLabel: 'Smiles Delivered',
  },
  {
    icon: Languages,
    title: 'Language Concierge',
    description: 'English, Arabic, French, Russian, and Hindi speakers on staff for seamless care.',
    stat: '5+',
    statLabel: 'Languages',
  },
  {
    icon: Plane,
    title: 'Travel & Stay Desk',
    description: 'Airport pickup, visa letters, hotel partnerships, and city hosts on-call 24/7.',
    stat: '24/7',
    statLabel: 'Support',
  },
]

const credentials = [
  { label: 'ISO 9001 Facility', icon: ShieldCheck },
  { label: 'JCI Standards Ready', icon: Award },
  { label: 'WHO Sterilization', icon: Globe2 },
  { label: 'CDC Approved Protocols', icon: BadgeCheck },
]

export default function WhyOurClinic() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section
      id="why-our-clinic"
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/40 to-white" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.2),_transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-600/70 mb-3">
            Our Promise
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            The Clinic International Patients Trust
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Concierge service, advanced labs, and compassionate experts—everything you need under
            one emerald roof.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl border border-emerald-100 bg-white p-8 shadow-[0_30px_80px_rgba(16,185,129,0.08)]"
              >
                <div className="relative mb-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>
                <div className="flex items-center gap-2 text-emerald-600">
                  <span className="text-3xl font-semibold">{feature.stat}</span>
                  <span className="text-sm uppercase tracking-wide text-emerald-500/80">
                    {feature.statLabel}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {credentials.map((badge, index) => {
            const Icon = badge.icon
            return (
              <div
                key={badge.label}
                className="rounded-2xl border border-emerald-100 bg-white p-6 text-center shadow-[0_20px_60px_rgba(16,185,129,0.08)] hover:border-emerald-300 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-emerald-50 text-emerald-500 mb-3">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-gray-800">
                  {badge.label}
                </p>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

