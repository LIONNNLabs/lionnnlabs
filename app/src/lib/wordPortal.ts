/*
 * Transición "cámara que entra por la palabra".
 * Un <svg> a pantalla completa reproduce la home (fondo crema + forma azul)
 * con la palabra recortada como ventana; detrás ya está la página nueva.
 * El zoom se hace dentro del SVG (vector), así las letras se mantienen
 * nítidas a cualquier tamaño.
 */

const CREAM = '#ECE8DF';

const SVGNS = 'http://www.w3.org/2000/svg';
const el = (tag: string, attrs: Record<string, string | number>, parent?: Element) => {
  const n = document.createElementNS(SVGNS, tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, String(v)));
  parent?.appendChild(n);
  return n;
};

// Mismos valores que .home-aura en index.css
function auraEllipses(w: number, h: number) {
  const mobile = w <= 768;
  const u = mobile ? w / 100 : Math.min(w, h) / 100;
  const L = (a: number, b: number) => (mobile ? b : a) * u;
  const x = w / 2;
  return [
    { cx: x, cy: h * (mobile ? 0.68 : 0.70), rx: L(40, 64), ry: L(36, 42), stops: [[0, '130,155,220', 0.5], [1, '130,155,220', 0]] },
    { cx: x, cy: h * (mobile ? 0.36 : 0.34), rx: L(46, 70), ry: L(40, 46), stops: [[0, '160,178,225', 0.6], [1, '160,178,225', 0]] },
    { cx: x, cy: h * (mobile ? 0.61 : 0.62), rx: L(25, 42), ry: L(23, 29), stops: [[0, '20,34,115', 0.95], [0.4, '36,60,150', 0.6], [1, '60,90,180', 0]] },
    { cx: x, cy: h * (mobile ? 0.43 : 0.42), rx: L(26, 44), ry: L(24, 30), stops: [[0, '18,30,105', 0.95], [0.4, '30,50,140', 0.6], [1, '60,90,180', 0]] },
    { cx: x, cy: h * 0.52, rx: L(10, 18), ry: L(5, 9), stops: [[0, '10,10,24', 0.95], [1, '10,10,24', 0]] },
  ] as { cx: number; cy: number; rx: number; ry: number; stops: [number, string, number][] }[];
}

/** Fundido a negro: oscurece, cambia de página y vuelve a aclarar. */
function dipToBlack(swap: () => void) {
  const v = document.createElement('div');
  Object.assign(v.style, { position: 'fixed', inset: '0', zIndex: '9999', background: '#0B0B0B', opacity: '0', transition: 'opacity 220ms ease-in', pointerEvents: 'none' });
  document.body.appendChild(v);
  requestAnimationFrame(() => requestAnimationFrame(() => { v.style.opacity = '1'; }));
  setTimeout(() => {
    swap();
    window.scrollTo(0, 0);
    v.style.transition = 'opacity 380ms ease-out';
    requestAnimationFrame(() => requestAnimationFrame(() => { v.style.opacity = '0'; }));
    setTimeout(() => v.remove(), 450);
  }, 240);
}

const easeInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

/** Fondo plano con marco: un color exterior y un panel redondeado adentro. */
export type FramedScene = { outer: string; panel: string; inset: number; radius: number; image?: string };

