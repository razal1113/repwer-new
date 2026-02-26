import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { CostSection } from './components/CostSection';
import { BarAssociationSection } from './components/BarAssociationSection';
import { TeamSection } from './components/TeamSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* HERO - Sticky Base */}
        <div className="brand-sticky" style={{ zIndex: 1 }}>
          <Hero />
        </div>

        {/* ABOUT - Overlays Hero */}
        <div className="content-over" style={{ zIndex: 2 }}>
          <AboutSection />
        </div>

        {/* SERVICES - Sticky Base */}
        <div className="brand-sticky" style={{ zIndex: 3 }}>
          <ServicesSection />
        </div>

        {/* COST - Overlays Services */}
        <div className="content-over" style={{ zIndex: 4 }}>
          <CostSection />
        </div>

        {/* BAR ASSOCIATION - Sticky Base */}
        <div className="brand-sticky flex items-center justify-center" style={{ zIndex: 5, height: '50vh' }}>
          <BarAssociationSection />
        </div>

        {/* TEAM - Overlays Bar Association */}
        <div className="content-over" style={{ zIndex: 6 }}>
          <TeamSection />
        </div>

        {/* CONTACT - Final Sticky */}
        <div className="brand-sticky" style={{ zIndex: 7 }}>
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
