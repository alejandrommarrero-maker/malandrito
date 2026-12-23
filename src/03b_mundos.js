/* =====================================================================
   5b. MUNDOS NUEVOS (todo dibujado por código): Los Llanos, Los Andes,
   Canaima, el Catatumbo y los Médanos de Coro
   ===================================================================== */

/* ---------- Piezas reutilizables ---------- */
const sombreado = (c, x0, x1, base, luzC, medio, sombraC) =>
  degradado(c, x0, 0, x1, 0, [[0, luzC], [.5, medio], [1, sombraC]]);

function dibujarPino(c, x, base, alto, nieve) {
  const w = alto * .46;
  rectR(c, x - alto * .02, base - alto * .2, alto * .04, alto * .2, 2, '#4a3426');
  for (let i = 0; i < 4; i++) {
    const y1 = base - alto * (.1 + i * .2), y0 = y1 - alto * .36, ww = w * (1 - i * .19);
    poligono(c, [[x - ww / 2, y1], [x + ww / 2, y1], [x, y0]], sombreado(c, x - ww / 2, x + ww / 2, base, '#3f8a5c', '#235a40', '#12341f'));
    if (nieve) {
      const m = y0 + (y1 - y0) * .55;
      poligono(c, [[x, y0], [x + ww * .27, m], [x + ww * .12, m - 5], [x, m + 4], [x - ww * .12, m - 5], [x - ww * .27, m]], '#f4f8ff');
    }
  }
}
function dibujarRoca(c, x, base, w, h, color, nieve, sem = 1) {
  const p = [[x - w / 2, base]];
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const k = i / n;
    p.push([x - w / 2 + k * w, base - h * (Math.sin(k * Math.PI) * (.55 + .45 * ruido(sem * 9 + i)))]);
  }
  p.push([x + w / 2, base]);
  poligono(c, p, sombreado(c, x - w / 2, x + w / 2, base, mezclaColor(color, '#ffffff', .22), color, mezclaColor(color, '#000000', .45)));
  if (nieve) {
    const arriba = p.filter(q => q[1] < base - h * .42);
    if (arriba.length > 2) poligono(c, [...arriba, [arriba[arriba.length - 1][0] - 4, base - h * .36], [arriba[0][0] + 4, base - h * .34]], '#f3f7ff');
  }
}
function dibujarFrailejon(c, x, base, alto) {
  rectR(c, x - 6, base - alto, 12, alto, 5, degradado(c, x - 6, 0, x + 6, 0, [[0, '#9a8760'], [1, '#5c4d32']]));
  for (let i = 0; i < 14; i++) {                                 // hojas peludas arriba y colgando
    const a = -Math.PI / 2 + (i / 13 - .5) * 3.6, l = alto * (.2 + ruido(i + x) * .1);
    linea(c, [[x, base - alto + 4], [x + Math.cos(a) * l, base - alto + Math.sin(a) * l * .8 + 4]], i % 2 ? '#c9d6b0' : '#9fb48a', 7);
  }
  for (let y = base - alto * .85; y < base - 6; y += 12) linea(c, [[x - 12, y + 6], [x, y], [x + 12, y + 6]], 'rgba(184,198,150,.8)', 3);
  linea(c, [[x + 4, base - alto], [x + 12, base - alto - alto * .26]], '#6a8a3a', 3);
  circulo(c, x + 12, base - alto - alto * .26, 5, '#ffd23f');
}
function dibujarCopa(c, x, y, rx, ry, colores, sem = 1) {
  for (let i = 0; i < 9; i++) {
    const a = ruido(sem * 3 + i) * TAU, r = ruido(sem * 5 + i) * .55;
    elipse(c, x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r * .8, rx * (.45 + ruido(sem + i) * .25), ry * (.5 + ruido(sem + i + 9) * .25), colores[i % colores.length]);
  }
  elipse(c, x - rx * .3, y - ry * .35, rx * .45, ry * .28, 'rgba(255,255,230,.14)');
}
function dibujarVaca(c, x, base, e) {
  c.save(); c.translate(x, base); c.scale(e, e);
  elipse(c, 0, 0, 36, 5, 'rgba(0,0,0,.25)');
  for (const l of [-24, -12, 14, 26]) rectR(c, l - 3, -26, 7, 26, 3, '#e8e2d6');
  rectR(c, -36, -58, 76, 38, 14, '#f4efe4');
  elipse(c, -12, -44, 16, 10, '#7a4a2a'); elipse(c, 20, -36, 12, 9, '#7a4a2a');
  poligono(c, [[36, -52], [58, -62], [62, -50], [44, -36]], '#f4efe4');
  elipse(c, 58, -50, 7, 6, '#e8b9a0'); circulo(c, 52, -56, 2, '#222');
  linea(c, [[46, -62], [50, -72]], '#fff', 3); linea(c, [[-36, -50], [-46, -30]], '#e8e2d6', 3);
  c.restore();
}
function dibujarDuna(c, x, base, w, h, c1, c2) {
  c.beginPath(); c.moveTo(x - w / 2, base);
  for (let i = 0; i <= 24; i++) { const k = i / 24; c.lineTo(x - w / 2 + k * w, base - h * Math.pow(Math.sin(k * Math.PI), 1.4) * (1 - .25 * k)); }
  c.closePath(); c.fillStyle = degradado(c, x - w / 2, 0, x + w / 2, 0, [[0, c1], [.55, c2], [1, mezclaColor(c2, '#6a3a1a', .35)]]); c.fill();
  for (let i = 0; i < 5; i++) linea(c, [[x - w * .3 + i * 6, base - h * (.2 + i * .12)], [x + w * .1, base - h * (.25 + i * .11)]], 'rgba(255,240,200,.22)', 1.5);
}
function dibujarCardon(c, x, base, alto, brazos) {
  const verde = [['#6fb36a', '#3e7a46'], ['#5aa05a', '#2f6a3a']];
  const columna = (cx, y0, y1, ancho) => {
    rectR(c, cx - ancho / 2, y1, ancho, y0 - y1, ancho / 2, degradado(c, cx - ancho / 2, 0, cx + ancho / 2, 0, [[0, verde[0][0]], [.6, verde[0][1]], [1, '#24502e']]));
    for (let k = -1; k <= 1; k++) linea(c, [[cx + k * ancho * .25, y0 - 4], [cx + k * ancho * .25, y1 + 6]], 'rgba(20,60,30,.5)', 1.4);
  };
  columna(x, base, base - alto, alto * .15);
  for (const [lado, nivel] of brazos) {
    const yy = base - alto * nivel, xo = lado * alto * .24;
    linea(c, [[x, yy], [x + xo, yy - 6]], '#3e7a46', alto * .1);
    columna(x + xo, yy, yy - alto * .32, alto * .1);
  }
}
function dibujarMolino(c, x, base, alto) {
  linea(c, [[x - alto * .13, base], [x - alto * .04, base - alto]], '#7a8090', 4);
  linea(c, [[x + alto * .13, base], [x + alto * .04, base - alto]], '#7a8090', 4);
  for (let i = 1; i < 6; i++) { const y = base - alto * i / 6.2, w = alto * (.13 - i * .014); linea(c, [[x - w, y], [x + w, y - alto * .02]], '#8e93a3', 2); }
  const cy = base - alto;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; linea(c, [[x, cy], [x + Math.cos(a) * alto * .22, cy + Math.sin(a) * alto * .22]], '#c9ced9', 3); }
  circulo(c, x, cy, 5, '#4a4f5e'); poligono(c, [[x, cy], [x + alto * .36, cy - 8], [x + alto * .36, cy + 8]], '#a2442f');
}
function dibujarMata(c, x, base, alto, colores) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * .42;
    c.save(); c.translate(x, base); c.rotate(a + Math.PI / 2);
    elipse(c, 0, -alto * .5, alto * .1, alto * .5, colores[i % colores.length]);
    linea(c, [[0, 0], [0, -alto]], 'rgba(255,255,255,.25)', 1.5);
    c.restore();
  }
}

