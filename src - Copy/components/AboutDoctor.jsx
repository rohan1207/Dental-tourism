import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, GraduationCap, Globe, Star, Play, Mail } from 'lucide-react'

const certifications = [
  { name: 'BDS (Bachelor of Dental Surgery)', year: '2005' },
  { name: 'MDS (Master of Dental Surgery)', year: '2008' },
  { name: 'International Implant Training', year: '2010' },
  { name: 'Cosmetic Dentistry Certification', year: '2012' },
  { name: 'Digital Smile Design Specialist', year: '2015' },
]

const achievements = [
  { icon: Award, text: '1000+ Successful Implants', color: 'from-yellow-500 to-orange-500' },
  { icon: Globe, text: '50+ Countries Served', color: 'from-blue-500 to-cyan-500' },
  { icon: Star, text: '4.9/5 Patient Rating', color: 'from-purple-500 to-pink-500' },
  { icon: GraduationCap, text: '15+ Years Experience', color: 'from-green-500 to-emerald-500' },
]

export default function AboutDoctor() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Led by internationally trained dentists with decades of experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Doctor Image & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
                    <span className="text-6xl">👨‍⚕️</span>
                  </div>
                  <h3 className="text-3xl font-bold mb-2">Dr. Rajesh Kumar</h3>
                  <p className="text-xl opacity-90">Chief Dental Surgeon</p>
                </div>
              </div>
              {/* Video Play Button Overlay */}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
                  <Play className="w-10 h-10 text-blue-600 ml-1" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Doctor Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Dr. Rajesh Kumar
              </h3>
              <p className="text-xl text-blue-600 mb-6">Chief Dental Surgeon & Founder</p>
              <p className="text-gray-700 leading-relaxed mb-6">
                With over 15 years of experience in cosmetic and implant dentistry, Dr. Rajesh Kumar
                has transformed thousands of smiles across the globe. Trained in India, USA, and
                Germany, he brings world-class expertise to every patient.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Dr. Kumar specializes in full-mouth rehabilitation, dental implants, and smile
                makeovers. His commitment to excellence and patient care has made Beyond Smiles
                a trusted name in dental tourism.
              </p>
            </div>

            {/* Certifications */}
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span>Education & Certifications</span>
              </h4>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center justify-between bg-white rounded-xl p-4 shadow-md border border-gray-100"
                  >
                    <span className="text-gray-700 font-medium">{cert.name}</span>
                    <span className="text-blue-600 font-semibold">{cert.year}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className={`bg-gradient-to-br ${achievement.color} rounded-xl p-4 text-white`}
                  >
                    <Icon className="w-8 h-8 mb-2" />
                    <p className="text-sm font-semibold">{achievement.text}</p>
                  </motion.div>
                )
              })}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Mail className="w-5 h-5" />
              <span>Book Consultation with Dr. Kumar</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Expert Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Dr. Priya Sharma', role: 'Cosmetic Dentist', exp: '12 years' },
              { name: 'Dr. Amit Patel', role: 'Implant Specialist', exp: '10 years' },
              { name: 'Dr. Sneha Reddy', role: 'Orthodontist', exp: '8 years' },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center border border-gray-100"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center">
                  <span className="text-4xl">👩‍⚕️</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-blue-600 mb-2">{member.role}</p>
                <p className="text-sm text-gray-500">{member.exp} Experience</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

