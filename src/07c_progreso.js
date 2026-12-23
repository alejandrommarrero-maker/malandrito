/* =====================================================================
   14. PROGRESO: bolos (dinero), nivel del jugador, mejoras, skins,
   misiones, premio diario y Caja CLAP. Todo se guarda en el navegador.
   ===================================================================== */
const NIVEL_PODER_MAX = 6;
const COSTO_PODER = [450, 1050, 2250, 4500, 9000];          // de nivel 1→2, 2→3 ...
const NIVEL_PILOTO_MAX = 5;
const COSTO_PILOTO = [600, 1350, 2700, 5250];
const PRECIO_PILOTO = { malandrito: 0, erick: 2500, gocha: 4500, rosa: 4000, firulais: 6000, barbero: 8000, dj: 11000 };
const PRECIO_CAJA = 800;
const MULT_MAX = 20;

const INFO_PODER = {
  iman:  { desc: n => `Dura ${duracionPoder('iman', n).toFixed(0)} s · alcance ${20 + 4 * (n - 1)} m` },
  turbo: { desc: n => `Dura ${duracionPoder('turbo', n).toFixed(0)} s · salto gigante` },
  doble: { desc: n => `Dura ${duracionPoder('doble', n).toFixed(0)} s · puntos x${n >= NIVEL_PODER_MAX ? 3 : 2}` },
  casco: { desc: n => `Dura ${duracionPoder('casco', n).toFixed(0)} s · aguanta un golpe` },
};
const ARRANQUES = {
  turbo: { nombre: 'ARRANQUE TURBO', desc: 'Sales volando: turbo 8 s', precio: 150, color: '#2ee6a6', icono: 'turbo', seg: 8, poder: 'turbo' },
  doble: { nombre: 'PUNTOS x2 DE ENTRADA', desc: 'Puntos dobles los primeros 12 s', precio: 120, color: '#ffd23f', icono: 'doble', seg: 12, poder: 'doble' },
};
function duracionPoder(tipo, n) { return POTENCIADORES[tipo].duracion * (1 + .22 * (n - 1)); }

