import { Instagram, Mail } from 'lucide-react';

interface FooterProps {
  fixed?: boolean;
  onNavigate?: (page: string) => void;
}

export function Footer({ fixed = false, onNavigate }: FooterProps) {
  if (!fixed) {
    const linkClass = 'block text-left text-white/85 hover:text-white transition-colors';
    return (
      <footer className="bg-black text-white font-raleway px-6 md:px-11 pt-14 md:pt-16 pb-24 md:pb-40">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-sm md:text-[0.95rem]">
          <div>
            <p className="font-medium uppercase mb-6">Shop</p>
            <div className="space-y-3">
              <button onClick={() => onNavigate?.('color')} className={linkClass}>Signature Luts</button>
              <button onClick={() => onNavigate?.('home')} className={linkClass}>Other Products</button>
            </div>
          </div>
          <div>
            <p className="font-medium uppercase mb-6">Legal</p>
            <div className="space-y-3">
              <button className={linkClass}>Terms &amp; Conditions</button>
              <button className={linkClass}>Refund Policy</button>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={`${fixed ? 'fixed bottom-2 left-0 right-0 z-40 pointer-events-none' : 'relative bg-black border-t border-white/10'} px-5 md:px-6 py-6`}>
      <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-1 sm:gap-3">
        {/* Left - Copyright */}
        <div className="pointer-events-auto">
          <div className="flex items-center gap-2 text-white text-[11px] sm:text-xs font-medium whitespace-nowrap">
            <span>© LionnnLabs 2026</span>
            <span className="text-white/60">•</span>
            <button className="hover:underline">TERMS AND CONDITIONS</button>
          </div>
        </div>

        {/* Right - Social */}
        <div className="pointer-events-auto">
          <div className="flex items-center gap-2 text-white text-[11px] sm:text-xs font-medium whitespace-nowrap">
<a
  href="https://www.instagram.com/_lionnn_____/"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
>
  <Instagram className="w-3 h-3" />
  <span>INSTAGRAM</span>
</a>
            <span className="text-white/60">•</span>
            <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="w-3 h-3" />
              <span>MAIL</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
