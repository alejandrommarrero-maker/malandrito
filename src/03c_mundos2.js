/* =====================================================================
   5c. MUNDOS DE VENEZUELA (parte 2): Los Roques, Delta del Orinoco,
   El Ávila y la Colonia Tovar. Todo dibujado por código.
   ===================================================================== */

function dibujarPalma(c, x, base, alto, incl = 0, verdes = ['#1f9a52', '#2fb862', '#17803f']) {
  const tx = x + incl, ty = base - alto;
  c.save(); c.lineCap = 'round';
  c.strokeStyle = '#7a5232'; c.lineWidth = alto * .06; c.beginPath(); c.moveTo(x, base); c.quadraticCurveTo(x + incl * .15, base - alto * .55, tx, ty); c.stroke();
  c.strokeStyle = 'rgba(40,22,10,.35)'; c.lineWidth = 1.6;
  for (let k = 1; k < 10; k++) { const u = k / 10, px = lerp(x, tx, u * u * .9 + u * .05), py = base - alto * u; c.beginPath(); c.moveTo(px - alto * .028, py); c.lineTo(px + alto * .028, py - 2); c.stroke(); }
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k - 4) * .56, l = alto * (.38 + (k % 2) * .06);
    c.strokeStyle = verdes[k % 3]; c.lineWidth = alto * .045;
    c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * l * .55, ty + Math.sin(a) * l * .8 - alto * .05, tx + Math.cos(a) * l, ty + Math.sin(a) * l * .55 + l * .38); c.stroke();
  }
  c.restore();
  circulo(c, tx - 5, ty + 7, 5, '#5a3a1a'); circulo(c, tx + 5, ty + 8, 5, '#4a2e14'); circulo(c, tx, ty + 12, 5, '#6a4520');
}
function techoPalma(c, pts, color = '#c9a24a') {
  poligono(c, pts, degradado(c, 0, pts[0][1], 0, pts[pts.length - 1][1], [[0, mezclaColor(color, '#ffffff', .15)], [1, mezclaColor(color, '#000000', .4)]]));
  c.save(); c.strokeStyle = 'rgba(60,40,5,.35)'; c.lineWidth = 1.4;
  const [a, b] = [pts[0], pts[1]];
  for (let k = 0; k < 18; k++) { const u = k / 17; c.beginPath(); c.moveTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); c.lineTo(lerp(pts[3][0], pts[2][0], u), lerp(pts[3][1], pts[2][1], u)); c.stroke(); }
  c.restore();
}
function dibujarGarza(c, x, base, e) {
  c.save(); c.translate(x, base); c.scale(e, e);
  linea(c, [[0, 0], [0, -46]], '#a89a5a', 3); elipse(c, 0, -62, 20, 14, '#f4f6f2');
  poligono(c, [[-14, -64], [-34, -50], [-12, -52]], '#e2e6e0');
  linea(c, [[12, -70], [24, -92], [30, -102]], '#f4f6f2', 5); circulo(c, 30, -104, 4.5, '#f4f6f2');
  poligono(c, [[33, -105], [52, -101], [33, -101]], '#e8b33a'); circulo(c, 31, -105, 1.2, '#111');
  c.restore();
}

