/* =====================================================================
   1. CONFIGURACIÓN  (cambia estos valores para ajustar el juego)
   ===================================================================== */
const CONFIG = {
  ANCHO: 480,                 // ancho lógico del lienzo
  CAMARA: 8,                  // distancia de la cámara (controla la perspectiva)
  Z_APARICION: 90,            // profundidad a la que aparecen los obstáculos
  Z_LEJOS: 150,               // hasta dónde se dibuja la calle
  ANCHO_CARRIL: 130,

  VEL_INICIAL: 22,            // metros por segundo
  VEL_INCREMENTO: 3.5,        // aumento por nivel
  VEL_MAXIMA: 50,
  SEGUNDOS_POR_NIVEL: 30,     // cada cuánto sube la velocidad

  GRAVEDAD: 2200,
  FUERZA_SALTO: 740,
  FUERZA_SUPERSALTO: 1060,    // con Turbo
  DURACION_DESLIZ: 0.75,
  ALTO_NORMAL: 125,           // altura de la caja de colisión
  ALTO_AGACHADO: 55,
  INVULNERABLE: 1.5,          // segundos de gracia tras perder el casco

  PUNTOS_MONEDA: 10,
  PUNTOS_FAJO: 50,
  PUNTOS_POR_UN_PELO: 50,     // bono por pasar un obstáculo derrapando

  // Forma de la carretera
  CURVA_MAXIMA: 0.55,         // 0 = siempre recta
  RELIEVE: 300,               // altura de las subidas y bajadas (0 = plano)
  LARGO_TRAMO: 120,           // metros de cada curva o colina
  LARGO_ZONA: 450,            // metros de cada zona de la ciudad
};

// Potenciadores: nombre, color, duración en segundos
const POTENCIADORES = {
  iman:  { nombre: 'IMÁN DE PLATA',  color: '#ff4d6d', duracion: 9  },
  turbo: { nombre: 'TURBO NITRO',    color: '#2ee6a6', duracion: 10 },
  doble: { nombre: 'PUNTOS x2',      color: '#ffd23f', duracion: 12 },
  casco: { nombre: 'CASCO BLINDADO', color: '#4cc9f0', duracion: 20 },
};

// Tipos de obstáculo. base/tope = franja vertical que ocupan.
// factor > 1 hace que se acerquen más rápido (las balas).
const TIPOS = {
  balaMedia: { base: 40, tope: 70,  fondo: 1.2, factor: 1.3, esBala: true  },  // SALTAR
  balaAlta:  { base: 85, tope: 125, fondo: 1.2, factor: 1.3, esBala: true  },  // AGACHARSE
  valla:     { base: 0,  tope: 60,  fondo: 0.8, factor: 1,   esBala: false },  // SALTAR
  porton:    { base: 80, tope: 200, fondo: 0.8, factor: 1,   esBala: false },  // AGACHARSE
  patrulla:  { base: 0,  tope: 170, fondo: 3.0, factor: 1,   esBala: false },  // CAMBIAR CARRIL (o turbo)
};

/* =====================================================================
   2. LIENZO Y UTILIDADES
   ===================================================================== */
const lienzo = document.getElementById('juego');
let ctx = lienzo.getContext('2d', { alpha: false });   // (let: se cambia un instante para dibujar imágenes)
const W = CONFIG.ANCHO;
let H = 800, HORIZONTE = 288, SUELO = 670;
/* Calidad gráfica: el teléfono arranca más ligero y la calidad baja sola (y se recuerda) si va lento. */
const MOVIL = /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent || '') || ((navigator.maxTouchPoints || 0) > 1 && (window.innerWidth || 1000) < 900);
let CALIDAD = (() => {
  let g = MOVIL ? ((navigator.hardwareConcurrency || 4) >= 8 && (navigator.deviceMemory || 4) >= 6 ? .8 : .66) : 1;
  try { const s = parseFloat(localStorage.getItem('malandrito_calidad')); if (s >= .4 && s <= 1) g = Math.min(g, s); } catch (e) {}
  return g;
})();

/** Ajusta el lienzo a la ventana manteniendo la proporción. */
function redimensionar() {
  const vw = window.innerWidth || W, vh = window.innerHeight || 800;
  H = Math.round(Math.min(1040, Math.max(800, W * vh / vw)));
  HORIZONTE = Math.round(H * 0.36);
  SUELO = H - 130;
  const escala = Math.min(vw / W, vh / H);
  const dpr = MOVIL ? Math.min(window.devicePixelRatio || 1, 1.25) * (.7 + .3 * CALIDAD) : Math.min(window.devicePixelRatio || 1, 2) * CALIDAD;   // en el teléfono la resolución casi no baja; lo que baja son los efectos
  lienzo.style.width = (W * escala) + 'px';
  lienzo.style.height = (H * escala) + 'px';
  lienzo.width = Math.round(W * escala * dpr);
  lienzo.height = Math.round(H * escala * dpr);
  ctx.setTransform(lienzo.width / W, 0, 0, lienzo.height / H, 0, 0);
}

