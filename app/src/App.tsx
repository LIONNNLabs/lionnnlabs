import { LanguageProvider } from '@/context/LanguageContext';
import { useState } from 'react';
import { CartProvider, useCart } from '@/context/CartContext';
import { Footer } from '@/components/Footer';
import { CartSidebar } from '@/components/CartSidebar';
import { HeroSection } from '@/sections/HeroSection';
import { SFXPage } from '@/sections/SFXPage';
import { ColorPage } from '@/sections/ColorPage';
import { CheckoutPage } from '@/sections/CheckoutPage';
import { TermsPage } from '@/sections/TermsPage';
import { ContactPage } from '@/sections/ContactPage';
import { HomeIndex } from '@/sections/HomeIndex';
import { ReelPage } from '@/sections/ReelPage';

// Home oficial = índice tipográfico (HomeIndex). La anterior (tambor) sigue en lionnnlabs.com/?v1
const HOME_V2 = !(typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('v1'));
import './App.css';

type Page = 'home' | 'sfx' | 'color' | 'checkout' | 'terms' | 'contact' | 'reel';

// Enlace directo a una sección: lionnnlabs.com/?go=reel
const GO = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('go') : null;
const START: Page = GO === 'reel' || GO === 'contact' || GO === 'terms' || GO === 'color' ? GO : 'home';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>(START);
  const { setIsCartOpen } = useCart();

  const handleNavigate = (target: string) => {
    // Acepta 'pagina' o 'pagina#seccion' (ej. 'terms#refunds')
    const [page, anchor] = target.split('#');
    setCurrentPage(page as Page);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 16, behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return HOME_V2 ? <HomeIndex onNavigate={handleNavigate} /> : <HeroSection onNavigate={handleNavigate} />;
      case 'sfx':
        return <SFXPage onNavigate={handleNavigate} />;
      case 'color':
        return <ColorPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'terms':
        return <TermsPage onNavigate={handleNavigate} />;
      case 'reel':
        return <ReelPage onNavigate={handleNavigate} />;
      default:
        return <HeroSection onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Main Content - Each page has its own navigation */}
      <main className={currentPage === 'home' ? '' : 'pt-0'}>
        {renderPage()}
      </main>

      {/* Footer - Only show on non-checkout pages */}
      {currentPage !== 'checkout' && currentPage !== 'contact' && currentPage !== 'reel' && !(HOME_V2 && currentPage === 'home') && <Footer fixed={currentPage === 'home'} onNavigate={handleNavigate} />}

      {/* Cart Sidebar */}
      <CartSidebar onCheckout={() => { setIsCartOpen(false); handleNavigate('checkout'); }} />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
