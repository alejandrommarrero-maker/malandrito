/* =====================================================================
   8. OBSTÁCULOS (balas y bloqueos policiales)
   ===================================================================== */
class Obstaculo {
  constructor(tipo, carril, en) {
    this.tipo = tipo;
    this.carril = carril;
    this.en = en;                       // distancia del recorrido en la que llega al jugador
    Object.assign(this, TIPOS[tipo]);   // base, tope, fondo, factor, esBala
    this.z = Infinity; this.zPrevia = Infinity;
    this.eliminar = false;
    this.avisado = false;
    this.superado = false;
    this.fase = Math.random() * 10;
  }

  actualizar(distancia) {
    this.zPrevia = this.z;
    this.z = (this.en - distancia) * this.factor;
    if (this.z < -3.5) this.eliminar = true;
  }

  /** Colisión con barrido: no se "salta" al jugador aunque vaya muy rápido. */
  colisiona(jugador) {
    const medio = this.fondo / 2, caja = 0.7;
    const enZ = this.z - medio <= caja && Math.min(this.zPrevia, 1e6) + medio >= -caja;
    if (!enZ || Math.abs(jugador.x - this.carril) > 0.6) return false;
    return jugador.y < this.tope && jugador.y + jugador.alto > this.base;
  }

  dibujar(t) {
    if (this.z > CONFIG.Z_APARICION) return;
    const aparece = limitar((CONFIG.Z_APARICION - this.z) / 14, 0, 1);
    const p = proyectar(this.carril, 0, this.z);
    const aviso = this.tipo === 'balaAlta' || this.tipo === 'porton' ? '#ff2fd0'
      : (this.tipo === 'patrulla' ? '#ff2244' : '#ffab1c');
    ctx.save();
    ctx.globalAlpha = aparece * (this.z < 0 ? limitar(1 + this.z / 3, 0, 1) : 1);
    // Marca de peligro sobre el asfalto (se ve incluso en curvas y colinas)
    luz(p.x, p.y, 78 * p.s + 5, aviso, .55 + .3 * Math.sin(t * 9 + this.fase), 22 * p.s + 2);
    ctx.translate(p.x, p.y);
    ctx.scale(p.s, p.s);              // a partir de aquí se dibuja a escala 1
    const pintar = () => {
      if (this.esBala) this.dibujarBalas(t);
      else if (this.tipo === 'valla') this.dibujarValla(t);
      else if (this.tipo === 'porton') this.dibujarPorton(t);
      else this.dibujarPatrulla(t);
    };
    if (p.s > .3 && p.s < 1.5) {
      // mismo dibujo pero con relieve: se pinta en un lienzo auxiliar alineado a la pantalla
      ctx.restore(); ctx.save();
      ctx.globalAlpha = aparece * (this.z < 0 ? limitar(1 + this.z / 3, 0, 1) : 1);
      const s = p.s;
      conVolumen(p.x - 170 * s, p.y - 330 * s, 340 * s, 380 * s, () => {
        ctx.save(); ctx.translate(p.x, p.y); ctx.scale(s, s); pintar(); ctx.restore();
      }, { contorno: 1.6 * Math.max(.7, s), grosor: 2, fuerza: .9, borde: 0 });
    } else pintar();
    ctx.restore();
  }

  /** Flecha animada que indica qué hacer. */
  flecha(y, abajo, color, t) {
    for (let i = 0; i < 2; i++) {
      const yy = y + (abajo ? 1 : -1) * (i * 17 + Math.sin(t * 9) * 4), d = abajo ? 1 : -1;
      linea(ctx, [[-19, yy - d * 8], [0, yy + d * 7], [19, yy - d * 8]], 'rgba(10,0,20,.75)', 13);
      linea(ctx, [[-19, yy - d * 8], [0, yy + d * 7], [19, yy - d * 8]], i ? color : '#fff', 7);
    }
  }

