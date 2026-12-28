import { SiteMenu } from '@/components/SiteMenu';
import { ChromaticFAQ } from '@/components/ChromaticFAQ';
import { ReviewForm } from '@/components/ReviewForm';
import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { useState, useRef, useEffect } from 'react';
import { User, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { products, beforeAfterImages, chromaticReviews, REVIEWS_ARE_SAMPLES } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { CHROMATIC_TREE_SVG, FILMPRINT_LUTS_SVG, STAGE_COLORS } from '@/lib/nodeDiagrams';

interface BeforeAfterSliderProps {
  before?: string;
  after: string;
  alt: string;
}

// If there is no real "before" frame yet, a flat log-style version of the "after" image is shown.
const LOG_LOOK_FILTER = 'saturate(0.35) contrast(0.62) brightness(1.12)';

function BeforeAfterSlider({ before, after, alt }: BeforeAfterSliderProps) {
  const { tr } = useLang();
  const [position, setPosition] = useState(27);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveTo = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => moveTo(e.clientX);
    const onUp = () => setIsDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden cursor-ew-resize select-none touch-pan-y bg-neutral-800"
      onPointerDown={(e) => {
        setIsDragging(true);
        moveTo(e.clientX);
      }}
      role="slider"
      aria-label={`${alt}: ${tr('before and after', 'antes y después')}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
      }}
    >
      {/* AFTER (full image) */}
      <img src={after} alt={`${alt} after`} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      {/* BEFORE (left side) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img
          src={before ?? after}
          alt={`${alt} before`}
          className="absolute inset-0 w-full h-full object-cover"
          style={before ? undefined : { filter: LOG_LOOK_FILTER }}
          draggable={false}
        />
      </div>
      <span className="absolute top-3 left-3 md:top-4 md:left-4 font-raleway font-semibold text-white text-[10px] md:text-xs tracking-[0.15em] uppercase border-[1.5px] border-white rounded-md px-2.5 py-1 md:px-3 md:py-1.5 pointer-events-none">
        {tr('Before', 'Antes')}
      </span>
      <span className="absolute top-3 right-3 md:top-4 md:right-4 font-raleway font-semibold text-white text-[10px] md:text-xs tracking-[0.15em] uppercase border-[1.5px] border-white rounded-md px-2.5 py-1 md:px-3 md:py-1.5 pointer-events-none">
        {tr('After', 'Después')}
      </span>
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      />
    </div>
  );
}

function ReviewsCarousel() {
  const { tr } = useLang();
  const [index, setIndex] = useState(0);
  const [peek, setPeek] = useState<0 | 1 | -1>(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : 3);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const total = chromaticReviews.length;
  if (total === 0) return null;
  const maxIndex = Math.max(0, total - perView);
  const current = Math.min(index, maxIndex);
  const canPrev = current > 0;
  const canNext = current < maxIndex;
  // On hover, the row slides a little toward the arrow so the next review peeks in.
  const peekShift = peek === 1 && canNext ? -8 : peek === -1 && canPrev ? 8 : 0;

  const arrow = (dir: 1 | -1) => (
    <button
      onClick={() => setIndex(Math.max(0, Math.min(maxIndex, current + dir)))}
      onMouseEnter={() => setPeek(dir)}
      onMouseLeave={() => setPeek(0)}
      onFocus={() => setPeek(dir)}
      onBlur={() => setPeek(0)}
      disabled={dir === 1 ? !canNext : !canPrev}
      aria-label={dir === 1 ? tr('Next review', 'Siguiente reseña') : tr('Previous review', 'Reseña anterior')}
      className="relative z-10 shrink-0 p-2 text-black disabled:opacity-20 enabled:hover:scale-110 transition-transform"
    >
      <svg width="28" height="34" viewBox="0 0 28 34" fill="currentColor">
        <path d={dir === 1 ? 'M28 17 L0 0 L0 34 Z' : 'M0 17 L28 0 L28 34 Z'} />
      </svg>
    </button>
  );

  return (
    <section className="bg-[#D2D2D2] bg-grain py-16 md:py-24 px-2 md:px-4">
      <div className="max-w-7xl mx-auto flex items-center gap-1 md:gap-6">
        {arrow(-1)}
        <div
          className="flex-1 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)',
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${(-current * 100) / perView + peekShift}%)` }}
          >
            {chromaticReviews.map((review) => (
              <div
                key={review.id}
                className="shrink-0 px-6 md:px-10 text-center text-black font-raleway"
                style={{ width: `${100 / perView}%` }}
              >
                <p className="text-[11px] md:text-xs font-medium tracking-[0.08em] uppercase">{review.name}</p>
                <p className="text-base md:text-lg tracking-[0.1em] mt-5" aria-label={`${review.rating ?? 5} stars`}>
                  {'★'.repeat(review.rating ?? 5)}<span className="opacity-25">{'★'.repeat(5 - (review.rating ?? 5))}</span>
                </p>
                <p className="text-[15px] md:text-[1.05rem] leading-relaxed mt-5 max-w-[17rem] mx-auto">{review.content}</p>
              </div>
            ))}
          </div>
        </div>
        {arrow(1)}
      </div>
      {REVIEWS_ARE_SAMPLES && (
        <p className="text-center font-raleway text-[10px] tracking-[0.15em] uppercase text-black/40 mt-10">
          {tr('Sample reviews', 'Reseñas de ejemplo')}
        </p>
      )}
    </section>
  );
}

