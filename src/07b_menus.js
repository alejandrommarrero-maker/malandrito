/* =====================================================================
   13. MENÚS: principal, personajes, ranking, ayuda, pausa y fin
   (se agregan como métodos de la clase Juego)
   ===================================================================== */
const MENUS = {
  get enMenu() { return ['inicio', 'personajes', 'ranking', 'ayuda', 'tienda', 'misiones', 'caja'].includes(this.estado); },

  /* ---------- Ranking, nombre y personaje (se guardan en el navegador) ---------- */
  cargarRanking() {
    try {
      const lista = JSON.parse(localStorage.getItem('malandrito_ranking') || '[]');
      return Array.isArray(lista) ? lista.filter(e => e && typeof e.puntos === 'number').slice(0, 10) : [];
    } catch (e) { return []; }
  },
  guardarLista() { try { localStorage.setItem('malandrito_ranking', JSON.stringify(this.ranking)); } catch (e) {} },

  /** Anota la partida. Devuelve la posición (1-10) o 0 si no entró. */
  guardarRanking() {
    const total = Math.floor(this.puntos);
    this.ultimaEntrada = null;
    if (total <= 0) return 0;
    const e = { nombre: this.nombre, puntos: total, dist: Math.floor(this.distancia), monedas: this.contadorMonedas, nivel: this.nivel, pj: this.personaje.id };
    const lista = [...this.ranking, e].sort((a, b) => b.puntos - a.puntos).slice(0, 10);
    if (!lista.includes(e)) return 0;
    this.ranking = lista; this.ultimaEntrada = e; this.guardarLista();
    return lista.indexOf(e) + 1;
  },

  cambiarNombre() { this.abrirNombre(); },

  elegir(p) {
    this.vista = p; this.pop = 1;
    if (this.tieneP(p.id)) {
      this.personaje = p;
      try { localStorage.setItem('malandrito_personaje', p.id); } catch (e) {}
    }
    sonido.efecto('firma', p.id);
    this.particulas.length = 0;
    this.explotar(W * .31, H * .5, p.color, 1, 160, 'anillo');
  },
  cambiarPersonaje(d) {
    let i = PERSONAJES.indexOf(this.vista || this.personaje);
    for (let k = 0; k < PERSONAJES.length; k++) {
      i = modulo(i + d, PERSONAJES.length);
      if (this.estado === 'personajes' || this.tieneP(PERSONAJES[i].id)) break;     // en el menú principal solo los tuyos
    }
    this.elegir(PERSONAJES[i]);
  },

  volverAlMenu() { this.reiniciar(); this.estado = 'inicio'; this.particulas.length = 0; },

  accionMenu(a) {
    const e = this.estado;
    if (e === 'inicio') {
      if (a === 'ok') this.jugarOPedirNombre();
      else if (a === 'izq') this.cambiarPersonaje(-1);
      else if (a === 'der') this.cambiarPersonaje(1);
    } else if (e === 'personajes') {
      if (a === 'izq') this.cambiarPersonaje(-1);
      else if (a === 'der') this.cambiarPersonaje(1);
      else if (a === 'ok' || a === 'atras') this.estado = 'inicio';
    } else if (e === 'tienda') {
      if (a === 'izq') this.tab = modulo((this.tab || 0) - 1, 6);
      else if (a === 'der') this.tab = modulo((this.tab || 0) + 1, 6);
      else if (a === 'atras' || a === 'ok') this.estado = 'inicio';
    } else if (e === 'caja') {
      if ((a === 'atras' || a === 'ok') && this.caja && (this.caja.fase === 'premio' || this.caja.fase === 'espera')) { this.estado = 'tienda'; this.caja = null; }
    } else if (a === 'ok' || a === 'atras') this.estado = 'inicio';   // ranking, ayuda y misiones
  },

  /* ---------- Piezas de interfaz ---------- */
  zona(x, y, w, h, fn) { this.zonas.push({ x, y, w, h, fn }); },

  botonUI(t, cx, cy, w, h, fn, estilo = 'rosa', tam = 22) {
    this.zona(cx - w / 2, cy - h / 2, w, h, fn);
    const col = { rosa: ['#ff2f7e', '#ff9a3c'], azul: ['#2f86ff', '#22e4ff'], oscuro: ['#4a3484', '#2a1c52'], verde: ['#13a971', '#7dffb0'], rojo: ['#d4123a', '#ff6a5a'] }[estilo];
    const pulso = estilo === 'rosa' ? 1 + Math.sin(performance.now() / 230) * .03 : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(pulso, pulso);
    if (estilo === 'rosa') luz(0, 0, w * .68, '#ff2f7e', .45, h * 1.2);
    rectR(ctx, -w / 2 + 2, -h / 2 + 5, w, h, h / 2, 'rgba(0,0,0,.4)');
    rectR(ctx, -w / 2, -h / 2, w, h, h / 2, degradado(ctx, -w / 2, 0, w / 2, 0, [[0, col[0]], [1, col[1]]]));
    rectR(ctx, -w / 2 + 5, -h / 2 + 3, w - 10, h * .4, h * .2, 'rgba(255,255,255,.22)');
    ctx.strokeStyle = estilo === 'oscuro' ? 'rgba(255,255,255,.45)' : '#fff'; ctx.lineWidth = 2.2; rutaR(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.stroke();
    texto(t, 0, 1, tam, '#fff', 'center', ctx, true);
    ctx.restore();
  },

  flechaMenu(lado, y, fn) {
    const x = lado < 0 ? 28 : W - 28;
    this.zona(lado < 0 ? 0 : W - 62, y - 56, 62, 112, fn);
    const empuje = Math.sin(performance.now() / 260) * 3 * lado;
    rectR(ctx, x - 20, y - 34, 40, 68, 16, 'rgba(14,6,34,.7)');
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.5; rutaR(ctx, x - 20, y - 34, 40, 68, 16); ctx.stroke();
    linea(ctx, [[x + 6 * lado * -1 + empuje, y - 15], [x + 6 * lado + empuje, y], [x + 6 * lado * -1 + empuje, y + 15]], '#fff', 5);
  },

  dibujarGlobo(txt, x, y) {
    ctx.font = `900 16px ${FUENTE}`;
    const w = ctx.measureText(txt).width + 28, h = 34, bx = limitar(x, w / 2 + 8, W - w / 2 - 8);
    ctx.save();
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1250'; ctx.lineWidth = 3;
    rutaR(ctx, bx - w / 2, y - h, w, h, 15); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
    poligono(ctx, [[x - 9, y - 2], [x + 5, y - 2], [x - 3, y + 12]], '#fff');
    linea(ctx, [[x - 9, y], [x - 3, y + 12], [x + 5, y]], '#2a1250', 3);
    poligono(ctx, [[x - 8, y - 3], [x + 4, y - 3], [x - 3, y + 8]], '#fff');
    ctx.font = `900 16px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#2a1250'; ctx.fillText(txt, bx, y - h / 2 + 1);
    ctx.restore();
  },

  /** Retrato redondo guardado en memoria (se dibuja una sola vez). */
  retratoImg(p) {
    ARTE.retratos = ARTE.retratos || {};
    const key = p.id + '|' + (p.skinId || '');
    return ARTE.retratos[key] || (ARTE.retratos[key] = crearImagen(128, 128, c => {
      const antes = ctx; ctx = c;
      try { retrato(p, 64, 64, 60, 0, false); } finally { ctx = antes; }
    }));
  },
  retratoMini(p, x, y, r, activo) {
    if (activo) luz(x, y, r * 1.9, p.color, .55);
    ctx.drawImage(this.retratoImg(p), x - r, y - r, r * 2, r * 2);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
    ctx.strokeStyle = activo ? '#fff' : p.color; ctx.lineWidth = activo ? 4 : 2; ctx.stroke();
  },

  /** El personaje de pie junto a su moto, sobre una plataforma luminosa. */
  escenaPersonaje(p, cx, cm, py, esc, t, habla) {
    const pop = this.pop || 0, e = esc * (1 + pop * .12);
    for (const x of [cx, cm]) {
      luz(x, py, 135 * esc, p.color, .5, 26 * esc);
      elipse(ctx, x, py + 3, 92 * esc, 15 * esc, 'rgba(8,0,20,.6)');
      ctx.strokeStyle = p.color; ctx.lineWidth = 2; ctx.setLineDash([9, 8]); ctx.lineDashOffset = -t * 28 * (x === cx ? 1 : -1);
      ctx.beginPath(); ctx.ellipse(x, py + 3, 92 * esc, 15 * esc, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    }
    const em = esc * 1.05 * (1 + pop * .06);
    conVolumen(cm - 230 * em, py - 260 * em, 460 * em, 320 * em, () => {
      ctx.save(); ctx.translate(cm, py + Math.sin(t * 38) * .5); ctx.scale(em, em);
      motoLateral(p, t, { luces: true });
      ctx.restore();
    }, { luz: 1, contorno: 2, grosor: 3 });
    conVolumen(cx - 190 * e, py - 340 * e, 380 * e, 400 * e, () => {
      ctx.save(); ctx.translate(cx, py); ctx.scale(e, e);
      figuraFrontal(p, t, { habla });
      ctx.restore();
    }, { contorno: 2, grosor: 3, borde: .7 });
  },

  /** Partículas decorativas propias del personaje (flotan alrededor). */
  ambienteMenu(dt) {
    if (this.particulas.length > 90) return;
    this.acumMenu = (this.acumMenu || 0) + dt;
    if (this.acumMenu < .1) return;
    this.acumMenu = 0;
    const p = this.personaje, py = this.estado === 'personajes' ? Math.max(H * .47, 400) : Math.round(H * .58);
    const x = W * (Math.random() < .5 ? .31 : .72);
    const lista = {
      malandrito: [['billete', ['#4fd987', '#2fb96a']], ['estrella', '#b48cff']], erick: [['estrella', ['#5ab0ff', '#ffffff', '#ff4660']]],
      gocha: [['mani', '#e2a75a'], ['especia', ['#ff5a2f', '#ffc21f', '#6fbf3a']], ['hoja', '#6fbf3a']],
      barbero: [['pelo', ['#0d0b10', '#4a362a', '#2c2430']]], rosa: [['flor', ['#fff4d6', '#ff7ba5', '#ffd23f']], ['corazon', '#ff4d7d']],
      dj: [['nota', ['#22e4ff', '#ff2fd0', '#ffd23f']]], firulais: [['hueso', '#fff6e2'], ['huella', '#ffd08a']],
    }[p.id];
    const [tipo, color] = elegir(lista);
    const q = new Particula(x + azar(-50, 50), py - azar(40, 190), Array.isArray(color) ? elegir(color) : color, 60, tipo);
    q.vx = azar(-50, 50); q.vy = azar(-170, -40); q.suelo = py + azar(0, 18);
    this.particulas.push(q);
  },

  fondoMenu(oscuro) {
    ctx.fillStyle = oscuro
      ? degradado(ctx, 0, 0, 0, H, [[0, 'rgba(8,2,22,.78)'], [1, 'rgba(8,2,22,.9)']])
      : degradado(ctx, 0, 0, 0, H, [[0, 'rgba(8,2,22,.45)'], [.45, 'rgba(8,2,22,.12)'], [1, 'rgba(8,2,22,.85)']]);
    ctx.fillRect(0, 0, W, H);
  },

  /* ---------- Pantallas ---------- */
  dibujarMenu() {
    this.pop = Math.max(0, (this.pop || 0) - 1 / 40);
    ({ inicio: this.dibujarInicio, personajes: this.dibujarPersonajes, ranking: this.dibujarRanking, ayuda: this.dibujarAyuda, tienda: this.dibujarTienda, misiones: this.dibujarMisiones, caja: this.dibujarCaja })[this.estado].call(this);
    if (this.estado !== 'caja') for (const q of this.particulas) q.dibujar();
  },

  dibujarInicio() {
    const t = this.tiempoAnim, p = this.personaje, py = Math.round(H * .58);
    this.fondoMenu(false);
    luz(W / 2, 100, 260, '#ff2f7e', .28 + .08 * Math.sin(t * 3), 110);
    const entra = suave(t / .8);
    ctx.save(); ctx.translate((1 - entra) * -W, 0);
    this.titular('MALANDRITO', 86, 62, ['#fff6a8', '#ffb531', '#ff3d6e']);
    ctx.restore(); ctx.save(); ctx.translate((1 - entra) * W, 0);
    this.titular('FUGA EN MOTO', 138, 34, ['#aefcff', '#37c8ff', '#8a4dff']);
    ctx.restore();

    const habla = (t % 3.4) < 2.6;
    this.escenaPersonaje(p, W * .31, W * .73, py, .95, t, habla);
    if (habla) this.dibujarGlobo(p.frases[Math.floor(t / 3.4) % p.frases.length], W * .31 + 8, py - 262 * .95 - 8);
    this.flechaMenu(-1, py - 100, () => this.cambiarPersonaje(-1));
    this.flechaMenu(1, py - 100, () => this.cambiarPersonaje(1));

    texto(p.nombre, W / 2, py + 44, 32, p.color === '#b9c4d8' ? '#e6ecff' : p.color, 'center', ctx, true);
    texto(p.apodo, W / 2, py + 70, 14, '#d9d0f5');
    this.chipBolos(12, 12, 140); this.chipNivel(W - 12 - 190 - 58, 12);
    this.botonUI('¡JUGAR!', W / 2, py + 112, 320, 60, () => this.jugarOPedirNombre(), 'rosa', 28);
    this.botonUI('PILOTOS', W / 2 - 102, py + 172, 192, 46, () => { this.vista = this.personaje; this.estado = 'personajes'; sonido.efecto('firma', p.id); }, 'azul', 16);
    this.botonUI('LA BODEGA', W / 2 + 102, py + 172, 192, 46, () => { this.estado = 'tienda'; }, 'verde', 16);
    this.botonUI('LAS VUELTAS', W / 2 - 102, py + 224, 192, 46, () => { this.estado = 'misiones'; }, 'azul', 15);
    this.botonUI('RANKING', W / 2 + 102, py + 224, 192, 46, () => { this.estado = 'ranking'; }, 'azul', 16);
    this.botonUI('CÓMO JUGAR', W / 2, py + 272, 192, 36, () => { this.estado = 'ayuda'; }, 'oscuro', 14);
    this.zona(W / 2 - 150, py + 294, 300, 24, () => this.abrirNombre());
    texto(`✎ ${this.nombre}  ·  Récord: ${this.record}  ·  Rivales ${PROG.rivales}/50`, W / 2, py + 306, 13, '#ffd23f');
    if (this.diarioListo()) {                                       // premio diario esperando
      circulo(ctx, W / 2 - 14, py + 204, 11, '#ff2b3a'); texto('!', W / 2 - 14, py + 205, 14, '#fff');
    }
  },

  dibujarPersonajes() {
    const t = this.tiempoAnim, p = this.vista || this.personaje, py = Math.round(Math.max(H * .47, 400));
    const tiene = this.tieneP(p.id), nv = this.nivelP(p.id);
    this.fondoMenu(true);
    luz(W / 2, py - 90, 300, p.color, .22, 240);
    this.titular('ELIGE TU PILOTO', 80, 38, ['#ffffff', '#ffd0ef', '#ff7bd0']);
    this.escenaPersonaje(p, W * .31, W * .72, py, 1.08, t, (t % 3.4) < 2.6);
    this.flechaMenu(-1, py - 110, () => this.cambiarPersonaje(-1));
    this.flechaMenu(1, py - 110, () => this.cambiarPersonaje(1));

    texto((tiene ? '' : '🔒 ') + p.nombre, W / 2, py + 44, 34, p.color === '#b9c4d8' ? '#e6ecff' : p.color, 'center', ctx, true);
    this.panelHUD(30, py + 66, 420, 112, 18);
    texto(p.apodo, W / 2, py + 84, 14, '#fff');
    texto('MOTO', 50, py + 108, 11, '#ffa9c9', 'left');
    texto(p.moto, 96, py + 108, 14, '#ffffff', 'left');
    texto('PODER', 50, py + 132, 11, '#9bf6ff', 'left');
    texto(p.especial, 96, py + 132, 14, '#ffffff', 'left');
    texto('DICE', 50, py + 156, 11, '#ffd23f', 'left');
    texto(p.frases.join('  ·  '), 96, py + 156, 13, '#ffd23f', 'left');

    PERSONAJES.forEach((q, i) => {
      const x = W / 2 + (i - (PERSONAJES.length - 1) / 2) * 62, y = py + 240, activo = q === p;
      this.zona(x - 30, y - 30, 60, 60, () => { if (q !== p) this.elegir(q); });
      this.retratoMini(q, x, y - (activo ? 4 : 0), activo ? 28 : 24, activo);
      if (!this.tieneP(q.id)) { ctx.fillStyle = 'rgba(8,2,22,.6)'; ctx.beginPath(); ctx.arc(x, y - (activo ? 4 : 0), activo ? 28 : 24, 0, TAU); ctx.fill(); texto('🔒', x, y - (activo ? 3 : 0), 14); }
    });
    this.chipBolos(12, 12, 140); this.chipNivel(W - 12 - 190 - 58, 12);
    if (!tiene) this.botonBolos(`COMPRAR ${p.nombre}`, PRECIO_PILOTO[p.id], W / 2, H - 132, 330, 58, () => this.comprarPiloto(p), 15);
    else if (nv < NIVEL_PILOTO_MAX) {
      this.pips(W / 2 - 30, H - 166, nv, NIVEL_PILOTO_MAX, p.color); texto('NIVEL ' + nv, W / 2 + 56, H - 165, 12, '#fff', 'left');
      this.botonBolos(`SUBIR A NIVEL ${nv + 1}`, COSTO_PILOTO[nv - 1], W / 2, H - 132, 330, 58, () => this.subirPiloto(p), 14);
    } else texto('★ NIVEL MÁXIMO ★', W / 2, H - 132, 18, '#ffd23f');
    this.botonUI(tiene ? '¡LISTO!' : 'VOLVER', W / 2, H - 56, 280, 52, () => { if (!tiene) this.vista = this.personaje; this.estado = 'inicio'; }, 'rosa', 22);
  },

  dibujarRanking() {
    const t = this.tiempoAnim;
    this.fondoMenu(true);
    this.titular('RANKING', 80, 44, ['#fff6a8', '#ffb531', '#ff3d6e']);
    const y0 = 118, fila = 46;
    this.panelHUD(14, y0 - 12, W - 28, fila * 10 + 22, 20);
    for (let i = 0; i < 10; i++) {
      const e = this.ranking[i], y = y0 + i * fila + fila / 2, nuevo = e && e === this.ultimaEntrada;
      if (i % 2 === 0) rectR(ctx, 22, y - fila / 2 + 3, W - 44, fila - 6, 12, 'rgba(255,255,255,.05)');
      if (nuevo) {
        luz(W / 2, y, 240, '#ffd23f', .22 + .12 * Math.sin(t * 6), 30);
        ctx.strokeStyle = `rgba(255,210,63,${.6 + .4 * Math.sin(t * 6)})`; ctx.lineWidth = 2.5; rutaR(ctx, 22, y - fila / 2 + 3, W - 44, fila - 6, 12); ctx.stroke();
      }
      const medalla = ['#ffd23f', '#d5dbe8', '#e0894a'][i] || '#43386e';
      circulo(ctx, 44, y, 15, medalla); circulo(ctx, 44, y, 12, mezclaColor(medalla, '#000000', .18));
      texto(String(i + 1), 44, y + 1, 15, i < 3 ? '#fff' : '#cfc4f2');
      if (!e) { texto('- - -', 120, y, 16, 'rgba(255,255,255,.25)', 'left'); continue; }
      const p = PERSONAJES.find(q => q.id === e.pj) || PERSONAJES[0];
      this.retratoMini(p, 90, y, 19, false);
      texto(e.nombre, 120, y - 8, 17, '#fff', 'left');
      texto(`${e.dist} m  ·  Bs ${e.monedas}  ·  ${p.nombre}`, 120, y + 12, 11, '#b9a9e8', 'left');
      texto(String(e.puntos), W - 36, y, 22, i === 0 ? '#ffd23f' : '#fff', 'right', ctx, true);
    }
    if (!this.ranking.length) texto('¡Aún no hay récords! Sé el primero', W / 2, y0 + fila * 5 + 40, 17, '#ffd23f');
    this.botonUI(`✎  ${this.nombre}`, W / 2, H - 126, 280, 46, () => this.cambiarNombre(), 'azul', 18);
    this.botonUI('VOLVER', W / 2, H - 62, 280, 52, () => { this.estado = 'inicio'; }, 'rosa', 22);
  },

  dibujarAyuda() {
    const t = this.tiempoAnim, y0 = 126;
    this.fondoMenu(true);
    this.titular('CÓMO JUGAR', 80, 40, ['#aefcff', '#37c8ff', '#8a4dff']);
    this.panelHUD(24, y0, W - 48, 196, 18);
    texto('CONTROLES', W / 2, y0 + 22, 13, '#ffa9c9');
    texto('← →  /  A D  /  deslizar a los lados: carril', W / 2, y0 + 52, 14, '#9bf6ff');
    texto('↑  /  W  /  Espacio  /  deslizar arriba: saltar', W / 2, y0 + 80, 14, '#9bf6ff');
    texto('↓  /  S  /  deslizar abajo: derrape', W / 2, y0 + 108, 14, '#9bf6ff');
    texto('P / Esc: pausa   ·   M: sonido', W / 2, y0 + 136, 14, '#cfc4f2');
    texto('Naranja y amarillo: SALTA', W / 2, y0 + 164, 14, '#ffb347');
    texto('Rosa: DERRAPA  ·  Patrulla: ESQUIVA', W / 2, y0 + 184, 14, '#ff7df0');

    const info = { iman: 'Atrae las monedas', turbo: 'Salto enorme y voltereta', doble: 'Duplica los puntos', casco: 'Aguanta un impacto' };
    this.panelHUD(24, y0 + 214, W - 48, 232, 18);
    texto('POTENCIADORES', W / 2, y0 + 236, 13, '#ffa9c9');
    Object.keys(POTENCIADORES).forEach((tipo, i) => {
      const y = y0 + 280 + i * 48, c = POTENCIADORES[tipo].color;
      luz(66, y + Math.sin(t * 3 + i) * 2, 36, c, .65);
      circulo(ctx, 66, y, 22, c); circulo(ctx, 66, y, 18, '#150f2c'); dibujarIcono(tipo, 66, y, .7);
      texto(POTENCIADORES[tipo].nombre, 104, y - 9, 15, c, 'left'); texto(info[tipo], 104, y + 11, 13, '#ddd6f3', 'left');
    });
    texto('Pasa rozando obstáculos derrapando: ¡POR UN PELO!', W / 2, y0 + 476, 13, '#ff7df0');
    this.botonUI('VOLVER', W / 2, H - 62, 280, 52, () => { this.estado = 'inicio'; }, 'rosa', 22);
  },

  dibujarPausa() {
    ctx.fillStyle = 'rgba(10,2,24,.82)'; ctx.fillRect(0, 0, W, H);
    this.titular('PAUSA', 58, 52, ['#fff6a8', '#ffb531', '#ff3d6e']);
    texto(`${this.personaje.nombre}  ·  ${Math.floor(this.puntos)} puntos  ·  ${Math.floor(this.distancia)} m  ·  Bs ${PROG.bolos}`, W / 2, 100, 14, '#fff');
    texto('LA RADIO  ·  compra y cambia la música', W / 2, 134, 13, '#ffd23f');
    this.dibujarRadio(150, 56);
    this.botonUI('SEGUIR', W / 2 - 95, H - 118, 180, 56, () => { this.estado = 'jugando'; }, 'rosa', 24);
    this.botonUI('MENÚ', W / 2 + 95, H - 118, 180, 56, () => this.volverAlMenu(), 'oscuro', 20);
    texto('P / Esc: continuar  ·  N: cambiar canción', W / 2, H - 60, 13, '#cfc4f2');
  },

  dibujarFin() {
    const c = H / 2, e = suave(this.tFin / .45), p = this.personaje;
    ctx.fillStyle = `rgba(10,2,24,${.68 * e})`; ctx.fillRect(0, 0, W, H);
    const rojo = Math.floor(this.tFin * 4) % 2 === 0;        // luces de la policía
    luz(rojo ? 0 : W, H * .3, 330, rojo ? '#ff1744' : '#2979ff', .5 * e, 420);
    this.titular('¡TE ATRAPARON!', c - 210, 50, ['#ffffff', '#ff5a7d', '#c2003c'], 1 + (1 - e) * 1.6);
    ctx.save(); ctx.translate(0, (1 - e) * 420);
    this.panelHUD(60, c - 168, 360, 258, 22);
    this.retratoMini(p, 112, c - 126, 26, true);
    texto(p.nombre, 150, c - 133, 17, '#fff', 'left'); texto(this.nombre, 150, c - 113, 13, '#b9a9e8', 'left');
    texto(this.resumen && this.resumen.mult > 1 ? `PUNTOS  ×${this.resumen.mult} (misiones)` : 'PUNTOS', W / 2, c - 80, 13, '#ffa9c9');
    const cuenta = suave((this.tFin - .25) / 1.1);
    texto(String(Math.floor(this.puntos * cuenta)), W / 2, c - 40, 54, '#fff', 'center', ctx, true);
    texto(`Distancia: ${Math.floor(this.distancia)} m`, W / 2, c + 10, 18, '#9bf6ff');
    texto(`Bolos: ${this.contadorMonedas}   ·   Nivel: ${this.nivel}`, W / 2, c + 38, 16, '#ffd23f');
    texto(this.nuevoRecord ? '★ ¡NUEVO RÉCORD! ★' : 'Récord: ' + this.record, W / 2, c + 66, 18, this.nuevoRecord ? '#2ee6a6' : '#ddd6f3');
    ctx.restore();
    this.recompensasFin(c);
    if (this.nuevoRecord) for (let i = 0; i < 46; i++) {       // confeti
      const y = modulo(this.tFin * (90 + ruido(i) * 130) + ruido(i + 3) * H, H);
      ctx.save(); ctx.translate(ruido(i + 9) * W + Math.sin(this.tFin * 3 + i) * 18, y); ctx.rotate(this.tFin * 5 + i);
      ctx.fillStyle = ['#ff2f7e', '#ffd23f', '#2ee6a6', '#4cc9f0'][i % 4]; ctx.fillRect(-4, -2, 9, 5); ctx.restore();
    }
    if (this.esperaFin <= 0) {
      const d = ANUNCIOS.activo ? 62 : 0;                       // con anuncios hay una fila más de botones
      if (d) this.botonesVideoFin(c);
      this.botonUI('OTRA VEZ', W / 2, c + 282 + d, 290, 54, () => this.empezar(), 'rosa', 26);
      this.botonUI(`✎  ${this.nombre}`, W / 2 - 102, c + 344 + d, 192, 42, () => this.cambiarNombre(), 'azul', 15);
      this.botonUI('MENÚ', W / 2 + 102, c + 344 + d, 192, 42, () => this.volverAlMenu(), 'oscuro', 17);
    }
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(MENUS));