/* ---------- Edificios / decorados de cada mundo (300 de ancho) ---------- */
function mundoAndes(i) {
  const alto = [430, 340, 330, 400][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 130, 10, 'rgba(0,0,0,.3)');
    if (i === 0) { [[70, 300], [150, 400], [230, 330], [110, 240], [200, 250]].forEach(([x, a], k) => dibujarPino(c, x, b - (k > 2 ? -6 : 0), a, true)); }
    else if (i === 1) { dibujarRoca(c, 150, b, 280, 300, '#7d8798', true, 2); dibujarRoca(c, 80, b, 150, 170, '#939db0', true, 5); dibujarPino(c, 235, b, 190, true); }
    else if (i === 2) {                                             // casita andina de piedra
      rectR(c, 40, b - 130, 220, 130, 4, '#efe4d0'); rectR(c, 40, b - 40, 220, 40, 4, '#8b8478');
      for (let y = b - 36; y < b; y += 12) for (let x = 44; x < 258; x += 26) { c.strokeStyle = 'rgba(40,30,20,.4)'; c.strokeRect(x + (y % 24 ? 8 : 0), y, 26, 11); }
      poligono(c, [[24, b - 128], [276, b - 128], [226, b - 215], [74, b - 215]], degradado(c, 0, b - 215, 0, b - 128, [[0, '#8a5a3c'], [1, '#6a3d26']]));
      poligono(c, [[74, b - 215], [226, b - 215], [236, b - 198], [64, b - 198]], '#f4f8ff');
      rectR(c, 200, b - 262, 22, 50, 3, '#6a6a72');
      rectR(c, 112, b - 100, 58, 100, 4, '#5a3724'); rectR(c, 56, b - 108, 40, 38, 4, '#ffd27a'); rectR(c, 206, b - 108, 40, 38, 4, '#ffd27a');
      luz(76, b - 90, 50, '#ffcf70', .8, 40, c); luz(226, b - 90, 50, '#ffcf70', .8, 40, c);
      for (let k = 0; k < 4; k++) elipse(c, 212 + k * 8, b - 276 - k * 20, 12 + k * 5, 9 + k * 3, `rgba(235,235,245,${.55 - k * .1})`);
    } else { for (let k = 0; k < 6; k++) dibujarFrailejon(c, 40 + k * 44 + ruido(k) * 12, b - (k % 2) * 10, 150 + ruido(k + 3) * 150); }
  });
}
function mundoLlanos(i) {
  const alto = [400, 300, 330, 220][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 130, 10, 'rgba(0,0,0,.3)');
    if (i === 0) {                                                   // samán
      poligono(c, [[130, b], [142, b - 150], [120, b - 215], [150, b - 170], [182, b - 225], [160, b - 150], [176, b]], degradado(c, 120, 0, 182, 0, [[0, '#8a6444'], [1, '#3e2a1a']]));
      dibujarCopa(c, 150, b - 250, 140, 90, ['#3f7a32', '#5a9a3c', '#2e5e2a', '#6aa844'], 4);
    } else if (i === 1) {                                            // rancho
      rectR(c, 52, b - 100, 196, 100, 3, degradado(c, 0, b - 100, 0, b, [[0, '#f1e3c2'], [1, '#c9b48a']]));
      for (let k = 0; k < 20; k++) elipse(c, 60 + ruido(k) * 180, b - 90 + ruido(k + 7) * 80, 6, 3, 'rgba(120,80,40,.15)');
      poligono(c, [[26, b - 98], [274, b - 98], [226, b - 176], [74, b - 176]], degradado(c, 0, b - 176, 0, b - 98, [[0, '#e0b94a'], [1, '#a8832c']]));
      for (let x = 40; x < 270; x += 12) linea(c, [[x, b - 98], [x - 10 + (x - 150) * .1, b - 174]], 'rgba(90,60,10,.3)', 1.5);
      rectR(c, 126, b - 78, 44, 78, 3, '#6a3f24'); rectR(c, 70, b - 84, 36, 34, 3, '#2f6aa8'); rectR(c, 200, b - 84, 36, 34, 3, '#2f6aa8');
      for (const x of [40, 262]) rectR(c, x - 4, b - 90, 8, 90, 2, '#6a4a2a');
    } else if (i === 2) {                                            // cerca y vacas
      linea(c, [[10, b - 60], [290, b - 60]], '#8a7a5a', 2); linea(c, [[10, b - 40], [290, b - 40]], '#8a7a5a', 2);
      for (let x = 14; x < 296; x += 56) rectR(c, x - 4, b - 80, 8, 80, 2, '#7a5a34');
      dibujarVaca(c, 80, b - 8, 1.3); dibujarVaca(c, 200, b - 2, 1.05);
      dibujarCopa(c, 258, b - 120, 50, 40, ['#5a8a3a', '#3f6a2c'], 8); rectR(c, 255, b - 90, 7, 90, 2, '#5a3a22');
    } else {                                                         // matorral seco y flores
      dibujarCopa(c, 90, b - 55, 75, 48, ['#8a8a3a', '#a09a46', '#6f7a30'], 2); dibujarCopa(c, 210, b - 42, 68, 38, ['#97a040', '#7a8a34'], 6);
      for (let k = 0; k < 14; k++) circulo(c, 30 + ruido(k) * 240, b - 6 - ruido(k + 4) * 46, 4, ['#ff6a8a', '#ffd23f', '#ffffff'][k % 3]);
    }
  });
}
function mundoSelva(i) {
  const alto = [460, 280, 400, 440][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 130, 10, 'rgba(0,0,0,.35)');
    if (i === 0) {                                                   // árbol gigante con lianas
      for (const s of [-1, 1]) poligono(c, [[150, b - 140], [150 + s * 70, b], [150 + s * 20, b]], '#4a3320');
      poligono(c, [[124, b], [132, b - 300], [168, b - 300], [176, b]], degradado(c, 124, 0, 176, 0, [[0, '#6b4c30'], [.6, '#3e2a1a'], [1, '#22160c']]));
      dibujarCopa(c, 150, b - 340, 150, 120, ['#1f6a36', '#2b8a44', '#16502c', '#3aa050'], 11);
      for (let k = 0; k < 9; k++) { const x = 60 + k * 22; linea(c, [[x, b - 280], [x + Math.sin(k) * 6, b - 190 + ruido(k) * 80], [x - 4, b - 110 + ruido(k + 3) * 60]], '#2d6a30', 2.5); }
    } else if (i === 1) {                                            // heliconias y helechos
      dibujarMata(c, 80, b, 190, ['#1f8a46', '#2fa856', '#177a3c']); dibujarMata(c, 210, b, 150, ['#27994d', '#1b7f40']);
      for (let k = 0; k < 5; k++) { const x = 130 + k * 16; linea(c, [[x, b], [x + (k - 2) * 6, b - 100 - k * 8]], '#2a6a2e', 4); poligono(c, [[x + (k - 2) * 6, b - 100 - k * 8], [x + (k - 2) * 6 + 14, b - 80 - k * 8], [x + (k - 2) * 6, b - 70 - k * 8]], ['#ff4a2a', '#ffb81f'][k % 2]); }
    } else if (i === 2) {                                            // roca musgosa de tepuy
      poligono(c, [[20, b], [40, b - 330], [100, b - 380], [200, b - 372], [262, b - 320], [280, b]], degradado(c, 20, 0, 280, 0, [[0, '#6b6a58'], [.5, '#4a4a3c'], [1, '#2a2a22']]));
      for (let k = 0; k < 16; k++) linea(c, [[40 + k * 15, b - 370 + ruido(k) * 30], [40 + k * 15 + ruido(k + 2) * 10 - 5, b]], 'rgba(20,20,10,.28)', 2);
      for (let k = 0; k < 10; k++) elipse(c, 40 + ruido(k) * 220, b - 40 - ruido(k + 5) * 300, 20, 8, 'rgba(70,140,60,.45)');
      dibujarCopa(c, 140, b - 376, 120, 24, ['#2b8a44', '#1f6a36'], 14);
    } else {                                                         // cascada
      poligono(c, [[60, b], [48, b - 380], [110, b - 428], [230, b - 420], [262, b - 360], [250, b]], degradado(c, 48, 0, 262, 0, [[0, '#5a5a48'], [1, '#26261c']]));
      poligono(c, [[150, b - 420], [172, b - 420], [182, b - 20], [140, b - 20]], degradado(c, 0, b - 420, 0, b, [[0, 'rgba(255,255,255,.95)'], [1, 'rgba(210,235,255,.75)']]));
      for (let k = 0; k < 6; k++) linea(c, [[152 + k * 3, b - 410], [150 + k * 6, b - 30]], 'rgba(255,255,255,.7)', 1.5);
      for (let k = 0; k < 6; k++) elipse(c, 160 + Math.sin(k) * 40, b - 10 - k * 8, 60 - k * 5, 22, `rgba(235,245,255,${.5 - k * .06})`);
      dibujarCopa(c, 150, b - 432, 110, 20, ['#2b8a44', '#1f6a36'], 17);
    }
  });
}
function mundoCatatumbo(i) {
  const alto = [330, 420, 430, 260][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 130, 9, 'rgba(0,0,10,.5)');
    if (i === 0) {                                                   // palafito
      for (let x = 60; x <= 240; x += 30) rectR(c, x - 4, b - 90, 8, 90, 2, '#3a2a1e');
      rectR(c, 40, b - 104, 220, 14, 2, '#5a3f2a');
      rectR(c, 56, b - 190, 188, 88, 3, degradado(c, 0, b - 190, 0, b - 100, [[0, '#7a5638'], [1, '#4f3724']]));
      for (let x = 66; x < 240; x += 16) linea(c, [[x, b - 190], [x, b - 104]], 'rgba(0,0,0,.25)', 1.5);
      poligono(c, [[40, b - 188], [260, b - 188], [210, b - 250], [90, b - 250]], degradado(c, 0, b - 250, 0, b - 188, [[0, '#a9b3c8'], [1, '#6f7a92']]));
      rectR(c, 100, b - 168, 36, 66, 3, '#2a1c12'); rectR(c, 170, b - 170, 50, 38, 3, '#ffcf70');
      luz(195, b - 150, 70, '#ffbe4a', .9, 55, c); luz(150, b - 100, 80, '#ffbe4a', .3, 14, c);
    } else if (i === 1) {                                            // balancín petrolero
      rectR(c, 100, b - 20, 100, 20, 3, '#3a3a48'); poligono(c, [[130, b - 20], [170, b - 20], [160, b - 170], [140, b - 170]], '#4a4a5c');
      linea(c, [[40, b - 190], [250, b - 160]], '#2a2a38', 14); poligono(c, [[20, b - 205], [58, b - 215], [64, b - 150], [30, b - 140]], '#2a2a38');
      circulo(c, 250, b - 150, 24, '#c0392b'); linea(c, [[40, b - 120], [150, b - 170]], '#7a7a8a', 3);
      rectR(c, 60, b - 10, 8, 10, 1, '#222'); luz(145, b - 176, 36, '#ff2a2a', .9, 36, c); circulo(c, 145, b - 176, 4, '#ff6a6a');
      dibujarMata(c, 40, b, 100, ['#1b3a2a', '#14301f']);
    } else if (i === 2) {                                            // torre petrolera con llama
      poligono(c, [[100, b], [200, b], [165, b - 360], [135, b - 360]], 'rgba(0,0,0,0)');
      linea(c, [[100, b], [140, b - 360]], '#3a3a4c', 5); linea(c, [[200, b], [160, b - 360]], '#3a3a4c', 5);
      for (let k = 0; k < 9; k++) { const y = b - k * 40, y2 = b - (k + 1) * 40, a = 100 + k * 4.5, a2 = 100 + (k + 1) * 4.5; linea(c, [[150 - a / 2 + 2, y], [150 + a2 / 2 - 2, y2]], '#51516a', 2); linea(c, [[150 + a / 2 - 2, y], [150 - a2 / 2 + 2, y2]], '#51516a', 2); }
      rectR(c, 138, b - 372, 24, 14, 3, '#3a3a4c');
      poligono(c, [[150, b - 420], [166, b - 386], [150, b - 370], [134, b - 386]], '#ff8a1f'); poligono(c, [[150, b - 404], [158, b - 384], [150, b - 374], [142, b - 384]], '#ffe27a');
      luz(150, b - 392, 90, '#ff8a2f', 1, 100, c);
    } else {                                                         // mangle
      for (let k = 0; k < 7; k++) { const x = 60 + k * 30; c.strokeStyle = '#2a1f17'; c.lineWidth = 5; c.beginPath(); c.moveTo(150, b - 110); c.quadraticCurveTo(x, b - 120, x + (k - 3) * 6, b); c.stroke(); }
      dibujarCopa(c, 150, b - 150, 120, 60, ['#16402a', '#1f5a38', '#0f3020'], 19);
    }
  });
}
function mundoMedanos(i) {
  const alto = [260, 360, 230, 400][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 125, 9, 'rgba(60,30,10,.3)');
    if (i === 0) { dibujarDuna(c, 150, b, 300, 200, '#fbe2a6', '#e8b76a'); dibujarCardon(c, 60, b - 2, 70, [[-1, .5], [1, .7]]); }
    else if (i === 1) { dibujarCardon(c, 90, b, 330, [[-1, .45], [1, .62], [1, .3]]); dibujarCardon(c, 220, b - 4, 220, [[1, .5], [-1, .36]]); }
    else if (i === 2) {                                              // rancho de barro
      rectR(c, 54, b - 92, 192, 92, 3, degradado(c, 0, b - 92, 0, b, [[0, '#d99a62'], [1, '#a8693a']]));
      poligono(c, [[34, b - 90], [266, b - 90], [226, b - 152], [74, b - 152]], degradado(c, 0, b - 152, 0, b - 90, [[0, '#c9a24a'], [1, '#8f6e26']]));
      for (let x = 48; x < 260; x += 10) linea(c, [[x, b - 90], [x - 8 + (x - 150) * .1, b - 150]], 'rgba(60,40,5,.3)', 1.4);
      rectR(c, 128, b - 70, 40, 70, 3, '#5a3a22'); rectR(c, 74, b - 72, 32, 30, 2, '#2a1c14'); rectR(c, 196, b - 72, 32, 30, 2, '#2a1c14');
      linea(c, [[20, b], [20, b - 60]], '#6a4a2a', 5);
    } else { dibujarMolino(c, 150, b, 330); dibujarCardon(c, 240, b, 120, [[-1, .5]]); }
  });
}

