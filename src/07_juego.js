/* =====================================================================
   11. JUEGO (estado, generación de pista, reglas y dibujo)
   ===================================================================== */
class Juego {
  constructor() {
    this.jugador = new Jugador();
    this.escenario = new Escenario();
    // Personaje elegido, nombre y ranking (guardados en el navegador)
    this.personaje = PERSONAJES[0];
    try { this.personaje = PERSONAJES.find(p => p.id === localStorage.getItem('malandrito_personaje')) || PERSONAJES[0]; } catch (e) {}
    this.nombre = 'JUGADOR';
    try { this.nombre = localStorage.getItem('malandrito_nombre') || 'JUGADOR'; } catch (e) {}
    this.anuncioSim = null; this.revivido = false; this.tRevivir = 0; this.finDoblado = false; this.finCaja = false;
    this.nombreElegido = false;
    try { this.nombreElegido = !!localStorage.getItem('malandrito_nombre'); } catch (e) {}
    this.editor = null; this.cartelMusica = null;
    this.ranking = this.cargarRanking();
    this.ultimaEntrada = null; this.posRanking = 0; this.zonas = []; this.pop = 0;
    this.record = 0;
    try { this.record = Number(localStorage.getItem('malandrito_record')) || 0; } catch (e) {}
    if (this.ranking.length) this.record = Math.max(this.record, this.ranking[0].puntos);
    this.reiniciar();
    this.estado = 'logo'; this.tLogo = 0; this.fadeIn = 0; this.logoSonido = false;     // inicio | personajes | ranking | ayuda | jugando | pausa | chocando | fin
    this.ultimo = 0;
    this.tiempoCuadro = 1 / 60; this.lento = 0;
  }

  reiniciar() {
    pista.reiniciar(); this.escenario.reiniciar(); camara.x = 0;
    this.jugador.reiniciar();
    this.reiniciarRivales(); this.bolosRivales = 0; this.revivido = false;
    this.obstaculos = []; this.monedas = []; this.poderes = [];
    this.particulas = []; this.textos = [];
    this.activos = {};          // potenciador -> segundos restantes
    this.bolsa = [];            // reparte los 4 potenciadores sin repetir
    this.tiempo = 0; this.tiempoAnim = this.tiempoAnim || 0;
    this.distancia = 0; this.puntos = 0; this.contadorMonedas = 0;
    this.nivel = 1; this.velocidad = CONFIG.VEL_INICIAL;
    this.siguienteFila = 55;
    this.proximoPoder = 5;      // segundo en el que aparece el primero
    this.sacudida = 0; this.destello = 0; this.banner = null;
    this.camaraLenta = 0; this.recargaLenta = 0; this.zoom = 1; this.golpePuntos = 0;
    this.esperaFin = 0; this.tChoque = 0; this.tFin = 0;
    this.zonaActual = null; this.globo = null;
    this.est = this.nuevasEstadisticas(); this.duracionMax = {}; this.resumen = null;
    this.proximaCaja = 35; this.cajasRun = 0; this.intro = null;
  }

  empezar(sinAnuncio) {
    if (!sinAnuncio && ANUNCIOS.toca()) { this.mostrarIntersticial(() => this.empezar(true)); return; }
    if (!this.tieneP(this.personaje.id)) this.personaje = PERSONAJES[0];
    this.vista = null;
    this.reiniciar(); this.estado = 'jugando';
    this.usarArranque();
    this.banner = { t: '¡ARRANCA LA FUGA!', vida: 2 };
    this.zonaActual = zonaEn(0).id;
    sonido.efecto('arranque'); sonido.efecto('firma', this.personaje.id);
    this.ultimaEntrada = null; this.posRanking = 0;
    this.decir(true); this.iniciarIntro();
    const p = proyectar(1, 10, 0);
    for (let i = 0; i < 26; i++) this.particulas.push(new Particula(p.x + azar(-40, 40), p.y, '#fff', 170, 'humo'));
  }

  activo(tipo) { return (this.activos[tipo] || 0) > 0; }
  get multiplicador() { return this.activo('doble') ? this.multDoble() : 1; }

