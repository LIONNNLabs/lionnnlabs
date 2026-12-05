import { useRef, useState } from 'react';
import { Instagram, Mail } from 'lucide-react';
import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { portalThroughWord } from '@/lib/wordPortal';

/*
 * HOME v2 (prueba): índice tipográfico dentro de un marco negro.
 * Menú en mayúsculas grandes con un detalle en superíndice.
 * Al pasar el mouse, la opción queda negra y las demás se aclaran.
 * Clic: la cámara entra por la palabra (wordPortal) hacia la página.
 */

type Target = 'color' | 'sfx' | 'contact' | 'reel';

const OUTER = '#0B0B0B';
const PANEL = '#D5D3D0';
// Fondo del panel de la home: atardecer (oficial). Pruebas: ?fondo=1 (verde), ?fondo=2 (jirafas), ?fondo=gris (sin foto)
const FONDOS: Record<string, string> = {
  '': '/images/home/fondo-atardecer.webp',
  '1': '/images/home/fondo-verde.webp',
  '2': '/images/home/fondo-jirafas.webp',
  gris: '',
};
const FONDO_Q = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('fondo') ?? '' : '';
const BG_PHOTO = FONDO_Q in FONDOS ? FONDOS[FONDO_Q] : FONDOS[''];
// Encuadre en pantallas angostas (celular): jirafas hacia la derecha para que se vea la grande
const BG_POS = FONDO_Q === '2' ? '83% center' : 'center';
const INK = '#111111';
const MUTED = '#9A9894';

type Item = {
  key: string;
  label: string;
  labelEs?: string;
  page?: Target;
  href?: string;
  soon?: boolean;
  sup: 'price' | 'soon' | 'play' | 'at';
  color: string; // color al pasar el mouse (con grano)
};

const ITEMS: Item[] = [
  { key: 'color', label: 'POWERGRADE', page: 'color', sup: 'price', color: '#F6C74D' },
  { key: 'sfx', label: 'SOUND FX', page: 'sfx', soon: true, sup: 'soon', color: '#255BEC' },
  { key: 'reel', label: 'REEL DIRECTOR', page: 'reel', sup: 'play', color: '#B49DF8' },
  { key: 'contact', label: 'CONTACT', labelEs: 'CONTACTO', page: 'contact', sup: 'at', color: '#EA6E38' },
];

