import { LanguageProvider } from '@/context/LanguageContext';
import { useEffect, useState } from 'react';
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

// Cada sección tiene su propio enlace: lionnnlabs.com/chromatic, /reel, /contact...
const PATHS: Record<Page, string> = {
  home: '/', color: '/chromatic', sfx: '/sound-fx', reel: '/reel',
  contact: '/contact', terms: '/terms', checkout: '/checkout',
};
const pageFromPath = (path: string): Page => {
  const clean = path.replace(/\/+$/, '').toLowerCase() || '/';
  const hit = (Object.keys(PATHS) as Page[]).find((k) => PATHS[k] === clean);
  if (hit) return hit;
  if (clean === '/powergrade') return 'color';
  if (clean === '/contacto') return 'contact';
  return 'home';
};
// Compatibilidad con enlaces viejos tipo /?go=reel
const GO = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('go') : null;
const START: Page = typeof window === 'undefined' ? 'home'
  : GO && GO in PATHS ? (GO as Page) : pageFromPath(window.location.pathname);

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>(START);
  const { setIsCartOpen } = useCart();

  // Botón atrás/adelante del navegador
  useEffect(() => {
    // idx = cuántas páginas de la web hay antes en el historial (para el botón VOLVER)
    window.history.replaceState({ page: START, idx: 0 }, '', GO ? PATHS[START] : window.location.href);
    const onPop = () => { setCurrentPage(pageFromPath(window.location.pathname)); window.scrollTo({ top: 0 }); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleNavigate = (target: string) => {
    // Acepta 'pagina' o 'pagina#seccion' (ej. 'terms#refunds')
    const [page, anchor] = target.split('#');
    setCurrentPage(page as Page);
    const url = (PATHS[page as Page] ?? '/') + window.location.search.replace(/[?&]go=[^&]*/, '').replace(/^&/, '?') + (anchor ? `#${anchor}` : '');
    if (url !== window.location.pathname + window.location.search + window.location.hash) window.history.pushState({ page, idx: (window.history.state?.idx ?? 0) + 1 }, '', url);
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
      {currentPage !== 'checkout' && currentPage !== 'contact' && currentPage !== 'reel' && currentPage !== 'terms' && !(HOME_V2 && currentPage === 'home') && <Footer fixed={currentPage === 'home'} onNavigate={handleNavigate} />}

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
