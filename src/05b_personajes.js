/* =====================================================================
   PERSONAJES: datos (edita aquí nombres, colores, frases y ropa)
   ===================================================================== */
const PERSONAJES = [
  {
    id: 'malandrito', nombre: 'MALANDRITO', apodo: 'El original de la fuga',
    moto: 'Deportiva roja', especial: 'Suelta billetes al saltar', color: '#8b5cf6',
    frases: ['¡EPA, MENOR!', '¡ACTIVO!', '¡FINO!'], motorTono: 1,
    piel: '#b97a56', pelo: '#17110f', peinado: 'corto', gorro: 'atras', gorroColor: '#e6213f',
    torso: 'sudadera', camisa: '#50368a', pantalon: 'jean', pantalonColor: '#34549a', zapato: '#f4f4f8', zapatoDetalle: '#e6213f',
    vehiculo: 'deportiva', pintura: '#e61c42', pintura2: '#ffffff',
  },
  {
    id: 'erick', nombre: 'ERICK', apodo: 'El pana de la gorra roja',
    moto: 'Yamaha deportiva azul', especial: 'Estrellas y chispas azules', color: '#2f86ff',
    frases: ['¡QUÉ FINO, PANA!', '¡DALE CHOLA!', '¡SIN MENTE!'], motorTono: 1.12,
    piel: '#c4875f', pelo: '#1c120e', peinado: 'corto', gorro: 'lado', gorroColor: '#e3122f',
    torso: 'guardacamisa', camisa: '#f4f5fa', pantalon: 'jean', pantalonColor: '#2f6fc4', zapato: '#e3122f', zapatoDetalle: '#ffffff',
    tatuajeRayos: true, vehiculo: 'deportiva', pintura: '#1553d6', pintura2: '#eaf2ff',
  },
  {
    id: 'gocha', nombre: 'LA GOCHA', apodo: 'La reina de los condimentos',
    moto: 'Automática pequeña tipo Bera Milán', especial: 'Derrama condimentos y maní al saltar', color: '#ff5fa8',
    frases: ['¡AH, CARAMBA!', '¡MIS CONDIMENTOS!', '¡BIEN PUEDA!'], motorTono: 1.35,
    piel: '#e0a580', pelo: '#3a1d14', peinado: 'largo', gorro: 'ninguno', mujer: true,
    torso: 'camisa', camisa: '#7d1535', pantalon: 'mono', pantalonColor: '#ff79b4', zapato: '#fbfbff', zapatoDetalle: '#ff79b4',
    vehiculo: 'scooter', pintura: '#9c1c46', pintura2: '#f3eef5', carga: 'condimentos',
  },
  {
    id: 'barbero', nombre: 'WASKIER', apodo: 'Corte fino a toda velocidad',
    moto: 'Chopper negra con cromo', especial: 'Va soltando pelo al cruzar', color: '#b9c4d8',
    frases: ['¡CORTE FINO!', '¡SIGUIENTE!', '¡DEGRADADO!'], motorTono: .68,
    piel: '#c08a66', pelo: '#0d0b10', peinado: 'liso', gorro: 'ninguno', tatuajes: true,
    torso: 'barbero', camisa: '#17151d', pantalon: 'negro', pantalonColor: '#1b1922', zapato: '#121017', zapatoDetalle: '#8a8f9e',
    vehiculo: 'chopper', pintura: '#15131a', pintura2: '#c9cfdd', capa: true,
  },
  {
    id: 'rosa', nombre: 'DOÑA ROSA', apodo: 'La abuela más veloz del barrio',
    moto: 'Mobylette verde menta con gato', especial: 'Lanza rolos, flores y corazones', color: '#7fe8c8',
    frases: ['¡AY, MIJO!', '¡QUÍTENSE!', '¡DIOS LOS BENDIGA!'], motorTono: 1.5,
    piel: '#d9a078', pelo: '#cfcbd8', peinado: 'rolos', gorro: 'ninguno', mujer: true, lentes: true, arrugas: true,
    torso: 'bata', camisa: '#3fa7c9', pantalon: 'medias', pantalonColor: '#c98f70', zapato: '#ff7ba5', zapatoDetalle: '#ffd9e6',
    vehiculo: 'mobylette', pintura: '#58d6b0', pintura2: '#fff4d6', carga: 'gato',
  },
  {
    id: 'dj', nombre: 'DJ CHISPA', apodo: 'La rumba sobre dos ruedas',
    moto: 'Eléctrica de neón con cornetas', especial: 'Notas musicales y ondas de sonido', color: '#22e4ff',
    frases: ['¡SUBE EL VOLUMEN!', '¡FUEGO!', '¡OTRA, OTRA!'], motorTono: 1.9,
    piel: '#8d5535', pelo: '#ff2fd0', peinado: 'cresta', gorro: 'audifonos', gorroColor: '#22e4ff', lentesNeon: true,
    torso: 'chaqueta', camisa: '#1d1840', pantalon: 'negro', pantalonColor: '#262048', zapato: '#22e4ff', zapatoDetalle: '#ff2fd0',
    vehiculo: 'electrica', pintura: '#3b1d7a', pintura2: '#22e4ff', carga: 'cornetas',
  },
  {
    id: 'firulais', nombre: 'KRYSPY', apodo: 'El perro callejero con flow',
    moto: 'Mini moto naranja', especial: 'Riega huesos y huellas', color: '#ffb347',
    frases: ['¡GUAU!', '¡AUUUU!', '¡GRRR-ACIAS!'], motorTono: 1.65,
    piel: '#c98a45', pelo: '#7a4a22', peinado: 'perro', gorro: 'ninguno', perro: true,
    torso: 'perro', camisa: '#c98a45', pantalon: 'perro', pantalonColor: '#b97b3a', zapato: '#fff0d8', zapatoDetalle: '#7a4a22',
    vehiculo: 'mini', pintura: '#ff7a1a', pintura2: '#2b2230',
  },
];

const sombra = (c, k = .4) => mezclaColor(c, '#0a0318', k);
const brillo = (c, k = .3) => mezclaColor(c, '#ffffff', k);

/** Extremidad con contorno, color y línea de luz. */
function miembro(puntos, grosor, color, contorno = true) {
  if (contorno) linea(ctx, puntos, 'rgba(14,4,24,.75)', grosor + 3.5);
  linea(ctx, puntos, color, grosor);
  linea(ctx, puntos.map(([x, y]) => [x - grosor * .22, y - grosor * .08]), brillo(color, .28), grosor * .18);
}
function relleno(trazar, estilo, borde = 'rgba(14,4,24,.7)', grosor = 2.2) {
  ctx.beginPath(); trazar(); ctx.closePath();
  ctx.fillStyle = estilo; ctx.fill();
  if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = grosor; ctx.lineJoin = 'round'; ctx.stroke(); }
}
/** Tatuaje eléctrico en negro: rayos y chispas a lo largo de todo el brazo (Erick, brazo izquierdo). */
function tatuarRayos(a, b, grosor, semilla = 1) {
  const dx = b[0] - a[0], dy = b[1] - a[1], largo = Math.hypot(dx, dy) || 1;
  const nx = -dy / largo, ny = dx / largo, w = grosor * .46;
  const p = (u, v) => [a[0] + dx * u + nx * v * w, a[1] + dy * u + ny * v * w];
  const tinta = 'rgba(8,6,14,.96)';
  const bolt = [[1, -9], [-4.5, 1], [-.5, 1], [-3, 10], [5.5, -2], [1.5, -2], [4.5, -9]];
  [[.02, .36, 1], [.40, .34, -1], [.72, .30, 1]].forEach(([u0, len, flip], k) => {
    poligono(ctx, bolt.map(([x, y]) => p(u0 + (y + 9) / 19 * len, x / 5.2 * flip)), tinta);
  });
  // chispas y ramificaciones eléctricas entre los rayos grandes
  linea(ctx, [p(.36, -.9), p(.40, -.4), p(.37, .1), p(.41, .6)], tinta, 1.5);
  linea(ctx, [p(.70, .9), p(.66, .4), p(.69, -.1), p(.65, -.6)], tinta, 1.5);
  linea(ctx, [p(.2, .9), p(.24, .5), p(.2, .2)], tinta, 1.1);
  linea(ctx, [p(.56, -.9), p(.52, -.5), p(.55, -.2)], tinta, 1.1);
  for (let i = 0; i < 7; i++) {
    const q = p(.06 + ruido(semilla + i) * .88, ruido(semilla + i + 9) * 1.7 - .85);
    circulo(ctx, q[0], q[1], .7 + ruido(semilla + i * 3) * .9, tinta);
  }
  linea(ctx, [p(.95, -1), p(.97, 1)], tinta, 2.4);       // muñequera de tinta
}

/** Tinta de tatuajes a lo largo de un tramo del brazo. */
function tatuar(a, b, grosor, semilla) {
  const dx = b[0] - a[0], dy = b[1] - a[1], largo = Math.hypot(dx, dy) || 1;
  const nx = -dy / largo, ny = dx / largo, w = grosor * .4;
  const p = (u, v) => [a[0] + dx * u + nx * v * w, a[1] + dy * u + ny * v * w];
  const tinta = 'rgba(14,52,66,.9)';
  linea(ctx, [p(.18, -1), p(.24, 1)], tinta, 2.4);
  linea(ctx, [p(.30, -1), p(.34, 1)], tinta, 1);
  linea(ctx, [p(.42, -.8), p(.52, .5), p(.56, -.3), p(.70, .8)], tinta, 1.8);
  linea(ctx, [p(.50, .9), p(.62, .1), p(.74, -.8)], 'rgba(30,90,110,.85)', 1.2);
  for (let i = 0; i < 5; i++) {
    const q = p(.4 + ruido(semilla + i) * .48, ruido(semilla + i + 9) * 1.4 - .7);
    circulo(ctx, q[0], q[1], .8 + ruido(semilla + i * 3) * 1.4, tinta);
  }
  linea(ctx, [p(.82, -1), p(.86, 1)], tinta, 2);
}
/** Rayo (tatuaje del cuello). */
function rayo(x, y, e, espejo = 1, t = 0) {
  const pts = [[1, -9], [-4.5, 1], [-.5, 1], [-3, 10], [5.5, -2], [1.5, -2], [4.5, -9]].map(([a, b]) => [x + a * e * espejo, y + b * e]);
  poligono(ctx, pts, '#0f3550');
  ctx.strokeStyle = `rgba(110,220,255,${.55 + .45 * Math.abs(Math.sin(t * 4 + x))})`; ctx.lineWidth = .8; ctx.stroke();
}

/* =====================================================================
   CARAS Y PEINADOS (vista de frente, centrados en la cabeza)
   ===================================================================== */
function ojos(t, p, guino) {
  const parpadeo = Math.sin(t * 1.9 + p.id.length) > .985 ? .12 : 1;
  for (const l of [-1, 1]) {
    const abre = guino && l === 1 ? .1 : parpadeo;
    if (abre < .3) { linea(ctx, [[l * 15, -3], [l * 10, -.5], [l * 5, -3]], '#1c0c10', 2.2); continue; }
    elipse(ctx, l * 10, -3, 6.4, 5 * abre, '#fff');
    const mx = Math.sin(t * .7) * 1.5;
    circulo(ctx, l * 10 + mx, -2.6, 3.3, p.id === 'gocha' ? '#4a2410' : '#241008');
    circulo(ctx, l * 10 + mx - 1.2, -4, 1.2, '#fff');
    linea(ctx, [[l * 16.5, -4.5], [l * 11, -8.2], [l * 4.5, -6]], '#1c0c10', p.mujer ? 2.4 : 1.4);
    if (p.mujer) { linea(ctx, [[l * 16, -5], [l * 19, -8]], '#1c0c10', 1.6); linea(ctx, [[l * 13, -7.5], [l * 14.5, -10.5]], '#1c0c10', 1.4); }
  }
}