const TAU = Math.PI * 2;
const azar = (a, b) => a + Math.random() * (b - a);
const elegir = lista => lista[Math.floor(Math.random() * lista.length)];
const limitar = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const suave = t => { t = limitar(t, 0, 1); return t * t * (3 - 2 * t); };
const modulo = (a, n) => ((a % n) + n) % n;
const mezclar = lista => lista.sort(() => Math.random() - 0.5);
/** Número pseudoaleatorio estable (la ciudad siempre se ve igual en el mismo punto). */
const ruido = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/** Mezcla dos colores #rrggbb. */
function mezclaColor(a, b, t) {
  const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
  const r = Math.round(lerp(x >> 16, y >> 16, t));
  const g = Math.round(lerp((x >> 8) & 255, (y >> 8) & 255, t));
  const bl = Math.round(lerp(x & 255, y & 255, t));
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
}

/* ---------- Primitivas de dibujo (admiten cualquier contexto) ---------- */
function rutaR(c, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function rectR(c, x, y, w, h, r, color) { rutaR(c, x, y, w, h, r); c.fillStyle = color; c.fill(); }
function circulo(c, x, y, r, color) {
  c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fillStyle = color; c.fill();
}
function elipse(c, x, y, rx, ry, color, giro = 0) {
  c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), giro, 0, TAU); c.fillStyle = color; c.fill();
}
function poligono(c, puntos, color) {
  c.beginPath();
  c.moveTo(puntos[0][0], puntos[0][1]);
  for (let i = 1; i < puntos.length; i++) c.lineTo(puntos[i][0], puntos[i][1]);
  c.closePath(); c.fillStyle = color; c.fill();
}
function linea(c, puntos, color, grosor) {
  c.beginPath();
  c.moveTo(puntos[0][0], puntos[0][1]);
  for (let i = 1; i < puntos.length; i++) c.lineTo(puntos[i][0], puntos[i][1]);
  c.strokeStyle = color; c.lineWidth = grosor; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
}
/** Degradado lineal rápido: paradas = [[posición, color], ...] */
function degradado(c, x0, y0, x1, y1, paradas) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [p, col] of paradas) g.addColorStop(p, col);
  return g;
}
const FUENTE = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
function texto(t, x, y, tam, color = '#fff', alinear = 'center', c = ctx, cursiva = false) {
  c.font = `${cursiva ? 'italic ' : ''}900 ${tam}px ${FUENTE}`;
  c.textAlign = alinear; c.textBaseline = 'middle';
  c.lineWidth = Math.max(2, tam / 7); c.lineJoin = 'round';
  c.strokeStyle = 'rgba(6,2,14,.72)'; c.strokeText(t, x, y);
  c.fillStyle = color; c.fillText(t, x, y);
}

/* ---------- Imágenes generadas por código (se dibujan una sola vez) ---------- */
function crearImagen(ancho, alto, pintar) {
  const i = document.createElement('canvas');
  i.width = ancho; i.height = alto;
  pintar(i.getContext('2d'), ancho, alto);
  return i;
}
const cacheBrillos = {};
/** Resplandor circular de un color (#rrggbb), listo para reutilizar. */
function imagenBrillo(color) {
  return cacheBrillos[color] || (cacheBrillos[color] = crearImagen(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, color + 'ff'); g.addColorStop(0.35, color + '77'); g.addColorStop(1, color + '00');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  }));
}
/** Luz aditiva (efecto de neón / destello). */
function luz(x, y, radio, color, alfa = 1, radioY = radio, c = ctx) {
  if (alfa <= 0.01 || radio <= 0.5) return;
  const antesAlfa = c.globalAlpha, antesModo = c.globalCompositeOperation;
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = antesAlfa * Math.min(1, alfa);
  c.drawImage(imagenBrillo(color), x - radio, y - radioY, radio * 2, radioY * 2);
  c.globalAlpha = antesAlfa; c.globalCompositeOperation = antesModo;
}

/* =====================================================================
   VOLUMEN 2.5D: un dibujo plano gana relieve con sombreado direccional,
   oscurecimiento en la base, contorno, "extrusión" hacia atrás (grosor)
   y un filo de luz en el borde iluminado. Funciona sobre cualquier dibujo.
   ===================================================================== */
