import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutDoctorSection } from './components/sections/AboutDoctorSection';
import { ConsultationSection } from './components/sections/ConsultationSection';
import { ClinicDetailsSection } from './components/sections/ClinicDetailsSection';
import { FaqSection } from './components/sections/FaqSection';
import { LocationSection } from './components/sections/LocationSection';
import { Footer } from './components/sections/Footer';
import { FloatingActions } from './components/ui/FloatingActions';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-off-white text-slate font-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-DEFAULT focus:bg-deep-blue focus:text-white focus:font-label focus:text-label-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutDoctorSection />
        <ConsultationSection />
        <ClinicDetailsSection />
        <FaqSection />
        <LocationSection />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