function caraHumana(p, t, o) {
  // Orejas y rostro
  for (const l of [-1, 1]) {
    elipse(ctx, l * 25, 0, 5, 8, p.piel); elipse(ctx, l * 25, 0, 2, 4, sombra(p.piel, .25));
    if (p.id === 'malandrito' || p.mujer) circulo(ctx, l * 26.5, 8, p.mujer ? 3.2 : 2.2, '#ffd75e');
  }
  relleno(() => {
    ctx.moveTo(-24, -10); ctx.bezierCurveTo(-24, -38, 24, -38, 24, -10);
    ctx.bezierCurveTo(25, 12, 13, p.mujer ? 29 : 28, 0, p.mujer ? 30 : 29);
    ctx.bezierCurveTo(-13, p.mujer ? 29 : 28, -25, 12, -24, -10);
  }, degradado(ctx, -22, -25, 24, 24, [[0, brillo(p.piel, .22)], [.55, p.piel], [1, sombra(p.piel, .28)]]));
  // Mejillas
  for (const l of [-1, 1]) elipse(ctx, l * 15, 8, 6, 3.5, p.mujer ? 'rgba(255,80,110,.35)' : 'rgba(180,60,50,.18)');
  ojos(t, p, o.guino);
  // Cejas expresivas
  const sube = o.feliz ? -2.5 : Math.sin(t * 1.3) * .8;
  for (const l of [-1, 1]) linea(ctx, [[l * 16, -12 + sube], [l * 10, -15 + sube - (o.guino && l < 0 ? 2 : 0)], [l * 4, -12.5 + sube]], p.peinado === 'rolos' ? '#8d8798' : sombra(p.pelo, .1), p.mujer ? 1.9 : 3);
  // Nariz
  linea(ctx, [[1, -2], [3.5, 7], [-1.5, 8.5]], sombra(p.piel, .35), 1.7);
  // Boca
  const habla = o.habla ? Math.abs(Math.sin(t * 13)) : 0;
  const labio = p.mujer ? '#c4274f' : sombra(p.piel, .45);
  if (o.feliz || habla > .15) {
    relleno(() => { ctx.moveTo(-10, 15); ctx.quadraticCurveTo(0, 14, 10, 14); ctx.quadraticCurveTo(7, 22 + habla * 5, 0, 22 + habla * 5); ctx.quadraticCurveTo(-7, 22 + habla * 4, -10, 15); }, '#4a0d1c', labio, 1.6);
    rectR(ctx, -7, 15, 14, 3.2, 1.5, '#fff');
    elipse(ctx, 0, 20 + habla * 3, 4, 2, '#e65a72');
  } else if (p.mujer) {
    relleno(() => { ctx.moveTo(-8, 16); ctx.quadraticCurveTo(-3, 13, 0, 15.5); ctx.quadraticCurveTo(3, 13, 8, 15.5); ctx.quadraticCurveTo(0, 23, -8, 16); }, labio, null);
    linea(ctx, [[-7, 16.4], [0, 17.6], [7, 16]], '#6e0f28', 1);
  } else {
    linea(ctx, [[-8, 17], [-1, 19], [9, 14.5]], '#4a1a14', 2.4);          // sonrisa ladeada
  }
  if (p.id === 'malandrito') { linea(ctx, [[-6, 12], [0, 11.2], [6, 11.6]], 'rgba(30,14,10,.4)', 1.5); linea(ctx, [[12, -15], [14.5, -9]], p.piel, 1.8); }
  if (p.arrugas) {
    for (const l of [-1, 1]) { linea(ctx, [[l * 17, 1], [l * 21, 3]], sombra(p.piel, .35), 1); linea(ctx, [[l * 8, 10], [l * 12, 17]], sombra(p.piel, .3), 1); }
    linea(ctx, [[-8, -21], [0, -22], [8, -21]], sombra(p.piel, .3), 1);
  }
  if (p.lentes) {
    ctx.strokeStyle = '#d9a22b'; ctx.lineWidth = 2;
    for (const l of [-1, 1]) { ctx.beginPath(); ctx.arc(l * 10, -2, 9, 0, TAU); ctx.fillStyle = 'rgba(190,230,255,.18)'; ctx.fill(); ctx.stroke(); }
    linea(ctx, [[-1.5, -3], [1.5, -3]], '#d9a22b', 2);
  }
  if (p.lentesNeon) {
    relleno(() => { ctx.moveTo(-22, -9); ctx.lineTo(22, -9); ctx.lineTo(19, 3); ctx.lineTo(4, 3); ctx.lineTo(0, -2); ctx.lineTo(-4, 3); ctx.lineTo(-19, 3); },
      degradado(ctx, -22, -9, 22, 3, [[0, '#22e4ff'], [.5, '#8a4dff'], [1, '#ff2fd0']]), '#fff', 1.4);
    linea(ctx, [[-17, -6], [-8, -6]], '#fff', 1.6);
    luz(0, -3, 34, '#22e4ff', .35, 14);
  }
}

function caraPerro(p, t, o) {
  const jadeo = Math.abs(Math.sin(t * 8));
  for (const l of [-1, 1]) {                                   // orejas caídas que se menean
    ctx.save(); ctx.translate(l * 20, -20); ctx.rotate(l * (.35 + Math.sin(t * 5 + l) * .14 + (o.viento || 0)));
    relleno(() => { ctx.moveTo(-7, -4); ctx.quadraticCurveTo(l * 22, 2, l * 12, 32); ctx.quadraticCurveTo(l * -4, 36, -7, -4); }, p.pelo);
    ctx.restore();
  }
  relleno(() => { ctx.ellipse(0, -4, 26, 27, 0, 0, TAU); }, degradado(ctx, -24, -28, 24, 22, [[0, '#f0b66a'], [.6, p.piel], [1, '#8a5a28']]));
  elipse(ctx, -11, -9, 10, 12, p.pelo);                        // mancha en el ojo
  for (const l of [-1, 1]) linea(ctx, [[l * 4, -28], [l * 1, -35 - jadeo], [l * 9, -30]], p.piel, 3);
  ojos(t, p, o.guino);
  elipse(ctx, 0, 11, 17, 13, '#ffe3bd');
  if (!o.serio) {
    relleno(() => { ctx.moveTo(-9, 15); ctx.quadraticCurveTo(0, 20, 9, 15); ctx.quadraticCurveTo(6, 24, 0, 24); ctx.quadraticCurveTo(-6, 24, -9, 15); }, '#4a0d1c', '#2a1208', 1.4);
    relleno(() => { ctx.moveTo(-4, 19); ctx.quadraticCurveTo(-6, 31 + jadeo * 6, 1, 31 + jadeo * 6); ctx.quadraticCurveTo(7, 29 + jadeo * 4, 5, 19); }, '#ff6f8e', '#a8304c', 1.2);
    poligono(ctx, [[4, 16], [8, 15.5], [6, 20]], '#fff');
  }
  relleno(() => { ctx.moveTo(-8, 3); ctx.quadraticCurveTo(0, -1, 8, 3); ctx.quadraticCurveTo(5, 12, 0, 12); ctx.quadraticCurveTo(-5, 12, -8, 3); }, '#1a0d0a', null);
  elipse(ctx, -2.5, 3.5, 2.5, 1.5, 'rgba(255,255,255,.6)');
  linea(ctx, [[0, 12], [0, 16]], '#2a1208', 1.6);
  for (const l of [-1, 1]) for (let i = 0; i < 3; i++) circulo(ctx, l * (9 + i * 2.5), 11 + (i % 2) * 3, .8, '#5a3418');
}

/** Pelo que queda detrás del cuerpo. */
function peloAtras(p, t) {
  if (p.peinado !== 'largo' && p.peinado !== 'liso') return;
  const v = Math.sin(t * 2.2) * 3, liso = p.peinado === 'liso';
  const largo = liso ? 66 : 82;
  relleno(() => {
    ctx.moveTo(-25, -18); ctx.bezierCurveTo(-24, -44, 24, -44, 25, -18);
    if (liso) {
      ctx.lineTo(34 + v * .5, largo); ctx.lineTo(26, largo - 7); ctx.lineTo(20 + v * .4, largo + 4); ctx.lineTo(12, largo - 8);
      ctx.lineTo(-12, largo - 8); ctx.lineTo(-20 + v * .4, largo + 4); ctx.lineTo(-26, largo - 7); ctx.lineTo(-34 + v * .5, largo);
    } else {
      ctx.bezierCurveTo(44, 14, 24, 36, 42 + v, 58); ctx.quadraticCurveTo(28 + v, 60, 34 + v, largo);
      ctx.quadraticCurveTo(8, largo - 4, 0, 52); ctx.quadraticCurveTo(-8, largo - 4, -34 + v, largo);
      ctx.quadraticCurveTo(-28 + v, 60, -42 + v, 58); ctx.bezierCurveTo(-24, 36, -44, 14, -25, -18);
    }
  }, degradado(ctx, -35, -30, 35, largo, [[0, brillo(p.pelo, .16)], [.5, p.pelo], [1, sombra(p.pelo, .35)]]));
  for (let i = -3; i <= 3; i++) if (i)
    linea(ctx, [[i * 7, -14], [i * (liso ? 9 : 11) + v * .3, 22], [i * (liso ? 9.5 : 9) + v * .7, largo - 14]], liso ? 'rgba(110,140,220,.32)' : 'rgba(205,120,80,.35)', 1.5);
}

/** Pelo, gorros y accesorios que van por delante. */
function peinadoFrente(p, t) {
  const v = Math.sin(t * 2.2) * 2;
  if (p.peinado === 'corto') {
    relleno(() => { ctx.moveTo(-24.5, -8); ctx.bezierCurveTo(-28, -42, 28, -42, 24.5, -8); ctx.lineTo(21, -18); ctx.quadraticCurveTo(8, -25, -6, -23); ctx.quadraticCurveTo(-19, -21, -21, -16); }, p.pelo);
    for (const l of [-1, 1]) for (let i = 0; i < 4; i++) circulo(ctx, l * 22.5, -12 + i * 3.4, 1.1, 'rgba(20,10,8,.45)');
  }
  if (p.peinado === 'largo') {
    for (const l of [-1, 1]) relleno(() => {
      ctx.moveTo(l * 3, -31); ctx.bezierCurveTo(l * 30, -34, l * 30, -2, l * (25 + v * l * .4), 14);
      ctx.bezierCurveTo(l * 34, 30, l * 24, 34, l * 31 + v, 48); ctx.bezierCurveTo(l * 16, 36, l * 24, 20, l * 20, 2);
      ctx.bezierCurveTo(l * 20, -16, l * 10, -22, l * 3, -23);
    }, degradado(ctx, 0, -32, l * 30, 40, [[0, brillo(p.pelo, .22)], [1, p.pelo]]));
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + t * .4; circulo(ctx, 20 + Math.cos(a) * 4, -22 + Math.sin(a) * 4, 3.2, '#ff79b4'); }
    circulo(ctx, 20, -22, 2.6, '#ffd23f');
  }
  if (p.peinado === 'liso') {
    for (const l of [-1, 1]) {
      relleno(() => {
        ctx.moveTo(0, -33); ctx.bezierCurveTo(l * 26, -36, l * 29, -14, l * 28, 4);
        ctx.lineTo(l * 31 + v, 56); ctx.lineTo(l * 24 + v, 48); ctx.lineTo(l * 20 + v, 58);
        ctx.lineTo(l * 20, 4); ctx.bezierCurveTo(l * 19, -16, l * 9, -23, 0, -29);
      }, degradado(ctx, 0, -34, l * 30, 50, [[0, '#2c2638'], [.5, p.pelo], [1, '#050408']]));
      linea(ctx, [[l * 8, -28], [l * 23, -10], [l * 24.5 + v * .6, 38]], 'rgba(130,160,240,.5)', 1.4);
    }
  }
  if (p.peinado === 'rolos') {
    for (const [x, y] of [[-24, -6], [24, -6], [-22, -19], [22, -19]]) circulo(ctx, x, y, 8, p.pelo);
    relleno(() => { ctx.moveTo(-24, -12); ctx.bezierCurveTo(-26, -40, 26, -40, 24, -12); ctx.quadraticCurveTo(12, -24, 0, -21); ctx.quadraticCurveTo(-12, -24, -24, -12); }, p.pelo);
    [[-18, -29], [0, -35], [18, -29]].forEach(([x, y], i) => {
      ctx.save(); ctx.translate(x, y + Math.sin(t * 4 + i) * 1.2); ctx.rotate((i - 1) * .45);
      rectR(ctx, -11, -7, 22, 13, 6, '#ff6fa8');
      for (let k = -6; k <= 6; k += 4) linea(ctx, [[k, -6], [k, 5]], '#ffc2da', 1.2);
      ctx.restore();
    });
  }
  if (p.peinado === 'cresta') {
    relleno(() => { ctx.moveTo(-23, -14); ctx.bezierCurveTo(-24, -34, 24, -34, 23, -14); ctx.quadraticCurveTo(0, -26, -23, -14); }, '#2a1230', null);
    for (let i = -3; i <= 3; i++) {
      const alto = 22 - Math.abs(i) * 3 + Math.sin(t * 7 + i) * 2.5;
      poligono(ctx, [[i * 6 - 5, -27], [i * 6 + 5, -27], [i * 8, -29 - alto]], i % 2 ? '#ff2fd0' : '#c92bff');
    }
  }
  if (p.gorro === 'atras') {
    relleno(() => { ctx.moveTo(-27, -16); ctx.bezierCurveTo(-28, -45, 28, -45, 27, -16); ctx.quadraticCurveTo(0, -24, -27, -16); }, degradado(ctx, -25, -42, 25, -16, [[0, brillo(p.gorroColor, .3)], [1, sombra(p.gorroColor, .3)]]));
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -19, 9, Math.PI, 0); ctx.stroke();
    circulo(ctx, 0, -39, 3, brillo(p.gorroColor, .35));
  }
  if (p.gorro === 'lado') {                                    // gorra roja de lado
    ctx.save(); ctx.translate(2, -22); ctx.rotate(.17 + Math.sin(t * 2.4) * .02);
    relleno(() => { ctx.moveTo(-27, 3); ctx.bezierCurveTo(-29, -30, 27, -30, 27, 3); ctx.quadraticCurveTo(0, -5, -27, 3); }, degradado(ctx, -25, -24, 25, 4, [[0, brillo(p.gorroColor, .32)], [.55, p.gorroColor], [1, sombra(p.gorroColor, .35)]]));
    relleno(() => { ctx.moveTo(10, -1); ctx.quadraticCurveTo(44, -8, 52, 4); ctx.quadraticCurveTo(46, 11, 14, 6); }, sombra(p.gorroColor, .12));
    linea(ctx, [[18, 4], [48, 4]], 'rgba(255,255,255,.35)', 1.5);
    linea(ctx, [[-8, -21], [-6, -3]], 'rgba(255,255,255,.28)', 1.2);
    circulo(ctx, -1, -22, 3.2, brillo(p.gorroColor, .25));
    texto('E', -7, -10, 13, '#fff', 'center', ctx, true);
    ctx.restore();
  }
  if (p.gorro === 'audifonos') {
    ctx.strokeStyle = '#17122c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -4, 31, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    ctx.strokeStyle = p.gorroColor; ctx.lineWidth = 2.5; ctx.stroke();
    const pulso = Math.abs(Math.sin(t * 5.2));
    for (const l of [-1, 1]) {
      rectR(ctx, l * 29 - 9, -12, 18, 28, 8, '#17122c');
      circulo(ctx, l * 30, 2, 5 + pulso * 2, p.gorroColor); luz(l * 30, 2, 18 + pulso * 10, p.gorroColor, .8);
    }
  }
}