const _aux = {};
function _lienzoAux(k, w, h) {
  const c = _aux[k] || (_aux[k] = document.createElement('canvas'));
  if (c.width < w || c.height < h) { c.width = Math.max(c.width, w); c.height = Math.max(c.height, h); }
  return c;
}
/** Sombreado interno: luz desde la izquierda-arriba, sombra a la derecha y abajo. */
function _sombrear(ca, pw, ph, o) {
  ca.setTransform(1, 0, 0, 1, 0, 0);
  ca.globalCompositeOperation = 'source-atop';
  const f = o.fuerza ?? 1, l = o.luz ?? -1;
  ca.fillStyle = degradado(ca, l < 0 ? 0 : pw, 0, l < 0 ? pw : 0, 0,
    [[0, `rgba(255,228,196,${.17 * f})`], [.42, 'rgba(255,255,255,0)'], [1, `rgba(14,0,40,${.30 * f})`]]);
  ca.fillRect(0, 0, pw, ph);
  ca.fillStyle = degradado(ca, 0, ph * .5, 0, ph, [[0, 'rgba(10,0,30,0)'], [1, `rgba(10,0,30,${.30 * f})`]]);
  ca.fillRect(0, 0, pw, ph);
  ca.fillStyle = degradado(ca, 0, 0, 0, ph * .22, [[0, `rgba(255,240,220,${.12 * f})`], [1, 'rgba(255,240,220,0)']]);
  ca.fillRect(0, 0, pw, ph);
  ca.globalCompositeOperation = 'source-over';
}
/** Compone capas: grosor (extrusión), contorno, dibujo y filo de luz (con sombras del lienzo: pocas operaciones). */
function _capasVolumen(dest, A, pw, ph, dx, dy, dw, dh, px, o) {
  const g = o.contorno ?? 1.5, luzIzq = (o.luz ?? -1) < 0, sx = luzIzq ? 1 : -1, grosor = o.grosor ?? 3;
  const a0 = dest.globalAlpha;
  dest.shadowColor = 'rgba(10,2,24,.78)'; dest.shadowBlur = 0;      // grosor hacia atrás
  dest.shadowOffsetX = sx * g * .8 * grosor * px; dest.shadowOffsetY = g * 1.1 * grosor * px;
  dest.drawImage(A, 0, 0, pw, ph, dx, dy, dw, dh);
  dest.shadowColor = 'rgba(10,2,24,.95)'; dest.shadowBlur = 0;       // contorno oscuro (sin desenfoque: más rápido)
  for (const [ox, oy] of [[-1, -1], [1, 1]]) {
    dest.shadowOffsetX = ox * g * px; dest.shadowOffsetY = oy * g * px;
    dest.drawImage(A, 0, 0, pw, ph, dx, dy, dw, dh);
  }
  dest.shadowOffsetX = 0; dest.shadowOffsetY = 0;
  dest.shadowColor = 'rgba(0,0,0,0)'; dest.shadowBlur = 0;
  if (o.borde !== 0) {                                               // filo de luz
    const R = _lienzoAux('R', pw, ph), cr = R.getContext('2d');
    cr.setTransform(1, 0, 0, 1, 0, 0); cr.globalCompositeOperation = 'source-over';
    cr.clearRect(0, 0, pw, ph);
    cr.drawImage(A, 0, 0, pw, ph, 0, 0, pw, ph);
    cr.globalCompositeOperation = 'source-in';
    cr.fillStyle = 'rgb(255,238,214)'; cr.fillRect(0, 0, pw, ph);
    cr.globalCompositeOperation = 'destination-out';
    cr.drawImage(A, 0, 0, pw, ph, sx * g * 1.3 * px, g * 1.3 * px, pw, ph);
    cr.globalCompositeOperation = 'source-over';
    dest.globalAlpha = a0 * (o.borde ?? .6);
    dest.drawImage(R, 0, 0, pw, ph, dx, dy, dw, dh);
    dest.globalAlpha = a0;
  }
}
/** Pinta algo con volumen. (x0,y0,w,h) = caja en coordenadas lógicas que contiene el dibujo. */
function conVolumen(x0, y0, w, h, pintar, o = {}) {
  if (CALIDAD < .75) { pintar(); return; }
  // recorte a la pantalla (con margen) para no gastar de más
  const ax = Math.max(x0, -10), ay = Math.max(y0, -10), bx = Math.min(x0 + w, W + 10), by = Math.min(y0 + h, H + 10);
  if (bx - ax < 2 || by - ay < 2) return;
  x0 = ax; y0 = ay; w = bx - ax; h = by - ay;
  const sc = lienzo.width / W, pw = Math.ceil(w * sc), ph = Math.ceil(h * sc);
  const A = _lienzoAux('A', pw, ph), ca = A.getContext('2d'), principal = ctx;
  ca.setTransform(1, 0, 0, 1, 0, 0); ca.globalAlpha = 1; ca.globalCompositeOperation = 'source-over';
  ca.clearRect(0, 0, pw, ph);
  ca.save(); ca.beginPath(); ca.rect(0, 0, pw, ph); ca.clip();
  ca.setTransform(sc, 0, 0, sc, -x0 * sc, -y0 * sc);
  ctx = ca;
  try { pintar(); } finally { ctx = principal; ca.restore(); }
  _sombrear(ca, pw, ph, o);
  _capasVolumen(principal, A, pw, ph, x0, y0, w, h, sc, o);
}
/** Hornea el volumen en una imagen ya creada (para edificios, palmeras, autos...). */
function volumenImagen(img, o = {}) {
  const w = img.width, h = img.height;
  const A = _lienzoAux('A', w, h), ca = A.getContext('2d');
  ca.setTransform(1, 0, 0, 1, 0, 0); ca.globalAlpha = 1; ca.globalCompositeOperation = 'source-over';
  ca.clearRect(0, 0, w, h); ca.drawImage(img, 0, 0);
  _sombrear(ca, w, h, o);
  const c = img.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, w, h);
  _capasVolumen(c, A, w, h, 0, 0, w, h, 1, { contorno: 1.4, grosor: 2, ...o });
  return img;
}
