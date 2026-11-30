/*
 * Transición "cámara que entra por la palabra".
 * Dibuja la home (fondo crema + forma azul) en un solo <canvas> con la
 * palabra recortada como ventana. Detrás ya está la página nueva.
 * Luego el canvas se agranda (solo transform, va por GPU) desde un punto
 * dentro de una letra, hasta que la ventana llena la pantalla.
 */

const CREAM = '#ECE8DF';
type Stop = [number, string];

function blob(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, stops: Stop[]) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(rx, ry);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

// Mismos valores que .home-aura en index.css
function drawAura(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, w, h);
  const mobile = w <= 768;
  const u = mobile ? w / 100 : Math.min(w, h) / 100;
  const L = (a: number, b: number) => (mobile ? b : a) * u;
  const x = w / 2;
  blob(ctx, x, h * (mobile ? 0.68 : 0.70), L(40, 64), L(36, 42), [[0, 'rgba(130,155,220,.5)'], [1, 'rgba(130,155,220,0)']]);
  blob(ctx, x, h * (mobile ? 0.36 : 0.34), L(46, 70), L(40, 46), [[0, 'rgba(160,178,225,.6)'], [1, 'rgba(160,178,225,0)']]);
  blob(ctx, x, h * (mobile ? 0.61 : 0.62), L(25, 42), L(23, 29), [[0, 'rgba(20,34,115,.95)'], [0.4, 'rgba(36,60,150,.6)'], [1, 'rgba(60,90,180,0)']]);
  blob(ctx, x, h * (mobile ? 0.43 : 0.42), L(26, 44), L(24, 30), [[0, 'rgba(18,30,105,.95)'], [0.4, 'rgba(30,50,140,.6)'], [1, 'rgba(60,90,180,0)']]);
  blob(ctx, x, h * 0.52, L(10, 18), L(5, 9), [[0, 'rgba(10,10,24,.95)'], [1, 'rgba(10,10,24,0)']]);
}

export function portalThroughWord(wordEl: HTMLElement, swap: () => void, duration = 1100) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const textNode = Array.from(wordEl.childNodes).find((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
  if (reduce || !textNode) { swap(); return; }

  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const cs = getComputedStyle(wordEl);
  const fontSize = parseFloat(cs.fontSize);
  const font = `${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
  const text = textNode.textContent!.trim();

  const range = document.createRange();
  range.selectNodeContents(textNode);
  const r = range.getBoundingClientRect();

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  Object.assign(canvas.style, {
    position: 'fixed', inset: '0', width: `${w}px`, height: `${h}px`, zIndex: '9999',
    pointerEvents: 'none', willChange: 'transform, opacity',
  } as CSSStyleDeclaration);
  const ctx = canvas.getContext('2d');
  if (!ctx) { swap(); return; }
  ctx.scale(dpr, dpr);
  drawAura(ctx, w, h);

  // Recortar la palabra (ventana)
  ctx.font = font;
  try { (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = cs.letterSpacing; } catch { /* opcional */ }
  ctx.textBaseline = 'alphabetic';
  const m = ctx.measureText(text);
  const asc = m.fontBoundingBoxAscent ?? fontSize * 0.8;
  const desc = m.fontBoundingBoxDescent ?? fontSize * 0.2;
  const baseline = r.top + (r.height - (asc + desc)) / 2 + asc;
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = '#000';
  ctx.fillText(text, r.left, baseline);
  ctx.globalCompositeOperation = 'source-over';

  // Punto dentro de una letra (zona gruesa) más cercano al centro de la palabra
  const probe = document.createElement('canvas');
  const pw = Math.ceil(r.width) + 4, ph = Math.ceil(r.height) + 4;
  probe.width = pw; probe.height = ph;
  const pc = probe.getContext('2d', { willReadFrequently: true });
  let ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  if (pc) {
    pc.font = font;
    try { (pc as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = cs.letterSpacing; } catch { /* opcional */ }
    pc.fillText(text, 2, baseline - r.top + 2);
    const data = pc.getImageData(0, 0, pw, ph).data;
    const filled = (px: number, py: number) => px >= 0 && py >= 0 && px < pw && py < ph && data[(py * pw + px) * 4 + 3] > 200;
    const t = Math.max(2, Math.round(fontSize * 0.05));
    const cx = pw / 2, cy = ph / 2;
    let best = Infinity;
    for (let py = 0; py < ph; py += 2) {
      for (let px = 0; px < pw; px += 2) {
        if (!filled(px, py)) continue;
        if (!(filled(px - t, py) && filled(px + t, py) && filled(px, py - t) && filled(px, py + t))) continue;
        const d = (px - cx) ** 2 + (py - cy) ** 2 * 4;
        if (d < best) { best = d; ox = r.left + px - 2; oy = r.top + py - 2; }
      }
    }
  }

  canvas.style.transformOrigin = `${ox}px ${oy}px`;
  canvas.style.transform = 'scale(1)';
  document.body.appendChild(canvas);

  // La página nueva aparece detrás de la ventana
  swap();

  const scale = Math.max(w, h) / Math.max(4, fontSize * 0.08) * 2;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      canvas.style.transition = `transform ${duration}ms cubic-bezier(.75,0,.2,1), opacity 250ms ease ${duration - 250}ms`;
      canvas.style.transform = `scale(${scale})`;
      canvas.style.opacity = '0';
    });
  });
  window.setTimeout(() => canvas.remove(), duration + 100);
}
