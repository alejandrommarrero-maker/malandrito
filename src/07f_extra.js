/* =====================================================================
   17. RADIO (canciones comprables), RIVALES CON ROSTRO y EDITOR DE NOMBRE
   ===================================================================== */

/* ---------- 50 rivales inventados: llegaron a cierta distancia ---------- */
const RIVALES_TXT = ('Yorbis|Chamo|m,Luisana||f,Alejandro|El Catire|m,Wilmer|Guaraguao|m,Mariángel||f,Jhonny|Pelúo|m,Yuleidys|La Flaca|f,Nelson|Cachicamo|m,' +
  'Darwin||m,Yusmary||f,Robinson|Robi|m,Ender|El Mono|m,Gabriela|Gaby|f,Kleiber||m,Yosmar||f,Maikel|El Tuerto|m,Dayana||f,Argenis|Cuaima|m,Rosmeri||f,' +
  'Jesús|Chuchú|m,Yelitza||f,Franklin|Pana|m,Oriana||f,Brayan|Turbo|m,Nairobi||f,Eleazar|Cheo|m,Génesis||f,Pedro|Perucho|m,Kimberly|Kimmy|f,' +
  'Ramón|Moncho|m,Yaritza||f,Edgar|El Gocho|m,Mileidy||f,Anderson|Andy|m,Zulay||f,Jean Carlos|JC|m,Yolimar||f,Rafael|Fafa|m,Lisbeth||f,' +
  'Wilfredo|Wilo|m,Karelys||f,Orlando|El Zurdo|m,Maryuri||f,Humberto|Beto|m,Yohana||f,Leonel|Leo|m,Nathaly||f,Gustavo|Tavo|m,Santiago|Santi|m,Valentina|La Reina|f').split(',');
const FONDOS_CARA = ['#ff2f7e', '#2f86ff', '#2ee6a6', '#ff9a3c', '#8a4dff', '#ffd23f', '#e8452e', '#18b7a6', '#c2185b', '#3d5afe'];
const RIVALES = RIVALES_TXT.map((s, i) => {
  const [nombre, apodo, sexo] = s.split('|');
  const fijas = [150, 300, 500, 700, 900];
  const dist = i < 5 ? fijas[i] : Math.round((1000 + 36 * Math.pow(i - 4, 1.5)) / 50) * 50;
  return { i, nombre, apodo, sexo, dist, premio: 30 + 7 * i, color: FONDOS_CARA[i % FONDOS_CARA.length], img: null };
});