  /* ---------- Acciones del jugador ---------- */
  accion(a) {
    if (this.estado === 'logo') { this.saltarLogo(); return; }
    if (this.editor || this.anuncioSim) return;
    if (this.estado === 'revivir') { if (a === 'ok') this.verVideoRevivir(); return; }
    if (this.enMenu) { this.accionMenu(a === 'pausa' ? 'atras' : a); return; }
    if (a === 'pausa') {
      if (this.estado === 'jugando') this.estado = 'pausa';
      else if (this.estado === 'pausa') this.estado = 'jugando';
      return;
    }
    if (this.estado === 'fin') { if ((a === 'ok' || a === 'toque') && this.esperaFin <= 0) this.empezar(); return; }
    if (this.estado === 'pausa') { if (a === 'ok' || a === 'toque') this.estado = 'jugando'; return; }
    if (this.estado !== 'jugando') return;
    const j = this.jugador;
    if (a === 'izq' || a === 'der') {
      if (j.mover(a === 'izq' ? -1 : 1)) {
        sonido.efecto('carril'); efectoPersonaje(this, 'cruce');
        if (j.enSuelo) this.polvo(8, a === 'izq' ? 30 : -30);
      }
    } else if (a === 'arriba') {
      if (j.saltar(this.activo('turbo'))) this.efectoSalto();
    } else if (a === 'abajo') {
      const antes = j.desliz > 0;
      j.agacharse();
      if (!antes && j.desliz > 0) { this.est.derrapes++; this.polvo(16, 0); this.chispas(22); this.sacudida = Math.max(this.sacudida, 5); sonido.efecto('derrape'); }
    }
  }

  /* ---------- Efectos ---------- */
  polvo(n, dx) {
    const p = proyectar(this.jugador.x, 8, 0);
    for (let i = 0; i < n; i++) this.particulas.push(new Particula(p.x + dx + azar(-28, 28), p.y, '#fff', 130, 'humo'));
  }
  chispas(n) {
    const j = this.jugador, p = proyectar(j.x, 6, 0);
    for (let i = 0; i < n; i++) {
      const c = new Particula(p.x + j.ladoDesliz * azar(18, 52), p.y, elegir(['#ffd23f', '#ff9f1c', '#fff3c4']), 260, 'chispa');
      c.vx = -j.ladoDesliz * azar(40, 220); c.vy = azar(-360, 60);
      this.particulas.push(c);
    }
  }
  /** Salto: polvo, sonido y el efecto propio del personaje. */
  efectoSalto() {
    this.est.saltos++;
    this.polvo(14, 0); sonido.efecto('salto'); efectoPersonaje(this, 'salto');
    if (Math.random() < .18) sonido.efecto('firma', this.personaje.id);
  }
  /** El personaje suelta una frase en un globo de diálogo. */
  decir(forzar = false) {
    if (!forzar && (this.globo || Math.random() > .6)) return;
    this.globo = { t: elegir(this.personaje.frases), vida: 1.9 };
  }
  efectoAterrizaje() {
    sonido.efecto('aterrizaje'); efectoPersonaje(this, 'aterriza');
    this.polvo(18, 0); this.chispas(10);
    this.sacudida = Math.max(this.sacudida, 7);
  }
  explotar(x, y, color, n, fuerza, tipo) {
    for (let i = 0; i < n; i++) this.particulas.push(new Particula(x, y, color, fuerza, tipo));
  }
  flotar(t, x, y, color) {
    // Si ya hay un aviso en ese sitio, el nuevo se coloca debajo
    while (this.textos.some(o => Math.abs(o.x - x) < 120 && Math.abs(o.y - y) < 30)) y += 32;
    this.textos.push({ t, x, y, color, vida: 1.3 });
  }