/** Skins: solo cambian colores (c). rareza 1 = fina, 2 = épica. */
const SKINS = {
  malandrito: [
    { id: 'vino', nombre: 'VINOTINTO', rareza: 1, precio: 1200, c: { camisa: '#7a0f2e', pantalonColor: '#2a2a3a', gorroColor: '#ffd23f', pintura: '#7a0f2e', pintura2: '#ffd23f', zapatoDetalle: '#ffd23f' } },
    { id: 'tri', nombre: 'TRICOLOR', rareza: 2, precio: 2800, c: { camisa: '#ffd200', pantalonColor: '#0b3fa8', zapato: '#cf142b', zapatoDetalle: '#ffffff', gorroColor: '#cf142b', pintura: '#0b3fa8', pintura2: '#ffd200' } },
  ],
  erick: [
    { id: 'leones', nombre: 'LEONES', rareza: 1, precio: 1400, c: { camisa: '#d4202c', pantalonColor: '#22242e', gorroColor: '#ffffff', zapato: '#111111', zapatoDetalle: '#d4202c', pintura: '#c91f2a', pintura2: '#111111' } },
    { id: 'tiburones', nombre: 'TIBURONES', rareza: 2, precio: 3000, c: { camisa: '#e8fbff', pantalonColor: '#0b6b8c', gorroColor: '#0b3d91', zapato: '#0b3d91', zapatoDetalle: '#ffd23f', pintura: '#0e8fb3', pintura2: '#ffffff' } },
  ],
  gocha: [
    { id: 'carnaval', nombre: 'CARNAVAL', rareza: 1, precio: 1500, c: { camisa: '#ffc21f', pantalonColor: '#18b7a6', zapato: '#d4202c', zapatoDetalle: '#ffc21f', pintura: '#18b7a6', pintura2: '#ffc21f' } },
    { id: 'joropo', nombre: 'JOROPO', rareza: 2, precio: 3200, c: { camisa: '#ffffff', pantalonColor: '#d4202c', zapato: '#7d1535', zapatoDetalle: '#ffffff', pintura: '#d4202c', pintura2: '#ffffff' } },
  ],
  barbero: [
    { id: 'diablo', nombre: 'DIABLO DE YARE', rareza: 1, precio: 1800, c: { camisa: '#3a0a0e', pantalonColor: '#3a0a0e', zapatoDetalle: '#ff2b3a', pintura: '#9c0f1c', pintura2: '#ffd23f' } },
    { id: 'oro', nombre: 'ORO NEGRO', rareza: 2, precio: 4200, c: { camisa: '#1d1608', pantalonColor: '#1d1608', zapato: '#2a210c', zapatoDetalle: '#ffd23f', pintura: '#d9a21f', pintura2: '#fff2b0' } },
  ],
  rosa: [
    { id: 'gaitera', nombre: 'GAITERA', rareza: 1, precio: 1300, c: { camisa: '#c4122f', pantalonColor: '#e8d2a0', zapato: '#ffd23f', zapatoDetalle: '#ffffff', pintura: '#c4122f', pintura2: '#fff4d6' } },
    { id: 'tricolor', nombre: 'LA ABUELA TRICOLOR', rareza: 2, precio: 2900, c: { camisa: '#ffd200', pantalonColor: '#0b3fa8', zapato: '#cf142b', zapatoDetalle: '#ffffff', pintura: '#0b3fa8', pintura2: '#ffd200' } },
  ],
  dj: [
    { id: 'electrojoropo', nombre: 'ELECTRO-JOROPO', rareza: 1, precio: 2000, c: { camisa: '#14351f', pantalonColor: '#173020', zapato: '#b6ff2f', zapatoDetalle: '#ff8a1f', pintura: '#1c6b34', pintura2: '#b6ff2f', pelo: '#b6ff2f' } },
    { id: 'caliente', nombre: 'CALIENTE', rareza: 2, precio: 4500, c: { camisa: '#4a0f14', pantalonColor: '#2b0b10', zapato: '#ffd23f', zapatoDetalle: '#ff3d2e', pintura: '#d4202c', pintura2: '#ffd23f', pelo: '#ff8a1f' } },
  ],
  firulais: [
    { id: 'dalmata', nombre: 'MANCHAS', rareza: 1, precio: 1200, c: { piel: '#f4efe6', pelo: '#2a2430', camisa: '#f4efe6', pantalonColor: '#e8e0d2', pintura: '#0b3fa8', pintura2: '#ffd200' } },
    { id: 'negro', nombre: 'SOMBRA', rareza: 2, precio: 2600, c: { piel: '#2f2a38', pelo: '#1b1722', camisa: '#2f2a38', pantalonColor: '#262230', zapato: '#8a8f9e', pintura: '#2b2230', pintura2: '#ff2b3a' } },
  ],
};
const BASE_PERSONAJES = PERSONAJES.map(p => ({ ...p }));
const TITULOS = ['PELABOLAS', 'CHAMITO', 'PANA', 'COMPA', 'MANITO', 'BROTHER', 'MAESTRO', 'EL JEFE', 'EL PRAN', 'DUEÑO DEL BARRIO', 'LEYENDA', 'EL MÁS PIOLA'];
const NIVEL_JUGADOR_MAX = 60;
const xpNivel = n => Math.round(220 * Math.pow(n, 1.3));
const tituloNivel = n => TITULOS[Math.min(TITULOS.length - 1, Math.floor((n - 1) / 4))];

const MISION_TIPOS = [
  { t: 'monedas', txt: n => `Recoge ${n} bolos`, base: 80, paso: 30 },
  { t: 'distancia', txt: n => `Recorre ${n} metros sin que te agarren`, base: 1500, paso: 600 },
  { t: 'saltos', txt: n => `Salta ${n} veces, ¡con flow!`, base: 20, paso: 8 },
  { t: 'derrapes', txt: n => `Derrapa ${n} veces como un campeón`, base: 12, paso: 5 },
  { t: 'poderes', txt: n => `Agarra ${n} potenciadores`, base: 5, paso: 2 },
  { t: 'pelo', txt: n => `Pasa "por un pelo" ${n} veces`, base: 4, paso: 2 },
  { t: 'esquives', txt: n => `Esquiva ${n} cosas: ¡viene la ley!`, base: 25, paso: 10 },
  { t: 'partidas', txt: n => `Échate ${n} fugas`, base: 3, paso: 1 },
  { t: 'puntos', txt: n => `Haz ${n} puntos en una sola fuga`, base: 1500, paso: 900, unica: true },
];

