import { LanguageProvider } from '@/context/LanguageContext';
import { useState } from 'react';
import { CartProvider, useCart } from '@/context/CartContext';
import { Footer } from '@/components/Footer';
import { CloseToMenu } from '@/components/CloseToMenu';
import { CartSidebar } from '@/components/CartSidebar';
import { HeroSection } from '@/sections/HeroSection';
import { SFXPage } from '@/sections/SFXPage';
import { ColorPage } from '@/sections/ColorPage';
import { CheckoutPage } from '@/sections/CheckoutPage';
import { TermsPage } from '@/sections/TermsPage';
import { ContactPage } from '@/sections/ContactPage';
import { HomeIndex } from '@/sections/HomeIndex';

// Prueba de la home nueva: lionnnlabs.com/?v2
const HOME_V2 = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('v2');
import './App.css';

type Page = 'home' | 'sfx' | 'color' | 'checkout' | 'terms' | 'contact';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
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

      {/* X para volver al menú en todas las secciones */}
      {currentPage !== 'home' && <CloseToMenu onClose={() => handleNavigate('home')} />}

      {/* Footer - Only show on non-checkout pages */}
      {currentPage !== 'checkout' && currentPage !== 'contact' && !(HOME_V2 && currentPage === 'home') && <Footer fixed={currentPage === 'home'} onNavigate={handleNavigate} />}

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