  /* ---------- Generación de la pista ---------- */
  generarFila(en) {
    // 1) Cuántos carriles se bloquean (más a medida que sube el nivel)
    const r = Math.random();
    const dif = Math.min(this.nivel - 1, 6) * 0.06;
    const cantidad = r < 0.40 - dif ? 1 : (r < 0.88 - dif ? 2 : 3);
    const carriles = mezclar([0, 1, 2]).slice(0, cantidad);
    const saltables = ['balaMedia', 'balaAlta', 'valla', 'porton'];
    const todos = [...saltables, 'patrulla', 'patrulla'];
    const fila = carriles.map((c, i) => ({
      carril: c,
      // 2) Con 3 carriles ocupados, al menos uno SIEMPRE se puede saltar o pasar agachado
      tipo: elegir(cantidad === 3 && i === 0 ? saltables : todos),
    }));
    fila.forEach(o => this.obstaculos.push(new Obstaculo(o.tipo, o.carril, en)));

    // 3) Hueco hasta la próxima fila: tiempo de reacción en segundos
    const reaccion = Math.max(0.85, 1.28 - this.nivel * 0.06) + azar(0, 0.35);
    const hueco = reaccion * Math.max(this.velocidad, CONFIG.VEL_INICIAL);

    // 4) Monedas en arco sobre un obstáculo bajo
    const bajo = fila.find(o => o.tipo === 'valla' || o.tipo === 'balaMedia');
    if (bajo && Math.random() < 0.5) {
      const medio = Math.max(this.velocidad, CONFIG.VEL_INICIAL) * 0.28;
      for (let i = -2; i <= 2; i++) {
        const f = i / 2.5;
        this.monedas.push(new Moneda(bajo.carril, en + f * medio, 40 + 105 * (1 - f * f)));
      }
    }

    // 5) En el hueco libre entre filas: un potenciador o una línea de monedas
    const carril = Math.floor(Math.random() * 3);
    if (this.tiempo >= this.proximaCaja) {
      this.poderes.push(new CajaClapObj(carril, en + hueco * 0.5));
      this.proximaCaja = this.tiempo + azar(70, 110);
    } else if (this.tiempo >= this.proximoPoder) {
      if (!this.bolsa.length) this.bolsa = mezclar(Object.keys(POTENCIADORES));
      this.poderes.push(new PowerUp(this.bolsa.pop(), carril, en + hueco * 0.5));
      this.proximoPoder = this.tiempo + azar(8, 13);
    } else if (Math.random() < 0.7) {
      const fajo = Math.random() < 0.08;
      const n = fajo ? 1 : 5;
      for (let i = 0; i < n; i++) {
        const f = n === 1 ? 0.5 : 0.28 + 0.44 * i / (n - 1);
        this.monedas.push(new Moneda(carril, en + hueco * f, 40, fajo));
      }
    }
    this.siguienteFila = en + hueco;
  }

  /* ---------- Eventos ---------- */
  recogerMoneda(m) {
    if (m.eliminar) return;
    m.eliminar = true;
    const valor = (m.esFajo ? CONFIG.PUNTOS_FAJO : CONFIG.PUNTOS_MONEDA) * this.multiplicador;
    this.puntos += valor;
    const cant = m.esFajo ? 5 : 1;
    this.contadorMonedas += cant; this.est.monedas += cant;
    this.golpePuntos = 1;
    sonido.efecto(m.esFajo ? 'fajo' : 'moneda');
    const j = proyectar(this.jugador.x, this.jugador.y + 70, 0);
    this.explotar(j.x, j.y, m.esFajo ? '#4dffa0' : '#ffd23f', m.esFajo ? 20 : 7, 170);
    if (m.esFajo) this.flotar('+' + valor, j.x, j.y - 60, '#7dffb0');
  }

  activarPoder(tipo) {
    const info = POTENCIADORES[tipo];
    const dur = this.duracionActual(tipo);
    this.activos[tipo] = dur; this.duracionMax[tipo] = dur; this.est.poderes++;
    sonido.efecto('poder', tipo); this.decir(); this.jugador.festejo = .9;
    const j = proyectar(this.jugador.x, this.jugador.y + 70, 0);
    this.explotar(j.x, j.y, info.color, 40, 360);
    this.explotar(j.x, j.y, info.color, 1, 190, 'anillo');
    this.flotar('¡' + info.nombre + '!', W / 2, HORIZONTE + 96, info.color);
  }

  /** Bono y cámara lenta al pasar un obstáculo derrapando o saltando. */
  superar(o) {
    o.superado = true; this.est.esquives++;
    const j = this.jugador;
    if (Math.abs(j.x - o.carril) > .6) return;
    const derrape = j.desliz > 0 && (o.tipo === 'balaAlta' || o.tipo === 'porton');
    const bono = (derrape ? CONFIG.PUNTOS_POR_UN_PELO : 15) * this.multiplicador;
    this.puntos += bono; this.golpePuntos = 1;
    this.flotar((derrape ? '¡POR UN PELO! +' : '¡BIEN! +') + bono, W / 2, HORIZONTE + 150, derrape ? '#ff7df0' : '#fff');
    if (derrape) { this.est.pelo++; this.chispas(24); this.decir(true); this.jugador.festejo = 1; }
    sonido.efecto(derrape ? 'porUnPelo' : 'bien');
    if (derrape && this.recargaLenta <= 0) { this.camaraLenta = .45; this.recargaLenta = 4; }
  }

  /** Cierra la partida: bolos, récord y ranking (se hace al terminar la animación del choque o al rechazar el video). */
  finalizarPartida() {
    this.cerrarPartida(); ANUNCIOS.partidas++;
    const total = Math.floor(this.puntos);
    this.nuevoRecord = total > this.record;
    if (this.nuevoRecord) {
      this.record = total;
      try { localStorage.setItem('malandrito_record', String(total)); } catch (e) {}
    }
    this.posRanking = this.guardarRanking();
    this.finDoblado = false; this.finCaja = false;
  }
  irAFin() {
    this.finalizarPartida();
    this.estado = 'fin'; this.esperaFin = 0.6; this.tFin = 0;
    sonido.efecto('fin');
    if (this.nuevoRecord) sonido.efecto('record');
  }