/* ---------- Árboles sueltos que acompañan la carretera ---------- */
function arbolMundo(id, i) {
  return crearImagen(260, 420, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 70, 8, 'rgba(0,0,0,.3)');
    if (id === 'andes') { dibujarPino(c, 130, b, i ? 300 : 390, true); }
    else if (id === 'llanos') {                                      // cují / moriche seco
      poligono(c, [[122, b], [128, b - 150], [118, b - 220], [140, b - 160], [150, b - 230], [136, b - 150], [140, b]], '#4a3322');
      dibujarCopa(c, 134, b - 250, i ? 100 : 118, i ? 40 : 52, ['#7a9a3a', '#98b44a', '#5f7f2e'], 30 + i);
    } else if (id === 'selva') {
      rectR(c, 120, b - 280, 20, 280, 6, degradado(c, 120, 0, 140, 0, [[0, '#6b4c30'], [1, '#2a1c10']]));
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .5; linea(c, [[130, b - 280], [130 + Math.cos(a) * 110, b - 280 + Math.sin(a) * 70 + 20]], ['#1f8a46', '#2fa856'][k % 2], 14); }
    } else if (id === 'catatumbo') {
      for (let k = 0; k < 6; k++) { c.strokeStyle = '#2a1f17'; c.lineWidth = 4; c.beginPath(); c.moveTo(130, b - 80); c.quadraticCurveTo(130 + (k - 2.5) * 30, b - 90, 130 + (k - 2.5) * 36, b); c.stroke(); }
      dibujarCopa(c, 130, b - 120, 90, 46, ['#16402a', '#1f5a38'], 40 + i);
    } else { dibujarCardon(c, 130, b, i ? 210 : 330, i ? [[1, .5]] : [[-1, .45], [1, .62]]); }
  });
}