export function portalThroughWord(wordEl: HTMLElement, swap: () => void, duration = 1700, framed?: FramedScene) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const textNode = Array.from(wordEl.childNodes).find((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
  if (reduce || !textNode) { swap(); return; }

  // En celular/tablet el efecto de la palabra no se ve bien: usamos un
  // "fundido a negro" corto (como un corte de cine) y listo.
  const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth <= 768;
  if (touch) { dipToBlack(swap); return; }

  const w = window.innerWidth;
  const h = window.innerHeight;
  const cs = getComputedStyle(wordEl);
  const fontSize = parseFloat(cs.fontSize);
  const font = `${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
  const text = textNode.textContent!.trim();

  const range = document.createRange();
  range.selectNodeContents(textNode);
  const r = range.getBoundingClientRect();

  // Línea base del texto
  const probe = document.createElement('canvas');
  const pw = Math.ceil(r.width) + 4, ph = Math.ceil(r.height) + 4;
  probe.width = pw; probe.height = ph;
  const pc = probe.getContext('2d', { willReadFrequently: true });
  let baseline = r.top + r.height * 0.78;
  let ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  if (pc) {
    pc.font = font;
    try { (pc as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = cs.letterSpacing; } catch { /* opcional */ }
    const m = pc.measureText(text);
    const asc = m.fontBoundingBoxAscent ?? fontSize * 0.8;
    const desc = m.fontBoundingBoxDescent ?? fontSize * 0.2;
    baseline = r.top + (r.height - (asc + desc)) / 2 + asc;
    // Punto dentro de una letra (zona gruesa) más cercano al centro de la palabra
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

  // SVG: home con la palabra como ventana
  const svg = el('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` });
  Object.assign((svg as SVGSVGElement).style, { position: 'fixed', inset: '0', zIndex: '9999', pointerEvents: 'none' });
  const defs = el('defs', {}, svg);
  const BIG = 1e6;
  const mask = el('mask', { id: 'lnl-portal-mask', maskUnits: 'userSpaceOnUse', x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG }, defs);
  el('rect', { x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG, fill: '#fff' }, mask);
  const label = el('text', {
    x: r.left, y: baseline, fill: '#000',
    'font-family': cs.fontFamily, 'font-weight': cs.fontWeight, 'font-size': fontSize,
    'letter-spacing': cs.letterSpacing === 'normal' ? 0 : cs.letterSpacing,
  }, mask);
  label.textContent = text;

  const cam = el('g', {}, svg);
  const scene = el('g', { mask: 'url(#lnl-portal-mask)' }, cam);
  if (framed) {
    el('rect', { x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG, fill: framed.outer }, scene);
    el('rect', { x: framed.inset, y: framed.inset, width: w - 2 * framed.inset, height: h - 2 * framed.inset, rx: framed.radius, fill: framed.panel }, scene);
    if (framed.image) {
      const clip = el('clipPath', { id: 'lnl-panel-clip' }, defs);
      el('rect', { x: framed.inset, y: framed.inset, width: w - 2 * framed.inset, height: h - 2 * framed.inset, rx: framed.radius }, clip);
      el('image', { href: framed.image, x: framed.inset, y: framed.inset, width: w - 2 * framed.inset, height: h - 2 * framed.inset, preserveAspectRatio: 'xMidYMid slice', 'clip-path': 'url(#lnl-panel-clip)' }, scene);
    }
  } else {
    el('rect', { x: -BIG, y: -BIG, width: 2 * BIG, height: 2 * BIG, fill: CREAM }, scene);
    auraEllipses(w, h).forEach((e, i) => {
      const id = `lnl-aura-${i}`;
      const g = el('radialGradient', { id }, defs);
      e.stops.forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': `rgb(${c})`, 'stop-opacity': a }, g));
      el('ellipse', { cx: e.cx, cy: e.cy, rx: e.rx, ry: e.ry, fill: `url(#${id})` }, scene);
    });
  }

  document.body.appendChild(svg);
  swap(); // la página nueva aparece detrás de la ventana

  // Zoom exponencial: velocidad que se siente constante, empieza y termina suave
  // Escala justa para que el trazo de la letra cubra la pantalla al final
  const maxScale = (Math.hypot(w, h) * 1.6) / Math.max(3, fontSize * 0.1);
  const lnMax = Math.log(maxScale);
  const t0 = performance.now();
  const frame = (now: number) => {
    const t = Math.min(1, (now - t0) / duration);
    const s = Math.exp(lnMax * easeInOut(t));
    cam.setAttribute('transform', `translate(${ox} ${oy}) scale(${s}) translate(${-ox} ${-oy})`);
    (svg as SVGSVGElement).style.opacity = t > 0.9 ? String(1 - (t - 0.9) / 0.1) : '1';
    if (t < 1) requestAnimationFrame(frame);
    else svg.remove();
  };
  requestAnimationFrame(frame);
}