  impactar(obstaculo) {
    const j = proyectar(this.jugador.x, this.jugador.y + 60, 0);
    this.destello = 0.4;
    if (this.activo('casco')) {                 // el casco absorbe el golpe
      delete this.activos.casco;
      sonido.efecto('cascoRoto');
      obstaculo.eliminar = true;
      this.jugador.invulnerable = CONFIG.INVULNERABLE;
      this.sacudida = 16;
      this.explotar(j.x, j.y, '#4cc9f0', 40, 420);
      this.explotar(j.x, j.y, '#bff1ff', 20, 460, 'trozo');
      this.explotar(j.x, j.y, '#7fe3ff', 1, 280, 'anillo');
      this.flotar('¡EL CASCO TE SALVÓ!', W / 2, HORIZONTE + 96, '#4cc9f0');
    } else {
      this.estado = 'chocando';
      sonido.efecto('choque');
      this.tChoque = 0;
      this.sacudida = 28;
      this.explotar(j.x, j.y, '#ff9f1c', 45, 450);
      this.explotar(j.x, j.y, '#ffd23f', 40, 520, 'chispa');
      this.explotar(j.x, j.y, '#d4123a', 14, 420, 'trozo');
      this.explotar(j.x, j.y, '#2a2a38', 14, 360, 'trozo');
      this.explotar(j.x, j.y, '#fff', 18, 180, 'humo');
      this.explotar(j.x, j.y, '#ffffff', 1, 320, 'anillo');
    }
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(80);
  }