/* ---------- Panoramas lejanos (960 x 200, se repiten sin cortes) ---------- */
function silueta(c, w, base, fn, relleno) {
  c.beginPath(); c.moveTo(0, 200);
  for (let x = 0; x <= w; x += 6) c.lineTo(x, base - fn(x / w * TAU));
  c.lineTo(w, 200); c.closePath(); c.fillStyle = relleno; c.fill();
}
function panoramaMundo(id) {
  return crearImagen(960, 200, (c, w, h) => {
    const base = 178;
    if (id === 'andes') {
      [['#9db3dc', 138, 3, 1.0], ['#7189bf', 104, 4, 2.3], ['#4e6499', 70, 6, .7]].forEach(([col, a, f, ph], k) => {
        const fn = r => a * (.52 + .3 * Math.abs(Math.sin(r * f / 2 + ph)) + .18 * Math.abs(Math.sin(r * (f + 3) + ph * 2)));
        silueta(c, w, base, fn, degradado(c, 0, base - a, 0, base, [[0, '#ffffff'], [.3, '#e9f0ff'], [.5, col], [1, col]]));
      });
      for (let i = 0; i < 70; i++) { const x = ruido(i) * w, r = x / w * TAU; dibujarPino(c, x, base + 2 - 30 * ruido(i + 2), 22 + ruido(i + 5) * 22, true); }
    } else if (id === 'llanos') {
      silueta(c, w, base, r => 22 + 10 * Math.sin(r * 3) + 6 * Math.sin(r * 7 + 1), '#6f4f7a');
      silueta(c, w, base + 4, r => 12 + 5 * Math.sin(r * 5 + 2), '#4f3a58');
      for (let i = 0; i < 42; i++) {                                // palmitas lejanas
        const x = ruido(i * 3) * w, y = base - 8 - ruido(i) * 4, a = 20 + ruido(i + 9) * 24;
        linea(c, [[x, y], [x + 1, y - a]], '#2a1c30', 2);
        for (let k = 0; k < 5; k++) linea(c, [[x + 1, y - a], [x + 1 + (k - 2) * 7, y - a + 6 - Math.abs(k - 2) * 2]], '#2a1c30', 2);
      }
      for (let i = 0; i < 6; i++) elipse(c, ruido(i + 40) * w, 40 + ruido(i + 50) * 60, 140 + ruido(i) * 90, 8 + ruido(i + 3) * 8, 'rgba(255,170,90,.28)');
    } else if (id === 'selva') {
      for (const [x0, ancho, alto, col] of [[90, 130, 140, '#35524c'], [330, 190, 165, '#2a4540'], [660, 150, 125, '#3d5c55'], [860, 90, 105, '#30504a']]) {
        poligono(c, [[x0, base], [x0 + 8, base - alto], [x0 + ancho - 8, base - alto], [x0 + ancho, base]], degradado(c, x0, 0, x0 + ancho, 0, [[0, mezclaColor(col, '#ffffff', .12)], [1, mezclaColor(col, '#000000', .35)]]));
        for (let k = 0; k < 8; k++) linea(c, [[x0 + 10 + k * ancho / 8, base - alto + 6], [x0 + 12 + k * ancho / 8, base]], 'rgba(0,0,0,.2)', 2);
        c.fillStyle = '#2f7a44'; c.fillRect(x0 + 6, base - alto - 6, ancho - 12, 8);
      }
      linea(c, [[420, base - 160], [422, base - 34]], 'rgba(255,255,255,.85)', 3);
      elipse(c, 422, base - 30, 34, 10, 'rgba(235,245,255,.6)');
      c.fillStyle = degradado(c, 0, base - 60, 0, base, [[0, 'rgba(200,240,220,0)'], [1, 'rgba(200,240,220,.55)']]); c.fillRect(0, base - 60, w, 60);
      silueta(c, w, base + 8, r => 30 + 8 * Math.sin(r * 9) + 6 * Math.sin(r * 21), '#14402a');
    } else if (id === 'catatumbo') {
      for (let i = 0; i < 9; i++) elipse(c, ruido(i) * w, 24 + ruido(i + 20) * 40, 150 + ruido(i + 5) * 120, 30 + ruido(i + 9) * 26, `rgba(${40 + i * 4},${28 + i * 3},${80 + i * 6},.8)`);
      silueta(c, w, base + 6, r => 6 + 3 * Math.sin(r * 11), '#080a22');
      for (let i = 0; i < 160; i++) { c.fillStyle = ['#ffcf70', '#ffe9a8', '#ff9d5a'][i % 3]; c.fillRect(ruido(i) * w, base - 2 - ruido(i + 7) * 9, 2, 2); }
      for (let i = 0; i < 7; i++) {
        const x = 60 + i * 130 + ruido(i) * 40; linea(c, [[x - 6, base], [x, base - 44], [x + 6, base]], '#0a0820', 2);
        circulo(c, x, base - 46, 2.5, '#ff9a3a'); luz(x, base - 46, 14, '#ff8a2f', .9, 14, c);
      }
    } else {
      [['#f0c27b', 90, 3, .4], ['#e0a35f', 66, 5, 1.7], ['#c98349', 44, 7, 3.1]].forEach(([col, a, f, ph]) => {
        silueta(c, w, base, r => a * (.5 + .4 * Math.sin(r * f + ph) * Math.sin(r * 2 + ph)) + a * .1, degradado(c, 0, base - a, 0, base, [[0, mezclaColor(col, '#ffffff', .35)], [.5, col], [1, mezclaColor(col, '#7a4a20', .35)]]));
      });
      for (let i = 0; i < 24; i++) { const x = ruido(i + 4) * w; dibujarCardon(c, x, base - 2, 14 + ruido(i) * 12, [[1, .5]]); }
      c.fillStyle = degradado(c, 0, base - 40, 0, base, [[0, 'rgba(255,225,170,0)'], [1, 'rgba(255,225,170,.5)']]); c.fillRect(0, base - 40, w, 40);
    }
  });
}

