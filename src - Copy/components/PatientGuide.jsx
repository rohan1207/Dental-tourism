import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  FileText, Send, Calendar, Plane, Hotel, Stethoscope, 
  Camera, Phone, MapPin, Clock, CheckCircle, ArrowRight 
} from 'lucide-react'

const steps = [
  {
    step: 1,
    icon: FileText,
    title: 'Send Your X-Rays',
    description: 'Upload your dental X-rays and medical history through our secure portal or WhatsApp',
    details: 'We accept digital X-rays, CT scans, and photos. Our team reviews within 24 hours.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    step: 2,
    icon: Send,
    title: 'Get Treatment Plan',
    description: 'Receive a detailed treatment plan with timeline, costs, and procedure breakdown',
    details: 'Includes cost comparison, treatment schedule, recovery time, and what to expect.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    step: 3,
    icon: Calendar,
    title: 'Book Your Dates',
    description: 'Choose your preferred dates. We\'ll coordinate with your travel schedule',
    details: 'Flexible scheduling. We recommend 5-7 days for most treatments including recovery.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    step: 4,
    icon: Plane,
    title: 'Visa Assistance',
    description: 'Get help with medical visa application and required documents',
    details: 'We provide invitation letters, medical certificates, and guidance for visa process.',
    color: 'from-orange-500 to-red-500',
  },
  {
    step: 5,
    icon: Plane,
    title: 'Airport Pickup',
    description: 'Our representative greets you at the airport with a welcome sign',
    details: 'Complimentary airport transfer. Direct to hotel or clinic as per your preference.',
    color: 'from-teal-500 to-blue-500',
  },
  {
    step: 6,
    icon: Hotel,
    title: 'Hotel & Stay',
    description: 'We arrange comfortable accommodation near the clinic',
    details: 'Options from budget to luxury. All hotels are 5-10 minutes from our clinic.',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    step: 7,
    icon: Stethoscope,
    title: 'Treatment Begins',
    description: 'Comprehensive consultation followed by your dental procedure',
    details: 'Full examination, treatment execution, and immediate post-op care instructions.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    step: 8,
    icon: Camera,
    title: 'Tourist Spots',
    description: 'Explore nearby attractions during recovery or after treatment',
    details: 'Visit Taj Mahal, Red Fort, local markets, and cultural sites. We provide recommendations.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    step: 9,
    icon: Phone,
    title: 'Post-Op Teleconsultations',
    description: 'Regular follow-ups via video call after you return home',
    details: 'Monthly check-ins, progress monitoring, and 24/7 support for any concerns.',
    color: 'from-cyan-500 to-blue-500',
  },
]

const travelTips = [
  { icon: MapPin, text: 'Best time to visit: October to March (pleasant weather)' },
  { icon: Clock, text: 'Recommended stay: 5-7 days for most treatments' },
  { icon: CheckCircle, text: 'Pack comfortable clothing and any current medications' },
  { icon: CheckCircle, text: 'Travel insurance recommended for medical coverage' },
  { icon: CheckCircle, text: 'Indian currency (INR) available at airport or exchange centers' },
  { icon: CheckCircle, text: 'English widely spoken, multi-language support available' },
]

export default function PatientGuide() {
  const [selectedStep, setSelectedStep] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="patient-guide"
      className="py-24 bg-gradient-to-b from-white to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            International Patient Guide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your complete step-by-step guide to dental tourism in India
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => setSelectedStep(step)}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {step.step}
                  </div>
                </div>

                {/* Icon */}
                <div className={`mt-4 mb-4 w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {step.description}
                </p>

                <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:text-blue-700">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Hover Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
              </motion.div>
            )
          })}
        </div>

        {/* Travel Tips */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-br from-blue-600 to-teal-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">Travel Tips & Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {travelTips.map((tip, index) => {
              const Icon = tip.icon
              return (
                <div key={index} className="flex items-start space-x-3">
                  <Icon className="w-6 h-6 text-blue-200 flex-shrink-0 mt-1" />
                  <p className="text-blue-100">{tip.text}</p>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Detail Modal */}
        {selectedStep && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedStep(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${selectedStep.color} flex items-center justify-center`}>
                    {(() => {
                      const Icon = selectedStep.icon
                      return <Icon className="w-8 h-8 text-white" />
                    })()}
                  </div>
                  <div>
                    <div className={`inline-block px-3 py-1 bg-gradient-to-br ${selectedStep.color} text-white rounded-full text-sm font-semibold mb-2`}>
                      Step {selectedStep.step}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedStep.title}</h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStep(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-gray-700 text-lg mb-6">{selectedStep.description}</p>
              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-2">Details:</h4>
                <p className="text-gray-600">{selectedStep.details}</p>
              </div>
              <a
                href="#contact"
                className="mt-6 block w-full text-center px-6 py-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Get Started
              </a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

