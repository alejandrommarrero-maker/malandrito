/* =====================================================================
   5. ARTE: edificios, palmas, autos, nubes... generado 100% por código
   ===================================================================== */
const ARTE = {};

/** Letrero de neón con resplandor. */
function neon(c, t, x, y, tam, color, vertical = false) {
  c.save();
  c.font = `900 ${tam}px ${FUENTE}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.shadowColor = color; c.shadowBlur = 14; c.fillStyle = color;
  const letras = vertical ? t.split('') : [t];
  letras.forEach((l, i) => {
    c.fillText(l, x, y + i * tam * 1.02);
    c.fillText(l, x, y + i * tam * 1.02);
  });
  c.shadowBlur = 0; c.globalAlpha = .75; c.fillStyle = '#fff';
  letras.forEach((l, i) => c.fillText(l, x, y + i * tam * 1.02));
  c.restore();
}

/** Ventana con marco, reflejo y luz cálida. */
function ventana(c, x, y, w, h, encendida, semilla) {
  rectR(c, x - 2, y - 2, w + 4, h + 4, 2, 'rgba(20,10,30,.45)');
  c.fillStyle = encendida
    ? degradado(c, x, y, x, y + h, [[0, '#fff3c4'], [1, ruido(semilla) > .5 ? '#ffab4a' : '#ff7e8a']])
    : degradado(c, x, y, x + w, y + h, [[0, '#ff9f80'], [.35, '#6a4a85'], [1, '#1c1838']]);
  c.fillRect(x, y, w, h);
  c.fillStyle = 'rgba(30,15,40,.45)';
  c.fillRect(x + w / 2 - 1, y, 2, h);
  if (encendida && ruido(semilla + 5) > .7) {                    // silueta de alguien asomado
    circulo(c, x + w * .3, y + h * .55, w * .14, '#3a1f30');
    c.fillRect(x + w * .13, y + h * .68, w * .34, h * .32);
  }
}

/** Edificio estilo art déco frente al mar. */
function edificioCosta(i) {
  const alto = 360 + Math.floor(ruido(i * 3) * 3) * 70;
  return crearImagen(300, alto, (c, w, h) => {
    const [claro, oscuro, acento] = [
      ['#ffc2b4', '#d9728a', '#2ee6d6'], ['#a8f0dc', '#4d9fa6', '#ff4fa0'],
      ['#ffe3a8', '#e0906a', '#ff3d7f'], ['#d6c2ff', '#8468bd', '#ffd23f']][i % 4];
    // Cuerpo escalonado
    c.fillStyle = degradado(c, 0, 0, w, h, [[0, claro], [1, oscuro]]);
    c.fillRect(8, 46, w - 16, h - 46); c.fillRect(44, 26, w - 88, 24); c.fillRect(94, 8, w - 188, 20);
    c.fillStyle = 'rgba(255,255,255,.55)';
    c.fillRect(2, 46, w - 4, 7); c.fillRect(40, 26, w - 80, 5); c.fillRect(90, 8, w - 180, 4);
    // Pisos con balcones
    const pisos = Math.floor((h - 190) / 66);
    for (let f = 0; f < pisos; f++) {
      const y = 68 + f * 66;
      for (let k = 0; k < 3; k++) {
        const x = k === 0 ? 28 : (k === 1 ? 108 : 208);
        const ancho = k === 1 ? 84 : 64;
        ventana(c, x, y, ancho, 38, ruido(i * 50 + f * 7 + k) > .5, i * 31 + f * 5 + k);
      }
      rectR(c, 12, y + 44, w - 24, 7, 3, 'rgba(255,255,255,.65)');
      c.fillStyle = 'rgba(60,20,60,.28)'; c.fillRect(16, y + 51, w - 32, 5);
      c.fillStyle = 'rgba(255,255,255,.35)';
      for (let b = 20; b < w - 16; b += 13) c.fillRect(b, y + 34, 2, 11);
    }
    // Planta baja: toldo y vitrina
    const yb = h - 112;
    c.fillStyle = '#24122f'; c.fillRect(8, yb, w - 16, 112);
    c.fillStyle = degradado(c, 0, yb + 40, 0, h, [[0, '#ffdf9e'], [1, '#c2556f']]);
    c.fillRect(24, yb + 52, 108, 56); c.fillRect(168, yb + 52, 108, 56);
    for (let k = 0; k < 7; k++) circulo(c, 40 + k * 37, yb + 108, 9, '#3a1838');
    for (let k = 0; k < 12; k++) {
      c.fillStyle = k % 2 ? '#fff5f0' : acento;
      poligono(c, [[8 + k * 23.7, yb + 34], [31.7 + k * 23.7, yb + 34], [34 + k * 23.7, yb + 58], [6 + k * 23.7, yb + 58]], c.fillStyle);
    }
    neon(c, ['HOTEL BRISA', 'CLUB COCUY', 'AREPAS 24H', 'MAR AZUL'][i % 4], w / 2, yb + 17, 25, acento);
    // Sombreado lateral y brillo del atardecer
    c.fillStyle = degradado(c, 0, 0, w, 0, [[0, 'rgba(255,170,90,.28)'], [.4, 'rgba(0,0,0,0)'], [1, 'rgba(30,0,50,.35)']]);
    c.fillRect(8, 46, w - 16, h - 158);
  });
}

/** Rascacielos de cristal con neones. */
function edificioNeon(i) {
  const alto = 620 + Math.floor(ruido(i * 9) * 3) * 110;
  return crearImagen(300, alto, (c, w, h) => {
    const acento = ['#22e4ff', '#ff2fd0', '#ffd23f', '#7dff6a'][i % 4];
    c.fillStyle = degradado(c, 0, 0, w, 0, [[0, '#272456'], [.5, '#15143a'], [1, '#0b0a22']]);
    c.fillRect(10, 40, w - 20, h - 40); c.fillRect(70, 14, w - 140, 28);
    c.fillStyle = '#0b0a22'; c.fillRect(w / 2 - 2, 0, 4, 16);
    circulo(c, w / 2, 3, 3, '#ff3355');
    for (let y = 56; y < h - 140; y += 22) {
      const pisoLuz = ruido(i * 100 + y) > .82;
      for (let x = 22; x < w - 30; x += 24) {
        const r = ruido(i * 1000 + y * 3 + x);
        c.fillStyle = pisoLuz || r > .72 ? ['#ffe29a', '#8ff3ff', '#ff9be8'][Math.floor(r * 97) % 3] : 'rgba(110,120,220,.16)';
        c.fillRect(x, y, 18, 13);
      }
    }
    // Reflejo diagonal del vidrio
    poligono(c, [[10, 200], [170, 40], [230, 40], [10, 270]], 'rgba(190,180,255,.07)');
    c.fillStyle = acento; c.globalAlpha = .85;
    c.fillRect(10, 40, 3, h - 40); c.fillRect(w - 13, 40, 3, h - 40); c.fillRect(10, 40, w - 20, 3);
    c.globalAlpha = 1;
    const letrero = ['SALSA', 'LUNA', 'RITMO', 'FUEGO'][i % 4];
    rectR(c, i % 2 ? 24 : w - 84, 90, 60, letrero.length * 47 + 22, 8, 'rgba(8,4,20,.9)');
    neon(c, letrero, i % 2 ? 54 : w - 54, 124, 46, acento, true);
    // Base comercial
    c.fillStyle = '#090718'; c.fillRect(10, h - 120, w - 20, 120);
    c.fillStyle = degradado(c, 0, h - 70, 0, h, [[0, acento], [1, '#20103a']]);
    c.fillRect(26, h - 66, w - 52, 62);
    c.fillStyle = '#090718';
    for (let x = 70; x < w - 40; x += 62) c.fillRect(x, h - 66, 5, 66);
    neon(c, ['BILLARES', 'DISCOTECA', 'MOTEL LUNA', 'CASINO 07'][i % 4], w / 2, h - 94, 28, ['#ff2fd0', '#ffd23f', '#22e4ff', '#ff6b4a'][i % 4]);
  });
}

/** Casitas apiladas de ladrillo y colores. */
function edificioBarrio(i) {
  const alto = 330 + Math.floor(ruido(i * 7) * 3) * 55;
  return crearImagen(300, alto, (c, w, h) => {
    const colores = ['#e2573d', '#2a9d8f', '#e9a23b', '#5b6ee1', '#c9497a', '#7cae4a'];
    let y = h;
    let nivel = 0;
    while (y > 90) {
      const altoCasa = nivel === 0 ? 118 : 82 + ruido(i * 13 + nivel) * 20;
      const margen = nivel * 14 + ruido(i + nivel * 3) * 16;
      const x = margen, ancho = w - margen - ruido(i * 5 + nivel) * 40 - nivel * 8;
      const color = colores[(i + nivel * 2) % colores.length];
      y -= altoCasa;
      c.fillStyle = degradado(c, x, y, x + ancho, y + altoCasa, [[0, color], [1, mezclaColor(color, '#1a0a22', .55)]]);
      c.fillRect(x, y, ancho, altoCasa);
      if ((i + nivel) % 3 === 1) {                                 // pared de ladrillo
        c.fillStyle = '#a44a32'; c.fillRect(x, y, ancho, altoCasa);
        c.strokeStyle = 'rgba(60,20,20,.55)'; c.lineWidth = 1.5;
        for (let f = 0; f < altoCasa; f += 11) {
          linea(c, [[x, y + f], [x + ancho, y + f]], c.strokeStyle, 1.5);
          for (let b = (f / 11 % 2) * 12; b < ancho; b += 25) linea(c, [[x + b, y + f], [x + b, y + f + 11]], 'rgba(60,20,20,.55)', 1.5);
        }
      }
      // Techo de zinc
      poligono(c, [[x - 8, y + 3], [x + ancho + 8, y - 5], [x + ancho + 8, y + 7], [x - 8, y + 14]], '#8d96a8');
      for (let b = x; b < x + ancho; b += 14) linea(c, [[b, y - 2], [b - 2, y + 11]], '#5d6577', 2);
      // Puerta y ventanas con rejas
      for (let k = 0; k < Math.floor(ancho / 82); k++) {
        const vx = x + 22 + k * 82, vy = y + 28;
        ventana(c, vx, vy, 40, 36, ruido(i * 41 + nivel * 9 + k) > .42, i + nivel * 11 + k);
        for (let r = 8; r < 40; r += 11) linea(c, [[vx + r, vy], [vx + r, vy + 36]], 'rgba(15,10,20,.7)', 2);
      }
      if (nivel === 0) {
        rectR(c, x + ancho - 62, h - 80, 42, 80, 3, '#2b1830');
        c.fillStyle = '#ffd27a'; c.fillRect(x + ancho - 55, h - 70, 28, 12);
      }
      nivel++;
    }
    // Tanque azul, antena y cables
    rectR(c, 150, y - 46, 58, 46, 12, degradado(c, 150, 0, 208, 0, [[0, '#3f8cff'], [1, '#123a7a']]));
    c.fillStyle = '#1a4a99'; c.fillRect(150, y - 30, 58, 4);
    linea(c, [[232, y], [232, y - 60], [218, y - 52]], '#20172e', 3);
    linea(c, [[232, y - 46], [248, y - 40]], '#20172e', 3);
    // Letrero / grafiti
    c.save(); c.translate(w * .4, h - 55); c.rotate(-.07);
    neon(c, ['LA CHAMA', 'BODEGA', 'EL PANA', 'EMPANADAS', 'LA 07'][i % 5], 0, 0, 30, ['#7dff6a', '#ffd23f', '#22e4ff', '#ff2fd0', '#ffffff'][i % 5]);
    c.restore();
  });
}

/** Palma: tronco curvo y hojas con luz de atardecer. */
function imagenPalma(i) {
  return crearImagen(300, 460, (c, w, h) => {
    const cx = 150 + (i ? 28 : -22), cy = 110;
    for (let k = 0; k <= 26; k++) {                           // tronco por segmentos
      const t = k / 26;
      const x = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * (150 - (cx - 150)) + t * t * cx;
      const y = lerp(h - 4, cy, t), r = lerp(14, 7, t);
      rectR(c, x - r, y - 12, r * 2, 17, 4, degradado(c, x - r, 0, x + r, 0, [[0, '#d98a55'], [.4, '#7a4632'], [1, '#2c1720']]));
    }
    const hojas = [[-3.05, 135], [-2.55, 150], [-1.95, 112], [-1.2, 116], [-.6, 150], [-.08, 138], [.5, 105], [2.65, 105]];
    hojas.forEach(([a, largo], n) => {
      const ex = cx + Math.cos(a) * largo, ey = cy + Math.sin(a) * largo * .75 + 46;
      const mx = cx + Math.cos(a) * largo * .55, my = cy + Math.sin(a) * largo * .8 - 24;
      for (let k = 1; k <= 17; k++) {                         // foliolos
        const t = k / 18;
        const px = (1 - t) * (1 - t) * cx + 2 * (1 - t) * t * mx + t * t * ex;
        const py = (1 - t) * (1 - t) * cy + 2 * (1 - t) * t * my + t * t * ey;
        const l = Math.sin(t * Math.PI) * 38 + 6, dir = Math.cos(a) >= 0 ? 1 : -1;
        const col = n % 2 ? '#1f7a55' : '#145c4a';
        linea(c, [[px, py], [px + dir * l * .45, py + l * .85]], col, 4.5);
        linea(c, [[px, py], [px + dir * l * .75, py - l * .18]], k % 3 ? col : '#c9a44a', 3);
      }
      c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(mx, my, ex, ey);
      c.strokeStyle = '#7fb25a'; c.lineWidth = 3.5; c.stroke();
    });
    for (const [dx, dy] of [[-9, 6], [8, 8], [0, 15]]) circulo(c, cx + dx, cy + dy, 9, '#6b3d22');
  });
}

/** Auto deportivo visto desde atrás (mismo sentido) o de frente (contrario). */
function imagenAuto(color, deFrente) {
  return crearImagen(200, 140, c => {
    elipse(c, 100, 128, 96, 10, 'rgba(0,0,0,.45)');
    rectR(c, 14, 94, 34, 36, 9, '#07070b'); rectR(c, 152, 94, 34, 36, 9, '#07070b');
    poligono(c, [[44, 64], [62, 18], [138, 18], [156, 64]], mezclaColor(color, '#000000', .25));
    poligono(c, [[54, 62], [68, 26], [132, 26], [146, 62]], degradado(c, 60, 20, 140, 70, [[0, '#ffc9a0'], [.35, '#46507e'], [1, '#101428']]));
    rectR(c, 10, 58, 180, 60, 22, degradado(c, 0, 58, 0, 118, [[0, mezclaColor(color, '#ffffff', .45)], [.3, color], [1, mezclaColor(color, '#000000', .6)]]));
    rectR(c, 18, 63, 164, 5, 3, 'rgba(255,255,255,.55)');
    const foco = deFrente ? '#fff6c9' : '#ff2038';
    rectR(c, 20, 75, 46, 14, 6, foco); rectR(c, 134, 75, 46, 14, 6, foco);
    luz(43, 82, 34, deFrente ? '#ffeeaa' : '#ff2038', .9, 24, c);
    luz(157, 82, 34, deFrente ? '#ffeeaa' : '#ff2038', .9, 24, c);
    rectR(c, 76, 90, 48, 15, 3, deFrente ? '#12121c' : '#eef0f4');
    rectR(c, 24, 104, 152, 9, 4, '#15151f');
  });
}

/** Nube suave hecha de muchos círculos difuminados. */
function imagenNube(i) {
  return crearImagen(320, 110, c => {
    for (let k = 0; k < 34; k++) {
      const t = ruido(i * 91 + k), x = 40 + t * 240, y = 68 - Math.sin(t * Math.PI) * ruido(k + i) * 34;
      const r = 18 + ruido(i + k * 5) * 24;
      const g = c.createRadialGradient(x, y + r * .5, 2, x, y, r * 1.2);
      g.addColorStop(0, 'rgba(255,170,150,.34)'); g.addColorStop(.6, 'rgba(190,110,185,.16)'); g.addColorStop(1, 'rgba(120,80,170,0)');
      c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r * 1.5, r * .8, 0, 0, TAU); c.fill();
    }
  });
}

/** Panorama lejano de cada zona (se repite a lo ancho). */
function imagenPanorama(zona) {
  return crearImagen(960, 200, (c, w, h) => {
    const base = 178;
    if (zona === 'barrio') {
      // Montañas y cerro lleno de luces
      for (const [color, alto, onda] of [['#2b2358', 150, 1], ['#3b2150', 108, 2]]) {
        c.beginPath(); c.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) {
          const k = x / w * TAU;
          c.lineTo(x, base - alto * (.62 + .22 * Math.sin(k * (onda + 1)) + .16 * Math.sin(k * (onda * 3 + 2) + 1)));
        }
        c.lineTo(w, h); c.closePath(); c.fillStyle = color; c.fill();
      }
      for (let i = 0; i < 900; i++) {
        const x = ruido(i) * w, k = x / w * TAU;
        const cima = base - 108 * (.62 + .22 * Math.sin(k * 3) + .16 * Math.sin(k * 8 + 1));
        const y = lerp(cima + 6, base, ruido(i + 500));
        c.fillStyle = ruido(i + 900) > .6 ? '#5a2f52' : '#4a2a55'; c.fillRect(x - 3, y, 8, 5);
        c.fillStyle = ['#ffd27a', '#ff9d6b', '#fff1c9', '#8fe9ff'][i % 4]; c.fillRect(x, y + 1, 2, 2);
      }
    } else {
      const neonZ = zona === 'neon';
      for (let capa = 0; capa < 2; capa++) {
        let x = 0, i = capa * 77;
        while (x < w) {
          const ancho = 24 + ruido(i) * 34;
          // En la costanera la mitad derecha queda abierta hacia el mar
          const abierto = !neonZ && x % 480 > 270;
          const alto = abierto ? (ruido(i + 3) > .8 ? 12 : 4)
            : (neonZ ? 40 + ruido(i + 1) * (capa ? 90 : 135) : 22 + ruido(i + 1) * (capa ? 55 : 95));
          const color = neonZ ? (capa ? '#16113a' : '#2a1c5e') : (capa ? '#4c2260' : '#7d3a78');
          c.fillStyle = color; c.fillRect(x, base - alto, ancho, alto + 30);
          if (!abierto) {
            if (ruido(i + 8) > .7) c.fillRect(x + ancho / 2 - 1, base - alto - 14, 2, 14);
            for (let y = base - alto + 5; y < base - 4; y += 8)
              for (let xx = x + 4; xx < x + ancho - 4; xx += 7) {
                if (ruido(i * 19 + y * 3 + xx) < (neonZ ? .68 : .8)) continue;
                c.fillStyle = neonZ ? ['#8ff3ff', '#ff8ae0', '#ffe29a'][(xx + y) % 3 | 0] || '#fff' : '#ffd9a0';
                c.fillRect(xx, y, 3, 3);
              }
            if (neonZ && ruido(i + 21) > .72) { c.fillStyle = ['#ff2fd0', '#22e4ff'][i % 2]; c.fillRect(x, base - alto, ancho, 2); }
          }
          x += ancho + (capa ? 3 : 1); i++;
        }
      }
    }
  });
}

/** Moneda dorada en varios ángulos de giro. */
function imagenMoneda(giro) {
  return crearImagen(64, 64, c => {
    c.translate(32, 32);
    const ancho = Math.max(.14, giro);
    elipse(c, 5 * (1 - ancho), 0, 28 * ancho, 28, '#8a5200');
    elipse(c, 0, 0, 28 * ancho, 28, degradado(c, -28, -28, 28, 28, [[0, '#fff6b0'], [.45, '#ffc933'], [1, '#c77d00']]));
    elipse(c, 0, 0, 21 * ancho, 21, degradado(c, 20, 20, -20, -20, [[0, '#ffe46e'], [1, '#e29a07']]));
    c.scale(ancho, 1);
    c.font = `900 30px ${FUENTE}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff3b8'; c.fillText('$', 1, 2); c.fillStyle = '#a86400'; c.fillText('$', -1, 1);
  });
}