/* ---------- Guardado ---------- */
function progresoBase() {
  return {
    bolos: 0, xp: 0, nivel: 1, mult: 1, cajas: 0, abiertas: 0,
    poderes: { iman: 1, turbo: 1, doble: 1, casco: 1 },
    pilotos: { malandrito: 1 }, skins: {}, skinSel: {},
    arranques: { turbo: 0, doble: 0 },
    misiones: [], diario: { ultimo: '', racha: 0 },
    radio: { pistas: { calle: true }, sel: 'calle' },
    motos: { pos: { propia: true }, niv: {}, sel: 'propia' },
    mejorDist: 0,
    rivales: 0,            // cuántos de los 50 rivales has superado (el más lejano)
  };
}
function cargarProgreso() {
  const base = progresoBase();
  try {
    const g = JSON.parse(localStorage.getItem('malandrito_progreso') || 'null');
    if (g && typeof g === 'object') {
      for (const k in base) if (g[k] !== undefined && typeof g[k] === typeof base[k]) base[k] = g[k];
      for (const k of ['poderes', 'arranques', 'pilotos', 'skins', 'skinSel', 'diario'])
        base[k] = { ...progresoBase()[k], ...(g[k] || {}) };
      if (!Array.isArray(base.misiones)) base.misiones = [];
      if (g.radio && typeof g.radio === 'object') base.radio = { pistas: { calle: true, ...(g.radio.pistas || {}) }, sel: typeof g.radio.sel === 'string' ? g.radio.sel : 'calle' };
      if (!base.radio.pistas[base.radio.sel]) base.radio.sel = 'calle';
      if (g.motos && typeof g.motos === 'object') base.motos = { pos: { propia: true, ...(g.motos.pos || {}) }, niv: { ...(g.motos.niv || {}) }, sel: typeof g.motos.sel === 'string' ? g.motos.sel : 'propia' };
      if (!base.motos.pos[base.motos.sel]) base.motos.sel = 'propia';
    }
  } catch (e) {}
  return base;
}
const PROG = cargarProgreso();
sonido.genero = GENERO(PROG.radio.sel).id;
function guardarProgreso() { try { localStorage.setItem('malandrito_progreso', JSON.stringify(PROG)); } catch (e) {} }

/** Aplica las skins elegidas modificando los personajes en el sitio (todo el dibujo sigue igual). */
function aplicarSkins() {
  PERSONAJES.forEach((p, i) => {
    Object.keys(p).forEach(k => delete p[k]);
    Object.assign(p, BASE_PERSONAJES[i]);
    const s = (SKINS[p.id] || []).find(q => q.id === PROG.skinSel[p.id] && PROG.skins[p.id + ':' + q.id]);
    p.skinId = s ? s.id : '';
    if (s) Object.assign(p, s.c);
    const m = MOTO(PROG.motos.sel);
    if (m.vehiculo && PROG.motos.pos[m.id]) {
      Object.assign(p, { vehiculo: m.vehiculo, pintura: m.pintura, pintura2: m.pintura2, placa: m.placa, motorTono: m.tono, moto: m.nombre, motoId: m.id });
    }
  });
}
aplicarSkins();

function nuevasMisiones() {
  const tipos = mezclar(MISION_TIPOS.slice()).slice(0, 3);
  return tipos.map(d => {
    const meta = Math.round((d.base + d.paso * (PROG.mult - 1)) / (d.base > 200 ? 50 : 1)) * (d.base > 200 ? 50 : 1);
    return { t: d.t, meta, p: 0, rec: 120 + 40 * PROG.mult, hecha: false };
  });
}
if (!PROG.misiones.length) { PROG.misiones = nuevasMisiones(); guardarProgreso(); }