  dibujarBalas(t) {
    const alta = this.tipo === 'balaAlta';
    const color = alta ? '#ff2fd0' : '#ff9f1c';       // rosa = agáchate, naranja = salta
    const centro = -(this.base + this.tope) / 2;
    elipse(ctx, 0, 0, 55, 9, 'rgba(0,0,0,.4)');
    ctx.setLineDash([7, 9]); ctx.lineDashOffset = -t * 60;
    linea(ctx, [[-55, -3], [-55, centro]], color, 3);
    linea(ctx, [[55, -3], [55, centro]], color, 3);
    ctx.setLineDash([]);
    luz(0, centro, 95, color, .5, 44);
    // Cinco proyectiles trazadores
    [[-43, -8], [-22, 10], [0, -4], [22, 12], [44, -9]].forEach(([x, dy], i) => {
      const y = centro + dy + Math.sin(t * 30 + i * 2 + this.fase) * 2.5;
      const cola = 46 + Math.sin(t * 40 + i * 7) * 9;
      poligono(ctx, [[x - 7, y], [x + 7, y], [x * 1.12, y - cola]], degradado(ctx, 0, y, 0, y - cola, [[0, color], [1, color + '00']]));
      luz(x, y, 24, color, 1);
      circulo(ctx, x, y, 9.5, degradado(ctx, x - 9, y - 9, x + 9, y + 9, [[0, '#ffe7a8'], [.5, '#d9901f'], [1, '#6e3a05']]));
      circulo(ctx, x - 2.5, y - 2.5, 3.2, '#fffdf2');
      const g = t * 18 + i * 2;                                        // destello giratorio
      linea(ctx, [[x - Math.cos(g) * 17, y - Math.sin(g) * 17], [x + Math.cos(g) * 17, y + Math.sin(g) * 17]], 'rgba(255,255,255,.5)', 1.5);
    });
    this.flecha(alta ? -52 : -122, alta, color, t);
  }