interface ColorPageProps {
  onNavigate?: (page: string) => void;
}

const VIMEO_VIDEO_ID = '1258404104';
// Imagen fija que se ve mientras carga el video de portada (idealmente su primer frame).
// Para usar un frame propio: ponlo en app/public/images/chromatic-portada.jpg y cambia esta línea a '/images/chromatic-portada.jpg'.
const HERO_POSTER = 'https://i.vimeocdn.com/video/2242497578-14e478760789f7ee4f764d365656a32bc562c78be110507eb7320bfcc6dea0eb-d_1920x1080?region=us';
// Vimeo ID of the "How to use" tutorial. Leave empty until the video is ready.
const TUTORIAL_VIMEO_ID = '';


export function ColorPage({ onNavigate }: ColorPageProps) {
  const { buyNow, totalItems, setIsCartOpen } = useCart();
  const { tr, lang } = useLang();
  const powergrade = products.find(p => p.id === 'color-powergrade')!;
  const [playTutorial, setPlayTutorial] = useState(false);
  const [tutorialSoon, setTutorialSoon] = useState(false);
  // El video de portada aparece (fundido) solo cuando ya se está reproduciendo,
  // así no se ven los tirones del inicio de carga.
  const heroRef = useRef<HTMLIFrameElement>(null);
  const [heroPlaying, setHeroPlaying] = useState(false);
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== heroRef.current?.contentWindow || !/^https:\/\/player\.vimeo\.com$/.test(e.origin)) return;
      let d: { event?: string; data?: { seconds?: number } } = {};
      try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
      if (d.event === 'ready') {
        const post = (value: string) => heroRef.current?.contentWindow?.postMessage(JSON.stringify({ method: 'addEventListener', value }), '*');
        post('playProgress');
      }
      if (d.event === 'playProgress' && (d.data?.seconds ?? 0) > 0.25) setHeroPlaying(true);
    };
    window.addEventListener('message', onMsg);
    const fallback = window.setTimeout(() => setHeroPlaying(true), 8000);
    return () => { window.removeEventListener('message', onMsg); window.clearTimeout(fallback); };
  }, []);

  const handleBuyNow = () => {
    buyNow(powergrade);
  };

  return (
    <>
      <div className="relative w-full h-screen overflow-hidden bg-black">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_POSTER})` }}
        />
        <iframe
          ref={heroRef}
          src={`https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1&controls=0&playsinline=1&portrait=0&dnt=1&quality=720p`}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '177.78vh',
            height: '100vh',
            minWidth: '100vw',
            minHeight: '56.25vw',
            pointerEvents: 'none',
            border: 'none',
            opacity: heroPlaying ? 1 : 0,
            transition: 'opacity 0.6s ease',
          }}
          allow="autoplay; fullscreen; picture-in-picture"
          title="Background Video"
        />

        {/* Subtle dark gradient overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.5) 100%)'
          }}
        />

        {/* TRANSPARENT FLOATING NAVIGATION */}
        <motion.nav
          className="absolute top-16 lg:top-0 left-0 right-0 z-30 px-4 py-4 lg:py-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <SiteMenu current="color" onNavigate={onNavigate} />
        </motion.nav>

        {/* Right Actions - Cart & Login */}
        <motion.div
          className="absolute top-0 right-0 z-30 flex items-center gap-4 md:gap-6 py-6 px-5 md:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <LanguageToggle />
          <button
            onClick={() => setIsCartOpen(true)}
            className="text-white/70 hover:text-white transition-colors duration-300 flex items-center gap-2 text-xs tracking-wider uppercase"
          >
            <Lock className="w-4 h-4" />
            <span>{tr('CART', 'CARRITO')}</span>
            {totalItems > 0 && (
              <span className="bg-white/20 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button className="text-white/70 hover:text-white transition-colors duration-300 flex items-center gap-2 text-xs tracking-wider uppercase">
            <User className="w-4 h-4" />
            <span>{tr('LOG IN', 'INGRESAR')}</span>
          </button>
        </motion.div>

        {/* Logo - Top Left */}
        <motion.div
          className="absolute top-0 left-0 z-30 py-6 px-5 md:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <button onClick={() => onNavigate?.('home')}>
            <img
              src="/logo.png"
              alt="Lionnn Labs"
              className="h-7 md:h-10 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
            />
          </button>
        </motion.div>

        {/* HERO CONTENT */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 md:pt-[1.6rem] text-center">
          <motion.h1
            className="font-chromatic text-[#F6C74D] text-5xl sm:text-6xl md:text-7xl lg:text-[6.25rem] leading-none uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Chromatic
          </motion.h1>

          <motion.p
            className="font-raleway font-light text-white text-xl md:text-[1.9rem] uppercase tracking-[0.02em] mt-2 md:mt-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Powergrade
          </motion.p>

          <motion.button
            onClick={handleBuyNow}
            className="font-raleway font-bold bg-black text-white text-base md:text-[1.55rem] px-6 md:px-[2.2rem] py-2.5 md:py-[0.95rem] rounded-full mt-10 md:mt-[4.25rem] hover:bg-[#F6C74D] hover:text-black transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {tr('BUY NOW', 'COMPRAR')}
          </motion.button>

          <motion.p
            className="font-raleway font-light text-white text-sm md:text-[1.08rem] leading-[1.25] mt-10 md:mt-[4.1rem] max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {tr('My custom DaVinci Resolve Studio Powergrade made', 'Mi Powergrade personalizado para DaVinci Resolve Studio,')}
            <br className="hidden md:block" />{' '}
            {tr('for even more control and customization over your final look.', 'creado para darte más control y personalización en tu look final.')}
          </motion.p>
        </div>
      </div>

      {/* NODE TREE + FILM PRINT LUTS */}
      <section className="bg-[#D2D2D2] bg-grain text-black px-5 md:px-10 xl:px-14 pt-20 md:pt-36 pb-6 md:pb-12">
        <div className="max-w-[118rem] mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-16 lg:gap-x-16 xl:gap-x-24">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] items-center gap-6 sm:gap-10">
              <div className="text-center">
                <h2 className="font-chromatic uppercase text-[2rem] lg:text-[1.6rem] leading-none">Chromatic</h2>
                <p className="font-raleway font-light uppercase text-base lg:text-[0.95rem] mt-1">Powergrade</p>
              </div>
              <p className="font-raleway font-light text-sm lg:text-[0.72rem] leading-snug text-center sm:text-justify sm:max-w-[15rem] sm:ml-auto">
                {tr(
                  'A complete, step-by-step node tree for DaVinci Resolve Studio. From camera input to film print, every stage is labeled so you can shape your own look with full control.',
                  'Un árbol de nodos completo, paso a paso, para DaVinci Resolve Studio. Desde la entrada de cámara hasta la copia de película, cada etapa está etiquetada para que construyas tu propio look con total control.'
                )}
              </p>
            </div>
            <div className="overflow-x-auto -mx-5 px-5 lg:mx-0 lg:px-0 mt-10 md:mt-12">
              <svg
                viewBox="0 0 1200 450"
                role="img"
                aria-label="Chromatic Powergrade node tree"
                className="w-full min-w-[40rem] lg:min-w-0 h-auto font-raleway fill-[#111]"
                dangerouslySetInnerHTML={{ __html: CHROMATIC_TREE_SVG }}
              />
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 font-raleway text-xs">
              {[
                tr('Input', 'Entrada'), tr('Balance', 'Balance'), tr('Color', 'Color'),
                tr('Contrast', 'Contraste'), tr('Film', 'Película'), tr('Finish', 'Acabado'),
              ].map((label, i) => (
                <span key={i} className="inline-flex items-center gap-2">
                  <span className="w-3.5 h-2 rounded-full" style={{ background: STAGE_COLORS[i] }} />
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] items-center gap-6 sm:gap-10">
              <h2 className="font-raleway text-[1.6rem] lg:text-[1.3rem] leading-none text-center">
                <span className="font-bold">Print</span> <span className="font-light">LUTs</span>
              </h2>
              <p className="font-raleway font-light text-sm lg:text-[0.72rem] leading-snug text-center sm:text-justify sm:max-w-[15rem] sm:ml-auto">
                {tr(
                  'Five print LUTs to finish your grade, placed in parallel at the end of the tree. Turn on the one you want and switch between them to find the final look of each project, all inside the same Powergrade.',
                  'Cinco print LUTs para terminar tu corrección, en paralelo al final del árbol. Activa el que quieras y cambia entre ellos para encontrar el look final de cada proyecto, todo dentro del mismo Powergrade.'
                )}
              </p>
            </div>
            <svg
              viewBox="0 0 900 640"
              role="img"
              aria-label="Print LUTs nodes"
              className="w-full max-w-[56rem] mx-auto block h-auto mt-10 md:mt-12 font-raleway fill-[#111]"
              dangerouslySetInnerHTML={{ __html: FILMPRINT_LUTS_SVG }}
            />
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="bg-[#D2D2D2] bg-grain px-5 md:px-10 py-10 md:py-16">
        <div className="max-w-[82rem] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {beforeAfterImages.map((image) => (
            <BeforeAfterSlider key={image.id} before={image.before} after={image.after} alt={image.alt} />
          ))}
        </div>
      </section>

      {/* BUY BANNER */}
      <section id="color-products" className="bg-[#D2D2D2] bg-grain px-4 md:px-10 py-10 md:py-16">
        <div
          className="relative max-w-[112rem] mx-auto rounded-[2.5rem] md:rounded-[5.5rem] overflow-hidden text-white"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,16,26,0.42) 0%, rgba(6,16,26,0.32) 45%, rgba(6,16,26,0.5) 100%), #1d3b52 url(/images/chromatic-banner-nevado.webp) center top / cover no-repeat',
            textShadow: '0 1px 14px rgba(0,0,0,0.45)',
          }}
        >
          <div className="panel-grain panel-grain-photo" />
          <div className="relative grid grid-cols-1 lg:grid-cols-4 items-center justify-items-center gap-8 lg:gap-6 px-6 md:px-16 py-14 md:py-20 text-center">
            <div>
              <p className="font-chromatic uppercase text-5xl xl:text-[3.6rem] leading-none">Chromatic</p>
              <p className="font-raleway font-light uppercase text-xl xl:text-[1.6rem] mt-2">Powergrade</p>
            </div>
            <p className="font-chromatic text-6xl xl:text-[4.4rem] leading-none">${powergrade.price.toFixed(0)}</p>
            <button
              onClick={handleBuyNow}
              className="font-raleway font-bold bg-black text-white text-2xl xl:text-[2.3rem] px-8 xl:px-10 py-4 xl:py-6 rounded-[1.75rem] hover:bg-[#F6C74D] hover:text-black transition-colors leading-none"
            >
              {tr('BUY NOW', 'COMPRAR')}
            </button>
            <div className="font-raleway text-sm xl:text-[0.95rem] leading-snug max-w-[26rem]">
              <p className="font-bold uppercase">{tr('Includes:', 'Incluye:')}</p>
              {(lang === 'es' && powergrade.includesEs ? powergrade.includesEs : powergrade.includes)?.map((item) => (
                <p key={item} className="font-light">{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO USE */}
      <section className="bg-[#D2D2D2] bg-grain px-4 md:px-10 py-10 md:py-16">
        <div className="relative max-w-[95rem] mx-auto aspect-[4/5] sm:aspect-video bg-black rounded-3xl md:rounded-[2rem] overflow-hidden text-white">
          {playTutorial && TUTORIAL_VIMEO_ID ? (
            <iframe
              src={`https://player.vimeo.com/video/${TUTORIAL_VIMEO_ID}?autoplay=1&title=0&byline=0&portrait=0`}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="How to use Chromatic"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h3 className="font-raleway font-bold uppercase text-3xl md:text-5xl">{tr('How To Use', 'Cómo usarlo')}</h3>
              <button
                onClick={() => (TUTORIAL_VIMEO_ID ? setPlayTutorial(true) : setTutorialSoon(true))}
                aria-label="Play tutorial"
                className="mt-10 md:mt-20 w-24 h-[5.4rem] md:w-36 md:h-32 bg-white rounded-xl flex items-center justify-center hover:bg-[#F6C74D] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-16 md:h-16 ml-1" fill="black">
                  <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
                </svg>
              </button>
              <p className={`font-raleway font-light text-sm mt-4 h-5 transition-opacity ${tutorialSoon ? 'opacity-80' : 'opacity-0'}`}>
                {tr('Tutorial coming soon', 'Tutorial muy pronto')}
              </p>
              <p className="font-chromatic uppercase text-4xl md:text-[3.4rem] leading-none mt-8 md:mt-14">Chromatic</p>
              <p className="font-raleway font-light uppercase text-lg md:text-[1.6rem] mt-2">Powergrade</p>
            </div>
          )}
        </div>
      </section>

      {/* REVIEWS */}
      <ReviewsCarousel />
      <ReviewForm hasReviews={chromaticReviews.length > 0} />

      {/* FAQ */}
      <ChromaticFAQ />
    </>
  );
}