/* ---------- LOS ROQUES ---------- */
function mundoRoques(i) {
  const alto = [380, 250, 210, 420][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 135, 10, 'rgba(60,40,10,.28)');
    if (i === 0) { elipse(c, 150, b - 4, 130, 14, '#f6ecc8'); dibujarPalma(c, 100, b - 6, 350, 36); dibujarPalma(c, 205, b - 6, 270, -26); }
    else if (i === 1) {                                              // posada de colores con techo de palma
      rectR(c, 40, b - 96, 220, 96, 3, degradado(c, 0, b - 96, 0, b, [[0, '#ffd9b8'], [1, '#f2a98a']]));
      rectR(c, 40, b - 96, 110, 96, 3, degradado(c, 0, b - 96, 0, b, [[0, '#8fe8de'], [1, '#4cc2b8']]));
      techoPalma(c, [[24, b - 92], [276, b - 92], [220, b - 170], [80, b - 170]]);
      for (const x of [60, 180]) { rectR(c, x, b - 74, 34, 36, 2, '#fff7e0'); rectR(c, x - 8, b - 74, 8, 36, 1, '#ff6f91'); rectR(c, x + 34, b - 74, 8, 36, 1, '#ff6f91'); }
      rectR(c, 120, b - 66, 36, 66, 3, '#7a4a2a');
      for (const x of [30, 250]) rectR(c, x, b - 90, 6, 90, 2, '#7a5232');
      linea(c, [[36, b - 80], [150, b - 52], [254, b - 80]], '#ffe27a', 2.5);        // guirnalda
    } else if (i === 2) {                                            // peñero y pelícano
      elipse(c, 140, b - 4, 120, 10, '#f6ecc8');
      poligono(c, [[30, b - 36], [250, b - 36], [226, b - 6], [60, b - 6]], degradado(c, 0, b - 40, 0, b, [[0, '#2f86e0'], [1, '#14509a']]));
      poligono(c, [[30, b - 36], [250, b - 36], [246, b - 44], [26, b - 44]], '#ffffff');
      linea(c, [[30, b - 28], [240, b - 28]], '#ff5a4a', 4);
      rectR(c, 244, b - 70, 22, 38, 3, '#3a3f4a'); linea(c, [[255, b - 32], [255, b + 2]], '#3a3f4a', 4);
      linea(c, [[110, b - 44], [110, b - 120]], '#7a5232', 4); poligono(c, [[110, b - 118], [110, b - 58], [168, b - 58]], '#fff3d6');
      linea(c, [[22, b - 6], [22, b - 90]], '#7a5232', 5); elipse(c, 22, b - 100, 15, 10, '#e9edf2'); poligono(c, [[8, b - 102], [-16, b - 94], [8, b - 96]], '#e8b33a');
    } else {                                                         // faro
      elipse(c, 150, b - 4, 110, 12, '#f6ecc8'); dibujarRoca(c, 150, b, 220, 60, '#8a8f9c', false, 7);
      poligono(c, [[118, b - 40], [182, b - 40], [166, b - 330], [134, b - 330]], '#ffffff');
      for (let k = 0; k < 5; k++) { const y0 = b - 50 - k * 56, y1 = y0 - 28, a0 = 118 + (b - 40 - y0) * .0, e = k * 3.2; poligono(c, [[119 + e, y0], [181 - e, y0], [179 - e - 2, y1], [121 + e + 2, y1]], '#e03a3a'); }
      rectR(c, 126, b - 346, 48, 16, 3, '#2a2f3c'); rectR(c, 134, b - 376, 32, 30, 3, 'rgba(255,240,170,.9)');
      poligono(c, [[126, b - 376], [174, b - 376], [150, b - 404]], '#e03a3a'); luz(150, b - 360, 80, '#fff2b0', .9, 60, c);
    }
  });
}