  /* ---------- Actualización ---------- */
  actualizar(dtReal) {
    if (this.anuncioSim) { this.anuncioSim.t += dtReal; return; }
    if (this.estado === 'logo') { this.avanzarLogo(dtReal); return; }
    if (this.fadeIn > 0) this.fadeIn -= dtReal;
    if (this.estado === 'pausa') return;
    // Cámara lenta (derrapes épicos y choques)
    let ritmo = 1;
    if (this.camaraLenta > 0) { this.camaraLenta -= dtReal; ritmo = .45; }
    if (this.estado === 'chocando') ritmo = this.tChoque < .7 ? .45 : 1;
    this.recargaLenta = Math.max(0, this.recargaLenta - dtReal);
    const dt = dtReal * ritmo;

    this.tiempoAnim += dt;
    this.sacudida *= Math.exp(-6 * dtReal);
    this.destello = Math.max(0, this.destello - dtReal);
    this.golpePuntos = Math.max(0, this.golpePuntos - dtReal * 5);
    const zoomObjetivo = this.estado === 'chocando' || this.estado === 'revivir' ? 1.14 : (this.camaraLenta > 0 ? 1.08 : 1);
    this.zoom += (zoomObjetivo - this.zoom) * Math.min(1, dtReal * 7);
    this.particulas.forEach(p => p.actualizar(dt));
    this.particulas = this.particulas.filter(p => p.vida > 0);
    if (this.particulas.length > 340 * CALIDAD) this.particulas.splice(0, this.particulas.length - Math.floor(340 * CALIDAD));
    this.textos.forEach(t => { t.vida -= dtReal; t.y -= 35 * dtReal; });
    this.textos = this.textos.filter(t => t.vida > 0);

    if (this.estado === 'chocando' || this.estado === 'fin' || this.estado === 'revivir') {
      this.tChoque += dt;
      if (this.estado === 'chocando' && this.tChoque > 1.5) {
        if (this.ofertaRevivir()) { this.estado = 'revivir'; this.tRevivir = 0; }
        else this.irAFin();
      }
      if (this.estado === 'revivir') {
        if (!ANUNCIOS.ocupado) this.tRevivir += dtReal;
        if (this.tRevivir >= ADS_CONFIG.segundosRevivir && !ANUNCIOS.ocupado) this.irAFin();
      }
      if (this.estado === 'fin') { this.tFin += dtReal; this.esperaFin -= dtReal; }
      pista.preparar(this.distancia);
      this.escenario.actualizar(dt, 0);
      return;
    }
    if (this.enMenu) {                                  // la ciudad se mueve detrás del menú
      if (this.estado === 'caja') this.avanzarCaja(dt); else if (this.estado === 'inicio' || this.estado === 'personajes') this.ambienteMenu(dt);
      this.distancia += 14 * dt;
      pista.preparar(this.distancia);
      this.escenario.actualizar(dt, 14);
      return;
    }

    // Dificultad progresiva
    this.tiempo += dt; this.avanzarIntro(dt); this.actualizarRival();
    const nivel = 1 + Math.floor(this.tiempo / CONFIG.SEGUNDOS_POR_NIVEL);
    if (nivel > this.nivel) {
      this.nivel = nivel;
      sonido.efecto('nivel');
      const tope = CONFIG.VEL_INICIAL + (nivel - 1) * CONFIG.VEL_INCREMENTO > CONFIG.VEL_MAXIMA;
      this.banner = { t: tope ? '¡NIVEL ' + nivel + '!' : '¡NIVEL ' + nivel + '! MÁS VELOCIDAD', vida: 2.2 };
    }
    const objetivo = this.introRetiene() ? 0 : Math.min(CONFIG.VEL_MAXIMA, CONFIG.VEL_INICIAL + (this.nivel - 1) * CONFIG.VEL_INCREMENTO);
    this.velocidad += (objetivo - this.velocidad) * Math.min(1, dt * (this.intro ? 2.6 : 1.5));
    if (this.banner && (this.banner.vida -= dt) <= 0) this.banner = null;
    if (this.globo && (this.globo.vida -= dt) <= 0) this.globo = null;

    const avance = this.velocidad * dt;
    this.distancia += avance;
    this.puntos += avance * this.multiplicador;

    const zona = zonaEn(this.distancia);
    if (zona.id !== this.zonaActual) { this.zonaActual = zona.id; this.banner = { t: zona.nombre, vida: 2.4 }; }

    // Temporizadores de potenciadores
    for (const k in this.activos) {
      this.activos[k] -= dt;
      if (this.activos[k] <= 0) { delete this.activos[k]; sonido.efecto('finPoder'); }
    }

    const j = this.jugador;
    j.actualizar(dt, this);
    camara.x += ((j.x - 1) * CONFIG.ANCHO_CARRIL * .34 - camara.x) * Math.min(1, dt * 8);
    pista.preparar(this.distancia);
    this.escenario.actualizar(dt, this.velocidad);
    while (this.siguienteFila - this.distancia < CONFIG.Z_APARICION) this.generarFila(this.siguienteFila);

    this.poderes.forEach(p => p.actualizar(this));
    this.monedas.forEach(m => m.actualizar(dt, this));
    for (const o of this.obstaculos) {
      o.actualizar(this.distancia);
      if (o.esBala && !o.avisado && o.z <= CONFIG.Z_APARICION - 8) {   // fogonazo policial
        o.avisado = true;
        sonido.efecto('disparo');
        const p = proyectar(o.carril, (o.base + o.tope) / 2, o.z);
        this.explotar(p.x, p.y, '#fff2a8', 8, 90);
      }
      if (o.esBala && o.zPrevia > 0 && o.z <= 0 && Math.abs(o.carril - j.x) < 1.6) sonido.efecto('zumbido');
      if (!o.eliminar && j.invulnerable <= 0 && o.colisiona(j)) {
        this.impactar(o);
        if (this.estado === 'chocando') break;
      }
      if (!o.superado && !o.eliminar && o.z < -(o.fondo / 2 + .7)) this.superar(o);
    }
    const vivo = e => !e.eliminar;
    this.obstaculos = this.obstaculos.filter(vivo);
    this.monedas = this.monedas.filter(vivo);
    this.poderes = this.poderes.filter(vivo);

    // Estela continua: chispas al derrapar, humo del escape y turbo
    if (j.enSuelo && j.desliz > 0) {
      this.chispas(CALIDAD < .8 ? 2 : 4);
      if (Math.random() < .6) this.polvo(1, -j.ladoDesliz * 50);
    } else if (j.enSuelo && Math.random() < .22) this.polvo(1, azar(-24, 24));
    if (this.activo('turbo') && Math.random() < .5) {
      const p = proyectar(j.x, j.y + 18, 0);
      this.particulas.push(new Particula(p.x + elegir([-26, 26]), p.y, '#2ee6a6', 120, 'chispa'));
    }
  }

