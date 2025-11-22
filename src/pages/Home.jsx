import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ToothJourney from '../components/ToothJourney';
import WhyIndia from '../components/WhyIndia';
import WhyOurClinic from '../components/WhyOurClinic';
import UserJourney from '../components/UserJourney';
import Treatments from '../components/Treatments';
import BeforeAfterGallery from '../components/BeforeAfterGallery';
import PatientGuide from '../components/PatientGuide';
import Packages from '../components/Packages';
import AboutDoctor from '../components/AboutDoctor';
import ClinicTour from '../components/ClinicTour';
import Footer from '../components/Footer';
import Reviews from '../components/Reviews';
import Blog from '../components/Blog';
import Contact from '../components/Contact';


export default function Home() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      <Navbar />
      <Hero />
      {/* Tooth journey shown below the hero as a separate, prominent section */}
      <div className="px-6 md:px-12 lg:px-24 py-12">
        <ToothJourney />
      </div>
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
    </div>
  );
}


