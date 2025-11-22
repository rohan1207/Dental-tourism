import { Link } from 'react-router-dom'
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Globe,
} from 'lucide-react'

const footerLinks = {
  treatments: [
    'Dental Implants',
    'Smile Makeover',
    'Hollywood Smile',
    'Cosmetic Dentistry',
    'Invisible Braces',
    'Full Mouth Rehab',
  ],
  company: [
    'About Us',
    'Our Team',
    'Clinic Infrastructure',
    'Before & After',
    'Blog',
  ],
  support: [
    'Patient Guide',
    'Travel Assistance',
    'Testimonials',
    'FAQ',
    'Contact',
  ],
  legal: [
    'Privacy Policy',
    'Terms & Conditions',
    'Refund Policy',
    'Medical Disclaimer',
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-20">

      {/* CTA Bar */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-500 py-10 rounded-3xl max-w-7xl mx-auto px-6 text-center mb-16">
        <h3 className="text-3xl font-bold mb-2">Ready to Transform Your Smile?</h3>
        <p className="text-emerald-100 mb-6">
          Get a free online consultation from our expert dentists within 24 hours.
        </p>
        <Link
          to="/contact"
          className="inline-block px-10 py-4 bg-white text-gray-900 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Book Free Consultation
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">BS</span>
              </div>
              <span className="text-2xl font-bold">Beyond Smiles</span>
            </div>

            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              India’s most trusted destination for premium dental care & smile makeovers.
              International standards, world-class technology, and unmatched affordability.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Youtube, href: '#' },
              ].map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-white/10 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="text-lg font-bold mb-4">Treatments</h3>
            <ul className="space-y-2">
              {footerLinks.treatments.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support + Legal */}
          <div>
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2 mb-6">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

            {/* Phone */}
            <div className="flex items-center space-x-3">
              <Phone className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-sm text-gray-400">Call / WhatsApp</p>
                <p className="font-semibold">+91 8600073706</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-3">
              <Mail className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-semibold">care@beyondsmiles.com</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center space-x-3">
              <MapPin className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-sm text-gray-400">Clinic Address</p>
                <p className="font-semibold">Nigdi Pune, India</p>
              </div>
            </div>
          </div>

          {/* Language / Location */}
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Globe className="w-5 h-5 text-emerald-400" />
            <p className="text-gray-400 text-sm">Serving International Patients from 40+ Countries</p>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 Designed and Developed by  <a href="https://www.linkedin.com/in/rohan-karan/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-emerald-400 transition-colors">TheSocialKollab</a>.
            </p>

            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Medical Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
