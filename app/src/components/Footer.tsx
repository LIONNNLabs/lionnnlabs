import { Instagram, Mail } from 'lucide-react';

export function Footer({ fixed = false }: { fixed?: boolean }) {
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
