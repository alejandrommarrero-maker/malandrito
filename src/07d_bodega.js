/* =====================================================================
   15. LA BODEGA: tienda, misiones, premio diario y Caja CLAP (pantallas)
   ===================================================================== */

/** Moneda de la casa: el "bolo". */
function iconoBolo(x, y, r) {
  circulo(ctx, x, y, r, '#8a5a00');
  circulo(ctx, x, y, r * .9, degradado(ctx, x - r, y - r, x + r, y + r, [[0, '#fff2a0'], [.5, '#ffc21f'], [1, '#d98c00']]));
  circulo(ctx, x, y, r * .66, 'rgba(160,96,0,.35)');
  texto('Bs', x, y + 1, Math.max(7, r * .9), '#7a4a00');
}

/** Caja de cartón CLAP. abre: 0 cerrada → 1 abierta; sacude: intensidad del temblor. */
function dibujarCajaClap(cx, cy, esc, abre, sacude, t) {
  const dx = sacude * Math.sin(t * 61) * 5, giro = sacude * Math.sin(t * 47) * .035;
  conVolumen(cx - 280 * esc, cy - 320 * esc, 560 * esc, 350 * esc, () => {
    ctx.save(); ctx.translate(cx + dx, cy); ctx.rotate(giro); ctx.scale(esc, esc);
    const FL = [-110, -150], FR = [110, -150], BR = [150, -184], BL = [-70, -184];
    const carton = '#cf9a55', claro = '#e3b474', oscuro = '#a8742f', borde = '#6b4520';
    // interior oscuro
    if (abre > 0) poligono(ctx, [FL, FR, BR, BL], '#3a2210');
    // cara lateral derecha
    poligono(ctx, [[110, 0], [150, -34], [150, -184], [110, -150]], degradado(ctx, 110, 0, 150, 0, [[0, oscuro], [1, '#8a5c26']]));
    rectR(ctx, 122, -118, 22, 8, 4, 'rgba(60,34,10,.7)');                       // agarradera
    // cara frontal
    poligono(ctx, [[-110, 0], [110, 0], [110, -150], [-110, -150]], degradado(ctx, 0, -150, 0, 0, [[0, claro], [.35, carton], [1, '#b8843f']]));
    for (let i = 1; i < 7; i++) linea(ctx, [[-108, -150 + i * 21], [108, -150 + i * 21]], 'rgba(90,55,20,.12)', 2);   // corrugado
    // letrero CLAP (sello rojo desgastado)
    ctx.save(); ctx.translate(-2, -86); ctx.rotate(-.035);
    ctx.font = `900 74px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(110,8,12,.55)'; ctx.strokeText('CLAP', 2, 2);
    ctx.fillStyle = '#d1121b'; ctx.fillText('CLAP', 0, 0);
    ctx.fillStyle = 'rgba(255,170,150,.22)'; ctx.fillText('CLAP', -1.5, -2);
    for (let i = 0; i < 26; i++) {                                              // tinta gastada
      ctx.fillStyle = 'rgba(214,160,92,.8)';
      ctx.fillRect((ruido(i * 3.1) - .5) * 190, (ruido(i * 7.7) - .5) * 52, 2 + ruido(i) * 5, 1.5 + ruido(i + 5) * 2.5);
    }
    ctx.restore();
    ctx.font = `900 11px ${FUENTE}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#4a2c0a'; ctx.fillText('ALIMENTOS', -72, -30);
    ctx.font = `800 8px ${FUENTE}`; ctx.fillStyle = '#6b4520'; ctx.fillText('ESTE LADO ARRIBA', -72, -16);
    for (let i = 0; i < 16; i++) rectR(ctx, 52 + i * 3.3, -26, 1.4 + (i % 3) * .8, 16, 0, '#3b2410');   // código de barras
    poligono(ctx, [[-96, -14], [-84, -14], [-84, -26], [-90, -34], [-96, -26]], '#3b2410');             // flecha ↑
    poligono(ctx, [[-96, -26], [-90, -38], [-84, -26]], '#3b2410');
    ctx.strokeStyle = borde; ctx.lineWidth = 2; ctx.strokeRect(-110, -150, 220, 150);
    linea(ctx, [[110, 0], [150, -34], [150, -184]], borde, 2);
    // tapas
    const a = suave(abre);
    const eIz = [lerp(110, -96, a), lerp(0, -62, a)], eDe = [lerp(-110, 96, a), lerp(0, -62, a)];
    const solapa = (b0, b1, e, interior) => poligono(ctx, [b0, b1, [b1[0] + e[0], b1[1] + e[1]], [b0[0] + e[0], b0[1] + e[1]]],
      interior ? degradado(ctx, 0, -230, 0, -150, [[0, '#9a6a2e'], [1, '#7a4f1f']]) : degradado(ctx, 0, -190, 0, -150, [[0, '#ecc283'], [1, claro]]));
    solapa(FL, BL, eIz, a > .5); solapa(FR, BR, eDe, a > .5);
    for (const [b0, b1, e] of [[FL, BL, eIz], [FR, BR, eDe]])
      linea(ctx, [b0, b1, [b1[0] + e[0], b1[1] + e[1]], [b0[0] + e[0], b0[1] + e[1]], b0], borde, 2);
    if (a < .06) {                                                              // cinta adhesiva
      poligono(ctx, [[-12, -150], [12, -150], [52, -184], [28, -184]], 'rgba(238,218,168,.88)');
      linea(ctx, [[-4, -150], [36, -184]], 'rgba(255,255,255,.45)', 2);
    }
    ctx.restore();
  }, { contorno: 2, grosor: 3, fuerza: .7, borde: .4 });
}