  /* ---------- Dibujo del mundo ---------- */
  dibujarMundo() {
    const t = this.tiempoAnim, e = this.escenario;
    pista.preparar(this.distancia);
    e.dibujarCielo(t);

    // Profundidades de los tramos de calle (alineadas al mundo para que "corran")
    const d = this.distancia;
    const cortes = [-4.5];
    let s = (Math.floor((d - 4.5) / 3) + 1) * 3;
    while (s - d < 66) { cortes.push(s - d); s += 3; }
    s = (Math.floor(s / 6)) * 6 + 6;
    while (s - d < CONFIG.Z_LEJOS) { cortes.push(s - d); s += 6; }

    // De lo lejano a lo cercano: así las colinas tapan lo que está detrás
    const cosas = e.objetos(t);
    for (const lista of [this.obstaculos, this.monedas, this.poderes])
      for (const o of lista) if (o.z <= CONFIG.Z_APARICION) cosas.push({ z: o.z, dibujar: () => o.dibujar(t) });
    cosas.sort((a, b) => b.z - a.z);

    let n = 0, neblina = false;
    for (let i = cortes.length - 2; i >= 0; i--) {
      const cerca = cortes[i], lejos = cortes[i + 1];
      e.dibujarTramo(cerca, lejos, Math.floor((d + (cerca + lejos) / 2) / 3), t);
      if (!neblina && cerca < 72) { neblina = true; e.dibujarNeblina(); }
      // Se dibujan los objetos de este tramo (los muy cercanos van al final)
      while (n < cosas.length && cosas[n].z >= Math.max(cerca, 2)) cosas[n++].dibujar();
    }
    e.dibujarReflejos(t);
    while (n < cosas.length && cosas[n].z >= -0.5) cosas[n++].dibujar();
    if (!this.enMenu) for (const p of this.particulas) if (p.tipo === 'humo') p.dibujar();     // el humo va detrás del piloto
    if (this.estado === 'chocando' || this.estado === 'fin' || this.estado === 'revivir') this.jugador.dibujarChoque(this, this.tChoque);
    else if (!this.enMenu) { this.jugador.dibujar(this); this.dibujarPerseguidor(); }
    while (n < cosas.length) cosas[n++].dibujar();
    if (!this.enMenu) for (const p of this.particulas) if (p.tipo !== 'humo') p.dibujar();   // en los menús se dibujan encima
    e.dibujarHelicoptero(t);
  }

