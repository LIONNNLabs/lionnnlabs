import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { useEffect, useRef, useState } from 'react';

type PageId = 'sfx' | 'color';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

/*
 * HOME "Créditos de película"
 * Fondo negro, menú en letras enormes. Al pasar el mouse (o tocar en el celular)
 * se oscurecen las otras opciones y aparece un fotograma con un destello rojo.
 *
 * Para poner tus fotogramas: guarda los WebP en app/public/images/home/
 * y escribe la ruta en `img`, por ejemplo '/images/home/powergrade.webp'.
 * Mientras `img` esté vacío se ve un relleno gris.
 */
const navItems: {
  id: PageId;
  label: string;
  role: string;
  roleEs: string;
  img: string;
  placeholder: string;
}[] = [
  {
    id: 'color',
    label: 'POWERGRADE',
    role: 'Color grading',
    roleEs: 'Etalonaje',
    img: '',
    placeholder: 'radial-gradient(120% 90% at 30% 40%,#4a4846 0%,#262524 55%,#0d0d0d 100%)',
  },
  {
    id: 'sfx',
    label: 'SFX',
    role: 'Sound design',
    roleEs: 'Diseño sonoro',
    img: '',
    placeholder: 'radial-gradient(110% 80% at 70% 35%,#55524f 0%,#2a2928 50%,#0c0c0c 100%)',
  },
];

// Secciones aún no lanzadas
const COMING_SOON: PageId[] = ['sfx'];

// Ajustes aprobados en la maqueta
const MENU_SIZE = 'clamp(3.4rem, 11vw, 9rem)';
const FLASH_MS = 500;
const FRAME_OPACITY = 0.55;

const BONE = '#ECE6DA';
const ASH = '#7D7872';

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { totalItems, setIsCartOpen } = useCart();
  const { tr } = useLang();
  const [active, setActive] = useState<PageId | null>(null);
  const [loaded, setLoaded] = useState<Partial<Record<PageId, boolean>>>({});
  const touchRef = useRef(false);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    touchRef.current = window.matchMedia('(hover: none)').matches;
    const onPointer = (e: PointerEvent) => { touchRef.current = e.pointerType === 'touch'; };
    const onTouch = () => { touchRef.current = true; };
    window.addEventListener('pointerdown', onPointer, true);
    window.addEventListener('touchstart', onTouch, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointer, true);
      window.removeEventListener('touchstart', onTouch, true);
    };
  }, []);

  // Carga perezosa: cada imagen se pide solo la primera vez que hace falta.
  const load = (id: PageId) => {
    const item = navItems.find((i) => i.id === id);
    if (!item?.img || loaded[id]) return;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => setLoaded((l) => ({ ...l, [id]: true }));
    img.src = item.img;
  };

  const show = (id: PageId) => {
    if (active === id) return;
    setActive(id);
    load(id);
    const f = flashRef.current;
    if (f) {
      f.classList.remove('go');
      void f.offsetWidth;
      f.classList.add('go');
    }
  };

  const go = (id: PageId) => {
    if (!COMING_SOON.includes(id)) onNavigate(id);
  };

  const onClick = (id: PageId) => {
    // Celular: primer toque muestra el fotograma, segundo toque entra.
    if (touchRef.current && active !== id) {
      show(id);
      return;
    }
    go(id);
  };

  return (
    <section
      className="relative w-screen h-screen overflow-hidden bg-[#080808]"
      style={{ color: BONE, ['--flash-ms' as string]: `${FLASH_MS}ms` }}
      onClick={(e) => {
        if (touchRef.current && !(e.target as HTMLElement).closest('[data-credit]')) setActive(null);
      }}
    >
      {/* FOTOGRAMAS + DESTELLO */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {navItems.map((item) => (
          <div
            key={item.id}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: item.img && loaded[item.id] ? `url("${item.img}")` : item.placeholder,
              opacity: active === item.id ? FRAME_OPACITY : 0,
              transition: 'opacity .45s ease',
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,.85) 100%)' }}
        />
        <div ref={flashRef} className="home-flash absolute inset-0 bg-[#F22206]" />
      </div>

      {/* BARRA SUPERIOR */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-4 py-5 px-5 md:px-8 font-raleway">
        <img
          src="/logo.png"
          alt="LIONNN LABS"
          className="h-5 md:h-7 w-auto object-contain brightness-0 invert opacity-90"
        />
        <div className="flex items-center gap-4 md:gap-6 text-[11px] font-medium tracking-[0.2em] uppercase">
          <LanguageToggle />
          <button
            onClick={() => setIsCartOpen(true)}
            className="min-w-0 min-h-0 flex items-center gap-2 hover:opacity-60 transition-opacity uppercase tracking-[0.2em]"
          >
            <span>{tr('Cart', 'Carrito')}</span>
            {totalItems > 0 && (
              <span className="bg-white/20 text-[10px] w-5 h-5 rounded-full flex items-center justify-center tracking-normal">
                {totalItems}
              </span>
            )}
          </button>
          <button className="min-w-0 min-h-0 hover:opacity-60 transition-opacity uppercase tracking-[0.2em]">
            {tr('Log in', 'Ingresar')}
          </button>
        </div>
      </div>

      {/* MENÚ TIPO CRÉDITOS */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4">
        <nav
          className="flex flex-col items-center text-center"
          style={{ gap: 'clamp(.6rem, 2.2vh, 1.6rem)' }}
          onMouseLeave={() => { if (!touchRef.current) setActive(null); }}
        >
          {navItems.map((item) => {
            const soon = COMING_SOON.includes(item.id);
            const dimmed = active !== null && active !== item.id;
            return (
              <button
                key={item.id}
                data-credit
                onMouseEnter={() => { if (!touchRef.current) show(item.id); }}
                onFocus={() => { if (!touchRef.current) show(item.id); }}
                onClick={() => onClick(item.id)}
                aria-disabled={soon}
                className={`min-w-0 min-h-0 flex flex-col items-center gap-1.5 outline-none focus-visible:underline underline-offset-8 ${soon ? 'cursor-default' : 'cursor-pointer'}`}
                style={{ opacity: dimmed ? 0.14 : 1, transition: 'opacity .35s ease', WebkitTapHighlightColor: 'transparent' }}
              >
                <span className="font-raleway font-medium text-[10.5px] tracking-[0.32em] uppercase" style={{ color: ASH }}>
                  {tr(item.role, item.roleEs)}
                </span>
                <span className="font-credits uppercase leading-[0.88] tracking-[0.01em]" style={{ fontSize: MENU_SIZE }}>
                  {item.label}
                </span>
                {soon && (
                  <span className="font-raleway font-medium text-[10px] tracking-[0.28em] uppercase" style={{ color: ASH }}>
                    {tr('Coming soon', 'Próximamente')}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
        <p
          className="md:hidden mt-8 font-raleway text-[10.5px] tracking-[0.18em] uppercase"
          style={{ color: ASH }}
        >
          {tr('Tap to preview · tap again to enter', 'Toca para ver · toca otra vez para entrar')}
        </p>
      </div>
    </section>
  );
}