  dibujarValla(t) {
    elipse(ctx, 0, 0, 66, 9, 'rgba(0,0,0,.4)');
    for (const x of [-52, 42]) rectR(ctx, x, -26, 11, 26, 3, '#565b6b');
    rectR(ctx, -62, -60, 124, 40, 7, degradado(ctx, 0, -60, 0, -20, [[0, '#ffe45c'], [1, '#d98c00']]));
    ctx.save(); rutaR(ctx, -62, -60, 124, 40, 7); ctx.clip();
    for (let x = -90; x < 80; x += 30) poligono(ctx, [[x, -20], [x + 14, -20], [x + 34, -60], [x + 20, -60]], '#191722');
    ctx.restore();
    rectR(ctx, -36, -52, 72, 23, 4, '#f6f7fc'); texto('POLICÍA', 0, -40, 14, '#123a8c');
    const on = Math.floor(t * 5 + this.fase) % 2;
    for (const [x, k] of [[-48, 0], [48, 1]]) {
      circulo(ctx, x, -66, 7, on === k ? '#ffcf3f' : '#7a5200');
      if (on === k) luz(x, -66, 46, '#ffb000', 1);
    }
    for (const x of [-60, 60]) {                      // conos
      poligono(ctx, [[x - 12, 2], [x + 12, 2], [x, -34]], '#ff6a1f');
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 6, -15, 12, 6);
    }
    this.flecha(-90, false, '#ffd000', t);
  }

  dibujarPorton(t) {
    for (const x of [-64, 54]) rectR(ctx, x, -204, 10, 204, 3, degradado(ctx, x, 0, x + 10, 0, [[0, '#f0f3ff'], [1, '#555c78']]));
    rectR(ctx, -64, -202, 128, 122, 9, degradado(ctx, 0, -202, 0, -80, [[0, '#2f63d8'], [1, '#0c1d55']]));
    ctx.save(); rutaR(ctx, -64, -98, 128, 18, 4); ctx.clip();
    ctx.fillStyle = '#ffd000'; ctx.fillRect(-64, -98, 128, 18);
    for (let x = -100; x < 80; x += 28) poligono(ctx, [[x + t * 30 % 28, -80], [x + 13 + t * 30 % 28, -80], [x + 27 + t * 30 % 28, -98], [x + 14 + t * 30 % 28, -98]], '#191722');
    ctx.restore();
    texto('ALTO', 0, -168, 36, '#fff'); texto('POLICÍA', 0, -139, 18, '#9ecbff');
    this.flecha(-121, true, '#ff2fd0', t);
    linea(ctx, [[-58, -79], [58, -79]], '#ff2fd0', 4); luz(0, -78, 90, '#ff2fd0', .6, 18);
    const rojo = Math.floor(t * 6) % 2 === 0;
    for (const [x, esRojo] of [[-46, rojo], [46, !rojo]]) {
      const c = esRojo ? '#ff1744' : '#2979ff';
      circulo(ctx, x, -209, 10, c); luz(x, -209, 56, c, .95);
    }
  }

  dibujarPatrulla(t) {
    const rojo = Math.floor(t * 8 + this.fase) % 2 === 0;
    const bote = Math.sin(t * 22 + this.fase) * 1.5;
    elipse(ctx, 0, 2, 82, 14, 'rgba(0,0,0,.5)');
    luz(rojo ? -60 : 60, -10, 120, rojo ? '#ff1744' : '#2979ff', .4, 34);
    for (const x of [-60, 36]) rectR(ctx, x, -34, 24, 34, 8, '#07070b');
    ctx.translate(0, bote);
    // Cabina y parabrisas
    ctx.beginPath(); ctx.moveTo(-52, -92); ctx.quadraticCurveTo(-42, -150, -30, -153); ctx.lineTo(30, -153);
    ctx.quadraticCurveTo(42, -150, 52, -92); ctx.closePath();
    ctx.fillStyle = degradado(ctx, 0, -153, 0, -92, [[0, '#ffffff'], [1, '#a7adc4']]); ctx.fill();
    poligono(ctx, [[-43, -98], [43, -98], [29, -143], [-29, -143]], degradado(ctx, -40, -145, 40, -95, [[0, '#ffb592'], [.3, '#3f5480'], [1, '#0b1226']]));
    for (const x of [-20, 20]) { circulo(ctx, x, -116, 8.5, '#05070f'); rectR(ctx, x - 13, -109, 26, 13, 5, '#05070f'); }
    poligono(ctx, [[-28, -141], [-8, -141], [-30, -100], [-40, -100]], 'rgba(255,255,255,.16)');
    for (const l of [-1, 1]) elipse(ctx, l * 63, -98, 10, 7, '#e8ebf7');
    // Carrocería
    rectR(ctx, -66, -98, 132, 78, 18, degradado(ctx, 0, -98, 0, -20, [[0, '#ffffff'], [.35, '#e3e7f4'], [1, '#6a7090']]));
    rectR(ctx, -66, -66, 132, 23, 0, degradado(ctx, 0, -66, 0, -43, [[0, '#2f63d8'], [1, '#0e2564']]));
    texto('POLICÍA', 0, -54, 17, '#fff');
    linea(ctx, [[-44, -92], [0, -88], [44, -92]], 'rgba(90,96,130,.6)', 2);
    for (const x of [-46, 46]) {
      elipse(ctx, x, -79, 13, 8, '#fff9d8'); luz(x, -79, 48, '#fff0b0', .95, 30);
      luz(x, -79, 105, '#fff0b0', .35, 3);
    }
    rectR(ctx, -26, -84, 52, 13, 4, '#1b2234');
    for (let x = -21; x < 24; x += 8) { ctx.fillStyle = '#8b93ae'; ctx.fillRect(x, -82, 3, 9); }
    rectR(ctx, -58, -36, 116, 14, 6, '#232838');
    // Barra de luces
    rectR(ctx, -42, -166, 84, 14, 6, '#141628');
    rectR(ctx, -39, -170, 36, 17, 6, rojo ? '#ff2b52' : '#54091a');
    rectR(ctx, 3, -170, 36, 17, 6, rojo ? '#0e2260' : '#3c8bff');
    const x = rojo ? -21 : 21, c = rojo ? '#ff1744' : '#2979ff';
    luz(x, -162, 95, c, 1, 70); luz(x, -162, 190, c, .5, 7);
  }
}

