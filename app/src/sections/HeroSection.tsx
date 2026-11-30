import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { useEffect, useRef, useState } from 'react';
import { portalThroughWord } from '@/lib/wordPortal';

type PageId = 'sfx' | 'color';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

/*
 * HOME: menú giratorio tipo tambor.
 * Una flecha fija a la izquierda; las palabras giran en un cilindro vertical.
 * La del centro se ve nítida, las demás desenfocadas.
 * Gira sola, se mueve al pasar el mouse sobre una palabra, con la rueda,
 * las flechas del teclado o deslizando en el celular.
 *
 * Fotogramas: guarda los WebP en app/public/images/home/ y pon la ruta en `img`
 * (ej. '/images/home/powergrade.webp'). Vacío = relleno gris.
 */
type Item = {
  key: string;
  label: string;
  labelEs?: string;
  img: string;
  placeholder: string;
  page?: PageId;
  href?: string;
  newTab?: boolean;
  soon?: boolean;
};

const ITEMS: Item[] = [
  { key: 'color', label: 'Powergrade', page: 'color', img: '',
    placeholder: 'radial-gradient(120% 90% at 70% 40%,#4a4846,#1b1a19 60%,#080808)' },
  { key: 'sfx', label: 'Sound FX', page: 'sfx', soon: true, img: '',
    placeholder: 'radial-gradient(110% 80% at 65% 35%,#55524f,#1f1e1d 55%,#080808)' },
  { key: 'reel', label: 'Reel Director', href: '/reel/', newTab: true, img: '',
    placeholder: 'linear-gradient(160deg,#403e3c,#161515 60%,#080808)' },
  { key: 'contact', label: 'Contact', labelEs: 'Contacto', href: 'mailto:lionnnlabs@gmail.com', img: '',
    placeholder: 'radial-gradient(90% 120% at 60% 80%,#4d4b48,#1c1b1a 55%,#080808)' },
];

// Ajustes (los de la maqueta)
const BLUR_PX = 6;          // desenfoque de las palabras que no están al centro
const AUTO_SECONDS = 2.4;   // giro automático (0 = apagado)
const FRAME_OPACITY = 0.5;  // brillo del fotograma opcional
const HOVER_DELAY = 450;   // ms que el mouse debe quedarse sobre una palabra para girarla
const STEP = 0.42;          // separación entre palabras (radianes)
const COPIES = 3;           // vueltas repetidas para que el tambor nunca se vacíe

const INK = '#14182B';            // azul casi negro para el texto
const ASH = 'rgba(20,24,43,.55)';