function cabeza(p, t, o = {}) {
  if (p.perro) {
    caraPerro(p, t, o);
    linea(ctx, [[-23, -24], [0, -29], [23, -24]], '#2b2230', 4);     // gafas de motorizado
    for (const l of [-1, 1]) { elipse(ctx, l * 10, -27, 9, 6.5, '#2b2230'); elipse(ctx, l * 10, -27, 6.5, 4.5, '#6fd3ff'); elipse(ctx, l * 10 - 2, -29, 2.5, 1.2, '#fff'); }
    return;
  }
  caraHumana(p, t, o);
  peinadoFrente(p, t);
}

/* =====================================================================
   VISTA DE FRENTE (menú, selección y ranking). Pies en (0,0), mide ~260
   ===================================================================== */
function figuraFrontal(p, t, o = {}) {
  const resp = Math.sin(t * 2.4) * 1.8;                       // respiración
  const meneo = Math.sin(t * 1.2) * (p.id === 'dj' ? 5 : 2);
  const hombro = p.mujer ? 29 : (p.perro ? 27 : 34);
  const cintura = p.mujer ? 21 : 24;
  const guino = modulo(t + p.id.length, 5.2) > 4.7;

  // ---------- Detrás del cuerpo ----------
  if (p.capa) {                                               // capa de cuero de barbería
    const v = Math.sin(t * 2.6) * 9;
    relleno(() => {
      ctx.moveTo(-30, -180); ctx.lineTo(30, -180);
      ctx.bezierCurveTo(54, -140, 52 + v, -80, 66 + v, -40); ctx.quadraticCurveTo(46 + v, -50, 34 + v * .6, -36);
      ctx.quadraticCurveTo(0, -52, -34 + v * .6, -36); ctx.quadraticCurveTo(-46 + v, -50, -66 + v, -40);
      ctx.bezierCurveTo(-52 + v, -80, -54, -140, -30, -180);
    }, degradado(ctx, -60, -180, 60, -40, [[0, '#4a4552'], [.35, '#131117'], [.65, '#26232d'], [1, '#08070a']]));
    for (const l of [-1, 1]) {
      ctx.setLineDash([4, 4]); linea(ctx, [[l * 33, -172], [l * 47, -110], [l * 56 + v * .8, -50]], '#9a93a8', 1.3); ctx.setLineDash([]);
    }
  }
  if (p.perro) {                                              // cola que se menea
    const a = Math.sin(t * 11) * .5;
    miembro([[18, -92], [44 + a * 10, -104], [52 + a * 26, -134]], 11, p.pelo);
  }
  if (p.torso === 'sudadera') elipse(ctx, 0, -178 + resp, 38, 17, sombra(p.camisa, .35));
  ctx.save(); ctx.translate(meneo, -214 + resp); peloAtras(p, t); ctx.restore();

  // ---------- Piernas ----------
  const piel = p.piel;
  for (const l of [-1, 1]) {
    const rodilla = [l * 19 + meneo * .3, -62], tobillo = [l * 22, -15], cadera = [l * 12 + meneo * .5, -112];
    if (p.pantalon === 'medias') {
      miembro([cadera, rodilla, tobillo], 15, p.pantalonColor);
    } else if (p.perro) {
      miembro([cadera, [l * 25, -62], tobillo], 19, p.pantalonColor);
    } else {
      const ancho = p.pantalon === 'mono' ? 24 : 22;
      miembro([cadera, rodilla, tobillo], ancho, p.pantalonColor);
      if (p.pantalon === 'jean') {
        linea(ctx, [[l * 18, -104], [l * 24, -62], [l * 26, -20]], brillo(p.pantalonColor, .45), 1);
        linea(ctx, [[l * 11, -66], [l * 22, -62], [l * 27, -66]], sombra(p.pantalonColor, .4), 1.5);
        linea(ctx, [[l * 13, -57], [l * 23, -55]], sombra(p.pantalonColor, .4), 1.2);
        linea(ctx, [[l * 14, -22], [l * 31, -22]], brillo(p.pantalonColor, .4), 2);
      }
      if (p.pantalon === 'mono') {
        linea(ctx, [[l * 22, -104], [l * 29, -62], [l * 31, -22]], '#fff', 2.6);
        rectR(ctx, l * 22 - 11, -24, 22, 10, 4, sombra(p.pantalonColor, .18));
      }
      if (p.pantalon === 'negro') {
        linea(ctx, [[l * 12, -66], [l * 26, -62]], 'rgba(160,150,190,.3)', 1.4);
        if (l > 0) linea(ctx, [[18, -108], [34, -92], [26, -78]], '#aab0c0', 2.2);        // cadena
      }
    }
    // Zapatos
    const zx = l * 24;
    if (p.perro) {
      elipse(ctx, zx, -8, 17, 10, p.zapato);
      for (let i = -1; i <= 1; i++) linea(ctx, [[zx + i * 7, -5], [zx + i * 8, 1]], p.zapatoDetalle, 1.6);
    } else if (p.id === 'barbero') {
      relleno(() => { ctx.moveTo(zx - 12, -30); ctx.lineTo(zx + 12, -30); ctx.lineTo(zx + 14 + l * 5, -4); ctx.quadraticCurveTo(zx + l * 6, 2, zx - 14 + l * 5, -4); }, degradado(ctx, zx - 14, -30, zx + 14, 0, [[0, '#48424f'], [1, p.zapato]]));
      linea(ctx, [[zx - 12, -19], [zx + 12, -19]], p.zapatoDetalle, 2.5); rectR(ctx, zx - 4, -23, 8, 8, 2, '#cfd4e2');
      rectR(ctx, zx - 16 + l * 5, -5, 32, 6, 3, '#4a4450');
    } else {
      relleno(() => { ctx.moveTo(zx - 12, -20); ctx.quadraticCurveTo(zx, -25, zx + 12, -20); ctx.quadraticCurveTo(zx + 18 + l * 7, -10, zx + 15 + l * 6, -3); ctx.lineTo(zx - 15 + l * 6, -3); ctx.quadraticCurveTo(zx - 18 + l * 5, -10, zx - 12, -20); },
        degradado(ctx, zx - 15, -22, zx + 15, -2, [[0, brillo(p.zapato, .25)], [1, sombra(p.zapato, .22)]]));
      rectR(ctx, zx - 17 + l * 6, -6, 34, 7, 3.5, p.zapato === '#fbfbff' ? '#d9d6e8' : '#fff');
      for (let i = 0; i < 3; i++) linea(ctx, [[zx - 6 + l * i, -19 + i * 4], [zx + 6 + l * i, -19 + i * 4]], p.zapatoDetalle, 1.6);
      elipse(ctx, zx + l * 11, -10, 4.5, 3.5, p.zapatoDetalle);
    }
  }

  ctx.save(); ctx.translate(meneo, resp);
  // ---------- Cuello ----------
  rectR(ctx, -11, -196, 22, 22, 8, degradado(ctx, -11, 0, 11, 0, [[0, brillo(piel, .1)], [1, sombra(piel, .28)]]));

  // ---------- Torso ----------
  const formaTorso = () => {
    ctx.moveTo(-hombro, -174); ctx.quadraticCurveTo(-hombro - 5, -150, -cintura, -108);
    ctx.lineTo(cintura, -108); ctx.quadraticCurveTo(hombro + 5, -150, hombro, -174);
    ctx.quadraticCurveTo(14, -185, 0, -185); ctx.quadraticCurveTo(-14, -185, -hombro, -174);
  };
  const tela = c => degradado(ctx, -hombro, -180, hombro, -105, [[0, brillo(c, .22)], [.45, c], [1, sombra(c, .4)]]);
  if (p.torso === 'guardacamisa') {
    relleno(formaTorso, tela(piel));
    relleno(() => {
      ctx.moveTo(-21, -181); ctx.lineTo(-12, -183); ctx.bezierCurveTo(-11, -156, 11, -156, 12, -183); ctx.lineTo(21, -181);
      ctx.bezierCurveTo(19, -164, 24, -154, hombro - 3, -149); ctx.quadraticCurveTo(cintura + 2, -128, cintura, -107);
      ctx.lineTo(-cintura, -107); ctx.quadraticCurveTo(-cintura - 2, -128, -hombro + 3, -149); ctx.bezierCurveTo(-24, -154, -19, -164, -21, -181);
    }, tela(p.camisa));
    for (let x = -18; x <= 18; x += 6) linea(ctx, [[x, -150 + Math.abs(x) * .1], [x * .95, -111]], 'rgba(90,100,150,.22)', 1);
    linea(ctx, [[-12, -182], [-6, -165], [0, -162], [6, -165], [12, -182]], '#d5d9ea', 2.4);
    linea(ctx, [[-9, -180], [0, -150], [9, -180]], '#e8c24a', 2); rectR(ctx, -4, -153, 8, 11, 2, '#ffd75e');
  } else if (p.torso === 'bata') {
    relleno(() => {
      ctx.moveTo(-31, -174); ctx.quadraticCurveTo(-34, -140, -24, -118); ctx.lineTo(-42 + meneo, -55);
      ctx.quadraticCurveTo(0, -44, 42 + meneo, -55); ctx.lineTo(24, -118); ctx.quadraticCurveTo(34, -140, 31, -174); ctx.quadraticCurveTo(0, -190, -31, -174);
    }, tela(p.camisa));
    for (let i = 0; i < 17; i++) {                            // estampado de flores
      const x = (ruido(i * 3) - .5) * 52, y = -170 + ruido(i * 7) * 108;
      for (let k = 0; k < 5; k++) circulo(ctx, x + Math.cos(k * TAU / 5) * 3.2, y + Math.sin(k * TAU / 5) * 3.2, 2.4, i % 2 ? '#ff7ba5' : '#fff4d6');
      circulo(ctx, x, y, 1.8, '#ffd23f');
    }
    rectR(ctx, -26, -122, 52, 8, 4, '#fff4d6');
    relleno(() => { ctx.moveTo(-18, -114); ctx.lineTo(18, -114); ctx.lineTo(22, -78); ctx.quadraticCurveTo(0, -66, -22, -78); }, '#fff9ea');
    linea(ctx, [[-10, -96], [10, -96], [8, -84], [-8, -84], [-10, -96]], '#ff7ba5', 1.6);
    for (let x = -22; x <= 22; x += 5.5) circulo(ctx, x, -183 + Math.abs(x) * .3 + 2, 3.2, '#fff9ea');
  } else if (p.perro) {
    relleno(() => { ctx.moveTo(-27, -170); ctx.quadraticCurveTo(-39, -122, -23, -102); ctx.quadraticCurveTo(0, -92, 23, -102); ctx.quadraticCurveTo(39, -122, 27, -170); ctx.quadraticCurveTo(0, -188, -27, -170); }, tela(p.camisa));
    elipse(ctx, 0, -132, 17, 31, '#ffe3bd');
  } else {
    relleno(formaTorso, tela(p.camisa));
  }

  if (p.torso === 'sudadera') {
    rectR(ctx, -cintura - 1, -117, cintura * 2 + 2, 11, 5, sombra(p.camisa, .25));
    linea(ctx, [[-22, -122], [-15, -137], [15, -137], [22, -122]], sombra(p.camisa, .45), 2);
    for (const l of [-1, 1]) { linea(ctx, [[l * 8, -180], [l * 10 + Math.sin(t * 3 + l) * 2, -150]], '#e9e4ff', 2); circulo(ctx, l * 10 + Math.sin(t * 3 + l) * 2, -148, 2.4, '#ffd75e'); }
    texto('07', 0, -150, 23, '#ffd23f', 'center', ctx, true);
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, -184, 17, .35, Math.PI - .35); ctx.stroke();
  }
  if (p.torso === 'camisa') {
    poligono(ctx, [[-12, -185], [0, -168], [12, -185]], piel);
    linea(ctx, [[-13, -184], [0, -167], [13, -184]], brillo(p.camisa, .3), 2.5);
    // Estampado: montañas andinas
    poligono(ctx, [[-19, -134], [-8, -151], [-2, -143], [6, -157], [19, -134]], '#ffd9e8');
    poligono(ctx, [[2, -150], [6, -157], [10, -150], [6, -152]], '#7d1535');
    texto('LOS ANDES', 0, -126, 8, '#ffd9e8');
    linea(ctx, [[-8, -181], [0, -161], [8, -181]], '#ffd75e', 1.2); circulo(ctx, 0, -161, 2.6, '#ffd75e');
    linea(ctx, [[-10, -108], [-3, -100]], '#fff', 1.8); linea(ctx, [[10, -108], [4, -98]], '#fff', 1.8); // cordón del mono
  }
  if (p.torso === 'barbero') {
    poligono(ctx, [[-11, -185], [0, -170], [11, -185]], piel);
    relleno(() => {                                           // mantel (delantal) de cuero
      ctx.moveTo(-19, -157); ctx.lineTo(19, -157); ctx.lineTo(23, -124); ctx.lineTo(30, -66);
      ctx.quadraticCurveTo(0, -55, -30, -66); ctx.lineTo(-23, -124);
    }, degradado(ctx, -28, -157, 28, -60, [[0, '#55505e'], [.3, '#1b1820'], [.55, '#37323f'], [1, '#0b090e']]), '#04030a');
    ctx.setLineDash([3.5, 3.5]);
    linea(ctx, [[-16, -153], [16, -153], [20, -123], [26, -69], [0, -63], [-26, -69], [-20, -123], [-16, -153]], '#a9a2b8', 1);
    ctx.setLineDash([]);
    for (const l of [-1, 1]) { linea(ctx, [[l * 17, -156], [l * 9, -183]], '#221e29', 5); circulo(ctx, l * 15, -153, 2.4, '#d5dbe8'); }
    rectR(ctx, -20, -112, 40, 27, 4, '#262130');
    for (const [x, c] of [[-13, '#d5dbe8'], [-6, '#e8b34a']]) { rectR(ctx, x - 2, -126, 4, 18, 1.5, c); }
    for (let k = 0; k < 5; k++) linea(ctx, [[4 + k * 2.6, -122], [4 + k * 2.6, -112]], '#d5dbe8', 1.2);
    linea(ctx, [[3, -122], [16, -122]], '#d5dbe8', 2.4);
    texto('BARBER', 0, -141, 9.5, '#e8c98a');
    linea(ctx, [[-14, -131], [14, -131]], '#e8c98a', 1);
  }
  if (p.torso === 'chaqueta') {
    poligono(ctx, [[-13, -184], [13, -184], [8, -108], [-8, -108]], '#0d0a20');
    const pulso = Math.abs(Math.sin(t * 5.2));
    for (let i = 0; i < 5; i++) { const h = 5 + Math.abs(Math.sin(t * 9 + i * 1.7)) * 17; ctx.fillStyle = i % 2 ? '#22e4ff' : '#ff2fd0'; ctx.fillRect(-7 + i * 3.2, -138 - h / 2, 2.2, h); }
    for (const l of [-1, 1]) {
      linea(ctx, [[l * 13, -183], [l * 9, -108]], '#22e4ff', 2.5);
      linea(ctx, [[l * 33, -163], [l * 14, -140]], '#ff2fd0', 4);
      linea(ctx, [[l * 29, -150], [l * 17, -131]], '#ffd23f', 2);
      luz(l * 22, -148, 22, '#ff2fd0', .25 + pulso * .3);
    }
    linea(ctx, [[-10, -182], [0, -162], [10, -182]], '#ffd75e', 3);
  }
  if (p.perro) {                                              // pañuelo
    relleno(() => { ctx.moveTo(-26, -176); ctx.quadraticCurveTo(0, -166, 26, -176); ctx.lineTo(Math.sin(t * 3) * 3, -143); }, '#e61c42');
    for (const [x, y] of [[-11, -168], [9, -167], [0, -156]]) circulo(ctx, x, y, 2, '#fff');
    circulo(ctx, 0, -139, 6.5, '#ffd75e'); texto('F', 0, -139, 9, '#7a4a22');
  }

  // ---------- Brazos y objeto en la mano ----------
  let izq = [[-hombro - 16, -142], [-cintura - 9, -117]];      // mano en la cintura
  let der;
  if (p.id === 'malandrito') der = [[hombro + 17, -148], [hombro + 24, -180 + Math.sin(t * 3) * 3]];
  else if (p.id === 'erick') { der = [[hombro + 18, -145], [hombro + 12, -174 + Math.sin(t * 4) * 5]]; }
  else if (p.id === 'gocha') der = [[hombro + 15, -137], [hombro + 22, -147 + Math.max(0, Math.sin(t * 3.4)) * -8]];
  else if (p.id === 'barbero') { der = [[hombro + 18, -142], [hombro + 22, -170 + Math.sin(t * 2) * 4]]; izq = [[-hombro - 17, -138], [-hombro - 16, -112]]; }
  else if (p.id === 'rosa') der = [[hombro + 20, -160], [hombro + 22 + Math.sin(t * 7) * 6, -197]];
  else if (p.id === 'dj') { der = [[hombro + 22, -172], [hombro - 3, -208]]; izq = [[-hombro - 20, -160], [-hombro - 14, -198 - Math.abs(Math.sin(t * 5.2)) * 16]]; }
  else der = [[hombro + 18, -150], [hombro + 22 + Math.sin(t * 6) * 8, -186]];

  for (const [lado, pose] of [[-1, izq], [1, der]]) {
    const h = [lado * (hombro - 3), -168], c = pose[0], m = pose[1];
    const grosor = p.torso === 'guardacamisa' ? 16 : (p.mujer ? 12 : 14.5);
    if (p.torso === 'sudadera' || p.torso === 'chaqueta') {
      miembro([h, c, m], grosor + 2, p.camisa);
      linea(ctx, [[lerp(c[0], m[0], .75), lerp(c[1], m[1], .75)], [lerp(c[0], m[0], .84), lerp(c[1], m[1], .84)]], p.id === 'dj' ? '#22e4ff' : '#ffd23f', grosor);
    } else {
      miembro([h, c, m], grosor, piel);
      if (p.torso === 'guardacamisa') elipse(ctx, lerp(h[0], c[0], .55), lerp(h[1], c[1], .55), 7, 9, brillo(piel, .08));
      if (p.tatuajes) { tatuar(h, c, grosor, lado * 7 + 20); tatuar(c, m, grosor, lado * 13 + 40); }
      if (p.tatuajeRayos && lado > 0) { tatuarRayos(h, c, grosor, 3); tatuarRayos(c, m, grosor, 8); }
      if (p.torso !== 'guardacamisa') {
        const k = p.torso === 'bata' ? .85 : .5;
        miembro([h, [lerp(h[0], c[0], k), lerp(h[1], c[1], k)]], grosor + 4, p.camisa);
      }
      if (p.id === 'erick' && lado < 0) linea(ctx, [[lerp(c[0], m[0], .7) - 5, lerp(c[1], m[1], .7) - 6], [lerp(c[0], m[0], .7) + 5, lerp(c[1], m[1], .7) + 4]], '#ffd75e', 3);
    }
    circulo(ctx, m[0], m[1], p.perro ? 9.5 : 8, 'rgba(14,4,24,.75)');
    circulo(ctx, m[0], m[1], p.perro ? 8 : 6.5, p.perro ? p.zapato : piel);
  }
  const [mx, my] = der[1];
  if (p.id === 'malandrito') {                                // llavero girando
    ctx.save(); ctx.translate(mx, my - 6); ctx.rotate(t * 9);
    ctx.strokeStyle = '#ffd75e'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, -8, 6, 0, TAU); ctx.stroke();
    linea(ctx, [[0, -14], [0, -28], [5, -28]], '#e8ebf5', 3); ctx.restore();
  } else if (p.id === 'erick') {                              // pulgar arriba
    miembro([[mx, my - 2], [mx - 1, my - 17]], 5.5, piel);
    if (Math.sin(t * 3) > .6) { luz(mx, my - 22, 20, '#ffffff', .8); texto('★', mx + 14, my - 24, 14, '#ffd23f'); }
  } else if (p.id === 'gocha') {                              // lanza y atrapa un maní
    const salto = Math.abs(Math.sin(t * 3.4));
    dibujarMani(mx + 1, my - 12 - salto * 52, 1.25, t * 7);
  } else if (p.id === 'barbero') {                            // tijeras y peine
    const a = .12 + Math.abs(Math.sin(t * 8)) * .45;
    ctx.save(); ctx.translate(mx, my - 8); ctx.rotate(.25);
    for (const l of [-1, 1]) {
      ctx.save(); ctx.rotate(l * a);
      poligono(ctx, [[-2.2, 0], [2.2, 0], [0, -30]], '#eef2ff');
      linea(ctx, [[0, 0], [l * 3, 9]], '#b6bccd', 3); ctx.strokeStyle = '#b6bccd'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(l * 5, 13, 4.5, 0, TAU); ctx.stroke();
      ctx.restore();
    }
    circulo(ctx, 0, 0, 2, '#555c70'); ctx.restore();
    if (Math.sin(t * 8) > .93) luz(mx + 6, my - 36, 16, '#ffffff', 1);
    const [ix, iy] = izq[1];
    rectR(ctx, ix - 4, iy, 8, 30, 2, '#1c1822'); for (let k = 3; k < 28; k += 4) linea(ctx, [[ix + 3, iy + k], [ix + 11, iy + k]], '#1c1822', 1.8);
  } else if (p.id === 'rosa') {                               // la chancla
    ctx.save(); ctx.translate(mx, my); ctx.rotate(Math.sin(t * 7) * .5 + .3);
    elipse(ctx, 0, -18, 11, 24, '#7a3fd1'); elipse(ctx, 0, -18, 8, 20, '#a56bf0');
    linea(ctx, [[-8, -24], [0, -33], [8, -24]], '#ffd23f', 4); ctx.restore();
  } else if (p.id === 'firulais') {
    ctx.save(); ctx.translate(mx, my - 10); ctx.rotate(Math.sin(t * 4) * .5); dibujarHueso(0, 0, 1.5); ctx.restore();
  }

  // ---------- Cabeza ----------
  ctx.save(); ctx.translate(0, -214);
  ctx.rotate(Math.sin(t * 1.5) * .04 + (p.id === 'dj' ? Math.sin(t * 5.2) * .07 : 0));
  cabeza(p, t, { guino, feliz: modulo(t, 6) > 3.4, habla: o.habla });
  ctx.restore();
  if (p.tatuajes) {                                           // rayos en el cuello
    rayo(-6.5, -183, .95, 1, t); rayo(6.5, -183, .95, -1, t);
    if (Math.sin(t * 2.7) > .9) { luz(-7, -184, 16, '#6fdcff', .8); luz(7, -184, 16, '#6fdcff', .8); }
  }
  ctx.restore();
}