const hoyTexto = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const PREMIOS_DIARIOS = [{ b: 100 }, { b: 150 }, { caja: 1 }, { b: 250 }, { b: 400 }, { caja: 1 }, { b: 1000 }];

/** Premios posibles de la Caja CLAP (p = probabilidad relativa). */
const PREMIOS_CAJA = [
  { p: 26, tipo: 'bolos', n: 80, nom: 'HARINA DE MAÍZ', col: '#f2e3a1' },
  { p: 22, tipo: 'bolos', n: 120, nom: 'ARROZ', col: '#f4f0e6' },
  { p: 16, tipo: 'bolos', n: 180, nom: 'CARAOTAS NEGRAS', col: '#4a3040' },
  { p: 10, tipo: 'bolos', n: 250, nom: 'ACEITE', col: '#e8c13a' },
  { p: 6, tipo: 'bolos', n: 400, nom: 'CAFÉ', col: '#7a4526' },
  { p: 3, tipo: 'bolos', n: 800, nom: 'QUESO DE MANO', col: '#ffe9a8' },
  { p: 1, tipo: 'bolos', n: 3000, nom: '¡EL PREMIO GORDO!', col: '#ffd23f' },
  { p: 8, tipo: 'arranque' },
  { p: 8, tipo: 'xp', n: 250 },
  { p: 6, tipo: 'skin' },
];

