import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, GraduationCap, Globe, Star, Play, Mail, CheckCircle2 } from 'lucide-react'

const certifications = [
  { name: 'BDS (Bachelor of Dental Surgery)', year: '2005' },
  { name: 'MDS (Master of Dental Surgery)', year: '2008' },
  { name: 'International Implant Training', year: '2010' },
  { name: 'Cosmetic Dentistry Certification', year: '2012' },
  { name: 'Digital Smile Design Specialist', year: '2015' },
]

const achievements = [
  { icon: Award, text: '1000+ Successful Implants', color: 'from-emerald-500 to-teal-500' },
  { icon: Globe, text: '50+ Countries Served', color: 'from-emerald-500 to-teal-500' },
  { icon: Star, text: '4.9/5 Patient Rating', color: 'from-emerald-500 to-teal-500' },
  { icon: GraduationCap, text: '15+ Years Experience', color: 'from-emerald-500 to-teal-500' },
]

export default function AboutDoctor() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/30 via-white to-emerald-50/20" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.08),_transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-600/70 mb-3">
            World-Class Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Led by internationally trained dentists with decades of experience in cosmetic and implant dentistry.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Doctor Image & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <div className="aspect-[4/5] bg-gradient-to-br from-gray-100 to-gray-50">
                <img 
                  src="founder.jpg" 
                  alt="Dr. Tejhas Agarwaal"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Video Play Button Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center cursor-pointer">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl"
                >
                  <Play className="w-8 h-8 text-emerald-600 ml-1" fill="currentColor" />
                </motion.div>
              </div>

              {/* Credentials Badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Dr. Tejhas Agarwaal</h3>
                  <p className="text-emerald-600 font-medium mb-3">Chief Dental Surgeon & Founder</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Award className="w-4 h-4 text-emerald-600" />
                      <span>BDS, MDS</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <GraduationCap className="w-4 h-4 text-emerald-600" />
                      <span>15+ Years</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Doctor Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Internationally Recognized Excellence
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                With over 15 years of experience in cosmetic and implant dentistry, Dr. Tejhas Agarwaal has transformed thousands of smiles across the globe. Trained in India, USA, and Germany, he brings world-class expertise to every patient.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Specializing in full-mouth rehabilitation, dental implants, and smile makeovers, Dr. Tejhas Agarwaal's commitment to excellence has made Beyond Smiles a trusted name in dental tourism.
              </p>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(16, 185, 129, 0.15)' }}
                    className="bg-white rounded-xl p-5 shadow-md border border-emerald-100 hover:border-emerald-200 transition-all"
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-3 shadow-md`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{achievement.text}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Certifications */}
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-emerald-600" />
                </div>
                <span>Education & Certifications</span>
              </h4>
              <div className="space-y-2">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.08 }}
                    className="flex items-center justify-between bg-gray-50 rounded-lg p-3 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm font-medium">{cert.name}</span>
                    </div>
                    <span className="text-emerald-600 font-semibold text-sm">{cert.year}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.a
              href="#contact"
              whileHover={{ y: -2, boxShadow: '0 10px 30px rgba(16, 185, 129, 0.2)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Mail className="w-5 h-5" />
              <span>Book Consultation with Dr. Tejhas Agarwaal</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">Our Expert Team</h3>
            <p className="text-gray-600">Dedicated specialists committed to your perfect smile</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Dr. Priya Sharma', role: 'Cosmetic Dentist', exp: '12 years', emoji: '👩‍⚕️' },
              { name: 'Dr. Amit Patel', role: 'Implant Specialist', exp: '10 years', emoji: '👨‍⚕️' },
              { name: 'Dr. Sneha Reddy', role: 'Orthodontist', exp: '8 years', emoji: '👩‍⚕️' },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 20px 50px rgba(16, 185, 129, 0.12)' }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-emerald-200 text-center transition-all"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md">
                  <span className="text-4xl">{member.emoji}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-emerald-600 font-medium mb-2">{member.role}</p>
                <div className="inline-flex items-center space-x-1 text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                  <Award className="w-3.5 h-3.5" />
                  <span>{member.exp} Experience</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}