const mod = (a: number, n: number) => ((a % n) + n) % n;

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { totalItems, setIsCartOpen } = useCart();
  const { tr } = useLang();
  const N = ITEMS.length;
  const TOTAL = N * COPIES;

  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const wordRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const sizeRef = useRef<HTMLSpanElement>(null);
  const st = useRef({ pos: 0, target: 0, lastInput: 0, hovering: false, dragY: null as number | null, dragPos: 0, moved: false, acc: 0, hoverTimer: 0, mouseX: 0, mouseY: 0, lastMoveX: -999, lastMoveY: -999 });

  // Carga perezosa del fotograma
  useEffect(() => {
    const it = ITEMS[active];
    if (!it.img || loaded[active]) return;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => setLoaded((l) => ({ ...l, [active]: true }));
    img.src = it.img;
  }, [active, loaded]);

  // Animación del tambor
  useEffect(() => {
    const s = st.current;
    s.lastInput = performance.now();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastActive = -1;
    const tick = () => {
      s.pos += (s.target - s.pos) * 0.12;
      if (Math.abs(s.target - s.pos) < 0.0005) s.pos = s.target;
      const size = sizeRef.current ? parseFloat(getComputedStyle(sizeRef.current).fontSize) : 80;
      const R = size * 2.3;
      const half = size * 0.75;
      wordRefs.current.forEach((el, k) => {
        if (!el) return;
        let d = k - s.pos;
        d = mod(d + TOTAL / 2, TOTAL) - TOTAL / 2;
        const ang = d * STEP;
        if (Math.abs(ang) > Math.PI / 2 + 0.2) { el.style.visibility = 'hidden'; return; }
        el.style.visibility = 'visible';
        const y = Math.sin(ang) * R;
        const z = (Math.cos(ang) - 1) * R;
        const ad = Math.abs(d);
        el.style.transform = `translate3d(0,${y - half}px,${z}px) rotateX(${-ang}rad) skewY(${d * -1.2}deg)`;
        el.style.opacity = Math.max(0, 1 - ad * 0.34).toFixed(3);
        el.style.filter = ad < 0.15 ? 'none' : `blur(${(Math.min(ad, 3) * BLUR_PX * 0.75).toFixed(2)}px)`;
        el.style.color = ad < 0.5 ? INK : 'rgba(20,24,43,.7)';
      });
      const idx = mod(Math.round(s.pos), N);
      if (idx !== lastActive) { lastActive = idx; setActive(idx); }
      const idle = performance.now() - s.lastInput > AUTO_SECONDS * 1000 + 1500;
      if (!reduce && AUTO_SECONDS > 0 && !s.hovering && s.dragY === null && idle && Math.abs(s.target - s.pos) < 0.01) {
        s.target += 1;
        s.lastInput = performance.now() - 1500;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [N, TOTAL]);

  const distance = (k: number) => {
    const d = k - st.current.pos;
    return mod(d + TOTAL / 2, TOTAL) - TOTAL / 2;
  };
  const bringToCenter = (k: number) => {
    const s = st.current;
    s.target = Math.round(s.pos + distance(k));
    s.lastInput = performance.now();
  };
  const nudge = (n: number) => {
    const s = st.current;
    s.target = Math.round(s.target) + n;
    s.lastInput = performance.now();
  };

  const busy = useRef(false);
  const enter = (i: number, el?: HTMLElement | null) => {
    const it = ITEMS[i];
    if (it.soon || busy.current) return;
    if (it.page) {
      const page = it.page;
      // Efecto: la cámara entra por la palabra y detrás aparece la página
      if (!el) {
        let bestK = -1, bestD = Infinity;
        wordRefs.current.forEach((w, k) => { const d = Math.abs(distance(k)); if (w && d < bestD) { bestD = d; bestK = k; } });
        el = wordRefs.current[bestK];
      }
      if (el) { busy.current = true; portalThroughWord(el, () => onNavigate(page)); }
      else onNavigate(page);
    }
    else if (it.href) {
      if (it.newTab) window.open(it.href, '_blank', 'noopener');
      else window.location.href = it.href;
    }
  };

  return (
    <section
      className="relative w-screen h-screen overflow-hidden bg-[#ECE8DF] select-none"
      style={{ color: INK }}
    >
      {/* FONDO: luz de colores desenfocada + grano (solo CSS, carga instantánea) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="home-aura absolute -inset-[10%]" />
        {/* Fotograma opcional por opción (si `img` tiene ruta) */}
        {ITEMS.map((item, i) => (
          <div
            key={item.key}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: item.img && loaded[i] ? `url("${item.img}")` : 'none',
              opacity: item.img && active === i ? FRAME_OPACITY : 0,
              transition: 'opacity .5s ease',
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(236,232,223,.0) 0%, transparent 100%)' }}
        />
        <div className="home-grain absolute -inset-[50%]" />
      </div>

      {/* BARRA SUPERIOR */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-4 py-5 px-5 md:px-8 font-raleway">
        <img src="/logo.png" alt="LIONNN LABS" className="h-5 md:h-7 w-auto object-contain brightness-0 opacity-90" />
        <div className="flex items-center gap-4 md:gap-6 text-[11px] font-medium tracking-[0.2em] uppercase">
          <LanguageToggle dark />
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

      {/* TAMBOR */}
      <div
        className="absolute inset-0 z-20 outline-none"
        style={{ perspective: '1400px', touchAction: 'none' }}
        tabIndex={0}
        role="listbox"
        aria-label={tr('Main menu', 'Menú principal')}
        onWheel={(e) => {
          const s = st.current;
          s.acc += e.deltaY;
          if (Math.abs(s.acc) > 40) { nudge(Math.sign(s.acc)); s.acc = 0; }
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { nudge(1); e.preventDefault(); }
          else if (e.key === 'ArrowUp') { nudge(-1); e.preventDefault(); }
          else if (e.key === 'Enter') { enter(active); e.preventDefault(); }
        }}
        onPointerDown={(e) => {
          const s = st.current;
          if (e.pointerType === 'mouse') return;
          s.dragY = e.clientY; s.dragPos = s.target; s.moved = false; s.lastInput = performance.now();
        }}
        onPointerMove={(e) => {
          const s = st.current;
          if (s.dragY === null) return;
          const dy = e.clientY - s.dragY;
          if (Math.abs(dy) > 6) s.moved = true;
          const size = sizeRef.current ? parseFloat(getComputedStyle(sizeRef.current).fontSize) : 80;
          s.target = s.dragPos - dy / size;
          s.lastInput = performance.now();
        }}
        onPointerUp={() => {
          const s = st.current;
          if (s.dragY === null) return;
          s.dragY = null;
          s.target = Math.round(s.target);
        }}
        onPointerCancel={() => { st.current.dragY = null; st.current.target = Math.round(st.current.target); }}
      >
        {/* Flecha fija */}
        <svg
          className="absolute z-10 top-1/2 -translate-y-1/2 pointer-events-none left-4 md:left-[max(1rem,calc(14vw-4.4rem))]"
          style={{ width: 'calc(var(--wheel-size) * .62)', height: 'calc(var(--wheel-size) * .62)' }}
          viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 24h34M28 11l13 13-13 13" />
        </svg>

        {/* Medidor del tamaño de letra */}
        <span ref={sizeRef} className="font-wheel absolute invisible" style={{ fontSize: 'var(--wheel-size)' }} aria-hidden="true">x</span>

        <div
          className="absolute top-1/2 h-0 left-16 right-4 md:left-[clamp(56px,14vw,240px)]"
          style={{ transformStyle: 'preserve-3d' }}
          onMouseEnter={() => { st.current.hovering = true; }}
          onMouseLeave={() => { st.current.hovering = false; st.current.lastInput = performance.now(); }}
        >
          {Array.from({ length: TOTAL }, (_, k) => {
            const i = k % N;
            const it = ITEMS[i];
            return (
              <a
                key={k}
                ref={(el) => { wordRefs.current[k] = el; }}
                href={it.href || `#${it.key}`}
                target={it.newTab ? '_blank' : undefined}
                rel={it.newTab ? 'noopener noreferrer' : undefined}
                role="option"
                aria-selected={active === i}
                tabIndex={-1}
                className="font-wheel absolute left-0 top-0 whitespace-nowrap font-bold leading-none tracking-[-0.02em] no-underline cursor-pointer"
                style={{
                  fontSize: 'var(--wheel-size)',
                  padding: '.25em .4em',
                  marginLeft: '-.4em',
                  transformOrigin: '.4em 50%',
                  willChange: 'transform, opacity, filter',
                  WebkitTapHighlightColor: 'transparent',
                  textShadow: '0 1px 24px rgba(236,232,223,.35)',
                }}
                onMouseEnter={(e) => {
                  // La palabra viene al centro solo si el mouse se queda quieto
                  // sobre ella un momento (HOVER_DELAY) y se movió desde el último giro.
                  const s = st.current;
                  const x = e.clientX, y = e.clientY;
                  if (s.hoverTimer) clearTimeout(s.hoverTimer);
                  s.hoverTimer = window.setTimeout(() => {
                    if (Math.hypot(s.mouseX - s.lastMoveX, s.mouseY - s.lastMoveY) < 24) return;
                    if (Math.abs(s.target - s.pos) > 0.05) return;
                    if (Math.abs(distance(k)) >= 0.5) {
                      bringToCenter(k);
                      s.lastMoveX = s.mouseX; s.lastMoveY = s.mouseY;
                    }
                  }, HOVER_DELAY);
                  s.mouseX = x; s.mouseY = y;
                }}
                onMouseMove={(e) => { st.current.mouseX = e.clientX; st.current.mouseY = e.clientY; }}
                onMouseLeave={() => { const s = st.current; if (s.hoverTimer) { clearTimeout(s.hoverTimer); s.hoverTimer = 0; } }}
                onClick={(e) => {
                  e.preventDefault();
                  if (st.current.moved) { st.current.moved = false; return; }
                  if (Math.abs(distance(k)) < 0.5) enter(i, e.currentTarget);
                  else bringToCenter(k);
                }}
              >
                {it.labelEs ? tr(it.label, it.labelEs) : it.label}
                {it.soon && (
                  <span
                    className="font-raleway font-medium uppercase align-middle ml-[0.9em]"
                    style={{ fontSize: '.14em', letterSpacing: '.28em', color: ASH }}
                  >
                    {tr('Coming soon', 'Próximamente')}
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </div>

      <p
        className="absolute z-30 left-4 right-4 text-center bottom-[8.5rem] md:bottom-16 font-raleway text-[10.5px] tracking-[0.18em] uppercase pointer-events-none"
        style={{ color: ASH }}
      >
        <span className="hidden md:inline">{tr('Scroll or hover to turn · click to enter', 'Gira con la rueda o el mouse · clic para entrar')}</span>
        <span className="md:hidden">{tr('Swipe to turn · tap the centre to enter', 'Desliza para girar · toca el del centro para entrar')}</span>
      </p>
    </section>
  );
}
