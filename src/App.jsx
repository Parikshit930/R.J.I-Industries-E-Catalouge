import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import CapabilitiesSection from './sections/CapabilitiesSection';
import FacilitySection from './sections/FacilitySection';
import CatalogueSection from './sections/CatalogueSection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ProductDetailModal from './components/ProductDetailModal';
import LightboxModal from './components/LightboxModal';
import CatalogueEntryLoader from './components/CatalogueEntryLoader';

export default function App() {
  // Disabled by default for immediate, fast loading; accessible on-demand via top telemetry
  const [showEntryLoader, setShowEntryLoader] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lightboxData, setLightboxData] = useState({ item: null, items: [] });

  const handleOpenQuote = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const navOffset = 70;
      const elementPosition = contactEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleOpenLightbox = (item, items) => {
    setLightboxData({ item, items });
  };

  const handleCloseLightbox = () => {
    setLightboxData({ item: null, items: [] });
  };

  return (
    <div className="bg-void text-text-primary min-h-screen selection:bg-brand-red selection:text-white flex flex-col font-sans transition-colors duration-200">
      
      {/* On-Demand Diagnostic Catalogue Calibration Animation */}
      {showEntryLoader && (
        <CatalogueEntryLoader onComplete={() => setShowEntryLoader(false)} />
      )}

      {/* Sticky Header Navigation */}
      <Navbar 
        onOpenQuote={handleOpenQuote} 
        onCalibrate={() => setShowEntryLoader(true)} 
      />

      {/* Main Streamlined Content Sections (No Duplicate Data, Fast Skimmability) */}
      <main className="flex-grow">
        {/* 1. Hero / Landing Section */}
        <HeroSection onOpenQuote={handleOpenQuote} />

        {/* 2. About, Credentials, MSME Udyam & Trusted Partners */}
        <AboutSection />

        {/* 3. Capabilities & 6-Phase Engineering Pipeline (Concept to Production) */}
        <CapabilitiesSection 
          onSelectCapability={(cap) => setSelectedProduct(cap)} 
          onOpenQuote={handleOpenQuote} 
        />

        {/* 4. Plant Machinery & CAD/CAM Facility */}
        <FacilitySection />

        {/* 5. Digital Product & Tooling E-Catalogue */}
        <CatalogueSection 
          onSelectItem={(item) => setSelectedProduct(item)}
          onOpenQuote={handleOpenQuote}
        />

        {/* 6. Contact & Request a Quote (WhatsApp RFQ + Exact Google Maps Location) */}
        <ContactSection />
      </main>

      {/* 7. Clean Industrial Footer */}
      <Footer />

      {/* Floating Action Button */}
      <FloatingWhatsApp />

      {/* Product / Service Details Modal */}
      {selectedProduct && (
        <ProductDetailModal
          item={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenQuote={handleOpenQuote}
        />
      )}

      {/* Image Lightbox Modal */}
      {lightboxData.item && (
        <LightboxModal
          item={lightboxData.item}
          items={lightboxData.items}
          onClose={handleCloseLightbox}
          onSelect={(newItem) => setLightboxData(prev => ({ ...prev, item: newItem }))}
        />
      )}

    </div>
  );
}
