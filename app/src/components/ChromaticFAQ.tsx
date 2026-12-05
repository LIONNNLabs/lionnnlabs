import { useState } from 'react';
import { useLang } from '@/context/LanguageContext';

type QA = { q: [string, string]; a: [string, string] };

// Preguntas frecuentes de Chromatic (EN / ES). Edita el texto aquí.
const FAQ: QA[] = [
  {
    q: ['What camera profiles are supported?', '¿Qué perfiles de cámara son compatibles?'],
    a: [
      'Chromatic includes input presets for Sony, Canon, Panasonic, Fujifilm, DJI, Blackmagic and iPhone, plus a Rec.709 version for footage that is not shot in log.',
      'Chromatic incluye presets de entrada para Sony, Canon, Panasonic, Fujifilm, DJI, Blackmagic e iPhone, y una versión Rec.709 para material que no fue grabado en log.',
    ],
  },
  {
    q: ['What color management settings should I use in DaVinci Resolve?', '¿Qué configuración de color uso en DaVinci Resolve?'],
    a: [
      'Set your project to DaVinci YRGB (not color managed) with a Rec.709 Gamma 2.4 timeline and output. The Powergrade handles the conversions itself with its CST IN and CST OUT nodes.',
      'Configura tu proyecto en DaVinci YRGB (sin gestión de color), con timeline y salida en Rec.709 Gamma 2.4. El Powergrade hace las conversiones por sí mismo con sus nodos CST IN y CST OUT.',
    ],
  },
  {
    q: ['Does Chromatic work in Premiere Pro or Final Cut Pro?', '¿Chromatic funciona en Premiere Pro o Final Cut Pro?'],
    a: [
      'No. Powergrades are a DaVinci Resolve format, so Chromatic only works in DaVinci Resolve.',
      'No. Los Powergrades son un formato de DaVinci Resolve, así que Chromatic solo funciona en DaVinci Resolve.',
    ],
  },
  {
    q: ['Does it work in the free version of DaVinci Resolve?', '¿Funciona en la versión gratuita de DaVinci Resolve?'],
    a: [
      'Chromatic is built for DaVinci Resolve Studio. Most of the tree works in the free version, but Studio-only tools such as the noise reduction node will not render there. Those nodes come turned off, so you can leave them off.',
      'Chromatic está hecho para DaVinci Resolve Studio. La mayor parte del árbol funciona en la versión gratuita, pero las herramientas exclusivas de Studio, como el nodo de reducción de ruido, no se renderizan ahí. Esos nodos vienen apagados, así que puedes dejarlos así.',
    ],
  },
  {
    q: ['Do I use the .drx or the .dpx file?', '¿Uso el archivo .drx o el .dpx?'],
    a: [
      'Keep both in the same folder. The .drx file holds the grade and the .dpx file is the thumbnail you see in the Gallery. When you import, select the .drx.',
      'Guarda los dos en la misma carpeta. El .drx contiene el grade y el .dpx es la miniatura que ves en la Galería. Al importar, selecciona el .drx.',
    ],
  },
  {
    q: ['How do I install the Powergrade?', '¿Cómo instalo el Powergrade?'],
    a: [
      'In the Color page, open the Gallery, right-click the album list and choose Add PowerGrade Album. Right-click inside the album, choose Import and select the .drx files. Then right-click a still and choose Apply Grade (or Append Node Graph) on your clip. The tutorial video walks you through it step by step.',
      'En la página Color, abre la Galería, haz clic derecho en la lista de álbumes y elige Add PowerGrade Album. Haz clic derecho dentro del álbum, elige Import y selecciona los archivos .drx. Luego haz clic derecho en un still y elige Apply Grade (o Append Node Graph) sobre tu clip. El video tutorial te lo muestra paso a paso.',
    ],
  },
  {
    q: ['What will I receive with my purchase?', '¿Qué recibo con mi compra?'],
    a: [
      'The Chromatic Powergrade (.drx + .dpx), camera presets, 4 Film Print LUTs (Kodak 2383, Fuji 3513DI, Kodak 250D and Agfa Scala B&W), a tutorial video and an installation guide in PDF.',
      'El Powergrade Chromatic (.drx + .dpx), los presets de cámara, 4 Film Print LUTs (Kodak 2383, Fuji 3513DI, Kodak 250D y Agfa Scala B/N), un video tutorial y una guía de instalación en PDF.',
    ],
  },
  {
    q: ['Do I need any third-party plug-ins?', '¿Necesito plugins de terceros?'],
    a: [
      'No. Everything is built with DaVinci Resolve’s own tools.',
      'No. Todo está hecho con las herramientas propias de DaVinci Resolve.',
    ],
  },
  {
    q: ['Can I get a refund?', '¿Puedo pedir un reembolso?'],
    a: [
      'Because it is a digital product, refunds are only given if the file is damaged, you did not receive it, or you were charged twice, within 14 days. See our Terms for details.',
      'Al ser un producto digital, solo hay reembolso si el archivo está dañado, no lo recibiste o se te cobró dos veces, dentro de 14 días. Mira los detalles en nuestros Términos.',
    ],
  },
];

export function ChromaticFAQ() {
  const { tr } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-[#D2D2D2] bg-grain text-black px-5 md:px-10 pt-6 pb-20 md:pb-28">
      <div className="max-w-[60rem] mx-auto">
        <h2 className="font-raleway font-semibold text-3xl md:text-[2.6rem] leading-tight text-center tracking-[-0.01em]">
          {tr('Frequently Asked Questions', 'Preguntas frecuentes')}
        </h2>
        <ul className="mt-10 md:mt-14 border-t border-black/70">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-b border-black/70">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="min-w-0 min-h-0 w-full flex items-center justify-between gap-6 py-5 md:py-6 text-left font-raleway font-medium uppercase text-[13px] md:text-[15px] tracking-[0.06em]"
                >
                  <span>{tr(item.q[0], item.q[1])}</span>
                  <svg
                    width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"
                    className="shrink-0 transition-transform duration-300"
                    style={{ transform: `rotate(${isOpen ? 45 : 0}deg)` }}
                  >
                    <path d="M9 1v16M1 9h16" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="font-raleway font-light text-sm md:text-[15px] leading-relaxed max-w-[46rem] pb-6 pr-10">
                      {tr(item.a[0], item.a[1])}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
