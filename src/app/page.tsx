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
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Client & Corporate Partners Showcase */}
        <ClientsSection />

        {/* 3. In-House Manufacturing Facilities */}
        <FacilitySection />

        {/* 3. Product Catalog */}
        <ProductCatalog />

        {/* 4. Fabric Material Guide */}
        <FabricGuide />

        {/* 5. Cost Simulator Estimator */}
        <PriceEstimator />

        {/* 6. Production & Delivery Workflow */}
        <WorkflowSection />

        {/* 7. Real Portfolio & Testimonials */}
        <PortfolioSection />

        {/* 8. Workshop Location & FAQ */}
        <LocationSection />
      </main>

      {/* Corporate Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