/** Imagen de un premio de la caja. */
function dibujarPremio(pr, x, y, esc, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(esc, esc);
  luz(0, 0, 150, pr.col || '#ffd23f', .8);
  ctx.rotate(Math.sin(t * 3) * .06);
  if (pr.tipo === 'bolos' && pr.n >= 800) {
    for (let i = 0; i < 7; i++) iconoBolo(Math.cos(i * 2.4) * 34, 22 - i * 9 + Math.sin(i * 2.4) * 6, 26);
  } else if (pr.tipo === 'bolos') {
    rectR(ctx, -48, -64, 96, 126, 12, degradado(ctx, 0, -64, 0, 62, [[0, mezclaColor(pr.col, '#ffffff', .25)], [1, mezclaColor(pr.col, '#000000', .25)]]));
    ctx.strokeStyle = 'rgba(30,10,40,.8)'; ctx.lineWidth = 3; rutaR(ctx, -48, -64, 96, 126, 12); ctx.stroke();
    rectR(ctx, -48, -22, 96, 44, 0, 'rgba(255,255,255,.88)');
    const pal = pr.nom.split(' ');
    pal.forEach((w, i) => texto(w, 0, -8 + i * 15 - (pal.length - 1) * 7, pal.length > 1 ? 13 : 15, '#2a1250'));
    iconoBolo(0, 40, 14);
  } else if (pr.tipo === 'arranque') {
    circulo(ctx, 0, 0, 56, pr.col); circulo(ctx, 0, 0, 48, '#150f2c');
    dibujarIcono(pr.k, 0, 0, 1.6);
  } else if (pr.tipo === 'xp') {
    const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 26 : 58, an = -Math.PI / 2 + i * Math.PI / 5; pts.push([Math.cos(an) * r, Math.sin(an) * r]); }
    poligono(ctx, pts, degradado(ctx, -50, -50, 50, 50, [[0, '#e8d4ff'], [1, '#8a4dff']]));
    texto('XP', 0, 3, 24, '#fff');
  } else if (pr.tipo === 'skin') {
    const p = PERSONAJES.find(q => q.id === pr.pid);
    ctx.drawImage(juego.retratoPrev(p, pr.sk), -58, -58, 116, 116);
    ctx.strokeStyle = '#ff7bd0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

/** Premio flotante de la pista: una caja de cartón CLAP. */
class CajaClapObj extends PowerUp {
  constructor(carril, en) { super('caja', carril, en); }
  actualizar(juego) {
    const j = juego.jugador;
    this.zPrevia = this.z; this.z = this.en - juego.distancia;
    if (this.z <= 1.1 && this.zPrevia >= -1.1 && Math.abs(j.x - this.carril) < .6 && j.y < 150) {
      this.eliminar = true; juego.recogerCaja();
    }
    if (this.z < -3) this.eliminar = true;
  }
  dibujar(t) {
    if (this.z > CONFIG.Z_APARICION) return;
    const p = proyectar(this.carril, 52 + Math.sin(t * 4) * 8, this.z), piso = proyectar(this.carril, 0, this.z);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const alto = 380 * piso.s, w = 26 * piso.s;
    poligono(ctx, [[piso.x - w * 1.4, piso.y], [piso.x + w * 1.4, piso.y], [piso.x + w * .5, piso.y - alto], [piso.x - w * .5, piso.y - alto]],
      degradado(ctx, 0, piso.y, 0, piso.y - alto, [[0, '#ff3a3a88'], [1, '#ff3a3a00']]));
    ctx.restore();
    luz(piso.x, piso.y, 70 * piso.s, '#ff4a3a', .9, 18 * piso.s);
    elipse(ctx, piso.x, piso.y, 34 * piso.s, 7 * piso.s, 'rgba(0,0,0,.35)');
    luz(p.x, p.y, 90 * p.s, '#ffd23f', .5);
    // La caja usa el mismo dibujo que en la bodega, escalada a la perspectiva
    dibujarCajaClap(p.x, p.y + 60 * p.s, p.s * .42, 0, Math.max(0, Math.sin(t * 5)) * .25, t);
  }
}

const BODEGA = {
  recogerCaja() {
    PROG.cajas++; this.cajasRun++; guardarProgreso();
    sonido.efecto('fajo'); sonido.efecto('poder', 'doble'); this.decir(); this.jugador.festejo = .9;
    const j = proyectar(this.jugador.x, this.jugador.y + 70, 0);
    this.explotar(j.x, j.y, '#ff4a3a', 36, 340); this.explotar(j.x, j.y, '#ffd23f', 20, 300, 'chispa');
    this.flotar('¡CAJA CLAP!', W / 2, HORIZONTE + 96, '#ff6a5a');
  },

  /* ---------- Piezas ---------- */
  chipBolos(x, y, w = 140) {
    rectR(ctx, x, y, w, 34, 17, 'rgba(14,6,34,.78)');
    ctx.strokeStyle = 'rgba(255,210,63,.75)'; ctx.lineWidth = 1.6; rutaR(ctx, x, y, w, 34, 17); ctx.stroke();
    iconoBolo(x + 17, y + 17, 12);
    texto(String(PROG.bolos), x + 36, y + 18, 17, '#ffe27a', 'left', ctx, true);
  },
  chipNivel(x, y, w = 190) {
    rectR(ctx, x, y, w, 34, 17, 'rgba(14,6,34,.78)');
    ctx.strokeStyle = 'rgba(178,140,255,.75)'; ctx.lineWidth = 1.6; rutaR(ctx, x, y, w, 34, 17); ctx.stroke();
    circulo(ctx, x + 17, y + 17, 12, '#8a4dff'); texto(String(PROG.nivel), x + 17, y + 18, 13, '#fff');
    texto(tituloNivel(PROG.nivel), x + 36, y + 11, 12, '#e6dcff', 'left');
    const f = PROG.nivel >= NIVEL_JUGADOR_MAX ? 1 : PROG.xp / xpNivel(PROG.nivel);
    rectR(ctx, x + 36, y + 21, w - 50, 6, 3, 'rgba(255,255,255,.18)');
    rectR(ctx, x + 36, y + 21, Math.max(6, (w - 50) * f), 6, 3, '#b48cff');
  },
  cabeceraBodega(titulo, sub) {
    this.chipBolos(12, 12); this.chipNivel(W - 12 - 190 - 58, 12);
    this.titular(titulo, 86, 40, ['#fff6a8', '#ffb531', '#ff3d6e']);
    if (sub) texto(sub, W / 2, 118, 13, '#d9d0f5');
  },
  pips(x, y, n, max, color) {
    for (let i = 0; i < max; i++) {
      circulo(ctx, x + i * 15, y, 5.5, i < n ? color : 'rgba(255,255,255,.18)');
      if (i < n) circulo(ctx, x + i * 15 - 1.5, y - 1.5, 2, 'rgba(255,255,255,.55)');
    }
  },
  /** Botón con precio. Siempre responde: si falta plata, avisa. */
  botonBolos(etq, precio, cx, cy, w, h, fn, tam = 14) {
    const puede = PROG.bolos >= precio;
    this.zona(cx - w / 2, cy - h / 2, w, h, fn);
    const col = puede ? ['#13a971', '#7dffb0'] : ['#4a3484', '#2a1c52'];
    ctx.save(); ctx.translate(cx, cy);
    rectR(ctx, -w / 2 + 1, -h / 2 + 4, w, h, 14, 'rgba(0,0,0,.4)');
    rectR(ctx, -w / 2, -h / 2, w, h, 14, degradado(ctx, -w / 2, 0, w / 2, 0, [[0, col[0]], [1, col[1]]]));
    rectR(ctx, -w / 2 + 4, -h / 2 + 3, w - 8, h * .38, 8, 'rgba(255,255,255,.2)');
    ctx.strokeStyle = puede ? '#fff' : 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.8; rutaR(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
    const n = String(precio).length * (tam + 2) * .6 + 24, x0 = -n / 2, col2 = puede ? '#fff7c2' : '#ffb0b0';
    if (etq) { texto(etq, 0, -9, tam, '#fff'); iconoBolo(x0 + 9, 11, 9); texto(String(precio), x0 + 22, 12, tam + 2, col2, 'left'); }
    else { iconoBolo(x0 + 10, 0, 10); texto(String(precio), x0 + 24, 1, tam + 2, col2, 'left'); }
    ctx.restore();
  },
  etiquetaEstado(t, cx, cy, w, h, color) {
    rectR(ctx, cx - w / 2, cy - h / 2, w, h, 12, 'rgba(255,255,255,.08)');
    ctx.strokeStyle = color; ctx.lineWidth = 1.6; rutaR(ctx, cx - w / 2, cy - h / 2, w, h, 12); ctx.stroke();
    texto(t, cx, cy + 1, 13, color);
  },
  tarjeta(y, h) { this.panelHUD(14, y, W - 28, h, 16); },

  /** Retrato con una skin puesta (guardado en memoria). */
  retratoPrev(p, skin) {
    ARTE.retratos = ARTE.retratos || {};
    const key = p.id + '|' + (skin === undefined ? (p.skinId || '') : (skin ? skin.id : 'orig'));
    return ARTE.retratos[key] || (ARTE.retratos[key] = crearImagen(128, 128, c => {
      const base = BASE_PERSONAJES[PERSONAJES.indexOf(p)];
      const q = skin === undefined ? { ...p } : { ...base, ...(skin ? skin.c : {}) };
      const antes = ctx; ctx = c;
      try { retrato(q, 64, 64, 60, 0, false); } finally { ctx = antes; }
    }));
  },

  /* ---------- Tienda ---------- */
  dibujarTienda() {
    const tab = this.tab || 0, t = this.tiempoAnim;
    this.fondoMenu(true);
    this.cabeceraBodega('LA BODEGA', ANUNCIOS.activo ? null : '¡Aquí hay de todo, mi pana!');
    if (ANUNCIOS.activo) this.botonVideoTienda();
    ['PILOTOS', 'MOTOS', 'PODERES', 'ESTILO', 'CAJAS', 'RADIO'].forEach((n, i) => {
      const x = 8 + i * 77, act = i === tab;
      this.zona(x, 132, 73, 38, () => { this.tab = i; sonido.efecto('boton'); });
      rectR(ctx, x, 132, 73, 38, 14, act ? degradado(ctx, x, 0, x + 73, 0, [[0, '#ff2f7e'], [1, '#ff9a3c']]) : 'rgba(20,10,44,.85)');
      ctx.strokeStyle = act ? '#fff' : 'rgba(255,255,255,.3)'; ctx.lineWidth = act ? 2 : 1.2; rutaR(ctx, x, 132, 73, 38, 14); ctx.stroke();
      texto(n, x + 36.5, 152, 10.5, act ? '#fff' : '#cbbff0', 'center', ctx, true);
      if (i === 3 && PROG.cajas > 0) { circulo(ctx, x + 64, 138, 9, '#ff2b3a'); texto(String(PROG.cajas), x + 64, 139, 11, '#fff'); }
    });
    [this.tiendaPilotos, this.tiendaMotos, this.tiendaPoderes, this.tiendaEstilo, this.tiendaCajas, this.tiendaRadio][tab].call(this, 180);
    this.botonUI('VOLVER', W / 2, H - 52, 280, 50, () => { this.estado = 'inicio'; }, 'rosa', 22);
  },

  tiendaRadio(y0) {
    texto('Compra canciones y cambia la música mientras juegas', W / 2, y0 + 2, 12, '#cfc4f2');
    this.dibujarRadio(y0 + 16, 66);
  },

  tiendaPilotos(y0) {
    PERSONAJES.forEach((p, i) => {
      const y = y0 + i * 75, tiene = this.tieneP(p.id), n = this.nivelP(p.id), uso = p === this.personaje;
      this.tarjeta(y, 69);
      if (uso) { ctx.strokeStyle = '#7dffb0'; ctx.lineWidth = 2; rutaR(ctx, 14, y, W - 28, 69, 16); ctx.stroke(); }
      this.zona(14, y, W - 190, 69, () => { if (tiene) { if (!uso) this.elegir(p); } else this.avisar(`${p.nombre} cuesta ${PRECIO_PILOTO[p.id]} bolos`); });
      this.retratoMini(p, 54, y + 34, 25, uso);
      if (!tiene) { ctx.fillStyle = 'rgba(8,2,22,.55)'; ctx.beginPath(); ctx.arc(54, y + 34, 25, 0, TAU); ctx.fill(); texto('🔒', 54, y + 35, 20); }
      texto(p.nombre, 92, y + 19, 16, tiene ? '#fff' : '#cfc4f2', 'left');
      if (tiene) {
        this.pips(96, y + 40, n, NIVEL_PILOTO_MAX, p.color);
        texto(`+${(n - 1) * 8}% bolos`, 96 + NIVEL_PILOTO_MAX * 15 + 4, y + 41, 11, '#9bf6ff', 'left');
        if (uso) texto('EN USO', 212, y + 19, 11, '#7dffb0', 'left');
        texto(p.apodo, 92, y + 57, 10, '#b9a9e8', 'left');
      } else {
        texto(p.apodo, 92, y + 40, 11, '#b9a9e8', 'left');
        texto('Piloto bloqueado', 92, y + 57, 10, '#ffa9c9', 'left');
      }
      if (!tiene) this.botonBolos('', PRECIO_PILOTO[p.id], W - 88, y + 34, 130, 46, () => this.comprarPiloto(p), 15);
      else if (n < NIVEL_PILOTO_MAX) this.botonBolos(`NIVEL ${n + 1}`, COSTO_PILOTO[n - 1], W - 88, y + 34, 130, 50, () => this.subirPiloto(p), 12);
      else this.etiquetaEstado('NIVEL MÁXIMO', W - 88, y + 34, 130, 36, '#ffd23f');
    });
  },

  tiendaPoderes(y0) {
    Object.keys(POTENCIADORES).forEach((tipo, i) => {
      const y = y0 + i * 90, info = POTENCIADORES[tipo], n = PROG.poderes[tipo];
      this.tarjeta(y, 84);
      luz(54, y + 42 + Math.sin(this.tiempoAnim * 3 + i) * 2, 40, info.color, .6);
      circulo(ctx, 54, y + 42, 27, info.color); circulo(ctx, 54, y + 42, 22, '#150f2c'); dibujarIcono(tipo, 54, y + 42, .85);
      texto(info.nombre, 94, y + 20, 15, info.color, 'left');
      texto(INFO_PODER[tipo].desc(n), 94, y + 41, 12, '#fff', 'left');
      this.pips(98, y + 62, n, NIVEL_PODER_MAX, info.color);
      texto('NIVEL ' + n, 98 + NIVEL_PODER_MAX * 15 + 4, y + 63, 11, '#cfc4f2', 'left');
      if (n < NIVEL_PODER_MAX) this.botonBolos(`NIVEL ${n + 1}`, COSTO_PODER[n - 1], W - 88, y + 42, 130, 56, () => this.subirPoder(tipo), 13);
      else this.etiquetaEstado('NIVEL MÁXIMO', W - 88, y + 42, 130, 36, '#ffd23f');
    });
    const ys = y0 + 4 * 90 + 4;
    texto('ARRANQUES · se gastan solos al empezar', W / 2, ys + 6, 12, '#ffa9c9');
    Object.keys(ARRANQUES).forEach((k, i) => {
      const a = ARRANQUES[k], y = ys + 20 + i * 70;
      this.tarjeta(y, 64);
      circulo(ctx, 46, y + 32, 23, a.color); circulo(ctx, 46, y + 32, 19, '#150f2c'); dibujarIcono(a.icono, 46, y + 32, .7);
      texto(a.nombre, 82, y + 18, 14, a.color, 'left'); texto(a.desc, 82, y + 37, 11, '#fff', 'left');
      texto('Tienes: ' + PROG.arranques[k], 82, y + 53, 11, '#9bf6ff', 'left');
      this.botonBolos('', a.precio, W - 88, y + 32, 130, 44, () => this.comprarArranque(k), 15);
    });
  },

  tiendaEstilo(y0) {
    if (this.estiloIdx == null) this.estiloIdx = Math.max(0, PERSONAJES.indexOf(this.personaje));
    const p = PERSONAJES[this.estiloIdx], tiene = this.tieneP(p.id), lista = SKINS[p.id];
    const mover = d => { this.estiloIdx = modulo(this.estiloIdx + d, PERSONAJES.length); sonido.efecto('boton'); };
    this.flechaMenu(-1, y0 + 62, () => mover(-1)); this.flechaMenu(1, y0 + 62, () => mover(1));
    luz(W / 2, y0 + 62, 120, p.color, .45);
    ctx.drawImage(this.retratoPrev(p, undefined), W / 2 - 52, y0 + 10, 104, 104);
    ctx.strokeStyle = p.color; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(W / 2, y0 + 62, 52, 0, TAU); ctx.stroke();
    texto(p.nombre, W / 2, y0 + 136, 22, p.color === '#b9c4d8' ? '#e6ecff' : p.color, 'center', ctx, true);
    texto(tiene ? 'Elige el estilo con el que sales a la calle' : 'Compra a este piloto para usar sus skins', W / 2, y0 + 160, 12, '#d9d0f5');

    const opciones = [{ id: '', nombre: 'ORIGINAL', rareza: 0, precio: 0, c: null }, ...lista];
    opciones.forEach((s, i) => {
      const x = 14 + i * 147, y = y0 + 182, w = 140, h = 270;
      const propia = s.id === '' || this.tieneSkin(p.id, s.id), puesta = (PROG.skinSel[p.id] || '') === s.id;
      this.panelHUD(x, y, w, h, 16);
      if (puesta) { ctx.strokeStyle = '#7dffb0'; ctx.lineWidth = 2.5; rutaR(ctx, x, y, w, h, 16); ctx.stroke(); }
      luz(x + w / 2, y + 66, 70, s.c ? s.c.pintura : p.color, .4);
      ctx.drawImage(this.retratoPrev(p, s.id ? s : null), x + w / 2 - 46, y + 20, 92, 92);
      ctx.strokeStyle = s.rareza === 2 ? '#ff7bd0' : (s.rareza === 1 ? '#ffd23f' : 'rgba(255,255,255,.5)'); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x + w / 2, y + 66, 46, 0, TAU); ctx.stroke();
      texto(s.nombre, x + w / 2, y + 134, s.nombre.length > 12 ? 11 : 13, '#fff');
      texto(['', '★', '★★'][s.rareza] || 'CLÁSICA', x + w / 2, y + 154, 13, s.rareza === 2 ? '#ff7bd0' : '#ffd23f');
      if (s.c) {                                                          // muestras de color
        [s.c.camisa || p.camisa, s.c.pantalonColor || p.pantalonColor, s.c.pintura || p.pintura].forEach((c, k) => circulo(ctx, x + w / 2 + (k - 1) * 22, y + 182, 8, c));
      } else [p.camisa, p.pantalonColor, p.pintura].forEach((c, k) => circulo(ctx, x + w / 2 + (k - 1) * 22, y + 182, 8, c));
      const by = y + 232;
      if (!tiene) { this.zona(x, y, w, h, () => this.avisar(`Primero compra a ${p.nombre}`)); this.etiquetaEstado('BLOQUEADO', x + w / 2, by, 116, 36, '#9a8fc0'); }
      else if (puesta) this.etiquetaEstado('EQUIPADA', x + w / 2, by, 116, 36, '#7dffb0');
      else if (propia) this.botonUI('EQUIPAR', x + w / 2, by, 116, 40, () => this.equiparSkin(p.id, s.id), 'azul', 14);
      else this.botonBolos('', s.precio, x + w / 2, by, 120, 40, () => this.comprarSkin(p.id, s), 15);
    });
  },

  tiendaCajas(y0) {
    const t = this.tiempoAnim;
    luz(W / 2, y0 + 200, 240, '#ff4a3a', .25 + .1 * Math.sin(t * 3), 200);
    dibujarCajaClap(W / 2, y0 + 250, 1.12, 0, 0, t);
    texto('CAJA CLAP', W / 2, y0 + 296, 30, '#ff6a5a', 'center', ctx, true);
    texto('¡Aquí viene de todo, mi pana! Harina, arroz, caraotas,', W / 2, y0 + 332, 13, '#fff');
    texto('skins, arranques y hasta el PREMIO GORDO', W / 2, y0 + 352, 13, '#fff');
    texto(PROG.cajas > 0 ? `Tienes ${PROG.cajas} caja${PROG.cajas > 1 ? 's' : ''} gratis` : 'Se ganan subiendo de nivel, con misiones y en la pista', W / 2, y0 + 384, 14, '#ffd23f');
    const abrir = () => { this.entrarCaja(); };
    if (PROG.cajas > 0) this.botonUI('¡ABRIR GRATIS!', W / 2, y0 + 440, 300, 58, abrir, 'rojo', 24);
    else this.botonBolos('ABRIR CAJA', PRECIO_CAJA, W / 2, y0 + 440, 300, 64, abrir, 20);
  },

  /* ---------- Caja CLAP: animación de apertura ---------- */
  entrarCaja() {
    if (PROG.cajas <= 0 && PROG.bolos < PRECIO_CAJA) { this.avisar(`Te faltan ${PRECIO_CAJA - PROG.bolos} bolos, mi pana`); sonido.efecto('derrape'); return; }
    this.caja = { fase: 'espera', t: 0, premio: null, tics: 0 };
    this.estado = 'caja'; this.abrirCaja();
    this.particulas.length = 0;
  },
  avanzarCaja(dt) {
    const c = this.caja; if (!c) return;
    c.t += dt;
    if (c.fase === 'tiembla') {
      if (c.t > c.tics * .17) { sonido.efecto('tic', c.tics); c.tics++; }
      if (Math.random() < .5) this.particulas.push(Object.assign(new Particula(W / 2 + azar(-100, 100), H * .55, '#cf9a55', 90, 'trozo'), { vx: azar(-80, 80), vy: azar(-200, -60) }));
      if (c.t > 1.5) {
        c.fase = 'abre'; c.t = 0; sonido.efecto('cajaAbre');
        this.aplicarPremio(c.premio);
        for (let i = 0; i < 60; i++) {
          const q = new Particula(W / 2 + azar(-30, 30), H * .5, elegir(['#ff2f7e', '#ffd23f', '#2ee6a6', '#4cc9f0', '#ff3a3a']), 100, 'chispa');
          q.vx = azar(-320, 320); q.vy = azar(-520, -120); this.particulas.push(q);
        }
        this.explotar(W / 2, H * .5, '#ffd23f', 1, 380, 'anillo');
        if (c.premio.tipo === 'skin' || c.premio.n >= 800) sonido.efecto('record');
      }
    } else if (c.fase === 'abre' && c.t > 1.1) { c.fase = 'premio'; c.t = 0; }
    else if (c.fase === 'premio') c.t += 0;
  },
  dibujarCaja() {
    const c = this.caja, t = this.tiempoAnim; if (!c) { this.estado = 'tienda'; return; }
    this.fondoMenu(true);
    luz(W / 2, H * .5, 330, c.fase === 'premio' ? (c.premio.col || '#ffd23f') : '#ff4a3a', .3 + .1 * Math.sin(t * 4), 330);
    this.chipBolos(12, 12); this.chipNivel(W - 12 - 190 - 58, 12);
    const cy = H * .62;
    let abre = 0, sac = 0;
    if (c.fase === 'tiembla') sac = .4 + c.t * 1.5;
    if (c.fase === 'abre') abre = suave(c.t / .5);
    if (c.fase === 'premio') abre = 1;
    this.titular(c.fase === 'premio' ? '¡TE SALIÓ!' : '¡CAJA CLAP!', 86, 44, ['#ffffff', '#ff8a7a', '#d4121b']);
    // la caja y, si ya abrió, el premio que sube desde adentro
    if (c.fase === 'abre' || c.fase === 'premio') {
      const k = c.fase === 'premio' ? 1 : suave(c.t / 1.0);
      const yp = lerp(cy - 120, H * .36, k), esc = lerp(.3, 1.05, k) * (c.fase === 'premio' ? 1 + Math.sin(c.t * 4) * .025 : 1);
      if (c.fase === 'premio') ctx.globalAlpha = .28;
      dibujarCajaClap(W / 2, cy, 1.15, abre, 0, t);
      ctx.globalAlpha = 1;
      dibujarPremio(c.premio, W / 2, yp, esc, t);
    } else dibujarCajaClap(W / 2, cy, 1.15, 0, sac, t);
    if (c.fase === 'premio') {
      const pr = c.premio;
      const txt = pr.tipo === 'bolos' ? `+${pr.n} BOLOS` : pr.tipo === 'xp' ? `+${pr.n} XP` : pr.tipo === 'arranque' ? '+2 ARRANQUES' : '¡SKIN NUEVA!';
      texto(pr.nom, W / 2, H * .36 + 96, 20, pr.col, 'center', ctx, true);
      texto(txt, W / 2, H * .36 + 128, 34, '#fff', 'center', ctx, true);
      const otra = PROG.cajas > 0 ? '¡OTRA GRATIS!' : null;
      if (otra) this.botonUI(otra, W / 2, H - 126, 290, 54, () => this.entrarCaja(), 'rojo', 20);
      else this.botonBolos('OTRA CAJA', PRECIO_CAJA, W / 2, H - 126, 290, 58, () => this.entrarCaja(), 17);
      this.botonUI('LISTO', W / 2, H - 56, 290, 52, () => { this.estado = 'tienda'; this.caja = null; }, 'rosa', 22);
    } else if (c.fase === 'tiembla') texto('¡Ábrela, ábrela...!', W / 2, H - 90, 20, '#ffd23f', 'center', ctx, true);
  },

  /* ---------- Misiones, nivel y premio diario ---------- */
  dibujarMisiones() {
    const t = this.tiempoAnim;
    this.fondoMenu(true);
    this.cabeceraBodega('LAS VUELTAS', 'Cumple las 3 y sube tu multiplicador');
    // nivel del jugador y multiplicador
    this.panelHUD(14, 134, W - 28, 84, 18);
    circulo(ctx, 56, 176, 28, '#8a4dff'); circulo(ctx, 56, 176, 23, '#2a1560'); texto(String(PROG.nivel), 56, 177, 24, '#fff', 'center', ctx, true);
    texto(tituloNivel(PROG.nivel), 96, 155, 18, '#fff', 'left', ctx, true);
    const f = PROG.nivel >= NIVEL_JUGADOR_MAX ? 1 : PROG.xp / xpNivel(PROG.nivel);
    rectR(ctx, 96, 170, 200, 12, 6, 'rgba(255,255,255,.18)'); rectR(ctx, 96, 170, Math.max(10, 200 * f), 12, 6, '#b48cff');
    texto(`${PROG.xp} / ${xpNivel(PROG.nivel)} XP`, 96, 196, 11, '#cfc4f2', 'left');
    rectR(ctx, 318, 148, 134, 58, 14, 'rgba(255,210,63,.12)');
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2; rutaR(ctx, 318, 148, 134, 58, 14); ctx.stroke();
    texto('MULTIPLICADOR', 385, 163, 11, '#ffe27a'); texto('×' + PROG.mult, 385, 187, 28 + Math.sin(t * 4) * 1.5, '#fff', 'center', ctx, true);
    // misiones
    PROG.misiones.forEach((m, i) => {
      const y = 232 + i * 92, def = MISION_TIPOS.find(d => d.t === m.t), f = limitar(m.p / m.meta, 0, 1);
      this.panelHUD(14, y, W - 28, 84, 16);
      circulo(ctx, 48, y + 42, 22, m.hecha ? '#13a971' : '#4a3484'); texto(m.hecha ? '✔' : String(i + 1), 48, y + 43, 22, '#fff');
      texto(def.txt(m.meta), 82, y + 22, 14, '#fff', 'left');
      rectR(ctx, 82, y + 38, 250, 12, 6, 'rgba(255,255,255,.16)');
      rectR(ctx, 82, y + 38, Math.max(8, 250 * f), 12, 6, degradado(ctx, 82, 0, 332, 0, [[0, '#2ee6a6'], [1, '#ffd23f']]));
      texto(`${Math.floor(m.p)} / ${m.meta}`, 82, y + 64, 12, '#cfc4f2', 'left');
      iconoBolo(384, y + 30, 11); texto('+' + m.rec, 400, y + 31, 16, '#ffe27a', 'left', ctx, true);
      texto('+100 XP', 384, y + 58, 11, '#b48cff', 'left');
    });
    // premio diario
    const yd = 232 + 3 * 92 + 8, listo = this.diarioListo(), dia = this.diarioRacha();
    texto('PREMIO DIARIO · ¡vuelve cada día!', W / 2, yd + 6, 13, '#ffa9c9');
    PREMIOS_DIARIOS.forEach((pr, i) => {
      const x = 14 + 31 + i * 62, y = yd + 44, hoy = i === dia && listo, pasado = i < (listo ? dia : PROG.diario.racha);
      rectR(ctx, x - 28, y - 30, 56, 66, 12, hoy ? 'rgba(255,210,63,.2)' : 'rgba(255,255,255,.06)');
      ctx.strokeStyle = hoy ? '#ffd23f' : 'rgba(255,255,255,.2)'; ctx.lineWidth = hoy ? 2.5 : 1; rutaR(ctx, x - 28, y - 30, 56, 66, 12); ctx.stroke();
      texto('DÍA ' + (i + 1), x, y - 19, 10, hoy ? '#ffe27a' : '#b9a9e8');
      if (pr.b) { iconoBolo(x, y + 2, 11); texto(String(pr.b), x, y + 25, 12, '#fff'); }
      else { rectR(ctx, x - 11, y - 8, 22, 17, 2, '#cf9a55'); texto('C', x, y + 1, 11, '#d1121b'); texto('CAJA', x, y + 25, 10, '#fff'); }
      if (pasado) { ctx.fillStyle = 'rgba(8,2,22,.5)'; rutaR(ctx, x - 28, y - 30, 56, 66, 12); ctx.fill(); texto('✔', x, y + 4, 22, '#7dffb0'); }
    });
    if (listo) this.botonUI('¡COBRAR PREMIO DE HOY!', W / 2, yd + 116, 330, 50, () => this.cobrarDiario(), 'verde', 16);
    else texto('Ya cobraste hoy. ¡Mañana hay más!', W / 2, yd + 116, 14, '#9bf6ff');
    this.botonUI('VOLVER', W / 2, H - 52, 280, 50, () => { this.estado = 'inicio'; }, 'rosa', 22);
  },

  /** Resumen de recompensas en la pantalla final. */
  recompensasFin(c) {
    const r = this.resumen; if (!r) return;
    const k = suave((this.tFin - .5) / 1.2);
    if (this.posRanking) texto(`Puesto #${this.posRanking} en el ranking`, W / 2, c + 108, 14, '#ffd23f');
    iconoBolo(W / 2 - 92, c + 138, 16);
    texto(`+${Math.floor(r.bolos * k)} BOLOS`, W / 2 - 66, c + 138, 28, '#ffe27a', 'left', ctx, true);
    const f = limitar((r.subidas.length ? 1 : PROG.xp / xpNivel(PROG.nivel)), 0, 1) * k;
    texto('NV ' + PROG.nivel, 64, c + 168, 12, '#e6dcff', 'left');
    rectR(ctx, 112, c + 162, 256, 12, 6, 'rgba(255,255,255,.18)'); rectR(ctx, 112, c + 162, Math.max(8, 256 * f), 12, 6, '#b48cff');
    texto(`+${r.xp} XP`, 416, c + 168, 12, '#c9a8ff', 'right');
    const lineas = [];
    r.subidas.forEach(s => lineas.push([`⬆ ¡NIVEL ${s.n}: ${s.titulo}! +${s.b} bolos${s.caja ? ' + CAJA' : ''}`, '#c9a8ff']));
    r.misiones.forEach(m => lineas.push([`✔ ${m.txt} · +${m.rec}`, '#7dffb0']));
    if (r.subeMult) lineas.push([`¡MULTIPLICADOR ×${r.mult2} y una CAJA CLAP!`, '#ffd23f']);
    if (this.cajasRun) lineas.push([`📦 ${this.cajasRun} CAJA CLAP recogida${this.cajasRun > 1 ? 's' : ''} en la pista`, '#ff8a7a']);
    lineas.slice(0, 4).forEach(([tx, col], i) => texto(tx, W / 2, c + 192 + i * 17, 12, col));
  },

  dibujarAviso() {
    const a = this.aviso; if (!a || !(this.enMenu || this.estado === 'pausa' || this.estado === 'nombre')) return;
    const resta = a.hasta - performance.now(); if (resta <= 0) { this.aviso = null; return; }
    ctx.globalAlpha = limitar(resta / 300, 0, 1);
    ctx.font = `900 15px ${FUENTE}`;
    const w = ctx.measureText(a.t).width + 36, y = (this.estado === 'pausa' ? 640 : H - 118) - (1 - limitar((2300 - resta) / 200, 0, 1)) * 14;
    rectR(ctx, W / 2 - w / 2, y - 18, w, 36, 18, 'rgba(14,6,34,.92)');
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 1.8; rutaR(ctx, W / 2 - w / 2, y - 18, w, 36, 18); ctx.stroke();
    texto(a.t, W / 2, y + 1, 15, '#fff'); ctx.globalAlpha = 1;
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(BODEGA));