/* ---------- DELTA DEL ORINOCO ---------- */
function mundoDelta(i) {
  const alto = [300, 220, 340, 430][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 130, 9, 'rgba(10,20,5,.4)');
    if (i === 0) {                                                   // palafito warao
      for (let x = 60; x <= 240; x += 30) rectR(c, x - 4, b - 86, 8, 86, 2, '#4a3422');
      rectR(c, 40, b - 100, 220, 14, 2, '#7a5636');
      techoPalma(c, [[50, b - 100], [250, b - 100], [200, b - 248], [100, b - 248]], '#b69a48');
      rectR(c, 70, b - 160, 160, 60, 2, degradado(c, 0, b - 160, 0, b - 100, [[0, '#8a6540'], [1, '#5e4228']]));
      rectR(c, 126, b - 146, 40, 46, 2, '#2a1c12'); linea(c, [[240, b - 100], [270, b]], '#6a4a2a', 5);
      linea(c, [[84, b - 140], [112, b - 120], [140, b - 140]], '#e9d8a8', 4);                        // chinchorro
    } else if (i === 1) {                                            // curiara
      elipse(c, 150, b - 2, 130, 10, 'rgba(70,100,60,.5)');
      poligono(c, [[20, b - 34], [280, b - 34], [248, b - 4], [58, b - 4]], degradado(c, 0, b - 40, 0, b, [[0, '#8a5a32'], [1, '#4a2e18']]));
      linea(c, [[20, b - 34], [280, b - 34]], '#c89864', 4);
      linea(c, [[170, b - 38], [236, b - 150]], '#6a4a2a', 4); poligono(c, [[226, b - 168], [246, b - 160], [238, b - 132], [222, b - 142]], '#b98a52');
      for (let k = 0; k < 4; k++) elipse(c, 90 + k * 28, b - 44, 12, 6, ['#ffd23f', '#ff8a1f', '#e8452e', '#7dd34a'][k]);
    } else if (i === 2) {                                            // manglar con garza
      for (let k = 0; k < 8; k++) { const x = 40 + k * 31; c.strokeStyle = '#3a2a1a'; c.lineWidth = 5; c.beginPath(); c.moveTo(150, b - 130); c.quadraticCurveTo(x, b - 140, x + (k - 3.5) * 8, b); c.stroke(); }
      dibujarCopa(c, 150, b - 170, 125, 70, ['#2a6a3a', '#3a8a48', '#1d5530'], 23); dibujarGarza(c, 238, b, .85);
    } else {                                                         // palma moriche
      c.strokeStyle = '#6a4a2e'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(150, b); c.quadraticCurveTo(156, b - 200, 150, b - 330); c.stroke();
      for (let k = 0; k < 11; k++) {
        const a = -Math.PI / 2 + (k - 5) * .5, l = 130;
        c.strokeStyle = ['#2f9a4a', '#46b85a', '#23813b'][k % 3]; c.lineWidth = 9;
        c.beginPath(); c.moveTo(150, b - 330); c.quadraticCurveTo(150 + Math.cos(a) * l * .6, b - 330 + Math.sin(a) * l * .7 - 18, 150 + Math.cos(a) * l, b - 330 + Math.sin(a) * l * .4 + 46); c.stroke();
      }
      for (let k = 0; k < 6; k++) circulo(c, 140 + k * 5, b - 322 + (k % 2) * 8, 5, '#b2431f');
    }
  });
}

