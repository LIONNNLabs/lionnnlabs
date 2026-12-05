import { Fragment } from 'react';
import { useLang } from '@/context/LanguageContext';

/*
 * Menú corto que se repite en todas las secciones para saltar rápido
 * entre ellas: POWERGRADE • SOUND FX (pronto) • REEL • CONTACTO.
 * `dark` = texto oscuro para páginas de fondo claro.
 */
type Id = 'color' | 'sfx' | 'reel' | 'contact';

const ITEMS: { id: Id; en: string; es: string; soon?: boolean }[] = [
  { id: 'color', en: 'Powergrade', es: 'Powergrade' },
  { id: 'sfx', en: 'SFX · Soon', es: 'SFX · Pronto', soon: true },
  { id: 'reel', en: 'Reel', es: 'Reel' },
  { id: 'contact', en: 'Contact', es: 'Contacto' },
];

export function SiteMenu({
  current, onNavigate, dark = false, className = '',
}: { current?: string; onNavigate?: (page: string) => void; dark?: boolean; className?: string }) {
  const { tr } = useLang();
  const on = dark ? 'text-neutral-950' : 'text-white';
  const off = dark ? 'text-neutral-950/60 hover:text-neutral-950' : 'text-white/70 hover:text-white';
  const soon = dark ? 'text-neutral-950/30' : 'text-white/30';
  const dot = dark ? 'text-neutral-950/35' : 'text-white/40';
  return (
    <nav
      aria-label={tr('Sections', 'Secciones')}
      className={`flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 lg:gap-x-10 gap-y-1 text-[10px] sm:text-xs lg:text-sm font-light uppercase tracking-[0.16em] sm:tracking-[0.22em] whitespace-nowrap ${className}`}
    >
      {ITEMS.map((it, i) => (
        <Fragment key={it.id}>
          {i > 0 && <span className={`select-none ${dot}`} aria-hidden="true">•</span>}
          {it.soon ? (
            <span className={`select-none cursor-not-allowed ${soon}`}>{tr(it.en, it.es)}</span>
          ) : (
            <button
              onClick={() => onNavigate?.(it.id)}
              aria-current={current === it.id ? 'page' : undefined}
              className={`relative min-w-0 min-h-0 uppercase transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:right-[0.2em] after:-bottom-1 after:h-px after:bg-current after:origin-left after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100 after:transition-transform after:duration-300 ${current === it.id ? `${on} font-normal` : off}`}
            >
              {tr(it.en, it.es)}
            </button>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