/** Retrato redondo (para la lista de personajes y el ranking). */
function retrato(p, x, y, r, t, activo = false) {
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = degradado(ctx, x, y - r, x, y + r, [[0, mezclaColor(p.color, '#12082a', .35)], [1, '#12082a']]); ctx.fill();
  ctx.clip();
  const e = r / 40;
  ctx.translate(x, y + 212 * e + r * .06); ctx.scale(e, e);
  figuraFrontal(p, t);
  ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  ctx.strokeStyle = activo ? '#fff' : p.color; ctx.lineWidth = activo ? 4 : 2; ctx.stroke();
  if (activo) luz(x, y, r * 1.7, p.color, .45);
}

/* ---------- Objetos pequeños reutilizables ---------- */
function dibujarMani(x, y, e, giro) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(e, e);
  circulo(ctx, -3.6, 0, 5.2, '#8a5522'); circulo(ctx, 3.6, 0, 4.7, '#8a5522');
  circulo(ctx, -3.6, 0, 4, '#e2a75a'); circulo(ctx, 3.6, 0, 3.6, '#eab76c');
  linea(ctx, [[-6, -1], [-2, 1.5]], '#a96d30', .9); linea(ctx, [[2, -1.5], [5, 1]], '#a96d30', .9);
  ctx.restore();
}
function dibujarHueso(x, y, e) {
  ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  for (const [a, b] of [[-9, -3], [-9, 3], [9, -3], [9, 3]]) circulo(ctx, a, b, 4.4, '#3a2414');
  rectR(ctx, -10, -4, 20, 8, 2, '#3a2414');
  for (const [a, b] of [[-9, -3], [-9, 3], [9, -3], [9, 3]]) circulo(ctx, a, b, 3.1, '#fff6e2');
  rectR(ctx, -9, -2.8, 18, 5.6, 2, '#fff6e2');
  ctx.restore();
}
function dibujarFrasco(x, y, e, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  rectR(ctx, -7, -9, 14, 19, 4, 'rgba(225,245,255,.92)');
  rectR(ctx, -5.5, -2, 11, 10.5, 3, color);
  rectR(ctx, -6, -13, 12, 5, 2, '#d9a22b');
  linea(ctx, [[-4, -6], [-4, 5]], 'rgba(255,255,255,.85)', 1.4);
  ctx.restore();
}

/* =====================================================================
   MOTOS DE LADO (menú, derrape y choque). Suelo en y=0, mira a la derecha
   ===================================================================== */
function rueda(x, y, r, grosor, t, aro = '#c3c8da', centro = '#ff2448') {
  circulo(ctx, x, y, r, '#07070b');
  ctx.strokeStyle = '#34343f'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r - 2.5, 0, TAU); ctx.stroke();
  circulo(ctx, x, y, r - grosor, aro); circulo(ctx, x, y, r - grosor - 2.5, '#17151f');
  for (let i = 0; i < 6; i++) { const a = t * 22 + i * TAU / 6; linea(ctx, [[x, y], [x + Math.cos(a) * (r - grosor - 1), y + Math.sin(a) * (r - grosor - 1)]], aro, 1.8); }
  circulo(ctx, x, y, 4, centro);
}
const cromo = (y0, y1) => degradado(ctx, 0, y0, 0, y1, [[0, '#ffffff'], [.4, '#aeb5cb'], [.65, '#6b7089'], [1, '#d5dbec']]);
const pintado = (c, y0, y1) => degradado(ctx, 0, y0, 0, y1, [[0, brillo(c, .45)], [.3, c], [.75, sombra(c, .3)], [1, sombra(c, .65)]]);

