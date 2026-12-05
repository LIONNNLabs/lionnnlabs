import { SiteMenu } from '@/components/SiteMenu';
import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { BackButton } from '@/components/BackButton';
import { FramedPage } from '@/components/FramedPage';

/*
 * Reel Director. Pega aquí el número del video de Vimeo de tu reel
 * (ej. '123456789'). Vacío = muestra "Reel próximamente".
 */
export const REEL_VIMEO_ID = '';

export function ReelPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { tr } = useLang();
  return (
    <FramedPage className="font-raleway">
    <div className="min-h-[calc(100vh-1.25rem)] md:min-h-[calc(100vh-4rem)] flex flex-col">
      <header className="relative flex items-center justify-between gap-4 py-5 px-5 md:px-8">
        <button onClick={() => onNavigate('home')} className="min-w-0 min-h-0" aria-label="LionnnLabs home">
          <img src="/logo.png" alt="LIONNN LABS" className="h-5 md:h-7 w-auto brightness-0" />
        </button>
        <div className="flex items-center gap-5 text-[11px] font-medium tracking-[0.2em] uppercase">
          <LanguageToggle dark />
          <BackButton onClick={() => onNavigate('home')} />
        </div>
              <SiteMenu current="reel" onNavigate={onNavigate} dark className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </header>
      <SiteMenu current="reel" onNavigate={onNavigate} dark className="lg:hidden relative z-10 px-5 pb-2" />
      <main className="flex-1 w-[min(1200px,calc(100%-32px))] mx-auto mt-[4vh] mb-[8vh]">
        <h1 className="font-wheel font-bold tracking-[-0.02em] leading-none text-[clamp(2.4rem,6vw,5rem)] mb-[0.5em]">Reel Director</h1>
        <div className="relative w-full aspect-video bg-[#111] overflow-hidden rounded-xl">
          {REEL_VIMEO_ID ? (
            <iframe
              src={`https://player.vimeo.com/video/${REEL_VIMEO_ID}?title=0&byline=0&portrait=0`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Reel Director"
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center text-[#7D7872] text-[11px] tracking-[0.28em] uppercase">
              {tr('Reel coming soon', 'Reel próximamente')}
            </div>
          )}
        </div>
      </main>
      <footer className="text-center text-neutral-600 text-[10.5px] tracking-[0.18em] uppercase pb-8">© LionnnLabs 2026</footer>
    </div>
    </FramedPage>
  );
}
