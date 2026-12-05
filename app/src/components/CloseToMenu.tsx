import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

/* Botón X fijo para cerrar la sección y volver al menú (también con Esc). */
export function CloseToMenu({ onClose }: { onClose: () => void }) {
  const { tr } = useLang();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[role="dialog"]')) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <button
      onClick={onClose}
      aria-label={tr('Close and go back to the menu', 'Cerrar y volver al menú')}
      className="group fixed z-[60] right-4 bottom-4 md:right-8 md:bottom-8 min-w-0 min-h-0 flex items-center gap-3"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <span className="hidden md:block font-raleway text-[11px] font-semibold tracking-[0.2em] uppercase bg-[#111] text-white px-3 py-2 rounded-full opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">
        {tr('Menu', 'Menú')}
      </span>
      <span className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#111] text-white flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,.25)] ring-1 ring-white/20 group-hover:scale-105 transition-transform">
        <X className="w-6 h-6 md:w-7 md:h-7" strokeWidth={3} />
      </span>
    </button>
  );
}
