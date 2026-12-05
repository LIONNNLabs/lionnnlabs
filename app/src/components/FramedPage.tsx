/*
 * Mismo fondo que la home: marco negro con un panel gris redondeado.
 * Úsalo en las páginas tipo "ventana" (Contacto, Términos, Checkout).
 */
export const FRAME_OUTER = '#0B0B0B';
export const FRAME_PANEL = '#D5D3D0';

export function FramedPage({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="min-h-screen w-full p-2.5 md:p-8" style={{ background: FRAME_OUTER }}>
      <div
        className={`relative min-h-[calc(100vh-1.25rem)] md:min-h-[calc(100vh-4rem)] w-full rounded-[18px] md:rounded-[28px] overflow-hidden text-[#111] ${className}`}
        style={{ background: FRAME_PANEL }}
      >
        <div className="panel-grain" aria-hidden="true" />
        <div className="relative z-[1]">{children}</div>
      </div>
    </div>
  );
}
