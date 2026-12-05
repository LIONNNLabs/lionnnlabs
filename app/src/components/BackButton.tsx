import { ArrowLeft } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';

/* Botón "← VOLVER" (mayúsculas, negrita) para volver al menú. */
export function BackButton({ onClick, className = '' }: { onClick: () => void; className?: string }) {
  const { tr } = useLang();
  return (
    <button
      onClick={onClick}
      className={`min-w-0 min-h-0 inline-flex items-center gap-2 text-[11px] md:text-[12px] font-bold tracking-[0.2em] uppercase hover:opacity-60 transition-opacity ${className}`}
    >
      <ArrowLeft className="w-4 h-4" strokeWidth={2.75} aria-hidden="true" />{tr('Back', 'Volver')}
    </button>
  );
}