/* ---------- EL ÁVILA ---------- */
function mundoAvila(i) {
  const alto = [430, 400, 440, 240][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 120, 9, 'rgba(0,10,20,.3)');
    if (i === 0) {                                                   // torre del teleférico con cabina
      linea(c, [[120, b], [146, b - 330]], '#6a7080', 6); linea(c, [[180, b], [154, b - 330]], '#6a7080', 6);
      for (let k = 0; k < 8; k++) { const y = b - k * 40, y2 = b - (k + 1) * 40, a = 60 - k * 5, a2 = 60 - (k + 1) * 5; linea(c, [[150 - a / 2, y], [150 + a2 / 2, y2]], '#8a90a2', 2.5); linea(c, [[150 + a / 2, y], [150 - a2 / 2, y2]], '#8a90a2', 2.5); }
      rectR(c, 120, b - 344, 60, 12, 3, '#4a4f5e');
      linea(c, [[0, b - 300], [150, b - 338], [300, b - 380]], '#2a2f3c', 3);
      linea(c, [[150, b - 338], [150, b - 292]], '#2a2f3c', 3); rectR(c, 120, b - 292, 60, 44, 8, '#e8403a'); rectR(c, 120, b - 270, 60, 8, 0, '#ffd23f');
      for (let k = 0; k < 3; k++) rectR(c, 126 + k * 18, b - 286, 14, 14, 2, '#bfe8ff');
    } else if (i === 1) {                                            // bosque nublado
      for (const [x, a, g] of [[70, 380, 24], [160, 310, 30], [235, 350, 22]]) {
        rectR(c, x - g / 2, b - a, g, a, 8, degradado(c, x - g / 2, 0, x + g / 2, 0, [[0, '#6a5a3a'], [1, '#2a2418']]));
        for (let k = 0; k < 7; k++) linea(c, [[x, b - a + 14], [x + (k - 3) * 22, b - a + 30 + Math.abs(k - 3) * 8]], ['#3a9a4a', '#2a7a3a'][k % 2], 8);
        elipse(c, x, b - a * .5, g * .9, 14, 'rgba(80,150,70,.6)');
      }
      for (let k = 0; k < 14; k++) linea(c, [[30 + k * 20, b - 340 + ruido(k) * 30], [26 + k * 20, b - 100 - ruido(k + 3) * 80]], 'rgba(60,120,60,.4)', 2);
      elipse(c, 150, b - 50, 140, 26, 'rgba(230,240,250,.35)');
    } else if (i === 2) {                                            // Torres de Parque Central
      for (const [x, ww, aa] of [[60, 80, 400], [170, 80, 440]]) {
        rectR(c, x, b - aa, ww, aa, 2, degradado(c, x, 0, x + ww, 0, [[0, '#4a5878'], [1, '#222a40']]));
        for (let yy = b - aa + 14; yy < b - 10; yy += 14) for (let xx = x + 8; xx < x + ww - 10; xx += 12) rectR(c, xx, yy, 7, 8, 1, ruido(xx + yy) > .55 ? '#ffd98a' : '#2a3350');
        rectR(c, x, b - aa - 16, ww, 16, 2, '#f4f6fa'); rectR(c, x + ww / 2 - 2, b - aa - 50, 4, 36, 1, '#c9ced9'); circulo(c, x + ww / 2, b - aa - 50, 3, '#ff3a3a');
      }
      rectR(c, 40, b - 24, 220, 24, 2, '#1a2036');
    } else {                                                         // casita de Galipán con hortensias
      rectR(c, 50, b - 90, 200, 90, 3, degradado(c, 0, b - 90, 0, b, [[0, '#ffd88a'], [1, '#e8a45a']]));
      poligono(c, [[36, b - 88], [264, b - 88], [236, b - 134], [64, b - 134]], degradado(c, 0, b - 134, 0, b - 88, [[0, '#cfd6e2'], [1, '#8a92a6']]));
      for (let x = 50; x < 262; x += 14) linea(c, [[x, b - 88], [x - 6, b - 132]], 'rgba(0,0,0,.18)', 1.4);
      rectR(c, 118, b - 68, 36, 68, 3, '#4a8a5a'); rectR(c, 66, b - 70, 34, 30, 2, '#bfe8ff'); rectR(c, 186, b - 70, 34, 30, 2, '#bfe8ff');
      for (let k = 0; k < 10; k++) { const x = 40 + k * 23, y = b - 8 - (k % 3) * 6; circulo(c, x, y, 13, ['#7aa8ff', '#ff9ad0', '#9a8aff'][k % 3]); circulo(c, x - 3, y - 3, 5, 'rgba(255,255,255,.35)'); }
    }
  });
}