  /** Líneas de velocidad que salen desde el horizonte. */
  dibujarVelocidad() {
    if (this.estado !== 'jugando') return;
    const turbo = this.activo('turbo') ? .5 : 0;
    const f = limitar((this.velocidad - 20) / 30, 0, 1) * .6 + turbo + (this.jugador.desliz > 0 ? .3 : 0);
    if (f < .05) return;
    const cx = W / 2, cy = pista.horizonte + 40, t = this.tiempoAnim;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26 * CALIDAD; i++) {
      const a = ruido(i * 3.3) * TAU, k = modulo(t * (1.6 + ruido(i)) + ruido(i + 5), 1);
      if (Math.abs(Math.cos(a)) < .45) continue;                    // solo hacia los lados
      const r0 = 150 + k * 420, r1 = r0 + 30 + k * 90;
      linea(ctx, [[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]],
        this.activo('turbo') ? `rgba(110,255,200,${f * k * .55})` : `rgba(255,225,235,${f * k * .4})`, 1 + k * 2);
    }
    ctx.restore();
  }

  /* ---------- Interfaz ---------- */
  /** Zona del botón de sonido (baja un poco cuando está el botón de pausa). */
  get botonSonido() {
    return this.estado === 'jugando' || this.estado === 'pausa'
      ? { x: 422, y: 62, w: 48, h: 38 } : { x: 422, y: 10, w: 48, h: 42 };
  }

  dibujarBotonSonido() {
    const b = this.botonSonido, cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    this.panelHUD(b.x, b.y, b.w, b.h, 12);
    poligono(ctx, [[cx - 13, cy - 5], [cx - 7, cy - 5], [cx, cy - 11], [cx, cy + 11], [cx - 7, cy + 5], [cx - 13, cy + 5]], '#fff');
    if (sonido.silencio) {
      linea(ctx, [[cx + 5, cy - 6], [cx + 15, cy + 6]], '#ff4d6d', 3.5);
      linea(ctx, [[cx + 15, cy - 6], [cx + 5, cy + 6]], '#ff4d6d', 3.5);
    } else {
      ctx.strokeStyle = '#2ee6a6'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      for (const r of [7, 13]) { ctx.beginPath(); ctx.arc(cx + 2, cy, r, -.8, .8); ctx.stroke(); }
    }
  }

  panelHUD(x, y, w, h, r = 14) {
    rectR(ctx, x, y, w, h, r, degradado(ctx, 0, y, 0, y + h, [[0, 'rgba(48,22,76,.78)'], [1, 'rgba(10,6,24,.72)']]));
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1.2; ctx.stroke();
  }

  dibujarHUD() {
    this.panelHUD(10, 10, 204, 90);
    ctx.fillStyle = degradado(ctx, 10, 0, 214, 0, [[0, '#ff2f7e'], [1, '#ffb347']]);
    ctx.fillRect(22, 10, 180, 2.5);
    texto(PROG.mult > 1 ? `PUNTOS  ×${PROG.mult}` : 'PUNTOS', 22, 27, 11, '#ffa9c9', 'left');
    texto(String(Math.floor(this.puntos * PROG.mult)), 22, 52, 31 + this.golpePuntos * 5, this.golpePuntos > .4 ? '#ffe27a' : '#fff', 'left', ctx, true);
    texto(`${Math.floor(this.distancia)} m`, 22, 82, 15, '#9bf6ff', 'left');
    texto(`Bs ${this.contadorMonedas}`, 202, 82, 15, '#ffd23f', 'right');
    if (this.activo('doble')) texto('x' + this.multDoble(), 198, 31, 22 + Math.sin(this.tiempoAnim * 10) * 2, '#ffd23f', 'right', ctx, true);

    // Velocímetro y nivel
    this.panelHUD(284, 10, 130, 90);
    const cx = 349, cy = 58;
    const frac = limitar(this.velocidad / CONFIG.VEL_MAXIMA, 0, 1);
    ctx.lineCap = 'round'; ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.beginPath(); ctx.arc(cx, cy, 38, Math.PI * .82, Math.PI * 2.18); ctx.stroke();
    ctx.strokeStyle = degradado(ctx, cx - 38, 0, cx + 38, 0, [[0, '#2ee6a6'], [.5, '#ffd23f'], [1, '#ff2f5e']]);
    ctx.beginPath(); ctx.arc(cx, cy, 38, Math.PI * .82, Math.PI * (.82 + 1.36 * frac)); ctx.stroke();
    texto(String(Math.round(this.velocidad * 3.6)), cx, cy - 6, 25, '#fff', 'center', ctx, true);
    texto('km/h', cx, cy + 13, 10, '#cfc4f2');
    texto(`NIVEL ${this.nivel}`, cx, 88, 12, '#ff8fb0');

    // Botón de pausa
    this.panelHUD(422, 10, 48, 48, 13);
    if (this.estado === 'pausa') poligono(ctx, [[440, 22], [440, 46], [458, 34]], '#fff');
    else { rectR(ctx, 436, 22, 7, 24, 2, '#fff'); rectR(ctx, 449, 22, 7, 24, 2, '#fff'); }

    // Potenciadores activos con temporizador
    let y = 110;
    for (const tipo in this.activos) {
      const info = POTENCIADORES[tipo], resta = this.activos[tipo];
      this.panelHUD(10, y, 204, 42, 12);
      luz(32, y + 21, 26, info.color, .6);
      dibujarIcono(tipo, 32, y + 21, 0.72);
      texto(info.nombre, 55, y + 14, 12, info.color, 'left');
      texto(resta.toFixed(1) + 's', 203, y + 14, 12, '#fff', 'right');
      rectR(ctx, 55, y + 27, 148, 7, 3, 'rgba(255,255,255,.16)');
      if (resta > 3 || Math.floor(resta * 6) % 2 === 0)   // parpadea al agotarse
        rectR(ctx, 55, y + 27, Math.max(6, 148 * resta / (this.duracionMax[tipo] || info.duracion)), 7, 3, info.color);
      y += 48;
    }
  }

  /** Letrero grande con degradado y resplandor. */
  titular(t, y, tam, colores, escala = 1) {
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(escala, escala); ctx.transform(1, 0, -.12, 1, 0, 0);
    ctx.font = `italic 900 ${tam}px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const ancho = ctx.measureText(t).width, ajuste = Math.min(1, (W - 40) / ancho);
    ctx.scale(ajuste, 1);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(12,2,26,.9)'; ctx.lineWidth = tam * .22; ctx.strokeText(t, 3, 5);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = tam * .08; ctx.strokeText(t, 0, 0);
    ctx.fillStyle = degradado(ctx, 0, -tam / 2, 0, tam / 2, colores.map((c, i) => [i / (colores.length - 1), c]));
    ctx.fillText(t, 0, 0);
    ctx.restore();
  }

  dibujar() {
    this.zonas = [];
    if (this.estado === 'logo') { this.dibujarLogo(); return; }            // zonas táctiles de los botones (se rellenan al dibujar)
    // Cámara: sacudida, inclinación en las curvas y acercamiento
    ctx.save();
    const jugando = this.estado === 'jugando' || this.estado === 'pausa';
    const giro = pista.curva * -.022 + (jugando ? (this.jugador.x - this.jugador.carril) * .012 : 0);
    const escala = this.zoom + Math.abs(giro) * 1.4;
    ctx.translate(W / 2, SUELO - 90);
    ctx.rotate(giro); ctx.scale(escala, escala);
    ctx.translate(-W / 2, -(SUELO - 90));
    if (this.sacudida > 0.4 && this.estado !== 'pausa')
      ctx.translate(azar(-1, 1) * this.sacudida, azar(-1, 1) * this.sacudida);
    this.dibujarMundo();
    ctx.restore();

    this.dibujarVelocidad();
    this.escenario.dibujarFiltro();
    if (this.camaraLenta > 0 && this.estado === 'jugando') {      // barras de cine
      const b = Math.min(1, this.camaraLenta * 5) * 16;
      ctx.fillStyle = '#05010c'; ctx.fillRect(0, H - b, W, b); ctx.fillRect(0, 0, W, b);
    }
    if (this.destello > 0) {
      ctx.fillStyle = `rgba(255,23,68,${this.destello * 1.2})`; ctx.fillRect(0, 0, W, H);
    }
    if (!this.enMenu && this.estado !== 'fin' && this.estado !== 'revivir') { this.dibujarHUD(); this.dibujarRuta(); if (this.estado !== 'pausa') { this.dibujarRival(); this.dibujarBotonMusica(); } }
    this.dibujarIntroBarras();
    if (this.globo && this.estado === 'jugando') {
      const j = this.jugador, q = proyectar(j.x, 0, 0);
      ctx.globalAlpha = limitar(this.globo.vida * 3, 0, 1);
      this.dibujarGlobo(this.globo.t, q.x + 14, q.y - j.y - 218 - (1 - limitar((1.9 - this.globo.vida) * 5, 0, 1)) * 12);
      ctx.globalAlpha = 1;
    }
    for (const f of this.textos) {
      if (this.estado === 'fin') break;
      ctx.globalAlpha = limitar(f.vida * 1.8, 0, 1);
      texto(f.t, f.x, f.y, 24 + Math.max(0, f.vida - 1.1) * 60, f.color, 'center', ctx, true);
      ctx.globalAlpha = 1;
    }
    if (this.banner && this.estado === 'jugando') {
      const entra = suave((2.4 - this.banner.vida) / .35), sale = limitar(this.banner.vida * 2.5, 0, 1);
      ctx.globalAlpha = sale;
      ctx.save(); ctx.translate((1 - entra) * -W, 0);
      this.titular(this.banner.t, HORIZONTE - 38, 30, ['#fff6a8', '#ffb531', '#ff3d6e']);
      ctx.restore(); ctx.globalAlpha = 1;
    }

    if (this.enMenu) this.dibujarMenu();
    if (this.estado === 'fin') this.dibujarFin();
    if (this.estado === 'revivir') this.dibujarRevivir();
    if (this.estado === 'pausa') this.dibujarPausa();
    this.dibujarCartelMusica();
    this.dibujarAviso();
    this.dibujarBotonSonido();
    this.dibujarEditor();
    this.dibujarAnuncioSim();
    if (this.fadeIn > 0) { ctx.fillStyle = `rgba(0,0,0,${limitar(this.fadeIn / .5, 0, 1)})`; ctx.fillRect(0, 0, W, H); }
  }

  /** Si el dispositivo va lento, baja un poco la calidad para mantener la fluidez. */
  ajustarCalidad(dt) {
    this.tiempoCuadro = lerp(this.tiempoCuadro, dt, .04);
    this.lento = this.tiempoCuadro > 1 / 46 ? this.lento + dt : 0;
    if (this.lento > .8 && CALIDAD > .42) {
      CALIDAD = Math.max(.4, CALIDAD - .1); this.lento = 0; this.tiempoCuadro = 1 / 60;
      redimensionar();
      try { localStorage.setItem('malandrito_calidad', CALIDAD.toFixed(2)); } catch (e) {}
    }
  }

  /** Bucle principal. */
  bucle(ahora) {
    // dt limitado para evitar saltos si el navegador se congela
    const dt = this.ultimo ? Math.min((ahora - this.ultimo) / 1000, 0.05) : 0;
    this.ultimo = ahora;
    if (dt > 0 && this.estado === 'jugando') this.ajustarCalidad(dt);
    this.actualizar(dt);
    sonido.actualizar(this, dt);
    this.dibujar();
    requestAnimationFrame(t => this.bucle(t));
  }
}
