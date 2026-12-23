/* =====================================================================
   6. ESCENARIO VIVO: cielo, calle, ciudad, gente, tráfico y cielo animado
   ===================================================================== */
class Escenario {
  constructor() {
    this.estrellas = Array.from({ length: 110 }, (_, i) => [ruido(i) * W, ruido(i + 99), ruido(i + 7) * 1.3 + .3]);
    this.vineta = null;
    this.reiniciar();
  }

  reiniciar() {
    this.giro = 0;               // desplazamiento del fondo al tomar curvas
    this.fuegos = []; this.proximoFuego = 1;
    this.rayoT = 1; this.rayoFlash = 0; this.rayoX = W / 2; this.rayoSemilla = 1;
  }

  /** Cuánto pesa un mundo ahora mismo (0..1), contando la mezcla con el vecino. */
  factorZona(id) {
    const { a, b, m } = mezclaZona(pista.d);
    return (a.id === id ? 1 - m : 0) + (b.id === id ? m : 0);
  }

  actualizar(dt, velocidad) {
    this.giro += pista.curva * velocidad * dt * 11;
    // Fuegos artificiales en las zonas nocturnas
    this.proximoFuego -= dt;
    if (this.proximoFuego <= 0) {
      this.proximoFuego = azar(.5, 2.2);
      if (zonaEn(pista.d).fuegos && this.fuegos.length < 5 && velocidad > 0 && sonido.ac)
        sonido.efecto('fuego');
      if (zonaEn(pista.d).fuegos && this.fuegos.length < 5)
        this.fuegos.push({ x: azar(40, W - 40), y: azar(.25, .65), t: 0, color: elegir(['#ff2fd0', '#22e4ff', '#ffd23f', '#7dff6a']) });
    }
    // Relámpagos del Catatumbo
    this.rayoFlash = Math.max(0, this.rayoFlash - dt * 3.2);
    if ((this.rayoT -= dt) <= 0) {
      this.rayoT = Math.random() < .35 ? azar(.12, .25) : azar(.5, 2.4);       // a veces caen dobles
      if (this.factorZona('catatumbo') > .25) {
        this.rayoFlash = 1; this.rayoX = azar(50, W - 50); this.rayoSemilla = Math.random() * 100;
        if (velocidad > 0 && sonido.ac && Math.random() < .6) sonido.efecto('trueno');
      }
    }
    this.fuegos.forEach(f => f.t += dt);
    this.fuegos = this.fuegos.filter(f => f.t < 1.4);
  }

  /* ---------- Cielo ---------- */
  dibujarCielo(t) {
    const { a, b, m } = mezclaZona(pista.d);
    const hor = pista.horizonte;
    const col = a.cielo.map((c, i) => mezclaColor(c, b.cielo[i], m));
    ctx.fillStyle = degradado(ctx, 0, 0, 0, hor + 6, [[0, col[0]], [.45, col[1]], [.8, col[2]], [1, col[3]]]);
    ctx.fillRect(-60, -60, W + 120, hor + 90);

    // Estrellas que titilan
    const brilloEstrellas = lerp(a.estrellas, b.estrellas, m);
    ctx.fillStyle = '#fff';
    this.estrellas.forEach(([x, y, r], i) => {
      ctx.globalAlpha = brilloEstrellas * (.45 + .55 * Math.abs(Math.sin(t * 1.3 + i))) * (1 - y * .8);
      ctx.fillRect(modulo(x - this.giro * .03, W), y * hor * .75, r, r);
    });
    ctx.globalAlpha = 1;

    // Sol o luna
    const solX = W * .63 + Math.sin(this.giro / 520) * 120;
    const solY = hor - lerp(a.alturaSol, b.alturaSol, m);
    const colorSol = mezclaColor(a.sol, b.sol, m);
    luz(solX, solY, 170, mezclaColor(col[2], '#ffffff', .15), .55, 120);
    luz(solX, solY, 75, colorSol, .85);
    circulo(ctx, solX, solY, 30, colorSol);
    circulo(ctx, solX - 6, solY - 6, 21, 'rgba(255,255,255,.35)');
    this.sol = { x: solX, y: solY, color: colorSol, fuerza: (a.flare ?? .25) * (1 - m) + (b.flare ?? .25) * m };

    // Fuegos artificiales
    for (const f of this.fuegos) {
      const fy = f.y * hor, k = Math.min(1, f.t / 1.4), r = 62 * (1 - Math.pow(1 - k, 3));
      luz(f.x, fy, 60, f.color, (1 - k) * .5);
      ctx.fillStyle = f.color; ctx.globalAlpha = 1 - k;
      for (let i = 0; i < 28; i++) {
        const an = i / 28 * TAU, rr = r * (i % 2 ? 1 : .6);
        ctx.fillRect(f.x + Math.cos(an) * rr, fy + Math.sin(an) * rr + k * k * 22, 2.5, 2.5);
      }
      ctx.globalAlpha = 1;
    }

    // Nubes que se desplazan
    for (let i = 0; i < 5; i++) {
      const img = ARTE.nubes[i % 3], escala = .65 + ruido(i + 40) * .7;
      const x = modulo(i * 190 + t * (4 + i * 1.7) - this.giro * .12, W + 380) - 340;
      ctx.drawImage(img, x, 20 + ruido(i + 60) * (hor - 150), 320 * escala, 110 * escala);
    }

    this.dibujarAves(t, hor);
    this.dibujarAvioneta(t, hor);

    // Panorama lejano (se funde entre zonas)
    const x = -modulo(this.giro * .35, 960);
    const pintar = (zona, alfa) => {
      if (alfa <= .01) return;
      ctx.globalAlpha = alfa;
      ctx.drawImage(ARTE.panorama[zona.id], x, hor - 176);
      ctx.drawImage(ARTE.panorama[zona.id], x + 960, hor - 176);
      ctx.globalAlpha = 1;
    };
    pintar(a, 1 - m); pintar(b, m);

    // Relámpago: cielo que se ilumina y rayo ramificado
    const fc = this.factorZona('catatumbo');
    if (fc > .05 && this.rayoFlash > .02) {
      const f = this.rayoFlash * fc;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = degradado(ctx, 0, 0, 0, hor, [[0, `rgba(190,170,255,${.42 * f})`], [1, `rgba(120,140,255,${.12 * f})`]]);
      ctx.fillRect(-60, -60, W + 120, hor + 90);
      ctx.restore();
      if (this.rayoFlash > .45) {
        let x = this.rayoX, y = 0; const pts = [[x, y]];
        while (y < hor - 10) { y += 14 + ruido(y + this.rayoSemilla) * 18; x += (ruido(y * 3 + this.rayoSemilla) - .5) * 46; pts.push([x, y]); }
        linea(ctx, pts, `rgba(210,200,255,${f})`, 5); linea(ctx, pts, `rgba(255,255,255,${f})`, 2);
        luz(x, hor - 10, 120, '#b9b0ff', f, 50);
      }
    }

    // Terreno de relleno bajo el horizonte
    const terreno = mezclaColor(a.terreno[0], b.terreno[0], m);
    ctx.fillStyle = degradado(ctx, 0, hor, 0, hor + 150, [[0, mezclaColor(a.neblina, b.neblina, m)], [1, terreno]]);
    ctx.fillRect(-60, hor, W + 120, H - hor + 60);
  }