export function HomeIndex({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { tr } = useLang();
  const { totalItems, setIsCartOpen } = useCart();
  const [hover, setHover] = useState<string | null>(null);
  const busy = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const go = (it: Item, labelEl: HTMLElement | null) => {
    if (it.soon || busy.current) return;
    if (it.href) { window.open(it.href, '_blank', 'noopener'); return; }
    const page = it.page!;
    const panel = panelRef.current?.getBoundingClientRect();
    if (!labelEl || !panel) { onNavigate(page); return; }
    busy.current = true;
    const radius = parseFloat(getComputedStyle(panelRef.current!).borderTopLeftRadius) || 24;
    portalThroughWord(labelEl, () => onNavigate(page), undefined, { outer: OUTER, panel: PANEL, inset: panel.left, radius, image: BG_PHOTO || undefined });
  };

  const Sup = ({ kind }: { kind: Item['sup'] }) => {
    if (kind === 'price') return null; // sin precios en la home
    if (kind === 'soon')
      return (
        <span className="font-index text-[max(9px,0.16em)] leading-none tracking-[0.02em] font-medium uppercase mt-[0.35em]">
          {tr('Coming soon', 'Próximamente')}
        </span>
      );
    if (kind === 'play')
      return (
        <svg viewBox="0 0 24 24" className="w-[0.32em] h-[0.32em] mt-[0.12em]" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" />
          <path d="M10 8.2v7.6l6-3.8z" fill="currentColor" stroke="none" />
        </svg>
      );
    return <span className="font-index-serif text-[0.42em] leading-none">@</span>;
  };

  return (
    <section className="h-screen w-screen p-2.5 md:p-8 select-none" style={{ background: OUTER }}>
      <div
        ref={panelRef}
        className="relative h-full w-full rounded-[18px] md:rounded-[28px] overflow-hidden flex"
        style={{ background: BG_PHOTO ? `${PANEL} url(${BG_PHOTO}) ${BG_POS} / cover no-repeat` : PANEL, color: INK }}
      >
        <div className={`panel-grain ${BG_PHOTO ? 'panel-grain-photo' : ''}`} aria-hidden="true" />
        {/* Riel izquierdo */}
        <aside className="relative z-[1] hidden md:flex flex-col items-center justify-between w-32 shrink-0 py-9">
          <span
            className="font-index text-[10.5px] font-medium tracking-[0.18em] uppercase"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            LionnnLabs · {tr('Tools for filmmakers', 'Herramientas para filmmakers')}
          </span>
          <img src="/logo.png" alt="" className="w-[5.5rem] brightness-0 opacity-80" aria-hidden="true" />
          <div className="flex flex-col items-center gap-4">
            <a href="https://www.instagram.com/_lionnn_____/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-60 transition-opacity">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="mailto:support@lionnnlabs.com" aria-label="Email" className="hover:opacity-60 transition-opacity">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </aside>

        <div className="relative z-[1] flex-1 min-w-0 flex flex-col">
          {/* Barra superior */}
          <div className="flex items-center justify-between md:justify-end gap-5 px-5 md:px-9 pt-5 md:pt-8 font-index text-[11px] font-medium tracking-[0.18em] uppercase">
            <img src="/logo.png" alt="LIONNN LABS" className="md:hidden h-10 w-auto brightness-0" />
            <div className="flex items-center gap-5">
              <LanguageToggle dark />
              <button onClick={() => setIsCartOpen(true)} className="min-w-0 min-h-0 uppercase tracking-[0.18em] hover:opacity-60 transition-opacity">
                {tr('Cart', 'Carrito')}{totalItems > 0 ? ` (${totalItems})` : ''}
              </button>
            </div>
          </div>

          {/* Índice */}
          <nav
            className="flex-1 flex flex-col justify-center px-5 md:pl-[8%] md:pr-9 pb-10"
            aria-label={tr('Main menu', 'Menú principal')}
            onMouseLeave={() => setHover(null)}
          >
            <ul className="flex flex-col">
              {ITEMS.map((it) => {
                const dim = hover !== null && hover !== it.key;
                const hot = hover === it.key;
                return (
                  <li key={it.key}>
                    <button
                      onMouseEnter={() => setHover(it.key)}
                      onFocus={() => setHover(it.key)}
                      onClick={(e) => go(it, e.currentTarget.querySelector<HTMLElement>('[data-label]'))}
                      aria-disabled={it.soon}
                      className={`min-w-0 min-h-0 flex items-start gap-[0.12em] text-left font-index font-medium uppercase leading-[0.86] tracking-[-0.045em] ${it.soon ? 'cursor-default' : 'cursor-pointer'}`}
                      style={{
                        fontSize: 'clamp(2.6rem, 8.2vw, 9.5rem)',
                        color: hot ? it.color : dim ? MUTED : INK,
                        ['--gc' as string]: it.color,
                        transition: 'color .3s ease',
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      <span data-label className={`relative ${hot ? 'grain-red' : ''}`}>
                        {it.labelEs ? tr(it.label, it.labelEs) : it.label}
                        {/* Subrayado que se dibuja de izquierda a derecha (y se borra al salir) */}
                        <span
                          aria-hidden="true"
                          className="grain-red-fill absolute left-0 right-0 bottom-[-0.02em] h-[0.045em] origin-left pointer-events-none"
                          style={{
                            transform: `scaleX(${hot ? 1 : 0})`,
                            transition: hot ? 'transform .55s cubic-bezier(.65,0,.35,1)' : 'transform .3s ease',
                          }}
                        />
                      </span>
                      <span className="tracking-normal normal-case flex">
                        <Sup kind={it.sup} />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Pie móvil */}
          <div className="md:hidden flex items-center justify-between px-5 pb-5 font-index text-[11px] font-medium tracking-[0.12em] uppercase">
            <button onClick={() => onNavigate('terms')} className="min-w-0 min-h-0 uppercase">{tr('Terms', 'Términos')}</button>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/_lionnn_____/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="min-w-0 min-h-0"><Instagram className="w-4 h-4" /></a>
              <a href="mailto:support@lionnnlabs.com" aria-label="Email" className="min-w-0 min-h-0"><Mail className="w-4 h-4" /></a>
            </div>
          </div>
          <button
            onClick={() => onNavigate('terms')}
            className="hidden md:block absolute right-9 bottom-8 min-w-0 min-h-0 font-index text-[11px] font-medium tracking-[0.18em] uppercase hover:opacity-60 transition-opacity"
          >
            © LionnnLabs 2026 · {tr('Terms', 'Términos')}
          </button>
        </div>
      </div>
    </section>
  );
}
