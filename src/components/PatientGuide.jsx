import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  FileText, Send, Calendar, Plane, Hotel, Stethoscope, 
  Camera, Phone, MapPin, Clock, CheckCircle, ArrowRight, ChevronRight, MessageCircle
} from 'lucide-react'

const steps = [
  {
    step: 1,
    icon: FileText,
    title: 'Send Your X-Rays',
    description: 'Upload your dental X-rays and medical history through our secure portal or WhatsApp',
    details: 'We accept digital X-rays, CT scans, and photos. Our team reviews within 24 hours.',
    color: 'from-blue-400 to-emerald-400',
  },
  {
    step: 2,
    icon: Send,
    title: 'Get Treatment Plan',
    description: 'Receive a detailed treatment plan with timeline, costs, and procedure breakdown',
    details: 'Includes cost comparison, treatment schedule, recovery time, and what to expect.',
    color: 'from-purple-400 to-emerald-400',
  },
  {
    step: 3,
    icon: Calendar,
    title: 'Book Your Dates',
    description: 'Choose your preferred dates. We\'ll coordinate with your travel schedule',
    details: 'Flexible scheduling. We recommend 5-7 days for most treatments including recovery.',
    color: 'from-emerald-400 to-teal-400',
  },
  {
    step: 4,
    icon: Plane,
    title: 'Visa Assistance',
    description: 'Get help with medical visa application and required documents',
    details: 'We provide invitation letters, medical certificates, and guidance for visa process.',
    color: 'from-amber-400 to-emerald-400',
  },
  {
    step: 5,
    icon: Plane,
    title: 'Airport Pickup',
    description: 'Our representative greets you at the airport with a welcome sign',
    details: 'Complimentary airport transfer. Direct to hotel or clinic as per your preference.',
    color: 'from-teal-400 to-emerald-400',
  },
  {
    step: 6,
    icon: Hotel,
    title: 'Hotel & Stay',
    description: 'We arrange comfortable accommodation near the clinic',
    details: 'Options from budget to luxury. All hotels are 5-10 minutes from our clinic.',
    color: 'from-indigo-400 to-emerald-400',
  },
  {
    step: 7,
    icon: Stethoscope,
    title: 'Treatment Begins',
    description: 'Comprehensive consultation followed by your dental procedure',
    details: 'Full examination, treatment execution, and immediate post-op care instructions.',
    color: 'from-emerald-400 to-teal-400',
  },
  {
    step: 8,
    icon: Camera,
    title: 'Tourist Spots',
    description: 'Explore nearby attractions during recovery or after treatment',
    details: 'Visit Taj Mahal, Red Fort, local markets, and cultural sites. We provide recommendations.',
    color: 'from-amber-400 to-emerald-400',
  },
  {
    step: 9,
    icon: Phone,
    title: 'Post-Op Care',
    description: 'Regular follow-ups via video call after you return home',
    details: 'Monthly check-ins, progress monitoring, and 24/7 support for any concerns.',
    color: 'from-blue-400 to-emerald-400',
  },
]

const travelTips = [
  { 
    icon: MapPin, 
    text: 'Best time to visit: October to March (pleasant weather)',
    color: 'bg-emerald-100 text-emerald-700'
  },
  { 
    icon: Clock, 
    text: 'Recommended stay: 5-7 days for most treatments',
    color: 'bg-blue-100 text-blue-700'
  },
  { 
    icon: CheckCircle, 
    text: 'Pack comfortable clothing and any current medications',
    color: 'bg-amber-100 text-amber-700'
  },
  { 
    icon: CheckCircle, 
    text: 'Travel insurance recommended for medical coverage',
    color: 'bg-teal-100 text-teal-700'
  },
  { 
    icon: CheckCircle, 
    text: 'Indian currency (INR) available at airport or exchange centers',
    color: 'bg-indigo-100 text-indigo-700'
  },
  { 
    icon: CheckCircle, 
    text: 'English widely spoken, multi-language support available',
    color: 'bg-purple-100 text-purple-700'
  },
]

export default function PatientGuide() {
  const [selectedStep, setSelectedStep] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="patient-guide"
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/40 to-white" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.1),_transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600/70 mb-3">
            Your Journey With Us
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            International Patient Guide
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A seamless journey from first contact to your beautiful new smile and beyond.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedStep(step)}
                className="group relative bg-white rounded-xl p-6 shadow-[0_10px_50px_rgba(16,185,129,0.1)] hover:shadow-[0_15px_60px_rgba(16,185,129,0.15)] border border-emerald-50 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Step Number */}
                <div className="absolute top-4 right-4 text-3xl font-bold text-gray-100 z-0">
                  0{step.step}
                </div>

                {/* Icon */}
                <div className={`relative z-10 mb-6 w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-md`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="relative z-10 text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="relative z-10 text-gray-600 text-sm mb-6 leading-relaxed">
                  {step.description}
                </p>

                <div className="relative z-10 flex items-center text-emerald-600 font-medium text-sm group-hover:text-emerald-700 transition-colors">
                  <span>Learn more</span>
                  <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white to-emerald-50 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300 -z-0" />
              </motion.div>
            )
          })}
        </div>

        {/* Travel Tips */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 md:p-10 border border-emerald-100 shadow-[0_10px_50px_rgba(16,185,129,0.08)]"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
              Travel Tips & Concierge Notes
            </h3>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Everything you need to know for a smooth dental tourism experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {travelTips.map((tip, index) => {
              const Icon = tip.icon
              return (
                <div 
                  key={index} 
                  className={`flex items-start p-4 rounded-xl ${tip.color} bg-opacity-40 hover:bg-opacity-60 transition-all duration-300`}
                >
                  <div className={`p-2 rounded-lg ${tip.color.replace('text-', 'bg-').replace('-700', '-100')} ${tip.color} mr-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium flex-1">{tip.text}</p>
                </div>
              )
            })}
          </div>
          
          <div className="mt-10 text-center">
            <button className="inline-flex items-center justify-center px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg">
              <MessageCircle className="w-5 h-5 mr-2" />
              Chat with our Concierge
            </button>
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
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedStep.color} flex items-center justify-center mr-4 shadow-md`}>
                    <selectedStep.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {selectedStep.title}
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedStep(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
              
              <p className="text-gray-600 mb-8 leading-relaxed">
                {selectedStep.details}
              </p>
              
              <div className="bg-emerald-50 rounded-xl p-6 mb-8">
                <h4 className="text-emerald-700 font-medium mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-emerald-500" />
                  What to expect:
                </h4>
                <ul className="space-y-3">
                  {selectedStep.details.split('. ').filter(Boolean).map((item, i) => (
                    <li key={i} className="flex items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{item.replace(/\.$/, '')}.</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-end gap-3">
                <button 
                  onClick={() => setSelectedStep(null)}
                  className="px-5 py-2.5 border border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Close
                </button>
                <button 
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors flex items-center justify-center"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Ask a Question
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