/** Crea todas las imágenes al arrancar. */
function crearArte() {
  ARTE.edificios = {
    costa: [0, 1, 2, 3].map(edificioCosta),
    neon: [0, 1, 2, 3].map(edificioNeon),
    barrio: [0, 1, 2, 3, 4].map(edificioBarrio),
  };
  ARTE.palmas = [imagenPalma(0), imagenPalma(1)];
  const colores = ['#ff2e63', '#12c9c0', '#ffb400', '#7b4dff', '#e9ecf5'];
  ARTE.autosAtras = colores.map(c => imagenAuto(c, false));
  ARTE.autosFrente = colores.map(c => imagenAuto(c, true));
  for (const z in ARTE.edificios) ARTE.edificios[z].forEach(i => volumenImagen(i, { contorno: 2, grosor: 3 }));
  ARTE.palmas.forEach(i => volumenImagen(i, { contorno: 1.6, grosor: 2, fuerza: .8 }));
  ARTE.autosAtras.forEach(i => volumenImagen(i, { contorno: 1.8, grosor: 2 }));
  ARTE.autosFrente.forEach(i => volumenImagen(i, { contorno: 1.8, grosor: 2 }));
  ARTE.nubes = [0, 1, 2].map(imagenNube);
  ARTE.__mundos = true;
  ARTE.panorama = { costa: imagenPanorama('costa'), neon: imagenPanorama('neon'), barrio: imagenPanorama('barrio') };
  ARTE.monedas = Array.from({ length: 12 }, (_, i) => imagenMoneda(Math.abs(Math.cos(i / 12 * Math.PI))));
  crearMundos();
  ARTE.humo = crearImagen(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 2, 32, 32, 31);
    g.addColorStop(0, 'rgba(235,220,235,.8)'); g.addColorStop(1, 'rgba(200,180,210,0)');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  });
}