/* =====================================================================
   9. MONEDAS Y POWER-UPS
   ===================================================================== */
class Moneda {
  constructor(carril, en, altura = 40, esFajo = false) {
    this.x = carril; this.en = en; this.altura = altura; this.esFajo = esFajo;
    this.z = Infinity; this.zPrevia = Infinity;
    this.atraida = false; this.eliminar = false;
  }

  actualizar(dt, juego) {
    const j = juego.jugador;
    this.zPrevia = this.z;
    if (!this.atraida) {
      this.z = this.en - juego.distancia;
      if (juego.activo('iman') && this.z < juego.alcanceIman() && this.z > -1) this.atraida = true;
    } else {
      // El imán la arrastra hacia el jugador
      const k = Math.min(1, 12 * dt);
      this.x += (j.x - this.x) * k;
      this.altura += (j.y + 50 - this.altura) * k;
      this.z -= (juego.velocidad + 25) * dt;
      if (this.z <= 0.3) { juego.recogerMoneda(this); return; }
    }
    const enZ = this.z <= 0.9 && this.zPrevia >= -0.9;
    if (enZ && Math.abs(j.x - this.x) < 0.5 &&
        this.altura > j.y - 30 && this.altura < j.y + j.alto + 25) juego.recogerMoneda(this);
    if (this.z < -3) this.eliminar = true;
  }

  dibujar(t) {
    if (this.z > CONFIG.Z_APARICION) return;
    const p = proyectar(this.x, this.altura + Math.sin(t * 5 + this.en) * 4, this.z);
    const piso = proyectar(this.x, 0, this.z);
    elipse(ctx, piso.x, piso.y, 18 * p.s, 4 * p.s, 'rgba(0,0,0,.3)');
    ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.s, p.s);
    if (this.esFajo) {
      luz(0, 0, 62, '#4dffa0', .7);
      ctx.rotate(Math.sin(t * 3 + this.en) * .18);
      for (let i = 2; i >= 0; i--) {
        rectR(ctx, -31, -17 + i * 6, 62, 30, 4, degradado(ctx, -31, 0, 31, 0, [[0, '#8dffbd'], [.5, '#27b568'], [1, '#0f6b3b']]));
        ctx.strokeStyle = '#0c4d2b'; ctx.lineWidth = 1.5; ctx.stroke();
      }
      rectR(ctx, -9, -17, 18, 30, 1, '#ffe9a8'); texto('$', 0, -1, 21, '#0d5a30');
    } else {
      luz(0, 0, 38, '#ffb81f', .6);
      const cuadro = Math.floor(modulo(t * 14 + this.en, 12));
      ctx.drawImage(ARTE.monedas[cuadro], -25, -25, 50, 50);
      const chispa = Math.sin(t * 4 + this.en * 2.7);
      if (chispa > .85) {
        const r = (chispa - .85) * 110;
        linea(ctx, [[13 - r, -14], [13 + r, -14]], '#fff', 2); linea(ctx, [[13, -14 - r], [13, -14 + r]], '#fff', 2);
      }
    }
    ctx.restore();
  }
}

class PowerUp {
  constructor(tipo, carril, en) {
    this.tipo = tipo; this.carril = carril; this.en = en;
    this.z = Infinity; this.zPrevia = Infinity; this.eliminar = false;
  }

