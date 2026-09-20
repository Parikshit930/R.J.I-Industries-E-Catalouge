import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import CapabilitiesSection from './sections/CapabilitiesSection';
import ProcessSection from './sections/ProcessSection';
import FacilitySection from './sections/FacilitySection';
import TechnologySection from './sections/TechnologySection';
import IndustriesSection from './sections/IndustriesSection';
import ClientsSection from './sections/ClientsSection';
import QualitySection from './sections/QualitySection';
import CatalogueSection from './sections/CatalogueSection';
import GallerySection from './sections/GallerySection';
import QuoteSection from './sections/QuoteSection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ProductDetailModal from './components/ProductDetailModal';
import LightboxModal from './components/LightboxModal';
import CatalogueEntryLoader from './components/CatalogueEntryLoader';

export default function App() {
  const [showEntryLoader, setShowEntryLoader] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lightboxData, setLightboxData] = useState({ item: null, items: [] });

  const handleOpenQuote = () => {
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      const navOffset = 70;
      const elementPosition = quoteEl.getBoundingClientRect().top;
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
    <div className="bg-void text-text-primary min-h-screen selection:bg-brand-red selection:text-white flex flex-col font-sans">
      
      {/* Premium Industrial Catalogue Entry Loading Animation */}
      {showEntryLoader && (
        <CatalogueEntryLoader onComplete={() => setShowEntryLoader(false)} />
      )}

      {/* Sticky Header Navigation */}
      <Navbar 
        onOpenQuote={handleOpenQuote} 
        onCalibrate={() => setShowEntryLoader(true)} 
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero / Landing Section */}
        <HeroSection onOpenQuote={handleOpenQuote} />

        {/* 2. About Section */}
        <AboutSection />

        {/* 3. Capabilities Section */}
        <CapabilitiesSection onSelectCapability={(cap) => setSelectedProduct(cap)} />

        {/* 4. Engineering Process (Concept to Production) */}
        <ProcessSection onOpenQuote={handleOpenQuote} />

        {/* 5. Manufacturing Facility */}
        <FacilitySection />

        {/* 7. Technology & Engineering */}
        <TechnologySection />

        {/* 8. Industries & Applications */}
        <IndustriesSection onOpenQuote={handleOpenQuote} />

        {/* 9. Clients */}
        <ClientsSection />

        {/* 10. Quality & Credentials (MSME) */}
        <QualitySection />

        {/* 11. Digital E-Catalogue */}
        <CatalogueSection 
          onSelectItem={(item) => setSelectedProduct(item)}
          onOpenQuote={handleOpenQuote}
        />

        {/* 12. Company Gallery */}
        <GallerySection onOpenLightbox={handleOpenLightbox} />

        {/* 13. Request a Quote / Enquiry Form */}
        <QuoteSection />

        {/* 14. Contact Section */}
        <ContactSection />
      </main>

      {/* 15. Luxury Dark Industrial Footer */}
      <Footer />

      {/* Floating Action Elements */}
      <FloatingWhatsApp />

      {/* Product / Service Details Modal */}
      {selectedProduct && (
        <ProductDetailModal
          item={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenQuote={handleOpenQuote}
        />
      )}

      {/* Gallery Lightbox Modal */}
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