const PROGRESO = {
  /* ---------- Cuenta de bolos ---------- */
  puedePagar(n) { return PROG.bolos >= n; },
  pagar(n) {
    if (PROG.bolos < n) { this.avisar(`Te faltan ${n - PROG.bolos} bolos, mi pana`); sonido.efecto('derrape'); this.sacudida = 8; return false; }
    PROG.bolos -= n; guardarProgreso(); return true;
  },
  avisar(t) { this.aviso = { t, hasta: performance.now() + 2300 }; },
  celebrar(x, y, color) {
    this.explotar(x, y, color, 26, 300); this.explotar(x, y, '#ffd23f', 14, 240, 'chispa');
    this.explotar(x, y, '#ffffff', 1, 200, 'anillo'); sonido.efecto('fajo');
  },

  /* ---------- Compras ---------- */
  tieneP(id) { return !!PROG.pilotos[id]; },
  nivelP(id) { return PROG.pilotos[id] || 0; },
  comprarPiloto(p) {
    if (this.tieneP(p.id) || !this.pagar(PRECIO_PILOTO[p.id])) return;
    PROG.pilotos[p.id] = 1; guardarProgreso(); this.elegir(p);
    this.avisar(`¡${p.nombre} ya es tuyo!`); this.celebrar(W * .31, H * .5, p.color);
  },
  subirPiloto(p) {
    const n = this.nivelP(p.id);
    if (n >= NIVEL_PILOTO_MAX || !this.pagar(COSTO_PILOTO[n - 1])) return;
    PROG.pilotos[p.id] = n + 1; guardarProgreso();
    this.avisar(`${p.nombre} sube al nivel ${n + 1}: +${(n) * 8}% de bolos`); this.celebrar(W / 2, H * .5, p.color);
  },
  subirPoder(tipo) {
    const n = PROG.poderes[tipo];
    if (n >= NIVEL_PODER_MAX || !this.pagar(COSTO_PODER[n - 1])) return;
    PROG.poderes[tipo] = n + 1; guardarProgreso();
    sonido.efecto('poder', tipo); this.avisar(`${POTENCIADORES[tipo].nombre} nivel ${n + 1}`);
    this.celebrar(W / 2, H * .5, POTENCIADORES[tipo].color);
  },
  comprarArranque(k) {
    if (!this.pagar(ARRANQUES[k].precio)) return;
    PROG.arranques[k]++; guardarProgreso(); this.avisar(`${ARRANQUES[k].nombre} +1`); sonido.efecto('fajo');
  },
  tieneSkin(pid, sid) { return !!PROG.skins[pid + ':' + sid]; },
  equiparSkin(pid, sid) {            // sid '' = original
    PROG.skinSel[pid] = sid; guardarProgreso(); aplicarSkins();
    ARTE.retratos = {}; this.pop = 1;
    const p = PERSONAJES.find(q => q.id === pid); sonido.efecto('firma', pid);
    this.explotar(W / 2, H * .45, p.color, 1, 200, 'anillo');
  },
  comprarSkin(pid, s) {
    if (this.tieneSkin(pid, s.id) || !this.pagar(s.precio)) return;
    PROG.skins[pid + ':' + s.id] = true; guardarProgreso();
    this.equiparSkin(pid, s.id); this.avisar(`¡Skin ${s.nombre} desbloqueada!`); this.celebrar(W / 2, H * .45, '#ffd23f');
  },

  /* ---------- Partida: contadores, arranque y cierre ---------- */
  nuevasEstadisticas() { return { monedas: 0, saltos: 0, derrapes: 0, poderes: 0, pelo: 0, esquives: 0 }; },
  multPuntos() { return PROG.mult; },
  motoActual() { return MOTO(PROG.motos.sel); },
  nivelMoto(id) { return PROG.motos.pos[id] ? (PROG.motos.niv[id] || 1) : 0; },
  /** Ventaja de la moto en uso (fracción, p. ej. .2 = +20%) para el tipo de perk. */
  perkMoto(tipo) { const m = this.motoActual(); return m.perk === tipo ? m.val * this.nivelMoto(m.id) / 100 : 0; },
  duracionActual(tipo) { return duracionPoder(tipo, PROG.poderes[tipo] || 1) * (1 + this.perkMoto('poder')); },
  multDoble() { return (PROG.poderes.doble || 1) >= NIVEL_PODER_MAX ? 3 : 2; },
  alcanceIman() { return (20 + 4 * ((PROG.poderes.iman || 1) - 1)) * (1 + this.perkMoto('iman')); },

  /** Gasta un arranque comprado (si hay) al empezar la partida. */
  usarArranque() {
    for (const k of ['turbo', 'doble']) {
      if (PROG.arranques[k] > 0) {
        PROG.arranques[k]--; guardarProgreso();
        const a = ARRANQUES[k];
        this.activos[a.poder] = a.seg; this.duracionMax[a.poder] = a.seg;
        this.flotar('¡' + a.nombre + '!', W / 2, HORIZONTE + 130, a.color);
        return;
      }
    }
  },

  /** Cierra la partida: puntos finales con multiplicador, bolos, experiencia, misiones. */
  cerrarPartida() {
    PROG.mejorDist = Math.max(PROG.mejorDist || 0, Math.floor(this.distancia));
    const e = this.est, mult = PROG.mult;
    this.puntos = Math.floor(this.puntos * mult);
    const pj = this.personaje, nivelPj = this.nivelP(pj.id) || 1;
    const r = this.resumen = { mult, bolos: 0, xp: 0, subidas: [], misiones: [], cajas: 0, nivelPj };
    r.bolos = Math.floor((this.contadorMonedas + this.puntos / 60) * (1 + .08 * (nivelPj - 1) + this.perkMoto('bolos')));
    r.xp = Math.floor((Math.floor(this.puntos / 18) + this.contadorMonedas * 2) * (1 + this.perkMoto('xp')));
    r.nivelAntes = PROG.nivel;

    // Misiones
    const total = { ...e, distancia: Math.floor(this.distancia), puntos: this.puntos, partidas: 1 };
    for (const m of PROG.misiones) {
      if (m.hecha) continue;
      const def = MISION_TIPOS.find(d => d.t === m.t);
      m.p = def.unica ? Math.max(m.p, total[m.t] || 0) : m.p + (total[m.t] || 0);
      if (m.p >= m.meta) { m.hecha = true; m.p = m.meta; r.misiones.push({ txt: def.txt(m.meta), rec: m.rec }); r.bolos += m.rec; r.xp += 100; }
    }
    r.subeMult = false;
    if (PROG.misiones.every(m => m.hecha)) {
      if (PROG.mult < MULT_MAX) PROG.mult++;
      PROG.cajas++; r.cajas++; r.subeMult = true; r.mult2 = PROG.mult;
      PROG.misiones = nuevasMisiones();
    }

    PROG.bolos += r.bolos;
    PROG.xp += r.xp;
    while (PROG.nivel < NIVEL_JUGADOR_MAX && PROG.xp >= xpNivel(PROG.nivel)) {
      PROG.xp -= xpNivel(PROG.nivel); PROG.nivel++;
      const b = 120 + 30 * PROG.nivel, caja = PROG.nivel % 5 === 0;
      PROG.bolos += b; if (caja) { PROG.cajas++; r.cajas++; }
      r.subidas.push({ n: PROG.nivel, b, caja, titulo: tituloNivel(PROG.nivel) });
    }
    guardarProgreso();
  },

  /* ---------- Premio diario ---------- */
  diarioListo() { return PROG.diario.ultimo !== hoyTexto(); },
  diarioRacha() {      // día que toca (0-6)
    const ayer = new Date(); ayer.setDate(ayer.getDate() - 1);
    return PROG.diario.ultimo === hoyTexto(ayer) ? PROG.diario.racha % 7 : 0;
  },
  cobrarDiario() {
    if (!this.diarioListo()) return;
    const dia = this.diarioRacha(), pr = PREMIOS_DIARIOS[dia];
    PROG.diario = { ultimo: hoyTexto(), racha: dia + 1 };
    if (pr.b) PROG.bolos += pr.b; if (pr.caja) PROG.cajas++;
    guardarProgreso();
    this.avisar(pr.b ? `¡Día ${dia + 1}! +${pr.b} bolos` : `¡Día ${dia + 1}! Te ganaste una CAJA CLAP`);
    this.celebrar(W / 2, H * .55, '#ffd23f');
  },

  /* ---------- Caja CLAP ---------- */
  abrirCaja() {
    const c = this.caja;
    if (c.fase !== 'espera') return;
    if (PROG.cajas > 0) PROG.cajas--;
    else if (!this.pagar(PRECIO_CAJA)) return;
    guardarProgreso();
    c.fase = 'tiembla'; c.t = 0; c.premio = this.sortearPremio(); c.tics = 0;
  },
  sortearPremio() {
    const lista = PREMIOS_CAJA.filter(q => q.tipo !== 'skin' || this.skinsLibres().length);
    let r = Math.random() * lista.reduce((s, q) => s + q.p, 0), q = lista[0];
    for (const x of lista) { if ((r -= x.p) < 0) { q = x; break; } }
    const pr = { ...q };
    if (q.tipo === 'arranque') {
      const k = Math.random() < .5 ? 'turbo' : 'doble';
      pr.k = k; pr.nom = ARRANQUES[k].nombre + ' x2'; pr.col = ARRANQUES[k].color;
    } else if (q.tipo === 'xp') { pr.nom = '¡TE SUBIÓ LA FAMA!'; pr.col = '#b48cff'; }
    else if (q.tipo === 'skin') {
      const s = elegir(this.skinsLibres()); pr.pid = s.pid; pr.sid = s.id; pr.sk = s; pr.nom = 'SKIN ' + s.nombre; pr.col = '#ff7bd0';
    }
    return pr;
  },
  skinsLibres() {
    const l = [];
    for (const pid in SKINS) for (const s of SKINS[pid]) if (!this.tieneSkin(pid, s.id)) l.push({ ...s, pid });
    return l;
  },
  aplicarPremio(pr) {
    if (pr.tipo === 'bolos') PROG.bolos += pr.n;
    else if (pr.tipo === 'arranque') PROG.arranques[pr.k] += 2;
    else if (pr.tipo === 'xp') {
      PROG.xp += pr.n;
      while (PROG.nivel < NIVEL_JUGADOR_MAX && PROG.xp >= xpNivel(PROG.nivel)) { PROG.xp -= xpNivel(PROG.nivel); PROG.nivel++; PROG.bolos += 120 + 30 * PROG.nivel; }
    } else if (pr.tipo === 'skin') { PROG.skins[pr.pid + ':' + pr.sid] = true; }
    PROG.abiertas++; guardarProgreso();
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(PROGRESO));