/* ---------- COLONIA TOVAR ---------- */
function mundoTovar(i) {
  const alto = [300, 400, 230, 360][i];
  return crearImagen(300, alto, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 130, 9, 'rgba(10,30,5,.3)');
    if (i === 0) {                                                   // chalet alemán
      rectR(c, 50, b - 70, 200, 70, 2, '#8a8478');
      rectR(c, 54, b - 160, 192, 92, 2, '#fbf3e2');
      for (const x of [54, 118, 182, 240]) rectR(c, x, b - 160, 6, 92, 0, '#5a3a22');
      linea(c, [[54, b - 114], [246, b - 114]], '#5a3a22', 6); linea(c, [[58, b - 158], [118, b - 116], [180, b - 158]], '#5a3a22', 4);
      poligono(c, [[30, b - 156], [270, b - 156], [220, b - 254], [80, b - 254]], degradado(c, 0, b - 254, 0, b - 156, [[0, '#d8473a'], [1, '#8a2a24']]));
      for (let x = 50; x < 262; x += 16) linea(c, [[x, b - 156], [x - 10, b - 252]], 'rgba(0,0,0,.16)', 1.4);
      for (const x of [70, 196]) { rectR(c, x, b - 104, 34, 40, 2, '#bfe8ff'); rectR(c, x - 8, b - 104, 8, 40, 1, '#2f7a4a'); rectR(c, x + 34, b - 104, 8, 40, 1, '#2f7a4a'); rectR(c, x - 4, b - 66, 42, 10, 2, '#6a4a2a'); for (let k = 0; k < 5; k++) circulo(c, x + k * 8, b - 70, 4.5, k % 2 ? '#ff3a5a' : '#ff8aa8'); }
      rectR(c, 128, b - 100, 44, 100, 3, '#6a4228');
    } else if (i === 1) {                                            // iglesia con torre
      rectR(c, 60, b - 130, 180, 130, 2, '#fbf6ea'); poligono(c, [[50, b - 128], [250, b - 128], [150, b - 200]], '#a8433a');
      rectR(c, 120, b - 300, 60, 180, 2, '#fbf6ea'); poligono(c, [[112, b - 298], [188, b - 298], [150, b - 400]], degradado(c, 0, b - 400, 0, b - 298, [[0, '#4a6a8a'], [1, '#2a3f5a']]));
      circulo(c, 150, b - 262, 16, '#fff'); ctxReloj(c, 150, b - 262);
      rectR(c, 134, b - 90, 32, 90, 14, '#6a4228'); for (const x of [80, 200]) rectR(c, x, b - 100, 22, 46, 10, '#8fc8e8');
      linea(c, [[150, b - 400], [150, b - 424]], '#c9a24a', 3);
    } else if (i === 2) {                                            // puesto de fresas
      rectR(c, 50, b - 70, 200, 70, 3, '#8a5a32'); rectR(c, 50, b - 70, 200, 10, 2, '#a8723e');
      for (let k = 0; k < 8; k++) poligono(c, [[40 + k * 28, b - 150], [68 + k * 28, b - 150], [66 + k * 28, b - 112], [42 + k * 28, b - 112]], k % 2 ? '#ffffff' : '#e03a4a');
      linea(c, [[50, b - 112], [50, b - 70]], '#5a3a22', 5); linea(c, [[250, b - 112], [250, b - 70]], '#5a3a22', 5);
      for (let k = 0; k < 18; k++) { const x = 66 + (k % 9) * 20, y = b - 76 - Math.floor(k / 9) * 11; poligono(c, [[x - 7, y - 6], [x + 7, y - 6], [x, y + 8]], '#e8243a'); circulo(c, x, y - 7, 3, '#3a9a3a'); }
      rectR(c, 100, b - 190, 100, 28, 6, '#fff7e0'); texto('FRESAS', 150, b - 176, 15, '#c8283a');
    } else {                                                         // pino y rosales
      dibujarPino(c, 150, b, 330, false);
      for (let k = 0; k < 9; k++) { const x = 40 + k * 28; circulo(c, x, b - 10 - (k % 2) * 8, 13, '#2f7a3a'); for (let q = 0; q < 3; q++) circulo(c, x - 5 + q * 5, b - 14 - (k % 2) * 8, 4.2, ['#ff3a5a', '#ffd23f', '#ff8aa8'][(k + q) % 3]); }
    }
  });
}
function ctxReloj(c, x, y) { linea(c, [[x, y], [x, y - 10]], '#222', 2); linea(c, [[x, y], [x + 7, y + 2]], '#222', 2); }

