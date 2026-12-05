import { FramedPage } from '@/components/FramedPage';
import { SiteMenu } from '@/components/SiteMenu';
import { useLang, LanguageToggle } from '@/context/LanguageContext';
import { BackButton } from '@/components/BackButton';

interface TermsPageProps {
  onNavigate: (page: string) => void;
}

const UPDATED = { en: 'December 5, 2026', es: '5 de diciembre de 2026' };
const EMAIL = 'support@lionnnlabs.com';

type Section = { id: string; en: string; es: string; body: { en: string; es: string }[] };

const SECTIONS: Section[] = [
  {
    id: 'products', en: 'What we sell', es: 'Qué vendemos',
    body: [
      { en: 'LionnnLabs creates digital tools for filmmakers and editors: DaVinci Resolve Studio PowerGrades, LUTs, sound effects and related guides. Everything is delivered as a download. Nothing is shipped.',
        es: 'LionnnLabs crea herramientas digitales para cineastas y editores: PowerGrades para DaVinci Resolve Studio, LUTs, efectos de sonido y guías relacionadas. Todo se entrega como descarga. No enviamos nada físico.' },
      { en: 'Each product page lists what is included, the file formats and the software it was made for. Please read it before buying.',
        es: 'Cada página de producto indica qué incluye, los formatos de archivo y el software para el que fue hecho. Léela antes de comprar.' },
    ],
  },
  {
    id: 'license', en: 'Your license', es: 'Tu licencia',
    body: [
      { en: 'When you buy a product you get a personal, non-exclusive and non-transferable license to use it in as many projects as you like, personal or commercial: films, music videos, ads, YouTube, social media and client work.',
        es: 'Al comprar un producto recibes una licencia personal, no exclusiva e intransferible para usarlo en todos los proyectos que quieras, personales o comerciales: películas, videoclips, publicidad, YouTube, redes sociales y trabajos para clientes.' },
      { en: 'Your finished videos are yours. You can deliver graded footage or videos with our sounds to your clients without paying anything extra.',
        es: 'Tus videos terminados son tuyos. Puedes entregar a tus clientes material gradeado o videos con nuestros sonidos sin pagar nada extra.' },
      { en: 'One purchase covers one person. A studio or team with several editors needs one license per editor who uses the files.',
        es: 'Una compra cubre a una persona. Un estudio o equipo con varios editores necesita una licencia por cada editor que use los archivos.' },
    ],
  },
  {
    id: 'not-allowed', en: 'What you can’t do', es: 'Lo que no puedes hacer',
    body: [
      { en: 'You can’t resell, share, give away, rent or upload the files themselves (the .drx, .cube, audio files or guides), on their own or inside another pack, template, preset or library, whether paid or free.',
        es: 'No puedes revender, compartir, regalar, alquilar ni subir los archivos en sí (los .drx, .cube, audios o guías), ni solos ni dentro de otro pack, plantilla, preset o librería, sea de pago o gratis.' },
      { en: 'You can’t present the products, or modified versions of them, as your own creation.',
        es: 'No puedes presentar los productos, ni versiones modificadas de ellos, como creación tuya.' },
      { en: 'If we find a license being misused, we may cancel it and block access to future downloads.',
        es: 'Si detectamos un uso indebido de la licencia, podemos cancelarla y bloquear el acceso a futuras descargas.' },
    ],
  },
  {
    id: 'delivery', en: 'Download and delivery', es: 'Descarga y entrega',
    body: [
      { en: 'After your payment is confirmed you will receive a download link by email. If it doesn’t arrive within 24 hours, check your spam folder and then write to us.',
        es: 'Cuando se confirme tu pago recibirás un enlace de descarga por correo. Si no llega en 24 horas, revisa tu carpeta de spam y luego escríbenos.' },
      { en: 'Please save a backup of your files. If you lose them, write to us with your order details and we’ll help you get them back.',
        es: 'Guarda una copia de seguridad de tus archivos. Si los pierdes, escríbenos con los datos de tu pedido y te ayudaremos a recuperarlos.' },
    ],
  },
  {
    id: 'compatibility', en: 'Compatibility', es: 'Compatibilidad',
    body: [
      { en: 'PowerGrades are made for DaVinci Resolve Studio (the paid version). Some tools inside them may not work in the free version of DaVinci Resolve. Check the requirements on each product page.',
        es: 'Los PowerGrades están hechos para DaVinci Resolve Studio (la versión de pago). Algunas herramientas que incluyen pueden no funcionar en la versión gratuita de DaVinci Resolve. Revisa los requisitos en cada página de producto.' },
      { en: 'Results depend on your footage, camera settings and exposure. Before-and-after images show examples, not a guaranteed result on every shot.',
        es: 'Los resultados dependen de tu material, la configuración de tu cámara y la exposición. Las imágenes de antes y después muestran ejemplos, no un resultado garantizado en cada plano.' },
    ],
  },
  {
    id: 'refunds', en: 'Payments and refunds', es: 'Pagos y reembolsos',
    body: [
      { en: 'Prices are shown in US dollars. Payments are handled by a secure third-party payment provider. LionnnLabs never sees or stores your card details.',
        es: 'Los precios se muestran en dólares estadounidenses. Los pagos los procesa un proveedor de pagos externo y seguro. LionnnLabs nunca ve ni guarda los datos de tu tarjeta.' },
      { en: 'Because digital files can’t be returned once downloaded, sales are generally final.',
        es: 'Como los archivos digitales no se pueden devolver una vez descargados, en general las ventas son finales.' },
      { en: 'We will refund or replace your purchase if: the file is damaged or doesn’t open, you never received it, or you were charged twice. Write to us within 14 days of your purchase and we’ll fix it.',
        es: 'Te devolvemos el dinero o reemplazamos tu compra si: el archivo está dañado o no abre, nunca lo recibiste, o se te cobró dos veces. Escríbenos dentro de los 14 días siguientes a tu compra y lo solucionamos.' },
      { en: 'If something is wrong, please contact us before opening a dispute with your bank. Most problems are solved in a day.',
        es: 'Si algo está mal, contáctanos antes de abrir un reclamo con tu banco. La mayoría de problemas se resuelven en un día.' },
    ],
  },
  {
    id: 'ip', en: 'Ownership', es: 'Propiedad intelectual',
    body: [
      { en: 'All products, names (including Chromatic), images, videos and texts on this site belong to LionnnLabs. Buying a product gives you the right to use it under this license, not ownership of it.',
        es: 'Todos los productos, nombres (incluido Chromatic), imágenes, videos y textos de este sitio pertenecen a LionnnLabs. Comprar un producto te da derecho a usarlo según esta licencia, no la propiedad del producto.' },
    ],
  },
  {
    id: 'privacy', en: 'Your data', es: 'Tus datos',
    body: [
      { en: 'We only ask for the information needed to process your order and send your files, mainly your name and email. We don’t sell your data.',
        es: 'Solo pedimos los datos necesarios para procesar tu pedido y enviarte los archivos, principalmente tu nombre y correo. No vendemos tus datos.' },
      { en: 'If you agree to receive news and launches, you can unsubscribe at any time from the link in each email.',
        es: 'Si aceptas recibir novedades y lanzamientos, puedes darte de baja en cualquier momento desde el enlace de cada correo.' },
    ],
  },
  {
    id: 'liability', en: 'Liability', es: 'Responsabilidad',
    body: [
      { en: 'Products are provided as they are described on their page. LionnnLabs is not responsible for lost data, project delays or other indirect damages that come from using them. In any case, our total responsibility is limited to the amount you paid for the product.',
        es: 'Los productos se entregan tal como se describen en su página. LionnnLabs no se responsabiliza por pérdida de datos, retrasos en proyectos u otros daños indirectos derivados de su uso. En cualquier caso, nuestra responsabilidad total se limita al monto que pagaste por el producto.' },
      { en: 'Nothing in these terms limits the rights you have as a consumer under the laws that apply to you.',
        es: 'Nada en estos términos limita los derechos que tienes como consumidor según las leyes que te apliquen.' },
    ],
  },
  {
    id: 'law', en: 'Applicable law', es: 'Ley aplicable',
    body: [
      { en: 'LionnnLabs is based in Lima, Peru. These terms are governed by the laws of Peru.',
        es: 'LionnnLabs tiene su sede en Lima, Perú. Estos términos se rigen por las leyes del Perú.' },
    ],
  },
  {
    id: 'changes', en: 'Changes', es: 'Cambios',
    body: [
      { en: 'We may update these terms when we add products or change how the store works. The date at the top shows the latest version. Each purchase is covered by the terms in force on the day you made it.',
        es: 'Podemos actualizar estos términos cuando agreguemos productos o cambiemos cómo funciona la tienda. La fecha de arriba indica la última versión. Cada compra se rige por los términos vigentes el día en que la hiciste.' },
    ],
  },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
  const { tr, lang } = useLang();
  const L = (o: { en: string; es: string }) => (lang === 'es' ? o.es : o.en);

  return (
    <FramedPage className="text-neutral-950 font-raleway">
      <header className="relative flex items-center justify-between px-5 md:px-11 py-5">
        <button onClick={() => onNavigate('home')} className="min-w-0 min-h-0" aria-label="LionnnLabs home">
          <img src="/logo.png" alt="LIONNN LABS" className="h-6 md:h-7 w-auto brightness-0" />
        </button>
        <div className="flex items-center gap-5 text-[11px] font-medium tracking-[0.2em] uppercase">
          <LanguageToggle dark />
          <BackButton onClick={() => onNavigate('home')} />
        </div>
              <SiteMenu current="terms" onNavigate={onNavigate} dark className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </header>
      <SiteMenu current="terms" onNavigate={onNavigate} dark className="lg:hidden relative z-10 px-5 pb-2" />

      <main className="px-5 md:px-11 pt-10 md:pt-16 pb-24 max-w-[60rem] mx-auto">
        <p className="text-[11px] tracking-[0.25em] uppercase text-neutral-600">
          {tr('Last updated', 'Última actualización')}: {L(UPDATED)}
        </p>
        <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          {tr('Terms & Conditions', 'Términos y condiciones')}
        </h1>
        <p className="mt-6 text-base md:text-lg leading-relaxed max-w-[42rem]">
          {tr(
            'These terms explain how you can use what you buy at lionnnlabs.com. By making a purchase you agree to them. We kept them short and in plain language.',
            'Estos términos explican cómo puedes usar lo que compras en lionnnlabs.com. Al hacer una compra los aceptas. Los escribimos cortos y en lenguaje simple.'
          )}
        </p>

        <nav className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label={tr('Sections', 'Secciones')}>
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-950">
              {L(s)}
            </a>
          ))}
        </nav>

        <div className="mt-14 divide-y divide-neutral-400/60 border-t border-neutral-400/60">
          {SECTIONS.map((s, i) => (
            <section key={s.id} id={s.id} className="grid md:grid-cols-[14rem_1fr] gap-3 md:gap-10 py-9 scroll-mt-6">
              <h2 className="text-lg font-bold">
                <span className="text-neutral-500 font-medium mr-2 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                {L(s)}
              </h2>
              <div className="space-y-4 text-[0.95rem] leading-relaxed min-w-0">
                {s.body.map((p, j) => <p key={j}>{L(p)}</p>)}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 bg-neutral-950 text-white rounded-2xl p-7 md:p-9">
          <p className="text-lg font-bold">{tr('Questions?', '¿Preguntas?')}</p>
          <p className="mt-2 text-white/80 text-sm">
            {tr('Write to us and we’ll reply as soon as we can.', 'Escríbenos y te responderemos lo antes posible.')}
          </p>
          <a href={`mailto:${EMAIL}`} className="mt-4 inline-block text-[#F2CF45] underline underline-offset-4">{EMAIL}</a>
        </div>
      </main>
    </FramedPage>
  );
}