/** Se llama desde crearArte(): arma el arte de los mundos nuevos. */
function crearMundos() {
  const hornear = (lista, o) => lista.map(i => volumenImagen(i, o));
  ARTE.edificios.andes = hornear([0, 1, 2, 3].map(mundoAndes), { contorno: 1.6, grosor: 2, fuerza: .7 });
  ARTE.edificios.llanos = hornear([0, 1, 2, 3].map(mundoLlanos), { contorno: 1.6, grosor: 2, fuerza: .7 });
  ARTE.edificios.selva = hornear([0, 1, 2, 3].map(mundoSelva), { contorno: 1.6, grosor: 2, fuerza: .8 });
  ARTE.edificios.catatumbo = hornear([0, 1, 2, 3].map(mundoCatatumbo), { contorno: 1.6, grosor: 2, fuerza: .8, borde: .35 });
  ARTE.edificios.medanos = hornear([0, 1, 2, 3].map(mundoMedanos), { contorno: 1.6, grosor: 2, fuerza: .6 });
  ARTE.arboles = {};
  for (const id of ['andes', 'llanos', 'selva', 'catatumbo', 'medanos'])
    ARTE.arboles[id] = hornear([0, 1].map(i => arbolMundo(id, i)), { contorno: 1.5, grosor: 2, fuerza: .7 });
  for (const id of ['andes', 'llanos', 'selva', 'catatumbo', 'medanos']) ARTE.panorama[id] = panoramaMundo(id);
  crearMundos2();
}