function motoLateral(p, t, o = {}) {
  const c = p.pintura, c2 = p.pintura2, giro = o.rodar === false ? 0 : t;
  switch (p.vehiculo) {
    case 'chopper':
      linea(ctx, [[70, -17], [30, -66], [20, -76]], cromo(-76, -17), 5);       // horquilla larga
      linea(ctx, [[74, -19], [35, -68]], '#8a91a8', 3);
      linea(ctx, [[20, -76], [14, -90], [2, -89]], cromo(-90, -76), 4);        // manubrio alto
      rueda(-48, -25, 25, 10, giro, '#cfd4e6', '#e8b34a'); rueda(72, -18, 18, 5, giro, '#cfd4e6', '#e8b34a');
      linea(ctx, [[-48, -25], [-16, -20], [18, -26], [30, -62]], '#25222e', 7);
      linea(ctx, [[-70, -14], [-14, -13], [14, -19]], cromo(-19, -10), 7); linea(ctx, [[-72, -24], [-30, -22], [12, -29]], cromo(-30, -20), 5);
      rectR(ctx, -20, -38, 36, 24, 8, cromo(-38, -14));
      for (let k = -34; k < -16; k += 4) linea(ctx, [[-16, k], [12, k]], '#454a5e', 1.2);
      relleno(() => { ctx.moveTo(-8, -48); ctx.quadraticCurveTo(14, -72, 36, -60); ctx.quadraticCurveTo(30, -46, 6, -42); }, pintado(c, -70, -42));
      linea(ctx, [[3, -53], [17, -61], [14, -52], [28, -57]], '#e8b34a', 2);
      relleno(() => { ctx.moveTo(-44, -52); ctx.quadraticCurveTo(-24, -38, -4, -47); ctx.lineTo(-8, -38); ctx.quadraticCurveTo(-30, -34, -44, -43); }, '#2b2218');
      ctx.strokeStyle = pintado(c, -56, -30); ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(-48, -25, 29, Math.PI * 1.02, Math.PI * 1.68); ctx.stroke();
      linea(ctx, [[-62, -48], [-74, -86], [-66, -88]], cromo(-88, -48), 3.5);
      circulo(ctx, 38, -66, 8, cromo(-74, -58)); circulo(ctx, 41, -66, 4.5, '#fff4c2');
      if (o.luces) luz(46, -66, 30, '#fff0b0', .8, 20);
      break;
    case 'scooter':
      rueda(-42, -15, 15, 6, giro, '#e8ebf5', c); rueda(46, -15, 15, 6, giro, '#e8ebf5', c);
      linea(ctx, [[-52, -10], [-30, -10]], cromo(-14, -6), 6);
      relleno(() => { ctx.moveTo(-64, -34); ctx.quadraticCurveTo(-56, -52, -22, -48); ctx.lineTo(-2, -44); ctx.quadraticCurveTo(0, -22, 12, -18); ctx.lineTo(24, -20); ctx.quadraticCurveTo(26, -48, 36, -64); ctx.lineTo(50, -58); ctx.quadraticCurveTo(62, -34, 54, -26); ctx.quadraticCurveTo(46, -38, 34, -27); ctx.lineTo(28, -10); ctx.lineTo(-18, -10); ctx.quadraticCurveTo(-22, -40, -52, -30); ctx.quadraticCurveTo(-60, -24, -64, -34); }, pintado(c, -64, -10));
      relleno(() => { ctx.moveTo(-58, -37); ctx.quadraticCurveTo(-40, -44, -14, -38); ctx.lineTo(-18, -30); ctx.quadraticCurveTo(-40, -38, -54, -32); }, c2, null);
      linea(ctx, [[40, -56], [50, -40]], c2, 3);
      relleno(() => { ctx.moveTo(-50, -50); ctx.quadraticCurveTo(-30, -60, -4, -52); ctx.lineTo(-3, -44); ctx.lineTo(-46, -46); }, '#1c1822');
      linea(ctx, [[-66, -40], [-62, -54], [-48, -54]], cromo(-56, -38), 3);
      linea(ctx, [[40, -60], [32, -78], [20, -79]], '#454a5e', 4.5); circulo(ctx, 36, -86, 5, cromo(-91, -81)); linea(ctx, [[34, -76], [36, -82]], '#8a91a8', 2);
      elipse(ctx, 47, -62, 7, 9, '#fff4c2', -.4); elipse(ctx, -64, -37, 4, 6, '#ff3048');
      if (o.luces) luz(52, -62, 28, '#fff0b0', .8, 18);
      break;
    case 'mobylette':
      rueda(-45, -22, 22, 4.5, giro, '#e8ebf5', '#ff7ba5'); rueda(47, -22, 22, 4.5, giro, '#e8ebf5', '#ff7ba5');
      linea(ctx, [[-45, -22], [-12, -18], [14, -22], [36, -60], [47, -22]], pintado(c, -60, -18), 7);
      linea(ctx, [[-30, -50], [-12, -18]], pintado(c, -50, -18), 7);
      rectR(ctx, -14, -30, 26, 18, 8, cromo(-30, -12));
      relleno(() => { ctx.moveTo(-24, -40); ctx.quadraticCurveTo(6, -52, 30, -50); ctx.lineTo(20, -34); ctx.quadraticCurveTo(0, -28, -22, -34); }, pintado(c, -50, -30));
      texto('★', 4, -41, 12, c2);
      relleno(() => { ctx.moveTo(-44, -56); ctx.quadraticCurveTo(-28, -64, -14, -55); ctx.lineTo(-18, -49); ctx.lineTo(-42, -50); }, '#6b3a24');
      for (const x of [-45, 47]) { ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, -22, 26, Math.PI * 1.1, Math.PI * 1.85); ctx.stroke(); }
      linea(ctx, [[36, -60], [32, -78], [18, -80]], cromo(-80, -60), 3.5);
      rectR(ctx, 40, -70, 28, 20, 4, '#b9814a'); for (let x = 44; x < 66; x += 6) linea(ctx, [[x, -69], [x, -51]], '#6e4620', 1.3);
      for (const [x, k] of [[46, '#ff7ba5'], [55, '#ffd23f'], [63, '#fff']]) circulo(ctx, x, -73, 5, k);
      circulo(ctx, 35, -63, 6, '#fff4c2');
      break;
    case 'electrica':
      for (const x of [-46, 48]) { rueda(x, -19, 19, 6, giro, '#17122c', c2); ctx.strokeStyle = c2; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, -19, 11.5, 0, TAU); ctx.stroke(); luz(x, -19, 28, c2, .55); }
      relleno(() => { ctx.moveTo(-68, -46); ctx.lineTo(-26, -52); ctx.lineTo(-6, -42); ctx.lineTo(22, -64); ctx.lineTo(48, -58); ctx.lineTo(66, -34); ctx.lineTo(30, -30); ctx.lineTo(18, -12); ctx.lineTo(-20, -12); ctx.lineTo(-34, -34); }, pintado(c, -64, -12));
      linea(ctx, [[-62, -45], [-27, -48], [-7, -38], [24, -58], [46, -53]], c2, 2.5);
      linea(ctx, [[-18, -17], [16, -17], [32, -34], [60, -36]], '#ff2fd0', 2.5);
      linea(ctx, [[30, -62], [24, -80], [12, -81]], '#454a5e', 4.5);
      for (const x of [-56, -36]) { const r = 10 + Math.abs(Math.sin(t * 5.2)) * 2.5; circulo(ctx, x, -58, 12, '#0e0a1e'); circulo(ctx, x, -58, r - 2, '#322a5c'); circulo(ctx, x, -58, 4, '#ff2fd0'); }
      luz(0, -3, 80, '#22e4ff', .55, 14);
      if (o.luces) luz(66, -36, 30, '#8ff3ff', .9, 18);
      break;
    case 'mini':
      rueda(-34, -15, 15, 7, giro, '#c9cfdd', '#ff7a1a'); rueda(36, -15, 15, 7, giro, '#c9cfdd', '#ff7a1a');
      linea(ctx, [[-52, -22], [-16, -16]], cromo(-24, -14), 7);
      relleno(() => { ctx.moveTo(-50, -36); ctx.quadraticCurveTo(-30, -44, -10, -34); ctx.quadraticCurveTo(10, -56, 34, -48); ctx.quadraticCurveTo(50, -34, 40, -28); ctx.lineTo(14, -20); ctx.lineTo(-16, -18); }, pintado(c, -54, -18));
      dibujarHueso(8, -34, .9);
      rectR(ctx, -36, -45, 28, 8, 4, c2);
      linea(ctx, [[30, -46], [26, -66], [14, -68]], cromo(-68, -46), 4);
      circulo(ctx, 44, -40, 6.5, '#fff4c2');
      break;
    default:                                                   // deportiva
      rueda(-50, -21, 21, 6, giro, '#d5dbec', c2); rueda(54, -20, 20, 6, giro, '#d5dbec', c2);
      linea(ctx, [[-66, -13], [-14, -10]], cromo(-18, -6), 9);
      linea(ctx, [[-50, -21], [-16, -24], [34, -26], [54, -20]], '#262636', 7);
      rectR(ctx, -18, -33, 38, 20, 6, '#3a3d52'); for (let x = -12; x < 16; x += 6) linea(ctx, [[x, -32], [x - 3, -15]], '#757b95', 1.5);
      relleno(() => { ctx.moveTo(-70, -52); ctx.quadraticCurveTo(-42, -52, -22, -42); ctx.quadraticCurveTo(-6, -58, 18, -56); ctx.quadraticCurveTo(38, -66, 50, -56); ctx.lineTo(68, -38); ctx.quadraticCurveTo(52, -26, 40, -32); ctx.quadraticCurveTo(26, -10, 2, -12); ctx.lineTo(-6, -30); ctx.quadraticCurveTo(-30, -42, -70, -52); }, pintado(c, -64, -10));
      relleno(() => { ctx.moveTo(-2, -38); ctx.lineTo(44, -50); ctx.lineTo(54, -41); ctx.lineTo(12, -22); }, c2, null);
      linea(ctx, [[-58, -49], [-30, -42]], c2, 4);
      texto(p.id === 'erick' ? 'E·R' : '07', 22, -35, 13, p.id === 'erick' ? c : '#14101c', 'center', ctx, true);
      relleno(() => { ctx.moveTo(34, -60); ctx.quadraticCurveTo(46, -78, 52, -58); }, 'rgba(150,220,255,.7)', '#0e1a30', 1.5);
      relleno(() => { ctx.moveTo(-46, -53); ctx.quadraticCurveTo(-26, -52, -14, -45); ctx.lineTo(-24, -43); ctx.lineTo(-48, -48); }, '#17151f');
      linea(ctx, [[34, -57], [26, -68], [14, -66]], '#b9bfd2', 3.5);
      linea(ctx, [[40, -30], [54, -20]], '#d5dbec', 4);
      elipse(ctx, 63, -42, 6, 5, '#fff4c2'); elipse(ctx, -69, -51, 5, 3.5, '#ff4050');
      if (o.luces) { luz(68, -42, 34, '#fff0b0', .9, 22); luz(-71, -51, 22, '#ff1f3d', .9); }
  }
  if (o.carga !== false) cargaLateral(p, t);
}

/** Carga trasera vista de lado: caja de condimentos o gato. */
function cargaLateral(p, t) {
  if (p.carga === 'condimentos') {
    ctx.save(); ctx.translate(-60, -54);
    for (const [x, c] of [[-14, '#e6402a'], [0, '#ffc21f'], [14, '#5da830']]) dibujarFrasco(x, -37, .95, c);
    rectR(ctx, -26, -32, 52, 34, 5, degradado(ctx, 0, -32, 0, 2, [[0, '#ffb05c'], [1, '#a84d18']]));
    rectR(ctx, -21, -24, 42, 18, 3, '#fff4dc'); texto('MANÍ', 0, -15, 10, '#7d1535');
    for (let i = 0; i < 5; i++) dibujarMani(-18 + i * 9, -33, .65, i);
    ctx.restore();
  }
  if (p.carga === 'gato') gato(-58, -58, .85, t);
}
function gato(x, y, e, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  miembro([[16, 2], [28, -6 + Math.sin(t * 4) * 5], [24, -22 + Math.sin(t * 4 + 1) * 6]], 5, '#2d2a38');
  rectR(ctx, -20, -2, 40, 20, 5, '#b9814a'); for (let k = -14; k < 18; k += 7) linea(ctx, [[k, 0], [k, 16]], '#6e4620', 1.3);
  const sube = Math.sin(t * 3) * 2;
  circulo(ctx, 0, -10 + sube, 13, '#2d2a38');
  for (const l of [-1, 1]) {
    poligono(ctx, [[l * 5, -20 + sube], [l * 13, -30 + sube], [l * 13, -13 + sube]], '#2d2a38');
    poligono(ctx, [[l * 8, -20 + sube], [l * 11.5, -26 + sube], [l * 11.5, -18 + sube]], '#ff9bbd');
    elipse(ctx, l * 5, -12 + sube, 3.4, Math.sin(t * 1.7) > .95 ? .6 : 3.8, '#c8ff4a');
    ctx.fillStyle = '#14101c'; ctx.fillRect(l * 5 - .7, -15 + sube, 1.4, 6);
    linea(ctx, [[l * 5, -5 + sube], [l * 19, -7 + sube]], '#e8e4f0', .8); linea(ctx, [[l * 5, -3 + sube], [l * 18, -1 + sube]], '#e8e4f0', .8);
    elipse(ctx, l * 8, -1, 4.5, 3, '#fff');
  }
  poligono(ctx, [[-2, -6 + sube], [2, -6 + sube], [0, -3.5 + sube]], '#ff9bbd');
  ctx.restore();
}

/* =====================================================================
   VISTA TRASERA (durante la carrera). Suelo en (0,0)
   ===================================================================== */