function arbolMundo2(id, i) {
  return crearImagen(260, 420, (c, w, h) => {
    const b = h - 4;
    elipse(c, w / 2, b, 70, 8, 'rgba(0,0,0,.3)');
    if (id === 'roques') { elipse(c, 130, b - 4, 78, 9, '#f6ecc8'); dibujarPalma(c, 120, b - 6, i ? 290 : 380, i ? -30 : 34); }
    else if (id === 'delta') {
      if (i) { c.strokeStyle = '#6a4a2e'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(130, b); c.quadraticCurveTo(136, b - 160, 130, b - 260); c.stroke(); for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .5; c.strokeStyle = ['#2f9a4a', '#46b85a'][k % 2]; c.lineWidth = 8; c.beginPath(); c.moveTo(130, b - 260); c.quadraticCurveTo(130 + Math.cos(a) * 60, b - 260 + Math.sin(a) * 60 - 10, 130 + Math.cos(a) * 100, b - 260 + Math.sin(a) * 30 + 40); c.stroke(); } }
      else { for (let k = 0; k < 7; k++) { c.strokeStyle = '#3a2a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(130, b - 90); c.quadraticCurveTo(130 + (k - 3) * 26, b - 100, 130 + (k - 3) * 32, b); c.stroke(); } dibujarCopa(c, 130, b - 130, 90, 48, ['#2a6a3a', '#3a8a48', '#1d5530'], 50); }
    } else if (id === 'avila') {
      if (i) { rectR(c, 120, b - 330, 20, 330, 7, degradado(c, 120, 0, 140, 0, [[0, '#6a5a3a'], [1, '#2a2418']])); dibujarCopa(c, 130, b - 340, 100, 60, ['#2a7a44', '#3a9a52', '#1d5a34'], 61); for (let k = 0; k < 5; k++) linea(c, [[100 + k * 16, b - 300], [96 + k * 16, b - 200 - k * 8]], 'rgba(120,200,120,.5)', 2); }
      else { rectR(c, 124, b - 220, 12, 220, 5, '#4a3a22'); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k - 4.5) * .55; c.strokeStyle = ['#3a9a4a', '#2a7a3a'][k % 2]; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(130, b - 220); c.quadraticCurveTo(130 + Math.cos(a) * 70, b - 220 + Math.sin(a) * 60 - 10, 130 + Math.cos(a) * 110, b - 220 + Math.sin(a) * 30 + 50); c.stroke(); } }
    } else {                                                           // tovar
      if (i) { rectR(c, 124, b - 150, 14, 150, 5, '#5a3a22'); dibujarCopa(c, 130, b - 190, 100, 70, ['#ffb0cc', '#ff8ab4', '#ffd0e0'], 70); }
      else dibujarPino(c, 130, b, 380, false);
    }
  });
}