  actualizar(juego) {
    const j = juego.jugador;
    this.zPrevia = this.z;
    this.z = this.en - juego.distancia;
    const enZ = this.z <= 1.1 && this.zPrevia >= -1.1;
    if (enZ && Math.abs(j.x - this.carril) < 0.6 && j.y < 150) {
      this.eliminar = true;
      juego.activarPoder(this.tipo);
    }
    if (this.z < -3) this.eliminar = true;
  }

  dibujar(t) {
    if (this.z > CONFIG.Z_APARICION) return;
    const info = POTENCIADORES[this.tipo];
    const p = proyectar(this.carril, 66 + Math.sin(t * 5) * 10, this.z);
    const piso = proyectar(this.carril, 0, this.z);
    // Columna de luz que lo hace visible desde lejos
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const alto = 380 * p.s, w = 26 * p.s;
    poligono(ctx, [[piso.x - w * 1.4, piso.y], [piso.x + w * 1.4, piso.y], [piso.x + w * .5, piso.y - alto], [piso.x - w * .5, piso.y - alto]],
      degradado(ctx, 0, piso.y, 0, piso.y - alto, [[0, info.color + '88'], [1, info.color + '00']]));
    ctx.restore();
    luz(piso.x, piso.y, 70 * p.s, info.color, .9, 18 * p.s);
    ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.s, p.s);
    luz(0, 0, 80 + Math.sin(t * 8) * 8, info.color, .9);
    circulo(ctx, 0, 0, 35, info.color);
    circulo(ctx, 0, 0, 29, degradado(ctx, -29, -29, 29, 29, [[0, '#4a3f75'], [1, '#0d0a1f']]));
    dibujarIcono(this.tipo, 0, 0, 1);
    elipse(ctx, -10, -17, 11, 6, 'rgba(255,255,255,.3)', -.5);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;                 // anillo orbital
    ctx.beginPath(); ctx.ellipse(0, 0, 50, 16, Math.sin(t * 2) * .5, t * 5, t * 5 + 4.2); ctx.stroke();
    ctx.restore();
  }
}

/** Icono de cada potenciador (se usa en la pista, el HUD y el menú). */
function dibujarIcono(tipo, x, y, escala) {
  const color = POTENCIADORES[tipo].color;
  ctx.save(); ctx.translate(x, y); ctx.scale(escala, escala);
  if (tipo === 'iman') {
    ctx.strokeStyle = color; ctx.lineWidth = 10; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.moveTo(-11, -15); ctx.lineTo(-11, 1);
    ctx.arc(0, 1, 11, Math.PI, 0, true); ctx.lineTo(11, -15); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(-16, -17, 10, 7); ctx.fillRect(6, -17, 10, 7);
  } else if (tipo === 'turbo') {
    poligono(ctx, [[4, -20], [-13, 4], [-2, 4], [-5, 20], [13, -5], [2, -5]], color);
  } else if (tipo === 'doble') {
    texto('x2', 0, 1, 27, color, 'center', ctx, true);
  } else {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, 2, 17, Math.PI, 0); ctx.fill();
    rectR(ctx, -17, 1, 34, 12, 4, color); rectR(ctx, -12, -2, 29, 6, 2, '#fff');
  }
  ctx.restore();
}

/* =====================================================================
   10. PARTÍCULAS: chispas, humo, escombros, destellos y ondas
   ===================================================================== */
