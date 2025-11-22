import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import WhyIndia from '../components/WhyIndia'
import WhyOurClinic from '../components/WhyOurClinic'
import Treatments from '../components/Treatments'
import BeforeAfterGallery from '../components/BeforeAfterGallery'
import PatientGuide from '../components/PatientGuide'
import Packages from '../components/Packages'
import AboutDoctor from '../components/AboutDoctor'
import ClinicTour from '../components/ClinicTour'
import Reviews from '../components/Reviews'
import Blog from '../components/Blog'
import UserJourney from '../components/UserJourney'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppWidget from '../components/WhatsAppWidget'
import LanguageSelector from '../components/LanguageSelector'

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <LanguageSelector />
      <Navbar />
      <Hero />
      <WhyIndia />
      <WhyOurClinic />
      <UserJourney />
      <Treatments />
      <BeforeAfterGallery />
      <PatientGuide />
      <Packages />
      <AboutDoctor />
      <ClinicTour />
      <Reviews />
      <Blog />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </div>
  )
}

