import { useState, useCallback } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { MobileNavigation } from './components/MobileNavigation';
import { HeroSection } from './components/HeroSection';
import { BrandIntroduction } from './components/BrandIntroduction';
import { FeaturedCollection } from './components/FeaturedCollection';
import { ProductCollection } from './components/ProductCollection';
import { BrandStory } from './components/BrandStory';
import { FragranceDiscovery } from './components/FragranceDiscovery';
import { Footer } from './components/Footer';
import { ProductDetails } from './components/ProductDetails';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';

function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 bg-[#25282D] text-[#F0EDE7] border border-[#D9CCB8]/35 px-5 py-3 text-xs tracking-[0.1em] uppercase shadow-xl pointer-events-none"
    >
      {toastMessage}
    </div>
  );
}

function RoyalashExperience() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleHeroProgress = useCallback((pastHero: boolean) => {
    setIsPastHero(pastHero);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0EDE7] text-[#252525]">
      <Navbar
        isPastHero={isPastHero}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <main className="flex-1">
        <HeroSection onHeroProgress={handleHeroProgress} />
        <BrandIntroduction />
        <FeaturedCollection />
        <ProductCollection />
        <BrandStory />
        <FragranceDiscovery />
      </main>

      <Footer />

      <ProductDetails />
      <ShoppingBagDrawer />
      <WishlistDrawer />
      <SearchModal />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <RoyalashExperience />
    </StoreProvider>
  );
}