  dibujarAves(t, hor) {
    for (let g = 0; g < 2; g++) {
      const bx = modulo(t * (22 + g * 9) + g * 330, W + 260) - 130, by = hor * (.34 + g * .16);
      for (let i = 0; i < 6; i++) {
        const x = bx - Math.abs(i - 2.5) * 17, y = by + (i - 2.5) * 8 + Math.sin(t * 2 + i) * 3;
        const ala = Math.sin(t * 9 + i * 1.4) * 4;
        linea(ctx, [[x - 6, y - ala], [x, y], [x + 6, y - ala]], 'rgba(25,8,35,.8)', 1.6);
      }
    }
  }

  dibujarAvioneta(t, hor) {
    const ciclo = modulo(t + 6, 28);
    const x = W + 220 - ciclo * 34, y = Math.max(150, hor * .46) + Math.sin(t * 1.3) * 5;
    if (x < -240) return;
    ctx.save(); ctx.translate(x, y);
    linea(ctx, [[16, 0], [42, 1]], 'rgba(255,255,255,.7)', 1);
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) ctx.lineTo(42 + i * 14, -10 + Math.sin(t * 8 - i * .8) * 2.5 * i / 10);
    for (let i = 10; i >= 0; i--) ctx.lineTo(42 + i * 14, 10 + Math.sin(t * 8 - i * .8) * 2.5 * i / 10);
    ctx.fillStyle = '#fff0dc'; ctx.fill();
    texto('¡SE BUSCA!', 112, 1, 14, '#d90f45');
    elipse(ctx, 0, 0, 18, 5, '#2a1238'); poligono(ctx, [[-4, 0], [6, -15], [10, 0]], '#2a1238');
    poligono(ctx, [[12, 0], [20, -9], [20, 0]], '#2a1238');
    luz(-17, 0, 9, '#ffffff', Math.sin(t * 12) > .6 ? 1 : 0);
    ctx.restore();
  }

  /** Helicóptero policial con reflector que barre la calle. */
  dibujarHelicoptero(t) {
    const hor = pista.horizonte;
    const x = W / 2 + Math.sin(t * .41) * 175 + Math.sin(t * 1.1) * 18;
    const y = Math.max(150, hor - 100) + Math.sin(t * .93) * 16;
    // Reflector
    const px = W / 2 + Math.sin(t * .77 + 1) * 150, py = lerp(hor, SUELO, .55);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    poligono(ctx, [[x - 3, y + 8], [x + 3, y + 8], [px + 62, py], [px - 62, py]],
      degradado(ctx, x, y, px, py, [[0, 'rgba(200,230,255,.30)'], [1, 'rgba(200,230,255,.03)']]));
    ctx.restore();
    luz(px, py, 75, '#9ec9ff', .35, 20);
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.cos(t * .41) * .16);
    linea(ctx, [[14, -2], [46, -6], [50, -16]], '#0c0a1c', 5);
    elipse(ctx, 0, 0, 21, 11, '#0c0a1c');
    elipse(ctx, -9, -2, 9, 6, '#4b6da0');
    linea(ctx, [[-14, 15], [14, 15]], '#0c0a1c', 2.5);
    linea(ctx, [[-8, 9], [-10, 15]], '#0c0a1c', 2); linea(ctx, [[8, 9], [10, 15]], '#0c0a1c', 2);
    linea(ctx, [[0, -10], [0, -15]], '#0c0a1c', 3);
    const aspa = Math.cos(t * 38) * 44;
    linea(ctx, [[-aspa, -16], [aspa, -16]], 'rgba(20,16,40,.85)', 2.5);
    elipse(ctx, 0, -16, 44, 3.5, 'rgba(180,190,230,.18)');
    circulo(ctx, 50, -16, 2 + Math.abs(Math.sin(t * 30)) * 4, 'rgba(180,190,230,.4)');
    const rojo = Math.floor(t * 5) % 2 === 0;
    luz(rojo ? -4 : 8, 9, 22, rojo ? '#ff2244' : '#2a7bff', 1);
    ctx.restore();
  }

  /* ---------- Calle ---------- */
  /** Dibuja un tramo de suelo entre las profundidades "cerca" y "lejos". */
  dibujarTramo(cerca, lejos, indice, t) {
    const zona = zonaEn(pista.d + (cerca + lejos) / 2);
    const a = proyectar(1, 0, lejos), b = proyectar(1, 0, cerca);
    if (b.y <= a.y + .15) return;                       // tapado por la colina
    const alt = indice & 1;
    const ax = u => a.x + u * 130 * a.s, bx = u => b.x + u * 130 * b.s;
    const franja = (u1, u2, color) => {
      ctx.fillStyle = color; ctx.beginPath();
      ctx.moveTo(ax(u1), a.y - .6); ctx.lineTo(ax(u2), a.y - .6);
      ctx.lineTo(bx(u2), b.y + .6); ctx.lineTo(bx(u1), b.y + .6);
      ctx.fill();
    };
    ctx.fillStyle = zona.terreno[alt];
    ctx.fillRect(-60, a.y - .6, W + 120, b.y - a.y + 1.2);

    if (zona.mar) {                                      // playa / orilla y mar o lago a la derecha
      franja(3.75, 5.3, alt ? zona.mar.orilla : mezclaColor(zona.mar.orilla, '#000000', .06));
      franja(5.3, 60, zona.mar.agua[alt]);
      franja(5.3 + Math.sin(t * 2 + indice) * .18, 5.55 + Math.sin(t * 2 + indice) * .18, zona.mar.espuma);
      if (lejos < 100) for (let k = 0; k < 3; k++) {     // destellos del agua
        const u = 5.8 + ruido(indice * 7 + k) * 7 + Math.sin(t * 1.5 + k) * .25;
        if (Math.sin(t * 4 + indice * 2.3 + k * 4) > 0) franja(u, u + .45, zona.mar.brillo);
      }
    }
    // Calle de servicio, acera, bordillo y asfalto
    const servicio = zona.servicio || zona.asfalto[1];
    franja(-3.7, -2.72, servicio);
    if (!zona.mar) franja(2.72, 3.7, servicio);
    franja(-2.72, -1.76, zona.acera[alt]);
    franja(1.76, 2.72, zona.acera[alt]);
    franja(-1.76, -1.62, zona.borde[alt]);
    franja(1.62, 1.76, zona.borde[alt]);
    franja(-1.62, 1.62, zona.asfalto[alt]);
    if (lejos < 110) {
      franja(-1.55, -1.50, '#ffc933'); franja(1.50, 1.55, '#ffc933');
      franja(-3.23, -3.19, 'rgba(255,255,255,.28)'); franja(3.19, 3.23, 'rgba(255,255,255,.28)');
      franja(-1.1, -.75, 'rgba(0,0,0,.10)'); franja(.75, 1.1, 'rgba(0,0,0,.10)');   // huellas de caucho
      franja(-.25, .25, 'rgba(0,0,0,.08)');
    }
    if (lejos < 95) {                                    // relieve: bordillo con cara y tapa, sombras
      franja(-1.80, -1.76, 'rgba(255,255,255,.30)'); franja(1.76, 1.80, 'rgba(255,255,255,.30)');
      franja(-1.66, -1.62, 'rgba(0,0,0,.35)'); franja(1.62, 1.66, 'rgba(0,0,0,.35)');
      franja(-1.62, -1.40, 'rgba(0,0,0,.14)'); franja(1.40, 1.62, 'rgba(0,0,0,.14)');   // oclusión en el borde del asfalto
      franja(-2.72, -2.30, 'rgba(10,0,30,.16)'); franja(2.30, 2.72, 'rgba(10,0,30,.16)'); // sombra de los edificios
      franja(-.9, .9, 'rgba(255,225,190,.035)');                                         // brillo central del asfalto
    }
    if (modulo(indice, 3) !== 0) {                       // líneas discontinuas
      franja(-.52, -.48, zona.linea); franja(.48, .52, zona.linea);
    }
  }

  /** Brillo del cielo reflejado en el asfalto (efecto de calle húmeda). */
  dibujarReflejos(t) {
    const zona = zonaEn(pista.d + 10);
    const fuerza = zona.id === 'neon' ? .34 : .18;
    for (let i = 0; i < 9; i++) {
      const z = modulo(i * 9 - pista.d, 81) - 2;
      const u = [-1.35, 1.35, -.55, .6][i % 4];
      const p = proyectar(1 + u, 0, z);
      const color = zona.id === 'neon' ? ['#ff2fd0', '#22e4ff'][i % 2] : zona.reflejo;
      luz(p.x, p.y, 26 * p.s + 3, color, fuerza * limitar((80 - z) / 40, 0, 1), 130 * p.s);
    }
  }

  /* ---------- Objetos de la ciudad ---------- */
  /** Devuelve la lista de decorados visibles: { z, dibujar() }. */
  objetos(t) {
    const lista = [], d = pista.d, LEJOS = CONFIG.Z_LEJOS - 6;
    const recorrer = (paso, minZ, maxZ, fn) => {
      for (let k = Math.ceil((d + minZ) / paso); k * paso < d + maxZ; k++) fn(k, k * paso, k * paso - d);
    };
    const poner = (z, dibujar) => lista.push({ z, dibujar });

    // Edificios a ambos lados (y mar con lanchas en la costanera)
    recorrer(13, -4, LEJOS, (k, s, z) => {
      const zona = zonaEn(s);
      for (const lado of [-1, 1]) {
        const n = k * 2 + (lado > 0 ? 1 : 0);
        if (zona.mar && lado > 0) {
          if (k % 3 === 0) poner(z, () => this.lancha(n, z, t));
          if (zona.id === 'costa' && k % 2 === 0) poner(z + 4, () => this.sombrilla(n, z + 4, t));
        } else if (!zona.natural || ruido(n * 1.7) > .2) poner(z, () => this.edificio(zona, n, lado, z));
      }
    });
    // Postes de luz
    recorrer(18, -4, LEJOS, (k, s, z) => {
      if (zonaEn(s).postes === false) return;
      for (const lado of [-1, 1]) poner(z, () => this.poste(zonaEn(s), lado, z));
    });
    // Palmas
    recorrer(11, -4, LEJOS, (k, s, z) => {
      const zona = zonaEn(s);
      for (const lado of [-1, 1]) {
        const r = ruido(k * 5 + lado);
        if (zona.natural) { if (r > .3 && !(zona.mar && lado > 0)) poner(z, () => this.arbol(zona, k, lado, z, t)); }
        else if (r > (zona.id === 'costa' ? .2 : (zona.id === 'neon' ? .72 : .85)))
          poner(z, () => this.palma(k, lado, z, t));
      }
    });
    // Gente en las aceras
    const pasoGente = CALIDAD < .8 ? 8 : 4.5;
    recorrer(pasoGente, -3, 85, (k, s, z) => {
      for (const lado of [-1, 1]) {
        const n = k * 2 + (lado > 0 ? 1 : 0);
        if (ruido(n * 3.7) > (zonaEn(s).natural ? .97 : .5)) continue;
        const camina = ruido(n + 11) > .6 ? Math.sin(t * .7 + n) * 1.8 : 0;
        poner(z + camina, () => this.persona(n, lado, z + camina, t));
      }
    });
    // Puestos de comida
    recorrer(47, -3, 110, (k, s, z) => !zonaEn(s).natural && poner(z, () => this.puesto(k, k % 2 ? 1 : -1, z, t)));
    // Tráfico en las calles de servicio
    for (const lado of [-1, 1]) {
      const v = lado > 0 ? 9 : -13, paso = lado > 0 ? 31 : 27;
      const corrido = d - v * t;
      for (let k = Math.ceil((corrido - 3) / paso); k * paso < corrido + 125; k++) {
        const z = k * paso - corrido + ruido(k * 3 + lado) * 8;
        if (ruido(k * 7 + lado * 3) > (zonaEn(d + z).natural ? .82 : .25)) poner(z, () => this.auto(k, lado, z, t));
      }
    }
    // Estructuras que cruzan por encima de la calle
    recorrer(26, -3, 120, (k, s, z) => {
      const zona = zonaEn(s);
      if (zona.id === 'barrio') poner(z, () => this.guirnalda(k, z, t));
      else if (zona.id === 'neon' && k % 4 === 0) poner(z, () => this.anuncioElevado(k, z, t));
    });
    // Arco que anuncia cada zona
    recorrer(CONFIG.LARGO_ZONA, -3, LEJOS, (k, s, z) => { if (k > 0) poner(z, () => this.arco(zonaEn(s), z, t)); });
    // Pórticos de los rivales y de tu mejor marca
    for (const r of RIVALES) { const z = r.dist - d; if (z > -3 && z < LEJOS) poner(z, () => this.porticoRival(r, z, t)); }
    if (PROG.mejorDist > 250) { const z = PROG.mejorDist - d; if (z > -3 && z < LEJOS) poner(z, () => this.porticoRival(null, z, t)); }
    return lista;
  }

  /** Pórtico con la cara y la marca de un rival (o tu récord de distancia). */
  porticoRival(r, z, t) {
    const oro = r === null, col = oro ? '#ffd23f' : r.color;
    this.enMundo(0, z, () => {
      for (const x of [-250, 234]) rectR(ctx, x, -360, 16, 360, 5, degradado(ctx, x, 0, x + 16, 0, [[0, '#e6e2f5'], [1, '#4a4266']]));
      rectR(ctx, -262, -420, 524, 104, 18, 'rgba(14,6,34,.94)');
      ctx.strokeStyle = col; ctx.lineWidth = 7; rutaR(ctx, -254, -412, 508, 88, 13); ctx.stroke();
      if (oro) { texto('TU RÉCORD', 0, -385, 40, col, 'center', ctx, true); texto(PROG.mejorDist + ' m', 0, -341, 30, '#fff', 'center', ctx, true); }
      else {
        caraCirculo(r, -200, -368, 40, col);
        texto(r.nombre.toUpperCase(), 40, -388, 36, '#fff', 'center', ctx, true);
        texto(r.apodo ? `"${r.apodo}"  ·  ${r.dist} m` : `llegó a ${r.dist} m`, 40, -344, 24, col, 'center', ctx, true);
      }
      for (let i = 0; i < 12; i++) luz(-225 + i * 41, -316, 14, oro ? '#fff1a0' : '#ffe29a', Math.floor(t * 8 + i) % 3 === 0 ? 1 : .25);
    }, -100);
  }

  /** Prepara el contexto en un punto de la calle (u = carriles desde el centro). */
  enMundo(u, z, dibujar, desvanece = null) {
    const p = proyectar(1 + u, 0, z);
    const cercano = desvanece === null ? 1 : limitar((z - desvanece) / 12, 0, 1);
    if (cercano <= 0) return;
    ctx.save();
    ctx.globalAlpha = cercano * limitar((CONFIG.Z_LEJOS - 6 - z) / 30, 0, 1);   // aparece desde la neblina
    ctx.translate(p.x, p.y); ctx.scale(p.s, p.s);
    if (desvanece === null && p.s > .08) {              // sombra de contacto (apoya el objeto en el suelo)
      elipse(ctx, 4, 2, 30, 6.5, 'rgba(8,0,18,.38)');
      elipse(ctx, 6, 3, 18, 3.5, 'rgba(8,0,18,.35)');
    }
    dibujar(p);
    ctx.restore();
  }

  edificio(zona, n, lado, z) {
    const lista = ARTE.edificios[zona.id];
    const img = lista[Math.floor(ruido(n * 5.3) * lista.length)];
    const u = lado * (3.95 + ruido(n * 2.1) * .35);
    const frente = proyectar(1 + u, 0, z);
    const ancho = img.width * 1.15, alto = img.height * 1.1;
    ctx.globalAlpha = limitar((CONFIG.Z_LEJOS - 6 - z) / 30, 0, 1);
    // Cara lateral en perspectiva (da volumen 3D)
    if (z < 75 && !zona.natural) {
      const fondo = proyectar(1 + u, 0, z + 8.5);
      const x0 = frente.x, y0 = frente.y, h0 = alto * frente.s * .94;
      const x1 = fondo.x, y1 = fondo.y, h1 = alto * fondo.s * .94;
      if (lado > 0 ? x1 < x0 : x1 > x0) {
        const color = { costa: '#8a4a73', neon: '#100d30', barrio: '#6d3440' }[zona.id];
        poligono(ctx, [[x0, y0], [x0, y0 - h0], [x1, y1 - h1], [x1, y1]],
          degradado(ctx, 0, y0 - h0, 0, y0, [[0, mezclaColor(color, '#ff9a8a', .22)], [1, mezclaColor(color, '#08020f', .4)]]));
        linea(ctx, [[x0, y0 - h0], [x1, y1 - h1]], zona.reflejo, 2.5 * frente.s + .5);      // cornisa
        poligono(ctx, [[x0, y0 - h0 * .015], [x0, y0 - h0 * .105], [x1, y1 - h1 * .105], [x1, y1 - h1 * .015]],
          zona.id === 'neon' ? 'rgba(255,60,200,.55)' : 'rgba(255,196,110,.5)');            // vitrinas
        for (let f = 1; f < 7; f++) for (let c = 0; c < 4; c++) {
          if (ruido(n * 31 + f * 4 + c) < .4) continue;
          const k0 = .08 + c * .24, k1 = k0 + .13, v0 = .05 + f / 8, v1 = v0 + .065;
          const q = (k, v) => [lerp(x0, x1, k), lerp(y0 - h0 * v, y1 - h1 * v, k)];
          poligono(ctx, [q(k0, v0), q(k0, v1), q(k1, v1), q(k1, v0)],
            zona.id === 'neon' ? ['#46d8ff', '#ff63d2', '#ffd97a'][(f + c) % 3] : '#ffc27a');
        }
      }
    }
    const w = ancho * frente.s, h = alto * frente.s;
    ctx.drawImage(img, lado > 0 ? frente.x : frente.x - w, frente.y - h, w, h);
    ctx.globalAlpha = 1;
  }

  poste(zona, lado, z) {
    this.enMundo(lado * 1.86, z, () => {
      rectR(ctx, -4, -290, 8, 290, 3, '#17112a');
      linea(ctx, [[0, -284], [-lado * 24, -300], [-lado * 52, -296]], '#17112a', 6);
      const color = zona.id === 'neon' ? '#7fe9ff' : '#ffd88a';
      rectR(ctx, -lado * 52 - 14, -299, 28, 9, 4, color);
      luz(-lado * 52, -292, 52, color, .9);
      luz(-lado * 52, -2, 75, color, .22, 18);                       // charco de luz
      ctx.globalCompositeOperation = 'lighter';
      poligono(ctx, [[-lado * 52 - 12, -290], [-lado * 52 + 12, -290], [-lado * 52 + 56, 0], [-lado * 52 - 56, 0]], 'rgba(255,215,150,.035)');
    });
  }

  palma(k, lado, z, t) {
    this.enMundo(lado * (2.55 + ruido(k + lado * 9) * .25), z, () => {
      ctx.rotate(Math.sin(t * 1.6 + k) * .03 + Math.sin(t * 3.7 + k * 2) * .008);   // brisa
      ctx.scale(lado, 1);
      const alto = 400 + ruido(k * 2 + lado) * 110;
      ctx.drawImage(ARTE.palmas[modulo(k, 2)], -alto * .326, -alto, alto * .652, alto);
    });
  }

  /** Árbol o planta típica de cada mundo natural. */
  arbol(zona, k, lado, z, t) {
    const img = ARTE.arboles[zona.id][modulo(k, 2)];
    this.enMundo(lado * (2.5 + ruido(k + lado * 9) * .45), z, () => {
      ctx.rotate(Math.sin(t * 1.4 + k) * .018);
      ctx.scale(lado, 1);
      const alto = 300 + ruido(k * 2 + lado) * 130;
      ctx.drawImage(img, -alto * .31, -alto, alto * .62, alto);
    });
  }

  /** Peatón animado: camina, saluda, graba con el celular o salta del susto. */
  persona(n, lado, z, t) {
    const u = lado * (2.02 + ruido(n * 1.9) * .48);
    this.enMundo(u, z, () => {
      const tipo = Math.floor(ruido(n * 4.1) * 4);       // 0 camina, 1 saluda, 2 graba, 3 baila
      const ropa = ['#ff4f74', '#22c7e8', '#ffd23f', '#8b5cf6', '#38d98b', '#f4f4f8', '#ff7a2f'][Math.floor(ruido(n * 6) * 7)];
      const piel = ['#8d5535', '#b97a56', '#d9a078', '#6b3f2a'][Math.floor(ruido(n * 8) * 4)];
      const cerca = z > -1 && z < 11;                    // se emocionan cuando pasas
      const paso = Math.sin(t * (tipo === 0 ? 7 : 4) + n);
      const salto = cerca ? Math.abs(Math.sin(t * 9 + n)) * 14 : (tipo === 3 ? Math.abs(paso) * 6 : 0);
      elipse(ctx, 0, 0, 22, 5, 'rgba(0,0,0,.35)');
      ctx.translate(0, -salto);
      const abrir = tipo === 0 || tipo === 3 ? paso * 13 : 4;
      linea(ctx, [[0, -48], [-8 - abrir * .6, -2]], '#232c52', 10);
      linea(ctx, [[0, -48], [8 + abrir * .6, -2]], '#2c3866', 10);
      rectR(ctx, -14, -90, 28, 46, 10, ropa);
      rectR(ctx, -14, -90, 9, 46, 5, 'rgba(255,180,120,.35)');
      const brazo = (x, mx, my) => linea(ctx, [[x, -83], [x + mx * .55, -83 + my * .4], [x + mx, -83 + my]], piel, 6.5);
      if (cerca) { brazo(-12, -14, -34 - paso * 6); brazo(12, 14, -34 + paso * 6); }
      else if (tipo === 1) { brazo(-12, -8, 30); brazo(12, 16 + paso * 7, -30); }
      else if (tipo === 2) {
        brazo(-12, -lado * 20, -12); brazo(12, -lado * 24, -8);
        rectR(ctx, -lado * 36 - 5, -106, 11, 17, 2, '#10101a');
        if (Math.sin(t * 2.6 + n * 5) > .97) luz(-lado * 36, -98, 46, '#ffffff', 1);   // flash
      } else if (tipo === 3) { brazo(-12, -18, paso * 24); brazo(12, 18, -paso * 24); }
      else { brazo(-12, -8 + paso * 9, 31); brazo(12, 8 - paso * 9, 31); }
      circulo(ctx, 0, -104, 13, piel);
      ctx.fillStyle = ['#181018', '#e63946', '#2a1a12', '#ffd23f'][n & 3];
      ctx.beginPath(); ctx.arc(0, -107, 14, Math.PI * .95, Math.PI * 2.05); ctx.fill();
      if (cerca && ruido(n * 13) > .6) texto(['¡EPA!', '¡UY!', '¡DALE!'][modulo(n, 3)], 0, -148, 22, '#fff');
    });
  }

  puesto(k, lado, z, t) {
    this.enMundo(lado * 2.3, z, () => {
      circulo(ctx, -34, -8, 9, '#141019'); circulo(ctx, 34, -8, 9, '#141019');
      rectR(ctx, -48, -66, 96, 54, 6, degradado(ctx, 0, -66, 0, -12, [[0, '#f5f0f5'], [1, '#8d7aa0']]));
      rectR(ctx, -42, -54, 84, 20, 4, '#e63946'); texto(k % 2 ? 'AREPAS' : 'PERROS', 0, -44, 15, '#fff');
      linea(ctx, [[0, -66], [0, -138]], '#c7c7d6', 4);
      ctx.save(); ctx.translate(0, -138); ctx.rotate(Math.sin(t * 2.2 + k) * .05);
      for (let i = 0; i < 6; i++) poligono(ctx, [[0, -30], [-60 + i * 20, 4], [-40 + i * 20, 4]], i % 2 ? '#fff4dc' : '#ff9f1c');
      ctx.restore();
      luz(0, -80, 66, '#ffc36b', .5);
      for (let i = 0; i < 4; i++) {                       // vapor
        const f = modulo(t * .6 + i / 4, 1);
        const s = 20 + f * 42;
        const previo = ctx.globalAlpha; ctx.globalAlpha = previo * (1 - f) * .7;
        ctx.drawImage(ARTE.humo, 22 - s / 2 + Math.sin(f * 7 + i) * 8, -78 - f * 80 - s / 2, s, s);
        ctx.globalAlpha = previo;
      }
    });
  }

  auto(k, lado, z, t) {
    const lista = lado > 0 ? ARTE.autosAtras : ARTE.autosFrente;
    const img = lista[modulo(k * 3 + lado, lista.length)];
    this.enMundo(lado * 3.2, z, () => {
      const bote = Math.sin(t * 17 + k) * 1.2;
      ctx.drawImage(img, -64, -88 + bote, 128, 90);
      luz(-36, -34 + bote, 22, lado > 0 ? '#ff2038' : '#ffeeaa', .55);
      luz(36, -34 + bote, 22, lado > 0 ? '#ff2038' : '#ffeeaa', .55);
      if (lado < 0) luz(0, 8, 95, '#ffeeaa', .2, 20);
    });
  }

  lancha(n, z, t) {
    const u = 7 + ruido(n) * 4;
    this.enMundo(u, z, () => {
      const ola = Math.sin(t * 2.4 + n) * 6;
      ctx.translate(Math.sin(t * .3 + n) * 70, ola);
      ctx.rotate(Math.sin(t * 1.9 + n) * .05);
      elipse(ctx, 0, 8, 150, 12, 'rgba(255,245,240,.45)');
      poligono(ctx, [[-105, -26], [112, -34], [80, 6], [-84, 8]], '#fff2ee');
      poligono(ctx, [[-96, -8], [96, -14], [84, 0], [-86, 2]], ['#ff4f74', '#22c7e8', '#ffb400'][modulo(n, 3)]);
      poligono(ctx, [[-40, -30], [-18, -66], [38, -62], [58, -32]], '#39406b');
      if (n % 3 === 0) {                                    // vela
        linea(ctx, [[0, -60], [0, -210]], '#e9e2ee', 5);
        poligono(ctx, [[6, -205], [74 + ola, -76], [6, -70]], '#ffd9c2');
      }
    });
  }

  sombrilla(n, z, t) {
    this.enMundo(4.1 + ruido(n * 3) * .9, z, () => {
      const color = ['#ff4f74', '#22c7e8', '#ffd23f', '#7dff9a'][modulo(n, 4)];
      linea(ctx, [[0, 0], [8, -92]], '#f1e7ee', 5);
      ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(9, -90, 66, 34, .08, Math.PI, TAU); ctx.fill();
      for (let i = -1; i <= 1; i += 2) poligono(ctx, [[9, -124], [9 + i * 22, -90], [9 + i * 45, -88]], '#fff6ee');
      rectR(ctx, -70, -12, 62, 9, 4, color);                       // toalla
      circulo(ctx, 40 + Math.sin(t * 3 + n) * 12, -26 - Math.abs(Math.sin(t * 3 + n)) * 34, 11, '#fff');  // pelota
    });
  }

  /** Cuerda de luces y banderines del barrio. */
  guirnalda(k, z, t) {
    this.enMundo(0, z, () => {
      const colores = ['#ffd23f', '#ff4f74', '#22e4ff', '#7dff6a'];
      const y = x => -390 + (1 - Math.pow(x / 300, 2)) * 48 + Math.sin(t * 2 + k) * 4;
      const pts = [];
      for (let x = -300; x <= 300; x += 50) pts.push([x, y(x)]);
      linea(ctx, pts, 'rgba(15,8,22,.85)', 3);
      for (let i = 0; i <= 12; i++) {
        const x = -300 + i * 50, col = colores[modulo(i + k, 4)];
        if (k % 2) {
          const onda = Math.sin(t * 8 + i) * 6;
          poligono(ctx, [[x - 16, y(x)], [x + 16, y(x)], [x + onda, y(x) + 36]], col);
        } else {
          circulo(ctx, x, y(x) + 8, 6, col);
          luz(x, y(x) + 8, 30, col, .55 + .4 * Math.sin(t * 5 + i * 1.7));
        }
      }
    }, 12);
  }

  anuncioElevado(k, z, t) {
    this.enMundo(0, z, () => {
      rectR(ctx, -285, -450, 14, 450, 4, '#181433'); rectR(ctx, 271, -450, 14, 450, 4, '#181433');
      rectR(ctx, -290, -462, 580, 86, 12, '#0a0720');
      const col = ['#22e4ff', '#ff2fd0', '#ffd23f'][modulo(k / 4, 3)];
      ctx.strokeStyle = col; ctx.lineWidth = 6; rutaR(ctx, -284, -456, 568, 74, 9); ctx.stroke();
      ctx.save(); rutaR(ctx, -280, -452, 560, 66, 8); ctx.clip();
      const frase = '¡PILAS CON LA ALCABALA!  ★  AREPAS 24H  ★  ';
      const x = -modulo(t * 150, 880);
      for (let i = 0; i < 3; i++) texto(frase, x - 280 + i * 880, -418, 38, col, 'left');
      ctx.restore();
      luz(0, -380, 260, col, .22, 60);
    }, 7);
  }

  arco(zona, z, t) {
    this.enMundo(0, z, () => {
      for (const x of [-248, 232]) rectR(ctx, x, -420, 16, 420, 5, degradado(ctx, x, 0, x + 16, 0, [[0, '#d9d4ee'], [1, '#4a4266']]));
      rectR(ctx, -262, -480, 524, 108, 18, 'rgba(14,6,34,.94)');
      ctx.strokeStyle = zona.reflejo; ctx.lineWidth = 8; rutaR(ctx, -254, -472, 508, 92, 13); ctx.stroke();
      texto(zona.nombre, 0, -425, 50, '#fff', 'center', ctx, true);
      for (let i = 0; i < 14; i++) {
        const x = -240 + i * 37;
        luz(x, -372, 18, '#ffe29a', Math.floor(t * 8 + i) % 3 === 0 ? 1 : .25);
      }
    }, 3);
  }

  /* ---------- Acabado cinematográfico ---------- */
  dibujarNeblina() {
    const { a, b, m } = mezclaZona(pista.d);
    const hor = pista.horizonte, color = mezclaColor(a.neblina, b.neblina, m);
    ctx.fillStyle = degradado(ctx, 0, hor - 34, 0, hor + 74, [[0, color + '00'], [.38, color + '80'], [1, color + '00']]);
    ctx.fillRect(-60, hor - 34, W + 120, 108);
  }

  /** Partículas de ambiente de cada mundo: nieve, polvo, luciérnagas y arena. */
  dibujarClima(t) {
    const q = CALIDAD < .8 ? .5 : 1, g = this.giro * .1;
    let f = this.factorZona('andes');
    if (f > .04) {
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 70 * q; i++) {
        ctx.globalAlpha = f * (.5 + ruido(i + 3) * .5);
        const x = modulo(ruido(i) * W + Math.sin(t * .8 + i) * 22 - g, W), y = modulo(ruido(i + 50) * H + t * (45 + ruido(i + 9) * 60), H);
        const r = 1.2 + ruido(i + 7) * 2.4; ctx.fillRect(x, y, r, r);
      }
      ctx.globalAlpha = 1;
    }
    f = this.factorZona('llanos');
    if (f > .04) {
      for (let i = 0; i < 36 * q; i++) {
        const x = modulo(ruido(i) * W - t * (14 + ruido(i + 2) * 22) - g, W), y = modulo(ruido(i + 60) * H * .8 + Math.sin(t * .6 + i) * 18, H);
        luz(x, y, 5 + ruido(i + 5) * 6, '#ffd27a', f * .55);
      }
    }
    f = this.factorZona('selva');
    if (f > .04) {
      for (let i = 0; i < 30 * q; i++) {
        const x = modulo(ruido(i) * W + Math.sin(t * .5 + i) * 30 - g, W), y = H * (.3 + ruido(i + 8) * .5) + Math.sin(t * .9 + i * 2) * 16;
        luz(x, y, 7 + ruido(i + 5) * 6, '#d8ff6a', f * (.25 + .6 * Math.abs(Math.sin(t * 1.6 + i))));
      }
      ctx.fillStyle = degradado(ctx, 0, H * .35, 0, H, [[0, 'rgba(190,240,210,0)'], [1, `rgba(190,240,210,${.1 * f})`]]);
      ctx.fillRect(0, H * .35, W, H * .65);
    }
    f = this.factorZona('medanos');
    if (f > .04) {
      ctx.strokeStyle = '#fff0cf'; ctx.lineWidth = 1.4;
      for (let i = 0; i < 26 * q; i++) {
        ctx.globalAlpha = f * (.1 + ruido(i + 3) * .25);
        const x = modulo(ruido(i) * (W + 200) - t * (220 + ruido(i + 2) * 200), W + 200) - 100, y = H * (.38 + ruido(i + 40) * .6), l = 30 + ruido(i + 9) * 70;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + 4); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    f = this.factorZona('roques');
    if (f > .04) {                                                  // gaviotas y destellos del sol en el mar
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      for (let i = 0; i < 5 * q + 1; i++) {
        const x = modulo(ruido(i) * (W + 100) - t * (26 + ruido(i + 2) * 22) - g, W + 100) - 50, y = H * (.12 + ruido(i + 8) * .24) + Math.sin(t * .8 + i) * 8, a = Math.sin(t * 7 + i * 2) * 5;
        ctx.globalAlpha = f * .85; ctx.beginPath(); ctx.moveTo(x - 9, y + a); ctx.quadraticCurveTo(x - 4, y - 4, x, y); ctx.quadraticCurveTo(x + 4, y - 4, x + 9, y + a); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 14 * q; i++) luz(W * (.58 + ruido(i) * .42), H * (.5 + ruido(i + 5) * .45), 4 + ruido(i + 9) * 4, '#ffffff', f * .5 * Math.abs(Math.sin(t * 3 + i)));
    }
    f = this.factorZona('delta');
    if (f > .04) {                                                  // bruma tibia y mosquitos de luz
      for (let i = 0; i < 6; i++) {
        const x = modulo(ruido(i) * (W + 400) + t * (8 + i * 2) - g, W + 400) - 200, y = H * (.52 + ruido(i + 7) * .3);
        elipse(ctx, x, y, 200 + ruido(i + 3) * 120, 22 + ruido(i + 9) * 14, `rgba(235,235,170,${.1 * f})`);
      }
      for (let i = 0; i < 20 * q; i++) luz(modulo(ruido(i) * W + Math.sin(t * .7 + i) * 24 - g, W), H * (.35 + ruido(i + 8) * .5) + Math.sin(t + i * 2) * 10, 5 + ruido(i + 5) * 4, '#fff3a0', f * (.2 + .5 * Math.abs(Math.sin(t * 1.4 + i))));
    }
    f = this.factorZona('avila');
    if (f > .04) {                                                  // nubes bajas que cruzan la montaña
      for (let i = 0; i < 7; i++) {
        const x = modulo(ruido(i) * (W + 500) - t * (14 + i * 3) - g, W + 500) - 250, y = H * (.3 + ruido(i + 7) * .5);
        elipse(ctx, x, y, 170 + ruido(i + 3) * 120, 18 + ruido(i + 9) * 16, `rgba(255,255,255,${.12 * f})`);
      }
    }
    f = this.factorZona('tovar');
    if (f > .04) {                                                  // pétalos y hojitas al viento
      for (let i = 0; i < 34 * q; i++) {
        const x = modulo(ruido(i) * W + Math.sin(t * 1.1 + i) * 30 - t * 14 - g, W), y = modulo(ruido(i + 50) * H + t * (30 + ruido(i + 9) * 40), H), r = 2 + ruido(i + 7) * 2.6;
        ctx.globalAlpha = f * .8; ctx.fillStyle = ['#ffb0cc', '#fff', '#ff8ab4', '#ffd23f'][i % 4];
        ctx.beginPath(); ctx.ellipse(x, y, r * 1.5, r * .8, t * 2 + i, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    f = this.factorZona('catatumbo');
    if (f > .05 && this.rayoFlash > .02) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(150,140,255,${.12 * this.rayoFlash * f})`;
      ctx.fillRect(0, 0, W, H); ctx.restore();
    }
  }

  dibujarFiltro() {
    this.dibujarClima(juego.tiempoAnim);
    // Destellos de lente hacia el centro
    const s = this.sol;
    if (s && s.fuerza > .05) {
      luz(s.x, s.y, 210, '#ff9a5a', .16 * s.fuerza, 7);
      [[.45, 14, '#ff6b8a'], [.8, 30, '#8a6bff'], [1.25, 9, '#7fffd4'], [1.6, 46, '#ff9a5a']].forEach(([k, r, c]) =>
        luz(lerp(s.x, W / 2, k), lerp(s.y, H * .55, k), r, c, .17 * s.fuerza));
    }
    if (!this.vineta || this.vineta.height !== H) {
      this.vineta = crearImagen(W, H, c => {
        const g = c.createRadialGradient(W / 2, H * .55, H * .25, W / 2, H * .55, H * .72);
        g.addColorStop(0, 'rgba(10,0,24,0)'); g.addColorStop(1, 'rgba(10,0,24,.62)');
        c.fillStyle = g; c.fillRect(0, 0, W, H);
      });
    }
    ctx.drawImage(this.vineta, 0, 0);
    // Gradación de color: sombras frías arriba, luz cálida abajo (da profundidad)
    if (!this.gradacion || this.gradacion.height !== H) {
      this.gradacion = crearImagen(4, H, c => {
        c.fillStyle = degradado(c, 0, 0, 0, H, [[0, 'rgba(60,30,140,.16)'], [.45, 'rgba(0,0,0,0)'], [1, 'rgba(255,140,80,.10)']]);
        c.fillRect(0, 0, 4, H);
      });
    }
    ctx.drawImage(this.gradacion, 0, 0, W, H);
  }
}