function llantaTrasera(ancho, alto, t) {
  rectR(ctx, -ancho / 2, -alto + 2, ancho, alto, ancho * .44, degradado(ctx, -ancho / 2, 0, ancho / 2, 0, [[0, '#050507'], [.35, '#30303d'], [1, '#050507']]));
  const w = ancho * .32;
  for (let i = 0; i < 5; i++) {
    const y = -alto + 8 + modulo(i * 10 + t * 210, alto - 10);
    poligono(ctx, [[-w, y], [0, y + 4], [w, y], [w, y + 3], [0, y + 7], [-w, y + 3]], '#4a4a5a');
  }
}
function escape(x, y, r = 9, largo = 24) {
  rectR(ctx, x - r, y - largo / 2, r * 2, largo, r, degradado(ctx, x - r, 0, x + r, 0, [[0, '#6c7086'], [.35, '#ffffff'], [.6, '#a8aec2'], [1, '#3c3f52']]));
  circulo(ctx, x, y + largo / 2 - 4, r * .65, '#14141c');
  luz(x, y + largo / 2 - 4, r * 1.3, '#ff7a2f', .5 + Math.random() * .4);
}
let _placaMoto = null;
function lucesTraseras(j, y, ancho, yPlaca, placa) {
  rectR(ctx, -14, y - 4, 28, 8, 4, '#ff5a66'); luz(0, y, 34, '#ff1f3d', .85, 18);
  const parpadeo = j.direccional > 0 && Math.floor(j.direccional * 14) % 2 === 0;
  for (const l of [-1, 1]) {
    const on = parpadeo && l === j.ladoCambio;
    elipse(ctx, l * ancho, y + 3, 5.5, 4.5, on ? '#ffd23f' : '#8a5a14');
    if (on) luz(l * (ancho + 2), y + 3, 32, '#ffb000', 1);
  }
  rectR(ctx, -17, yPlaca, 34, 13, 2, '#f4f4f8'); texto(_placaMoto || placa, 0, yPlaca + 7, placa.length > 6 || (_placaMoto || '').length > 6 ? 7 : 8, '#1b1b28');
}

function motoTrasera(p, t, j) {
  const c = p.pintura, c2 = p.pintura2;
  _placaMoto = p.placa || null;
  if (p.vehiculo === 'chopper') {
    llantaTrasera(48, 60, t);
    for (const l of [-1, 1]) { escape(l * 35, -24, 8, 30); escape(l * 38, -48, 6, 20); }
    linea(ctx, [[-22, -34], [-18, -62]], cromo(-62, -34), 6); linea(ctx, [[22, -34], [18, -62]], cromo(-62, -34), 6);
    relleno(() => { ctx.moveTo(-33, -48); ctx.quadraticCurveTo(-30, -78, 0, -80); ctx.quadraticCurveTo(30, -78, 33, -48); ctx.quadraticCurveTo(0, -64, -33, -48); }, pintado(c, -80, -48));
    linea(ctx, [[-23, -66], [0, -75], [23, -66]], '#e8b34a', 2.5);
    lucesTraseras(j, -56, 36, -45, 'CORTE');
  } else if (p.vehiculo === 'scooter') {
    llantaTrasera(27, 42, t);
    escape(25, -26, 7, 22);
    relleno(() => { ctx.moveTo(-35, -48); ctx.quadraticCurveTo(-36, -28, -16, -30); ctx.lineTo(16, -30); ctx.quadraticCurveTo(36, -28, 35, -48); ctx.quadraticCurveTo(34, -76, 0, -78); ctx.quadraticCurveTo(-34, -76, -35, -48); }, pintado(c, -78, -30));
    for (const l of [-1, 1]) linea(ctx, [[l * 29, -42], [l * 24, -64]], c2, 4);
    lucesTraseras(j, -49, 35, -42, 'GOCHA');
  } else if (p.vehiculo === 'mobylette') {
    llantaTrasera(17, 52, t);
    escape(19, -22, 5, 22);
    for (const l of [-1, 1]) linea(ctx, [[l * 12, -24], [l * 17, -62]], cromo(-62, -24), 4);
    relleno(() => { ctx.moveTo(-25, -50); ctx.quadraticCurveTo(-18, -74, 0, -76); ctx.quadraticCurveTo(18, -74, 25, -50); ctx.quadraticCurveTo(0, -62, -25, -50); }, pintado(c, -76, -50));
    lucesTraseras(j, -52, 27, -43, 'BENDITA');
  } else if (p.vehiculo === 'electrica') {
    llantaTrasera(32, 52, t);
    ctx.strokeStyle = c2; ctx.lineWidth = 2.5; rutaR(ctx, -19, -49, 38, 56, 16); ctx.stroke();
    luz(0, -2, 76, c2, .65, 18);
    relleno(() => { ctx.moveTo(-34, -64); ctx.lineTo(-24, -40); ctx.lineTo(24, -40); ctx.lineTo(34, -64); ctx.lineTo(14, -80); ctx.lineTo(-14, -80); }, pintado(c, -80, -40));
    for (const l of [-1, 1]) linea(ctx, [[l * 33, -64], [l * 24, -42]], l < 0 ? c2 : '#ff2fd0', 3);
    lucesTraseras(j, -58, 35, -49, 'RUMBA');
  } else if (p.vehiculo === 'mini') {
    llantaTrasera(34, 40, t);
    for (const l of [-1, 1]) escape(l * 24, -20, 6, 18);
    relleno(() => { ctx.moveTo(-28, -40); ctx.quadraticCurveTo(-26, -66, 0, -68); ctx.quadraticCurveTo(26, -66, 28, -40); ctx.quadraticCurveTo(0, -28, -28, -40); }, pintado(c, -68, -30));
    dibujarHueso(0, -57, 1);
    lucesTraseras(j, -45, 28, -37, 'GUAU');
  } else {
    llantaTrasera(36, 56, t);
    if (p.id === 'erick') escape(29, -29, 11, 30); else for (const l of [-1, 1]) escape(l * 27, -28, 9, 24);
    linea(ctx, [[-17, -30], [-15, -58]], '#20202c', 7); linea(ctx, [[17, -30], [15, -58]], '#20202c', 7);
    relleno(() => { ctx.moveTo(-34, -58); ctx.quadraticCurveTo(-32, -42, -17, -42); ctx.lineTo(17, -42); ctx.quadraticCurveTo(32, -42, 34, -58); ctx.quadraticCurveTo(28, -80, 0, -82); ctx.quadraticCurveTo(-28, -80, -34, -58); }, pintado(c, -82, -42));
    linea(ctx, [[-24, -70], [-8, -76], [12, -75]], 'rgba(255,255,255,.65)', 3);
    for (const l of [-1, 1]) linea(ctx, [[l * 31, -57], [l * 17, -46]], c2, 3.5);
    lucesTraseras(j, -59, 34, -47, p.id === 'erick' ? 'ERICK' : 'MLD·07');
  }
}

/**
 * Piloto visto desde atrás.
 * o = { inclinacion, sube, viento, mirando (0..1), lado, festejo, casco, salto }
 */
function pilotoTrasero(p, t, o) {
  const piel = p.piel, v = o.viento, sube = o.sube, fiesta = o.festejo;
  const asiento = { deportiva: -66, scooter: -72, chopper: -64, mobylette: -72, electrica: -68, mini: -58 }[p.vehiculo];
  ctx.save(); ctx.translate(o.inclinacion * 14, asiento - sube + (o.agacha || 0) * 12);
  const hombro = p.mujer ? 24 : (p.torso === 'guardacamisa' ? 30 : 28);

  // Manubrio
  const alto = p.vehiculo === 'chopper';
  const my = alto ? -66 : -29, mx = alto ? 57 : 47;
  if (alto) linea(ctx, [[-mx - 6, my - 2], [-46, my + 4], [-30, -8], [30, -8], [46, my + 4], [mx + 6, my - 2]], cromo(my, -8), 5);
  else linea(ctx, [[-mx - 5, my - 1], [-24, -22], [24, -22], [mx + 5, my - 1]], cromo(my - 4, -20), 5);
  for (const l of [-1, 1]) {
    linea(ctx, [[l * (mx - 2), my], [l * (mx + 10), my - 17]], '#7b8096', 3);
    elipse(ctx, l * (mx + 12), my - 21, p.vehiculo === 'scooter' || p.vehiculo === 'mobylette' ? 7 : 9.5, 6.5, '#1c1c2a');
    elipse(ctx, l * (mx + 12), my - 22, 6, 4, '#ff9d7a');
  }

  // Piernas y zapatos
  const muslo = p.pantalon === 'medias' ? 13 : 16.5;
  for (const l of [-1, 1]) {
    const abre = p.vehiculo === 'chopper' ? 6 : (p.vehiculo === 'scooter' ? -4 : 0);
    const pts = [[l * 11, -6], [l * (38 + abre), 3 + sube * .5], [l * (34 + abre), 31 + sube]];
    miembro(pts, muslo, p.pantalonColor);
    if (p.pantalon === 'mono') linea(ctx, pts.map(([x, y]) => [x + l * 5, y]), '#fff', 2);
    if (p.pantalon === 'jean') linea(ctx, [[l * 30, -2 + sube * .5], [l * 39, 8 + sube * .5]], brillo(p.pantalonColor, .35), 1.5);
    const zx = l * (34 + abre), zy = 31 + sube;
    if (p.perro) { elipse(ctx, zx, zy + 2, 12, 9, p.zapato); }
    else {
      rectR(ctx, zx - 12, zy - 6, 24, 15, 6, 'rgba(14,4,24,.75)');
      rectR(ctx, zx - 10.5, zy - 5, 21, 11, 5, p.zapato);
      rectR(ctx, zx - 11, zy + 4, 22, 4, 2, p.zapato === '#fbfbff' ? '#b9b5cc' : '#e8e8f0');
      ctx.fillStyle = p.zapatoDetalle; ctx.fillRect(zx - 8, zy - 1, 16, 3);
    }
  }
  if (p.perro) miembro([[8, -8], [26 + Math.sin(t * 13) * 12, -22], [34 + Math.sin(t * 13) * 24, -40]], 9, p.pelo);

  // Brazos (al festejar levanta el puño)
  for (const l of [-1, 1]) {
    const h = [l * (hombro - 5), -52];
    let codo = [l * (alto ? 46 : 40), alto ? -46 : -38 + v * .3], mano = [l * mx, my];
    if (fiesta > 0 && l === -1) {
      codo = [lerp(codo[0], -50, fiesta), lerp(codo[1], -70, fiesta)];
      mano = [lerp(mano[0], -48 + Math.sin(t * 18) * 5, fiesta), lerp(mano[1], -108, fiesta)];
    }
    const manga = p.torso === 'sudadera' || p.torso === 'chaqueta';
    if (manga) miembro([h, codo, mano], 14.5, sombra(p.camisa, .2));
    else {
      miembro([h, codo, mano], p.torso === 'guardacamisa' ? 14 : 11.5, piel);
      if (p.tatuajes) { tatuar(h, codo, 12, l * 7 + 20); tatuar(codo, mano, 12, l * 13 + 40); }
      if (p.tatuajeRayos && l < 0) { tatuarRayos(h, codo, 12, 3); tatuarRayos(codo, mano, 12, 8); }
      if (p.torso !== 'guardacamisa') miembro([h, [lerp(h[0], codo[0], .55), lerp(h[1], codo[1], .55)]], 15, p.camisa);
    }
    circulo(ctx, mano[0], mano[1], 6.5, p.perro ? p.zapato : (p.id === 'barbero' || p.id === 'erick' ? '#1c1822' : piel));
  }

  // Torso
  const forma = () => {
    ctx.moveTo(-18, -2); ctx.quadraticCurveTo(-22 - v, -22, -hombro, -48);
    ctx.quadraticCurveTo(-hombro + 3, -66, -12, -66); ctx.lineTo(12, -66);
    ctx.quadraticCurveTo(hombro - 3, -66, hombro, -48); ctx.quadraticCurveTo(22 + v, -22, 18, -2); ctx.quadraticCurveTo(0, 5 + v, -18, -2);
  };
  const tela = color => degradado(ctx, -30, -66, 30, 0, [[0, brillo(color, .28)], [.35, color], [1, sombra(color, .45)]]);
  if (p.torso === 'guardacamisa') {
    relleno(forma, tela(piel));
    relleno(() => { ctx.moveTo(-17, -64); ctx.lineTo(-9, -66); ctx.quadraticCurveTo(0, -50, 9, -66); ctx.lineTo(17, -64); ctx.quadraticCurveTo(16, -48, 25, -38); ctx.quadraticCurveTo(21 + v, -18, 18, -1); ctx.quadraticCurveTo(0, 6 + v, -18, -1); ctx.quadraticCurveTo(-21 - v, -18, -25, -38); ctx.quadraticCurveTo(-16, -48, -17, -64); }, tela(p.camisa));
    for (let x = -14; x <= 14; x += 7) linea(ctx, [[x, -42], [x * .9, -4]], 'rgba(90,100,150,.22)', 1);
    texto('ERICK', 0, -34, 11, '#e3122f', 'center', ctx, true);
    texto('10', 0, -20, 17, '#e3122f', 'center', ctx, true);
  } else {
    relleno(forma, tela(p.camisa));
  }
  linea(ctx, [[-hombro + 1, -46], [-22, -22], [-17, -5]], 'rgba(255,160,110,.75)', 2.5);     // luz de borde
  if (p.torso === 'sudadera') {
    texto('07', 0, -27, 22, '#ffd23f', 'center', ctx, true);
    relleno(() => { ctx.moveTo(-17, -62); ctx.quadraticCurveTo(-15 + v, -38 + v, 0, -42 + v * 1.4); ctx.quadraticCurveTo(15 + v, -38 - v, 17, -62); }, sombra(p.camisa, .38));
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(o.inclinacion * 6, -68, 14, .25, Math.PI - .25); ctx.stroke();
  }
  if (p.torso === 'chaqueta') {
    const pulso = Math.abs(Math.sin(t * 5.2));
    linea(ctx, [[-23, -46], [0, -34], [23, -46]], '#22e4ff', 3.5); linea(ctx, [[-18, -34], [0, -24], [18, -34]], '#ff2fd0', 3.5);
    texto('DJ', 0, -12, 15, '#fff', 'center', ctx, true); luz(0, -34, 40, '#22e4ff', .2 + pulso * .35, 26);
  }
  if (p.torso === 'camisa') { texto('GOCHA', 0, -44, 11, '#ffd9e8', 'center', ctx, true); linea(ctx, [[-13, -64], [0, -60], [13, -64]], brillo(p.camisa, .3), 2); }
  if (p.torso === 'bata') {
    for (let i = 0; i < 9; i++) {
      const x = (ruido(i * 3) - .5) * 38, y = -56 + ruido(i * 7) * 48;
      for (let k = 0; k < 5; k++) circulo(ctx, x + Math.cos(k * TAU / 5) * 3, y + Math.sin(k * TAU / 5) * 3, 2.2, i % 2 ? '#ff7ba5' : '#fff4d6');
      circulo(ctx, x, y, 1.6, '#ffd23f');
    }
    rectR(ctx, -20, -14, 40, 6, 3, '#fff9ea');
    for (const l of [-1, 1]) relleno(() => { ctx.moveTo(0, -11); ctx.quadraticCurveTo(l * 18, -20 + v, l * 15, -6 + v); }, '#fff9ea');
  }
  if (p.perro) { relleno(() => { ctx.moveTo(-22, -62); ctx.quadraticCurveTo(0, -56, 22, -62); ctx.lineTo(v * 2, -36); }, '#e61c42'); circulo(ctx, -3, -52, 1.8, '#fff'); circulo(ctx, 6, -56, 1.8, '#fff'); }
  if (p.capa) {                                               // capa de cuero ondeando
    const o1 = Math.sin(t * 12) * 6, o2 = Math.sin(t * 9 + 1) * 8, abre = 8 + (o.salto ? 18 : 0);
    relleno(() => {
      ctx.moveTo(-25, -56); ctx.quadraticCurveTo(0, -64, 25, -56);
      ctx.bezierCurveTo(30 + abre * .5, -34, 34 + abre + o2, -16, 44 + abre + o1, 6 + o2 * .4);
      ctx.quadraticCurveTo(28 + o2, -2, 18, 8 + o1 * .5); ctx.quadraticCurveTo(4, -4 + o2 * .5, -12, 8 - o1 * .4);
      ctx.quadraticCurveTo(-28 - o1, -4, -44 - abre + o1, 4 - o2 * .4); ctx.bezierCurveTo(-34 - abre - o2, -16, -30 - abre * .5, -34, -25, -56);
    }, degradado(ctx, -40, -56, 40, 8, [[0, '#575162'], [.3, '#121016'], [.65, '#2c2834'], [1, '#07060a']]), '#02010a');
    ctx.setLineDash([4, 4]); linea(ctx, [[-22, -52], [-34 - abre * .6, -18], [-39 - abre + o1, -1]], '#a9a2b8', 1.2); linea(ctx, [[22, -52], [34 + abre * .6, -18], [39 + abre + o1, 1]], '#a9a2b8', 1.2); ctx.setLineDash([]);
    texto('WASKIER', 0, -17, 10, '#e8c98a', 'center', ctx, true); linea(ctx, [[-17, -8], [17, -8]], '#e8c98a', 1.2);
  }

  // Cabeza
  const mira = o.mirandoLado * 8;
  const yCab = -82;
  rectR(ctx, -9 + mira * .4, -75, 18, 14, 6, sombra(piel, .12));
  const girado = o.mirando > .45;
  if (girado) {                                               // voltea a ver a la cámara
    if (p.peinado === 'liso' || p.peinado === 'largo') { ctx.save(); ctx.translate(mira, yCab); ctx.scale(.7, .7); peloAtras(p, t); ctx.restore(); }
    ctx.save(); ctx.translate(mira + o.ladoMirada * 5, yCab - 1); ctx.rotate(o.ladoMirada * .16); ctx.scale(.7, .7);
    cabeza(p, t, { feliz: true, guino: o.guino, habla: o.habla, viento: .1 }); ctx.restore();
    if (p.tatuajes) { rayo(mira - 5, -66, .8, 1, t); rayo(mira + 6, -66, .8, -1, t); }
  } else {
    ctx.save(); ctx.translate(mira, yCab);
    cabezaTrasera(p, t, v);
    ctx.restore();
    if (p.tatuajes) { rayo(mira - 1, -66, .95, 1, t); rayo(mira + 7, -68, .6, -1, t); luz(mira + 2, -66, 15, '#6fdcff', .35 + .3 * Math.sin(t * 5)); }
  }
  if (o.casco) {
    circulo(ctx, mira, yCab - 4, 24, degradado(ctx, mira - 22, yCab - 28, mira + 20, yCab + 18, [[0, 'rgba(214,251,255,.92)'], [.35, 'rgba(55,182,232,.85)'], [1, 'rgba(10,58,99,.88)']]));
    rectR(ctx, mira - 23, yCab - 5, 46, 7, 3, '#0a2038'); elipse(ctx, mira - 9, yCab - 18, 8, 4.5, 'rgba(255,255,255,.75)', -.5);
  }
  ctx.restore();
}

