import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PackagesSection } from './components/PackagesSection';
import { AboutProcessSection } from './components/AboutProcessSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SERVICE_DROPDOWN_OPTIONS } from './data/klipsolData';

export function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_DROPDOWN_OPTIONS[0]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B2249] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <PackagesSection onSelectPackage={(service) => setSelectedService(service)} />
        <AboutProcessSection />
        <PortfolioSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
