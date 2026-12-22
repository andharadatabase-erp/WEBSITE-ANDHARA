import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ClientsSection from '@/components/ClientsSection';
import FacilitySection from '@/components/FacilitySection';
import ProductCatalog from '@/components/ProductCatalog';
import FabricGuide from '@/components/FabricGuide';
import PriceEstimator from '@/components/PriceEstimator';
import WorkflowSection from '@/components/WorkflowSection';
import PortfolioSection from '@/components/PortfolioSection';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FCFCFE] text-[#0B1220] isolate">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-[#0B1220] focus:px-5 focus:py-3 focus:rounded-full focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Lewati ke Konten Utama
      </a>

      {/* Fixed Floating Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main" className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Client & Corporate Partners Showcase */}
        <ClientsSection />

        {/* 3. In-House Manufacturing Facilities */}
        <FacilitySection />

        {/* 4. Product Catalog */}
        <ProductCatalog />

        {/* 5. Fabric Material Guide */}
        <FabricGuide />

        {/* 6. Cost Simulator Estimator */}
        <PriceEstimator />

        {/* 7. Production & Delivery Workflow */}
        <WorkflowSection />

        {/* 8. Real Portfolio & Testimonials */}
        <PortfolioSection />

        {/* 9. Workshop Location, FAQ & Closing CTA */}
        <LocationSection />
      </main>

      {/* Editorial Footer with Sky Wordmark */}
      <Footer />

      {/* Floating WhatsApp Action Widget */}
      <FloatingWhatsApp />
    </div>
  );
}