function cabezaTrasera(p, t, v) {
  const onda = Math.sin(t * 14) * 5, onda2 = Math.sin(t * 10 + 2) * 6;
  if (p.perro) {
    for (const l of [-1, 1]) {
      ctx.save(); ctx.translate(l * 16, -11); ctx.rotate(-l * (.5 + Math.sin(t * 13 + l) * .35));     // orejas al viento
      relleno(() => { ctx.moveTo(-6, -4); ctx.quadraticCurveTo(l * 28, -4, l * 24, 20); ctx.quadraticCurveTo(l * 4, 22, -6, -4); }, p.pelo);
      ctx.restore();
    }
    circulo(ctx, 0, -2, 21, degradado(ctx, -20, -22, 20, 18, [[0, '#f0b66a'], [.6, p.piel], [1, '#8a5a28']]));
    linea(ctx, [[-20, -7], [0, -3], [20, -7]], '#2b2230', 5);
    linea(ctx, [[-3, -22], [0, -30 + onda * .4], [6, -22]], p.piel, 3);
    return;
  }
  circulo(ctx, 0, 0, p.mujer ? 17 : 17.5, degradado(ctx, -16, -16, 16, 16, [[0, brillo(p.piel, .1)], [1, sombra(p.piel, .2)]]));
  for (const l of [-1, 1]) { elipse(ctx, l * 17.5, 2, 4, 6, sombra(p.piel, .1)); if (p.id === 'malandrito' || p.mujer) circulo(ctx, l * 18, 8, 2.4, '#ffd75e'); }
  if (p.peinado === 'corto') { ctx.fillStyle = p.pelo; ctx.beginPath(); ctx.arc(0, -1, 18, Math.PI * .93, Math.PI * 2.07); ctx.quadraticCurveTo(0, 14, -17.6, 2.8); ctx.fill(); }
  if (p.peinado === 'largo') {                                // melena larga al viento
    relleno(() => {
      ctx.moveTo(-19, -4); ctx.bezierCurveTo(-22, -28, 22, -28, 19, -4);
      ctx.bezierCurveTo(32, 18, 20 + onda, 32, 38 + onda2, 52 + onda * .5);
      ctx.quadraticCurveTo(22 + onda, 48, 18 + onda2, 64); ctx.quadraticCurveTo(8, 48 + onda, -4 + onda, 60);
      ctx.quadraticCurveTo(-12, 44, -28 + onda2, 54 - onda * .5); ctx.bezierCurveTo(-16 + onda, 30, -32, 16, -19, -4);
    }, degradado(ctx, -28, -22, 26, 56, [[0, brillo(p.pelo, .24)], [.45, p.pelo], [1, sombra(p.pelo, .35)]]));
    for (let i = -2; i <= 2; i++) linea(ctx, [[i * 6, -17], [i * 9 + onda * .4, 17], [i * 8 + onda2, 46]], 'rgba(215,130,85,.45)', 1.4);
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + t; circulo(ctx, 13 + Math.cos(a) * 4, -12 + Math.sin(a) * 4, 3, '#ff79b4'); }
    circulo(ctx, 13, -12, 2.4, '#ffd23f');
  }
  if (p.peinado === 'liso') {                                 // pelo liso abierto: deja ver el cuello
    for (const l of [-1, 1]) {
      const o = l < 0 ? onda : onda2;
      relleno(() => {
        ctx.moveTo(0, -20); ctx.bezierCurveTo(l * 22, -23, l * 22, -4, l * 21, 8);
        ctx.lineTo(l * (38 + Math.abs(o)), 38 + o); ctx.lineTo(l * (25 + o * .4), 34); ctx.lineTo(l * (26 + o * .5), 46 + o * .6);
        ctx.lineTo(l * 12, 22); ctx.quadraticCurveTo(l * 9, 8, 0, 8);
      }, degradado(ctx, 0, -20, l * 34, 40, [[0, '#332c42'], [.5, p.pelo], [1, '#040308']]), '#02010a', 1.6);
      linea(ctx, [[l * 5, -17], [l * 17, 4], [l * (28 + o * .3), 32 + o * .6]], 'rgba(130,160,240,.55)', 1.4);
    }
    linea(ctx, [[0, -19], [0, 4]], 'rgba(130,160,240,.35)', 1.2);
  }
  if (p.peinado === 'rolos') {
    circulo(ctx, 0, -3, 18, p.pelo);
    [[-12, -12], [12, -12], [0, -19], [-14, 3], [14, 3], [0, -4]].forEach(([x, y], i) => {
      const sx = x + Math.sin(t * 12 + i) * 1.2;
      rectR(ctx, sx - 8, y - 5, 16, 10, 5, '#ff6fa8'); linea(ctx, [[sx - 3, y - 4], [sx - 3, y + 4]], '#ffc2da', 1.2); linea(ctx, [[sx + 3, y - 4], [sx + 3, y + 4]], '#ffc2da', 1.2);
    });
  }
  if (p.peinado === 'cresta') {
    circulo(ctx, 0, -2, 18, '#3a1c2c');
    for (let i = 0; i < 5; i++) poligono(ctx, [[-6, -16 + i * 7], [6, -16 + i * 7], [Math.sin(t * 9 + i) * 3, -32 + i * 7]], i % 2 ? '#ff2fd0' : '#c92bff');
  }
  if (p.gorro === 'atras') {
    ctx.fillStyle = '#181420'; ctx.beginPath(); ctx.arc(0, -3, 19, Math.PI, 0); ctx.fill();
    rectR(ctx, -13, -4, 26, 10, 5, degradado(ctx, 0, -4, 0, 6, [[0, brillo(p.gorroColor, .2)], [1, sombra(p.gorroColor, .35)]]));
    circulo(ctx, 0, -20, 3, p.gorroColor);
  }
  if (p.gorro === 'lado') {
    ctx.save(); ctx.translate(1, -6); ctx.rotate(.18);
    relleno(() => { ctx.moveTo(-20, 3); ctx.bezierCurveTo(-23, -24, 22, -24, 20, 3); ctx.quadraticCurveTo(0, -3, -20, 3); }, pintado(p.gorroColor, -20, 4));
    relleno(() => { ctx.moveTo(11, -2); ctx.quadraticCurveTo(34, -7, 40, 3); ctx.quadraticCurveTo(34, 9, 13, 5); }, sombra(p.gorroColor, .1));
    linea(ctx, [[-8, 0], [8, 0]], '#fff', 2.5); circulo(ctx, -1, -17, 3, brillo(p.gorroColor, .3));
    ctx.restore();
  }
  if (p.gorro === 'audifonos') {
    ctx.strokeStyle = '#17122c'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -2, 22, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    for (const l of [-1, 1]) { rectR(ctx, l * 21 - 7, -9, 14, 23, 6, '#17122c'); circulo(ctx, l * 23, 3, 4, '#22e4ff'); luz(l * 23, 3, 20, '#22e4ff', .4 + .5 * Math.abs(Math.sin(t * 5.2))); }
  }
}