function panoramaMundo2(id) {
  return crearImagen(960, 200, (c, w, h) => {
    const base = 178;
    if (id === 'roques') {
      c.fillStyle = degradado(c, 0, base - 50, 0, base + 22, [[0, '#3fd0d8'], [1, '#12a0b8']]); c.fillRect(0, base - 50, w, 80);
      for (let i = 0; i < 9; i++) { const x = ruido(i + 3) * w, e = 30 + ruido(i) * 60; elipse(c, x, base - 50, e, 5, '#f6ecc8'); for (let k = 0; k < 3; k++) { const px = x + (k - 1) * e * .4; linea(c, [[px, base - 52], [px + 2, base - 68 - ruido(i + k) * 10]], '#2a3a24', 2); } }
      for (let i = 0; i < 5; i++) elipse(c, ruido(i + 30) * w, 30 + ruido(i + 40) * 50, 130 + ruido(i) * 90, 9, 'rgba(255,255,255,.4)');
      for (let i = 0; i < 60; i++) c.fillStyle = 'rgba(255,255,255,.55)', c.fillRect(ruido(i + 9) * w, base - 46 + ruido(i + 11) * 60, 3, 1);
    } else if (id === 'delta') {
      silueta(c, w, base + 4, r => 34 + 8 * Math.sin(r * 9) + 6 * Math.sin(r * 23), '#1d4a2e');
      silueta(c, w, base + 10, r => 18 + 6 * Math.sin(r * 13 + 1), '#0f3220');
      for (let i = 0; i < 26; i++) { const x = ruido(i * 3) * w, a = 40 + ruido(i) * 36; linea(c, [[x, base - 14], [x + 1, base - 14 - a]], '#12301f', 3); for (let k = 0; k < 6; k++) linea(c, [[x + 1, base - 14 - a], [x + 1 + (k - 2.5) * 9, base - 6 - a + Math.abs(k - 2.5) * 3]], '#12301f', 2.5); }
      c.fillStyle = degradado(c, 0, base - 70, 0, base, [[0, 'rgba(240,230,170,0)'], [1, 'rgba(240,230,170,.5)']]); c.fillRect(0, base - 70, w, 70);
    } else if (id === 'avila') {
      [['#8fa8d8', 150, 2, 0.6], ['#5a78b4', 120, 3, 2.1], ['#3a5a8a', 86, 5, 1.2]].forEach(([col, a, f, ph]) => {
        const fn = r => a * (.55 + .28 * Math.abs(Math.sin(r * f / 2 + ph)) + .17 * Math.abs(Math.sin(r * (f + 4) + ph * 2)));
        silueta(c, w, base, fn, degradado(c, 0, base - a, 0, base, [[0, mezclaColor(col, '#ffffff', .4)], [.5, col], [1, mezclaColor(col, '#10283e', .3)]]));
      });
      silueta(c, w, base + 6, r => 24 + 7 * Math.sin(r * 8) + 4 * Math.sin(r * 19), '#2a5a3a');
      for (let i = 0; i < 150; i++) { c.fillStyle = ['#ffcf70', '#ffe9a8', '#fff'][i % 3]; c.fillRect(ruido(i) * w, base - 10 + ruido(i + 7) * 14, 2, 2); }
      for (let i = 0; i < 6; i++) elipse(c, ruido(i + 60) * w, 100 + ruido(i + 70) * 40, 150 + ruido(i) * 80, 12, 'rgba(255,255,255,.4)');
      linea(c, [[200, base - 120], [460, base - 6]], 'rgba(40,40,60,.55)', 1.2);
    } else {                                                           // tovar
      [['#6fae5a', 80, 2, 0.4], ['#4a8a46', 56, 3, 1.9], ['#386e3a', 38, 4, 3.3]].forEach(([col, a, f, ph]) => {
        silueta(c, w, base, r => a * (.5 + .4 * Math.sin(r * f + ph)) + a * .1, degradado(c, 0, base - a, 0, base, [[0, mezclaColor(col, '#ffffff', .22)], [1, mezclaColor(col, '#10281a', .3)]]));
      });
      for (let i = 0; i < 40; i++) dibujarPino(c, ruido(i + 5) * w, base + 2 - 16 * ruido(i), 18 + ruido(i + 3) * 18, false);
      for (let i = 0; i < 16; i++) { const x = ruido(i + 90) * w, y = base - 4 - ruido(i + 91) * 18; rectR(c, x, y - 8, 10, 8, 0, '#fbf3e2'); poligono(c, [[x - 2, y - 8], [x + 12, y - 8], [x + 5, y - 15]], '#c8433a'); }
      for (let i = 0; i < 5; i++) elipse(c, ruido(i + 20) * w, 30 + ruido(i + 21) * 60, 120 + ruido(i) * 80, 9, 'rgba(255,210,225,.4)');
    }
  });
}

function crearMundos2() {
  const hornear = (lista, o) => lista.map(i => volumenImagen(i, o));
  const op = { contorno: 1.6, grosor: 2, fuerza: .7 };
  ARTE.edificios.roques = hornear([0, 1, 2, 3].map(mundoRoques), op);
  ARTE.edificios.delta = hornear([0, 1, 2, 3].map(mundoDelta), { ...op, fuerza: .8 });
  ARTE.edificios.avila = hornear([0, 1, 2, 3].map(mundoAvila), op);
  ARTE.edificios.tovar = hornear([0, 1, 2, 3].map(mundoTovar), op);
  for (const id of ['roques', 'delta', 'avila', 'tovar']) {
    ARTE.arboles[id] = hornear([0, 1].map(i => arbolMundo2(id, i)), { contorno: 1.5, grosor: 2, fuerza: .7 });
    ARTE.panorama[id] = panoramaMundo2(id);
  }
}