/** Dibuja un rostro caricaturesco inventado (cada rival es distinto según su número). */
function dibujarCara(c, r) {
  const R = k => ruido(r.i * 13.7 + k * 7.31 + .5), pick = (k, a) => a[Math.floor(R(k) * a.length) % a.length];
  const mujer = r.sexo === 'f';
  const piel = pick(1, ['#f6d0aa', '#e8b88a', '#d49a66', '#b9794a', '#8d5a36', '#5e3a22']);
  const pelo = pick(2, ['#16110f', '#2a1a12', '#4a2a16', '#7a4a22', '#c89a3c', '#d94a1e', '#1b1b2a']);
  const estilo = mujer ? pick(3, [2, 2, 5, 1, 6, 2]) : pick(3, [0, 0, 1, 3, 4, 6, 7, 0, 5]);
  const acc = pick(4, mujer ? ['n', 'n', 'gafas', 'arete', 'pecas'] : ['n', 'barba', 'bigote', 'sol', 'gafas', 'arete', 'n']);
  const camisa = pick(5, ['#e8452e', '#2f86ff', '#ffd23f', '#2ee6a6', '#fff', '#7a0f2e', '#222', '#ff9a3c']);
  const gesto = Math.floor(R(6) * 3), llevaCorona = r.i === 49;
  const oscuro = mezclaColor(piel, '#000000', .22);
  c.save();
  // fondo
  const g = c.createRadialGradient(40, 30, 6, 48, 48, 66); g.addColorStop(0, mezclaColor(r.color, '#ffffff', .45)); g.addColorStop(1, mezclaColor(r.color, '#000000', .35));
  c.fillStyle = g; c.fillRect(0, 0, 96, 96);
  c.fillStyle = 'rgba(255,255,255,.12)';
  for (let k = 0; k < 4; k++) c.fillRect(-10 + k * 30, 0, 12, 96);
  // hombros y cuello
  c.fillStyle = camisa; c.beginPath(); c.ellipse(48, 100, 40, 24, 0, Math.PI, 0); c.fill();
  c.fillStyle = oscuro; c.fillRect(40, 64, 16, 16);
  c.fillStyle = mezclaColor(camisa, '#000000', .25); c.beginPath(); c.moveTo(38, 76); c.lineTo(48, 86); c.lineTo(58, 76); c.lineTo(58, 80); c.lineTo(48, 92); c.lineTo(38, 80); c.fill();
  // pelo de atrás
  c.fillStyle = pelo;
  if (estilo === 1) { c.beginPath(); c.arc(48, 36, 31, 0, 7); c.fill(); }
  if (estilo === 2) { c.beginPath(); c.ellipse(48, 52, 29, 40, 0, 0, 7); c.fill(); }
  if (estilo === 5) { for (const lado of [-1, 1]) { c.fillRect(48 + lado * 27 - 4, 40, 8, 40); for (let k = 0; k < 4; k++) { c.fillStyle = ['#ffd23f', '#ff2f7e'][k % 2]; c.fillRect(48 + lado * 27 - 4, 48 + k * 9, 8, 3); } c.fillStyle = pelo; } }
  // orejas y cabeza
  c.fillStyle = piel;
  for (const lado of [-1, 1]) { c.beginPath(); c.arc(48 + lado * 22, 47, 5.5, 0, 7); c.fill(); }
  c.beginPath(); c.ellipse(48, 45, mujer ? 21 : 22.5, mujer ? 25 : 25.5, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,120,120,.25)'; for (const lado of [-1, 1]) { c.beginPath(); c.arc(48 + lado * 13, 54, 5, 0, 7); c.fill(); }
  // ojos
  for (const lado of [-1, 1]) {
    const x = 48 + lado * 8.5;
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, 46, 5.2, gesto === 2 ? 3 : 4.4, 0, 0, 7); c.fill();
    c.fillStyle = pick(7, ['#2a1608', '#3a2410', '#1d3a2a', '#1e2b52']); c.beginPath(); c.arc(x + lado * .6, 46.5, 2.7, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x + lado * .6 - .9, 45.4, .9, 0, 7); c.fill();
    c.strokeStyle = estilo === 3 || R(9) > .5 ? pelo : '#2a1a12'; c.lineWidth = mujer ? 1.8 : 2.8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 5.5, 39.5 - (gesto === 1 ? lado * -1.2 : 0)); c.lineTo(x + 5.5, 39.5 + (gesto === 1 ? lado * -1.2 : 0) - (gesto === 2 ? 1.5 : 0)); c.stroke();
  }
  // nariz y boca
  c.strokeStyle = oscuro; c.lineWidth = 2; c.beginPath(); c.moveTo(48, 47); c.quadraticCurveTo(51.5, 55, 47, 57); c.stroke();
  if (acc === 'barba') { c.fillStyle = pelo; c.beginPath(); c.moveTo(26, 52); c.quadraticCurveTo(48, 96, 70, 52); c.quadraticCurveTo(48, 62, 26, 52); c.fill(); }
  if (acc === 'bigote' || acc === 'barba') { c.fillStyle = pelo; c.beginPath(); c.ellipse(43, 61, 6, 2.6, -.15, 0, 7); c.ellipse(53, 61, 6, 2.6, .15, 0, 7); c.fill(); }
  c.fillStyle = mezclaColor('#b3203a', piel, mujer ? .05 : .3);
  if (gesto === 0) { c.beginPath(); c.moveTo(39, 65); c.quadraticCurveTo(48, 76, 57, 65); c.quadraticCurveTo(48, 69, 39, 65); c.fill(); c.fillStyle = '#fff'; c.fillRect(42, 65.4, 12, 2.4); }
  else if (gesto === 1) { c.strokeStyle = '#8a1f33'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(41, 66); c.quadraticCurveTo(50, 71, 58, 63); c.stroke(); }
  else { c.beginPath(); c.ellipse(48, 67, 5.5, 4, 0, 0, 7); c.fill(); c.fillStyle = '#5a0f20'; c.beginPath(); c.ellipse(48, 68, 3.5, 2.4, 0, 0, 7); c.fill(); }
  if (acc === 'pecas') { c.fillStyle = 'rgba(120,60,30,.55)'; for (let k = 0; k < 8; k++) c.fillRect(34 + (k % 4) * 7 + (k > 3 ? 14 : 0) - (k > 3 ? 14 : 0), 52 + (k > 3 ? 4 : 0), 1.8, 1.8); }
  // pelo de adelante
  c.fillStyle = pelo;
  if (estilo === 0) { c.beginPath(); c.ellipse(48, 34, 23.5, 17, 0, Math.PI, 0); c.fill(); c.fillRect(24.5, 33, 4, 12); c.fillRect(67.5, 33, 4, 12); }
  if (estilo === 1) { c.beginPath(); c.ellipse(48, 32, 24, 11, 0, Math.PI, 0); c.fill(); }
  if (estilo === 2) { c.beginPath(); c.ellipse(48, 33, 24, 17, 0, Math.PI, 0); c.fill(); c.beginPath(); c.moveTo(48, 20); c.quadraticCurveTo(30, 30, 24, 50); c.lineTo(24, 30); c.fill(); }
  if (estilo === 3) { c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(40, 30, 7, 3.4, -.5, 0, 7); c.fill(); }
  if (estilo === 5 || estilo === 6) { c.beginPath(); c.ellipse(48, 34, 23.5, 15, 0, Math.PI, 0); c.fill(); }
  if (estilo === 6) { c.fillStyle = pick(8, ['#d4202c', '#ffd23f', '#2f86ff']); c.fillRect(24.5, 31, 47, 7); c.beginPath(); c.moveTo(71, 31); c.lineTo(80, 36); c.lineTo(72, 42); c.fill(); }
  if (estilo === 7) { for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(42 + k * 3, 26); c.lineTo(45 + k * 3, 8 + (k % 2) * 4); c.lineTo(48 + k * 3, 26); c.fill(); } c.beginPath(); c.ellipse(48, 30, 10, 6, 0, Math.PI, 0); c.fill(); }
  if (estilo === 4) {                       // gorra
    const col = pick(10, ['#d4202c', '#1f5fd9', '#111', '#ffd23f', '#fff']);
    c.fillStyle = col; c.beginPath(); c.ellipse(48, 33, 24.5, 17, 0, Math.PI, 0); c.fill();
    c.fillRect(24, 32, 48, 5); c.beginPath(); c.ellipse(60, 38, 17, 4.5, .1, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(48, 26, 3, 0, 7); c.fill();
  }
  // accesorios
  if (acc === 'gafas' || acc === 'sol') {
    c.lineWidth = 2; c.strokeStyle = '#1a1a22';
    for (const lado of [-1, 1]) { c.beginPath(); c.roundRect ? c.roundRect(48 + lado * 8.5 - 7, 40, 14, 11, 3) : c.rect(48 + lado * 8.5 - 7, 40, 14, 11); c.fillStyle = acc === 'sol' ? 'rgba(10,10,20,.9)' : 'rgba(180,230,255,.28)'; c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(48 - 1.5, 45); c.lineTo(48 + 1.5, 45); c.stroke();
  }
  if (acc === 'arete') { c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(25.5, 54, 2.6, 0, 7); c.fill(); }
  if (llevaCorona) { c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(28, 22); c.lineTo(34, 8); c.lineTo(42, 18); c.lineTo(48, 4); c.lineTo(54, 18); c.lineTo(62, 8); c.lineTo(68, 22); c.fill(); }
  c.restore();
}
function caraRival(r) { return r.img || (r.img = crearImagen(96, 96, c => dibujarCara(c, r))); }
/** Dibuja la cara del rival dentro de un círculo. */
function caraCirculo(r, x, y, rad, borde = '#fff') {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.clip();
  ctx.drawImage(caraRival(r), x - rad, y - rad, rad * 2, rad * 2); ctx.restore();
  ctx.strokeStyle = borde; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.stroke();
}
function barrasEq(x, y, w, h, color, t, n = 4) {
  const bw = w / (n * 1.6);
  for (let k = 0; k < n; k++) {
    const a = h * (.3 + .7 * Math.abs(Math.sin(t * (5 + k * 1.7) + k * 2)));
    rectR(ctx, x + k * bw * 1.6, y + h - a, bw, a, 1.5, color);
  }
}

/* ---------- Mixin del juego ---------- */
const EXTRA = {
  /* ===== Radio ===== */
  tienePista(id) { return !!PROG.radio.pistas[id]; },
  ponerPista(g) {
    PROG.radio.sel = g.id; guardarProgreso(); sonido.ponerGenero(g.id);
    this.cartelMusica = { g, hasta: performance.now() + 2600 };
    sonido.efecto('tic');
  },
  comprarPista(g) {
    if (this.tienePista(g.id) || !this.pagar(g.precio)) return;
    PROG.radio.pistas[g.id] = true; guardarProgreso(); this.ponerPista(g);
    this.avisar(`¡${g.nombre} desbloqueada!`); sonido.efecto('fajo');
  },
  siguientePista() {
    const lista = GENEROS.filter(g => this.tienePista(g.id));
    if (lista.length < 2) { this.avisar('Compra más canciones en la bodega o en la pausa'); return; }
    this.ponerPista(lista[(lista.findIndex(g => g.id === PROG.radio.sel) + 1) % lista.length]);
  },

  /** Lista de canciones (bodega y pausa). */
  dibujarRadio(y0, fila) {
    const t = this.tiempoAnim;
    GENEROS.forEach((g, i) => {
      const y = y0 + i * fila, h = fila - 6, cy = y + h / 2, tiene = this.tienePista(g.id), sel = PROG.radio.sel === g.id;
      rectR(ctx, 14, y, W - 28, h, 14, sel ? mezclaColor(g.color, '#14082c', .78) : 'rgba(20,10,44,.86)');
      ctx.strokeStyle = sel ? g.color : 'rgba(255,255,255,.2)'; ctx.lineWidth = sel ? 2.4 : 1.2; rutaR(ctx, 14, y, W - 28, h, 14); ctx.stroke();
      if (sel) luz(50, cy, 50, g.color, .35 + .15 * Math.sin(t * 6), 40);
      circulo(ctx, 48, cy, 20, tiene ? g.color : '#3a2d66'); circulo(ctx, 48, cy, 15, mezclaColor(tiene ? g.color : '#3a2d66', '#000000', .35));
      if (sel) barrasEq(38, cy - 9, 20, 18, '#fff', t); else texto(tiene ? '♪' : '🔒', 48, cy + 1, tiene ? 20 : 15, '#fff');
      texto(g.nombre, 80, cy - 9, 14, tiene ? '#fff' : '#cfc4f2', 'left');
      texto(g.sub, 80, cy + 10, 11, tiene ? g.color : '#9a8cc8', 'left');
      const bx = W - 82;
      if (!tiene) this.botonBolos('', g.precio, bx, cy, 126, Math.min(46, h - 8), () => this.comprarPista(g), 14);
      else if (sel) texto('SONANDO', bx, cy, 12, '#2ee6a6');
      else this.botonUI('PONER', bx, cy, 108, Math.min(38, h - 10), () => this.ponerPista(g), 'verde', 14);
    });
  },
  dibujarCartelMusica() {
    const c = this.cartelMusica; if (!c || this.estado !== 'jugando') return;
    const resta = c.hasta - performance.now(); if (resta <= 0) { this.cartelMusica = null; return; }
    const a = limitar(resta / 300, 0, 1) * limitar((2600 - resta) / 150, 0, 1);
    ctx.save(); ctx.globalAlpha = a;
    rectR(ctx, W / 2 - 128, 214, 256, 40, 20, 'rgba(14,6,34,.9)');
    ctx.strokeStyle = c.g.color; ctx.lineWidth = 2; rutaR(ctx, W / 2 - 128, 214, 256, 40, 20); ctx.stroke();
    barrasEq(W / 2 - 112, 224, 20, 20, c.g.color, this.tiempoAnim);
    texto(c.g.nombre, W / 2 + 14, 234, 14, '#fff');
    ctx.restore();
  },
  get botonMusica() { return { x: 422, y: 106, w: 48, h: 38 }; },
  dibujarBotonMusica() {
    const b = this.botonMusica, cx = b.x + b.w / 2, cy = b.y + b.h / 2, g = GENERO(PROG.radio.sel);
    this.panelHUD(b.x, b.y, b.w, b.h, 12);
    ctx.strokeStyle = g.color; ctx.lineWidth = 1.6; rutaR(ctx, b.x, b.y, b.w, b.h, 12); ctx.stroke();
    texto('♪', cx - 5, cy + 1, 22, g.color);
    texto('›', cx + 13, cy, 18, '#fff');
  },

  /* ===== Rivales ===== */
  reiniciarRivales() { this.rivalIdx = 0; this.superado = null; this.recDistAvisado = false; },
  actualizarRival() {
    while (this.rivalIdx < RIVALES.length && this.distancia >= RIVALES[this.rivalIdx].dist) {
      const r = RIVALES[this.rivalIdx], nuevo = r.i >= PROG.rivales;
      if (nuevo) { PROG.rivales = r.i + 1; PROG.bolos += r.premio; this.bolosRivales = (this.bolosRivales || 0) + r.premio; guardarProgreso(); }
      this.superado = { r, nuevo, hasta: performance.now() + 2800 };
      this.celebrar(W / 2, 214, r.color);
      this.rivalIdx++;
    }
    if (!this.recDistAvisado && PROG.mejorDist > 250 && this.distancia >= PROG.mejorDist) {
      this.recDistAvisado = true; this.banner = { t: '¡NUEVO RÉCORD DE DISTANCIA!', vida: 2.4 };
    }
  },
  dibujarRival() {
    const t = this.tiempoAnim, i = this.rivalIdx;
    if (i >= RIVALES.length) {
      this.panelHUD(262, 106, 152, 40, 12); texto('★ SUPERASTE A LOS 50 ★', 338, 126, 11, '#ffd23f');
    } else {
      const r = RIVALES[i], falta = Math.max(0, Math.ceil(r.dist - this.distancia)), prev = i ? RIVALES[i - 1].dist : 0;
      const frac = limitar((this.distancia - prev) / (r.dist - prev), 0, 1), cerca = falta < 80, y = 106;
      this.panelHUD(262, y, 152, 64, 14);
      if (cerca) { ctx.strokeStyle = `rgba(255,210,63,${.5 + .5 * Math.sin(t * 12)})`; ctx.lineWidth = 2.2; rutaR(ctx, 262, y, 152, 64, 14); ctx.stroke(); }
      caraCirculo(r, 288, y + 28, 20, r.color);
      texto(r.nombre.toUpperCase(), 314, y + 15, 12, '#fff', 'left');
      texto(`llegó a ${r.dist} m`, 314, y + 30, 10, '#cfc4f2', 'left');
      texto(`faltan ${falta} m`, 314, y + 46, 14, cerca ? '#ffd23f' : '#9bf6ff', 'left', ctx, true);
      rectR(ctx, 272, y + 56, 134, 5, 2.5, 'rgba(255,255,255,.18)');
      rectR(ctx, 272, y + 56, Math.max(5, 134 * frac), 5, 2.5, cerca ? '#ffd23f' : r.color);
    }
    const s = this.superado;
    if (s) {
      const resta = s.hasta - performance.now(); if (resta <= 0) { this.superado = null; return; }
      const e = suave((2800 - resta) / 260), sale = limitar(resta / 300, 0, 1);
      ctx.save(); ctx.globalAlpha = sale; ctx.translate(0, 22 + (1 - e) * -40);
      rectR(ctx, 70, 170, 340, 76, 22, 'rgba(14,6,34,.94)');
      ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.6; rutaR(ctx, 70, 170, 340, 76, 22); ctx.stroke();
      luz(W / 2, 208, 200, '#ffd23f', .12 + .06 * Math.sin(t * 10), 60);
      caraCirculo(s.r, 112, 208, 26, '#ffd23f');
      texto('¡SUPERASTE A', 266, 190, 12, '#ffd23f'); texto(s.r.nombre.toUpperCase() + '!', 266, 211, 21, '#fff', 'center', ctx, true);
      texto(s.nuevo ? `+Bs ${s.r.premio}   ·   rival ${s.r.i + 1} de 50` : `rival ${s.r.i + 1} de 50`, 266, 233, 11, s.nuevo ? '#2ee6a6' : '#cfc4f2');
      ctx.restore();
    }
  },

  /* ===== Editor de nombre (teclado en pantalla + teclado físico) ===== */
  abrirNombre(alTerminar) {
    this.editor = { txt: this.nombreElegido ? this.nombre : '', fin: alTerminar || null, t: 0 };
  },
  editorTecla(k) {
    const e = this.editor; if (!e) return;
    if (k === 'BORRAR') e.txt = e.txt.slice(0, -1);
    else if (k === 'OK') this.cerrarNombre(true);
    else if (k === 'CANCELAR') this.cerrarNombre(false);
    else if (e.txt.length < 12 && (k !== ' ' || e.txt.length)) e.txt += k;
  },
  cerrarNombre(guardar) {
    const e = this.editor; if (!e) return;
    const n = e.txt.trim();
    this.editor = null;
    if (guardar) {
      this.nombre = n || 'JUGADOR'; this.nombreElegido = true;
      try { localStorage.setItem('malandrito_nombre', this.nombre); } catch (er) {}
      if (this.ultimaEntrada) { this.ultimaEntrada.nombre = this.nombre; this.guardarLista(); }
      if (e.fin) e.fin();
    }
  },
  dibujarEditor() {
    const e = this.editor; if (!e) return;
    const t = this.tiempoAnim;
    this.zonas = [];
    ctx.fillStyle = 'rgba(8,2,20,.94)'; ctx.fillRect(0, 0, W, H);
    this.titular('¿CÓMO TE LLAMAN?', 96, 40, ['#fff6a8', '#ffb531', '#ff3d6e']);
    texto('Tu nombre saldrá en el ranking y en las carreras', W / 2, 140, 13, '#cfc4f2');
    this.panelHUD(34, 176, W - 68, 84, 20);
    const cur = Math.floor(t * 2.4) % 2 === 0 ? '|' : '';
    texto((e.txt || '') + cur, W / 2, 218, e.txt.length > 9 ? 34 : 42, e.txt ? '#fff' : 'rgba(255,255,255,.3)', 'center', ctx, true);
    if (!e.txt) texto('ESCRIBE AQUÍ', W / 2, 218, 22, 'rgba(255,255,255,.28)');
    texto(`${e.txt.length}/12`, W - 60, 246, 11, '#9a8cc8');
    const filas = ['1234567890', 'QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'];
    const kw = 41, kh = 50, gap = 4.6, y0 = 296;
    const tecla = (x, y, w, etq, k, estilo) => {
      this.zona(x, y, w, kh, () => this.editorTecla(k));
      rectR(ctx, x, y + 3, w, kh, 10, 'rgba(0,0,0,.4)');
      rectR(ctx, x, y, w, kh, 10, degradado(ctx, 0, y, 0, y + kh, estilo === 'esp' ? [[0, '#6a4fc0'], [1, '#3a2a80']] : [[0, '#4a3a90'], [1, '#2a1c60']]));
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.4; rutaR(ctx, x, y, w, kh, 10); ctx.stroke();
      texto(etq, x + w / 2, y + kh / 2 + 1, etq.length > 2 ? 14 : 22, '#fff');
    };
    filas.forEach((f, r) => {
      const n = f.length, ancho = n * kw + (n - 1) * gap, x0 = (W - ancho) / 2 - (r === 3 ? 62 : 0);
      [...f].forEach((ch, c) => tecla(x0 + c * (kw + gap), y0 + r * (kh + 8), kw, ch, ch));
    });
    tecla(343, y0 + 3 * (kh + 8), 118, '⌫ BORRAR', 'BORRAR');
    tecla(60, y0 + 4 * (kh + 8), W - 120, 'ESPACIO', ' ', 'esp');
    this.botonUI('¡LISTO!', W / 2, y0 + 5 * (kh + 8) + 40, 300, 58, () => this.editorTecla('OK'), 'rosa', 26);
    this.botonUI('CANCELAR', W / 2, y0 + 5 * (kh + 8) + 108, 200, 40, () => this.editorTecla('CANCELAR'), 'oscuro', 15);
  },

  jugarOPedirNombre() {
    if (this.nombreElegido) this.empezar(); else this.abrirNombre(() => this.empezar());
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(EXTRA));