class Particula {
  constructor(x, y, color, fuerza = 220, tipo = 'punto') {
    const a = azar(0, TAU), v = azar(fuerza * .25, fuerza);
    this.x = x; this.y = y; this.color = color; this.tipo = tipo;
    this.vx = Math.cos(a) * v; this.vy = Math.sin(a) * v - 60;
    this.vida = this.total = azar(0.35, 0.9);
    this.tam = azar(2, 6);
    this.gravedad = 420; this.giro = azar(-12, 12); this.angulo = a;
    if (tipo === 'humo') { this.tam = azar(14, 30); this.gravedad = -90; this.vy *= .3; this.vida = this.total = azar(.4, .9); }
    if (tipo === 'chispa') { this.gravedad = 760; this.tam = azar(1.2, 3); }
    if (tipo === 'trozo') { this.tam = azar(5, 11); this.gravedad = 900; this.vida = this.total = azar(.7, 1.3); }
    if (tipo === 'anillo') { this.vx = this.vy = this.gravedad = 0; this.tam = fuerza; this.vida = this.total = .5; }
    // Objetos de los personajes: [escala, gravedad, vida]
    const propio = {
      mani: [[.9, 1.5], 900, [1, 1.6]], frasco: [[.85, 1.15], 950, [1, 1.5]], hoja: [[3, 5.5], 240, [.9, 1.5]],
      especia: [[5, 11], 130, [.5, 1]], pelo: [[8, 17], 190, [.8, 1.5]], tijera: [[1, 1.2], 800, [.8, 1]],
      billete: [[.9, 1.2], 420, [.9, 1.4]], estrella: [[7, 13], 340, [.6, 1]], nota: [[17, 27], -40, [.7, 1.2]],
      hueso: [[.8, 1.15], 900, [1, 1.5]], huella: [[.9, 1.3], 120, [.7, 1.1]], rolo: [[.9, 1.1], 900, [1, 1.4]],
      flor: [[.8, 1.3], 260, [.9, 1.4]], corazon: [[.8, 1.3], -60, [.7, 1.2]],
    }[tipo];
    if (propio) { this.tam = azar(...propio[0]); this.gravedad = propio[1]; this.vida = this.total = azar(...propio[2]); }
    this.suelo = null;
  }
  actualizar(dt) {
    this.vida -= dt;
    this.vy += this.gravedad * dt;
    this.x += this.vx * dt; this.y += this.vy * dt;
    this.angulo += this.giro * dt;
    // Rebote en el asfalto (maní, frascos, huesos...)
    if (this.suelo !== null && this.gravedad > 600 && this.y > this.suelo && this.vy > 0) {
      this.y = this.suelo; this.vy *= -.45; this.vx *= .7;
    }
  }
  /** Dibuja los objetos propios de los personajes. */
  dibujarObjeto(k) {
    const t = this.tipo, s = this.tam, { x, y, color } = this;
    ctx.globalAlpha = Math.min(1, k * 2.2);
    if (t === 'mani') dibujarMani(x, y, s, this.angulo);
    else if (t === 'frasco') { ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo * .6); dibujarFrasco(0, 0, s, color); ctx.restore(); }
    else if (t === 'hueso') { ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo); dibujarHueso(0, 0, s); ctx.restore(); }
    else if (t === 'hoja') elipse(ctx, x, y, s * 1.7, s * .7 * Math.abs(Math.sin(this.angulo)) + .8, color, this.angulo * .4);
    else if (t === 'especia') {
      ctx.globalAlpha = k * .85; circulo(ctx, x, y, s * (1.7 - k) * .55, color);
      for (let i = 0; i < 4; i++) circulo(ctx, x + Math.cos(this.angulo + i * 1.6) * s, y + Math.sin(this.angulo + i * 2) * s * .8, 1.7, color);
    } else if (t === 'pelo') {
      const a = Math.sin(this.angulo * .5), dx = Math.cos(a) * s, dy = Math.sin(a) * s;
      ctx.beginPath(); ctx.moveTo(x - dx, y - dy); ctx.quadraticCurveTo(x + dy * .9, y - dx * .9, x + dx, y + dy);
      ctx.strokeStyle = 'rgba(255,220,200,.55)'; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = color; ctx.lineWidth = 2.1; ctx.stroke();
    } else if (t === 'tijera') {
      ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo);
      linea(ctx, [[-11, -9], [11, 7]], color, 3); linea(ctx, [[-11, 9], [11, -7]], color, 3);
      ctx.strokeStyle = '#9aa3b8'; ctx.lineWidth = 2.5; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(15, d * 9, 4.5, 0, TAU); ctx.stroke(); }
      ctx.restore();
    } else if (t === 'billete') {
      ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo * .5); ctx.scale(s, s * (.35 + .65 * Math.abs(Math.cos(this.angulo))));
      rectR(ctx, -14, -8, 28, 16, 2, color); rectR(ctx, -11, -5.5, 22, 11, 1, '#9dffc4'); texto('$', 0, 0, 11, '#0d5a30'); ctx.restore();
    } else if (t === 'estrella') { ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo * .5); luz(0, 0, s * 2, color, .6 * k); texto('★', 0, 0, s * 2, color); ctx.restore(); }
    else if (t === 'nota') { luz(x, y, s, color, .5 * k); texto(Math.sin(this.giro) > 0 ? '♪' : '♫', x + Math.sin(this.angulo * .6) * 9, y, s, color); }
    else if (t === 'huella') {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); elipse(ctx, 0, 4, 8, 7, color);
      for (const [a, b] of [[-9, -5], [-3.5, -10], [3.5, -10], [9, -5]]) circulo(ctx, a, b, 3.2, color); ctx.restore();
    } else if (t === 'rolo') { ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo); ctx.scale(s, s); rectR(ctx, -11, -7, 22, 14, 6, color); for (let i = -6; i <= 6; i += 4) linea(ctx, [[i, -6], [i, 6]], '#ffc2da', 1.4); ctx.restore(); }
    else if (t === 'flor') {
      ctx.save(); ctx.translate(x, y); ctx.rotate(this.angulo * .4); ctx.scale(s, s);
      for (let i = 0; i < 5; i++) circulo(ctx, Math.cos(i * TAU / 5) * 6, Math.sin(i * TAU / 5) * 6, 5, color); circulo(ctx, 0, 0, 3.6, '#ffb400'); ctx.restore();
    } else if (t === 'corazon') texto('♥', x + Math.sin(this.angulo * .5) * 7, y, 22 * s, color);
    else { ctx.globalAlpha = k; return false; }
    return true;
  }

  dibujar() {
    const k = limitar(this.vida / this.total, 0, 1);
    ctx.globalAlpha = k;
    if (this.dibujarObjeto(k)) { ctx.globalAlpha = 1; return; }
    if (this.tipo === 'humo') {
      const s = this.tam * (2.4 - k * 1.4);
      ctx.globalAlpha = k * .55;
      ctx.drawImage(ARTE.humo, this.x - s, this.y - s, s * 2, s * 2);
    } else if (this.tipo === 'chispa') {
      ctx.globalCompositeOperation = 'lighter';
      linea(ctx, [[this.x, this.y], [this.x - this.vx * .035, this.y - this.vy * .035]], this.color, this.tam);
      ctx.globalCompositeOperation = 'source-over';
    } else if (this.tipo === 'trozo') {
      ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angulo);
      ctx.fillStyle = this.color; ctx.fillRect(-this.tam / 2, -this.tam / 4, this.tam, this.tam / 2); ctx.restore();
    } else if (this.tipo === 'anillo') {
      ctx.strokeStyle = this.color; ctx.lineWidth = 2 + 10 * k;
      ctx.beginPath(); ctx.arc(this.x, this.y, (1 - k) * this.tam + 8, 0, TAU); ctx.stroke();
    } else {
      circulo(ctx, this.x, this.y, this.tam * (.4 + k * .6), this.color);
      luz(this.x, this.y, this.tam * 3, this.color.length === 7 ? this.color : '#ffffff', k * .6);
    }
    ctx.globalAlpha = 1;
  }
}