/** Equipaje visto desde atrás: caja de condimentos, gato o cornetas. */
function cargaTrasera(p, t, j) {
  if (p.carga === 'condimentos') {
    const salta = j.enSuelo ? Math.abs(Math.sin(t * 23)) * 1.2 + j.aplaste * 6 : 7 + Math.sin(t * 25) * 3;
    ctx.save(); ctx.translate(0, -salta - 52); ctx.rotate(j.enSuelo ? Math.sin(t * 13) * .012 : Math.sin(t * 17) * .09);
    // Interior de la caja abierta
    relleno(() => { ctx.moveTo(-36, -27); ctx.lineTo(-30, -43); ctx.lineTo(30, -43); ctx.lineTo(36, -27); }, '#5a2a10');
    for (const [x, color] of [[-24, '#e6402a'], [-9, '#ffc21f'], [7, '#5da830'], [22, '#8a4a22']]) {
      dibujarFrasco(x, -39 - (j.enSuelo ? 0 : Math.abs(Math.sin(t * 15 + x)) * 8), .95, color);
    }
    for (let i = 0; i < 11; i++) dibujarMani(-29 + i * 5.8, -29 + (i % 3) * 1.6 - (j.enSuelo ? 0 : Math.abs(Math.sin(t * 19 + i)) * 7), .58, i * 1.3);
    // Frente de la caja con ventana para ver el contenido
    rectR(ctx, -38, -27, 76, 36, 6, degradado(ctx, -38, -27, 38, 9, [[0, '#ffbe6b'], [.5, '#e0762a'], [1, '#8f3f12']]));
    ctx.strokeStyle = 'rgba(40,10,5,.8)'; ctx.lineWidth = 2; ctx.stroke();
    rectR(ctx, -33, -15, 66, 20, 4, 'rgba(255,248,232,.95)');
    texto('CONDIMENTOS', 0, -21, 8, '#fff');
    ['#e6402a', '#ffc21f', '#5da830'].forEach((color, i) => {
      rectR(ctx, -30 + i * 14, -12, 11, 15, 3, color); rectR(ctx, -29 + i * 14, -13.5, 9, 3, 1, '#d9a22b');
    });
    rectR(ctx, 13, -12, 18, 15, 3, 'rgba(210,235,255,.9)');
    for (const [x, y] of [[17, -1], [23, -3], [27, 0], [19, -6], [26, -7]]) dibujarMani(x, y, .45, x);
    ctx.restore();
  }
  if (p.carga === 'gato') gato(0, -62 - (j.enSuelo ? 0 : 8), 1.15, t);
  if (p.carga === 'cornetas') {
    const pulso = Math.abs(Math.sin(t * 5.2));
    for (const l of [-1, 1]) {
      rectR(ctx, l * 47 - 15, -66, 30, 40, 8, degradado(ctx, l * 47 - 15, -66, l * 47 + 15, -26, [[0, '#453a7a'], [1, '#120c28']]));
      circulo(ctx, l * 47, -41, 11 + pulso * 2, '#0b0718'); circulo(ctx, l * 47, -41, 6 + pulso * 2.5, l < 0 ? '#22e4ff' : '#ff2fd0');
      circulo(ctx, l * 47, -58, 4.5, '#d5dbec'); luz(l * 47, -41, 26 + pulso * 16, l < 0 ? '#22e4ff' : '#ff2fd0', .7);
    }
  }
}

/* =====================================================================
   PILOTO ACOSTADO (derrape) Y VOLANDO (choque)
   ===================================================================== */
function pilotoAcostado(p, t, casco) {
  const piel = p.piel, manga = p.torso === 'sudadera' || p.torso === 'chaqueta';
  const brazo = manga ? sombra(p.camisa, .15) : piel;
  if (p.capa) relleno(() => { ctx.moveTo(-14, -42); ctx.quadraticCurveTo(-44, -62 + Math.sin(t * 21) * 5, -96, -48 + Math.sin(t * 17) * 8); ctx.quadraticCurveTo(-80, -34, -88, -20 + Math.sin(t * 23) * 6); ctx.quadraticCurveTo(-50, -26, -20, -26); }, degradado(ctx, -90, -55, -14, -24, [[0, '#0a090d'], [.5, '#302b3a'], [1, '#16131b']]));
  const rodillas = p.perro ? 11 : 13;
  miembro([[-14, -34], [18, -35], [46, -11]], rodillas, sombra(p.pantalonColor, .2));
  miembro([[-16, -37], [22, -45], [60, -23]], rodillas, p.pantalonColor);
  if (p.pantalon === 'mono') linea(ctx, [[-14, -42], [22, -50], [58, -28]], '#fff', 1.8);
  for (const [x, y] of [[56, -29], [43, -16]]) { rectR(ctx, x - 1, y - 1, 21, 13, 5, 'rgba(14,4,24,.75)'); rectR(ctx, x, y, 19, 11, 5, p.zapato); rectR(ctx, x, y + 8, 19, 3, 1.5, '#d9d6e8'); }
  // Torso
  ctx.save(); ctx.translate(-16, -38); ctx.rotate(-.12);
  rectR(ctx, -39, -15.5, 48, 25.5, 11.5, 'rgba(14,4,24,.8)');
  rectR(ctx, -38, -14.5, 46, 23.5, 11, degradado(ctx, 0, -15, 0, 9, [[0, brillo(p.torso === 'guardacamisa' ? piel : p.camisa, .3)], [.45, p.torso === 'guardacamisa' ? piel : p.camisa], [1, sombra(p.torso === 'guardacamisa' ? piel : p.camisa, .45)]]));
  if (p.torso === 'guardacamisa') rectR(ctx, -30, -12, 38, 20, 7, p.camisa);
  if (p.torso === 'bata') for (let i = 0; i < 6; i++) circulo(ctx, -32 + i * 7, -6 + (i % 2) * 8, 2.6, i % 2 ? '#ff7ba5' : '#fff4d6');
  if (p.torso === 'chaqueta') linea(ctx, [[-32, -4], [4, -4]], '#22e4ff', 3);
  ctx.restore();
  // Brazos
  miembro([[-34, -36], [-58, -20], [-74, -5]], 10, brazo);
  if (p.tatuajes) { tatuar([-34, -36], [-58, -20], 10, 5); tatuar([-58, -20], [-74, -5], 10, 8); }
  if (p.tatuajeRayos) { tatuarRayos([-34, -36], [-58, -20], 10, 5); tatuarRayos([-58, -20], [-74, -5], 10, 8); }
  circulo(ctx, -76, -4, 5.8, p.perro ? p.zapato : piel);
  miembro([[-30, -43], [-2, -41], [24, -46]], 9, brazo);
  if (p.tatuajes) tatuar([-30, -43], [-2, -41], 9, 11);
  circulo(ctx, 25, -46, 5.2, p.perro ? p.zapato : piel);
  // Cabeza (siempre por debajo de las balas altas)
  const hx = -52, hy = -44;
  if (p.peinado === 'largo' || p.peinado === 'liso') relleno(() => { ctx.moveTo(hx + 4, hy - 13); ctx.quadraticCurveTo(hx - 26, hy - 20 + Math.sin(t * 19) * 4, hx - 48, hy - 6 + Math.sin(t * 14) * 7); ctx.quadraticCurveTo(hx - 30, hy - 2, hx - 40, hy + 12 + Math.sin(t * 22) * 5); ctx.quadraticCurveTo(hx - 12, hy + 8, hx + 2, hy + 8); }, p.pelo);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-.18); ctx.scale(.5, .5);
  if (p.perro) cabeza(p, t, { feliz: true, viento: .5 }); else cabeza(p, t, { feliz: true, guino: Math.sin(t * 6) > .4 });
  ctx.restore();
  if (p.tatuajes) rayo(-39, -35, .6, 1, t);
  if (casco) circulo(ctx, hx, hy - 2, 15.5, 'rgba(76,201,240,.8)');
}

function pilotoVolando(p, t, c) {
  const a = Math.sin(c * 25) * 9, piel = p.piel;
  const brazo = p.torso === 'sudadera' || p.torso === 'chaqueta' ? p.camisa : piel;
  if (p.capa) relleno(() => { ctx.moveTo(-15, -22); ctx.lineTo(-48, 20 + a); ctx.lineTo(0, 8); ctx.lineTo(48, 26 - a); ctx.lineTo(15, -22); }, '#17151d');
  miembro([[-7, 12], [-24, 28 + a], [-20, 46]], 12, p.pantalonColor);
  miembro([[7, 12], [26, 26 - a], [38, 40]], 12, sombra(p.pantalonColor, .15));
  elipse(ctx, -20, 49, 9, 7, p.zapato); elipse(ctx, 41, 43, 9, 7, p.zapato);
  miembro([[-12, -14], [-34, -22 - a], [-44, -38]], 10, brazo);
  miembro([[12, -14], [34, -10 + a], [46, -26]], 10, brazo);
  if (p.tatuajes) { tatuar([-12, -14], [-34, -22 - a], 10, 3); tatuar([12, -14], [34, -10 + a], 10, 4); }
  if (p.tatuajeRayos) tatuarRayos([-12, -14], [-34, -22 - a], 10, 3);
  rectR(ctx, -18, -25, 36, 44, 13, 'rgba(14,4,24,.8)');
  rectR(ctx, -16.5, -23.5, 33, 41, 12, p.camisa);
  if (p.perro) elipse(ctx, 0, 0, 9, 15, '#ffe3bd');
  if (p.torso === 'barbero') rectR(ctx, -11, -8, 22, 26, 4, '#2c2834');
  ctx.save(); ctx.translate(0, -41); ctx.scale(.62, .62); peloAtras(p, t); cabeza(p, t, { habla: true, feliz: true }); ctx.restore();
}

/* =====================================================================
   EFECTOS PROPIOS DE CADA PERSONAJE
   momento: 'salto' | 'aire' | 'aterriza' | 'cruce' | 'cruzando'
   ===================================================================== */
function efectoPersonaje(juego, momento) {
  const p = juego.personaje, j = juego.jugador;
  const base = proyectar(j.x, j.y, 0);
  const soltar = (tipo, n, alto, ancho, vx, vy, color, extra = {}) => {
    for (let i = 0; i < Math.ceil(n * (CALIDAD < .8 ? .6 : 1)); i++) {
      const q = new Particula(base.x + azar(-ancho, ancho), base.y - alto + azar(-9, 9), Array.isArray(color) ? elegir(color) : color, 100, tipo);
      q.vx = azar(-vx, vx) - (momento === 'cruce' || momento === 'cruzando' ? j.ladoCambio * azar(60, 230) : 0);
      q.vy = azar(vy[0], vy[1]);
      Object.assign(q, extra);
      q.suelo = base.y + j.y + azar(-6, 60);        // altura a la que rebota
      juego.particulas.push(q);
    }
  };
  const especias = ['#ff5a2f', '#ffc21f', '#6fbf3a', '#b5622a'];
  switch (p.id) {
    case 'gocha':
      if (momento === 'salto') {
        soltar('mani', 20, 85, 32, 230, [-520, -130], '#e2a75a');
        soltar('frasco', 5, 92, 28, 200, [-480, -180], especias);
        soltar('hoja', 12, 90, 30, 190, [-430, -60], ['#6fbf3a', '#3f8f2a']);
        soltar('especia', 14, 88, 34, 150, [-260, 20], especias);
      } else if (momento === 'aire') {
        soltar('mani', 2, 80, 30, 130, [-160, 40], '#e2a75a');
        soltar('especia', 1, 80, 30, 90, [-80, 60], especias);
        if (Math.random() < .35) soltar('hoja', 1, 80, 28, 110, [-120, 0], '#6fbf3a');
      } else if (momento === 'aterriza') {
        soltar('mani', 12, 80, 36, 270, [-420, -140], '#e2a75a');
        soltar('especia', 8, 75, 40, 170, [-200, -20], especias);
      }
      break;
    case 'barbero':
      if (momento === 'cruce') {
        soltar('pelo', 30, 135, 22, 150, [-250, 60], ['#0d0b10', '#2c2430', '#4a362a', '#17131c']);
        soltar('tijera', 1, 130, 20, 80, [-330, -200], '#eef2ff');
      } else if (momento === 'cruzando') soltar('pelo', 3, 125, 26, 70, [-90, 70], ['#0d0b10', '#2c2430', '#4a362a']);
      break;
    case 'malandrito':
      if (momento === 'salto') soltar('billete', 8, 80, 30, 200, [-420, -150], ['#4fd987', '#2fb96a']);
      if (momento === 'cruce') soltar('estrella', 4, 70, 20, 80, [-160, -20], '#b48cff');
      break;
    case 'erick':
      if (momento === 'salto') soltar('estrella', 13, 70, 34, 260, [-420, -60], ['#5ab0ff', '#ffffff', '#ff4660']);
      if (momento === 'cruce') soltar('chispa', 14, 30, 25, 180, [-200, 60], '#6fc4ff');
      if (momento === 'aterriza') soltar('estrella', 6, 20, 50, 200, [-250, -80], '#5ab0ff');
      break;
    case 'rosa':
      if (momento === 'salto') { soltar('rolo', 8, 140, 22, 220, [-420, -120], '#ff6fa8'); soltar('flor', 9, 75, 30, 190, [-350, -80], ['#fff4d6', '#ff7ba5', '#ffd23f']); }
      if (momento === 'cruce') soltar('corazon', 7, 110, 24, 70, [-230, -90], ['#ff4d7d', '#ff8fb0']);
      break;
    case 'dj':
      if (momento === 'salto') soltar('nota', 12, 75, 45, 210, [-390, -110], ['#22e4ff', '#ff2fd0', '#ffd23f']);
      if (momento === 'cruce') { soltar('nota', 5, 70, 45, 100, [-260, -80], ['#22e4ff', '#ff2fd0']); juego.particulas.push(new Particula(base.x, base.y - 50, '#22e4ff', 120, 'anillo')); }
      if (momento === 'aterriza') juego.particulas.push(new Particula(base.x, base.y - 20, '#ff2fd0', 170, 'anillo'));
      break;
    case 'firulais':
      if (momento === 'salto') soltar('hueso', 9, 70, 30, 230, [-440, -140], '#fff6e2');
      if (momento === 'cruce') soltar('huella', 5, 40, 30, 90, [-200, -40], '#ffd08a');
      if (momento === 'aterriza') soltar('hueso', 3, 30, 40, 220, [-300, -120], '#fff6e2');
      break;
  }
}
