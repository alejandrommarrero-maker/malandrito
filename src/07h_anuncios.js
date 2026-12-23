/* =====================================================================
   19. ANUNCIOS (Google AdMob) y SEGUNDA OPORTUNIDAD
   - En la app de Android usa el plugin de AdMob (Capacitor).
   - En la web NO hay anuncios (a menos que abras la página con ?ads=sim,
     que muestra un anuncio de mentira para probar).
   - Los IDs de abajo son de PRUEBA de Google: cámbialos por los tuyos.
   ===================================================================== */
const ADS_CONFIG = {
  prueba: true,                                           // pon false cuando uses tus IDs reales
  appId: 'ca-app-pub-3940256099942544~3347511713',         // ID de la APP en AdMob
  recompensado: 'ca-app-pub-3940256099942544/5224354917',  // bloque de video con recompensa
  intersticial: 'ca-app-pub-3940256099942544/1033173712',  // bloque intersticial
  primerasSinAnuncio: 2,        // partidas sin intersticial al instalar
  cadaPartidas: 3,              // un intersticial cada N partidas
  minSegIntersticial: 150,      // y nunca antes de estos segundos
  esperaBolosGratis: 180,       // segundos entre videos de bolos gratis
  esperaCajaGratis: 420,        // segundos entre cajas gratis
  segundosRevivir: 6,           // tiempo para decidir la segunda oportunidad
};

const ANUNCIOS = {
  modo: 'ninguno',              // 'nativo' | 'sim' | 'ninguno'
  AdMob: null, ocupado: false, partidas: 0, ultimaInter: 0, ultimaRecompensa: 0, ultimaPartidaInter: 0,
  get activo() { return this.modo !== 'ninguno'; },

  iniciar() {
    const cap = window.Capacitor;
    const AdMob = cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins && cap.Plugins.AdMob;
    if (AdMob) {
      this.AdMob = AdMob; this.modo = 'nativo';
      (async () => {
        try {
          await AdMob.initialize({ initializeForTesting: ADS_CONFIG.prueba });
          try {                                            // consentimiento (UE/Reino Unido) y privacidad
            const info = await AdMob.requestConsentInfo();
            if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') await AdMob.showConsentForm();
          } catch (e) {}
        } catch (e) { this.modo = 'ninguno'; }
      })();
    } else {
      let sim = false;
      try { sim = /[?&]ads=sim/.test(location.search) || localStorage.getItem('malandrito_ads_sim') === '1'; } catch (e) {}
      if (sim) this.modo = 'sim';
    }
  },

  /** Muestra un video con recompensa. Devuelve true si el jugador lo vio completo. */
  async recompensa() {
    if (this.ocupado || !this.activo) return false;
    this.ocupado = true;
    try {
      if (this.modo === 'sim') return await juego.anuncioSimulado('video');
      const A = this.AdMob; let gano = false;
      sonido.suspender();
      const h = await A.addListener('onRewardedVideoAdReward', () => { gano = true; });
      try {
        await A.prepareRewardVideoAd({ adId: ADS_CONFIG.recompensado, isTesting: ADS_CONFIG.prueba });
        const r = await A.showRewardVideoAd();
        if (r && (r.amount !== undefined || r.type !== undefined)) gano = true;
      } finally { try { h.remove(); } catch (e) {} }
      if (gano) this.ultimaRecompensa = Date.now();
      return gano;
    } catch (e) { return false; }
    finally { this.ocupado = false; if (this.modo === 'nativo') sonido.activar(); }
  },

  /** Anuncio entre partidas (con límites para no molestar). */
  toca() {
    if (!this.activo || this.ocupado) return false;
    const ahora = Date.now();
    return this.partidas > ADS_CONFIG.primerasSinAnuncio &&
      this.partidas - this.ultimaPartidaInter >= ADS_CONFIG.cadaPartidas &&
      ahora - this.ultimaInter > ADS_CONFIG.minSegIntersticial * 1000 &&
      ahora - this.ultimaRecompensa > 90000;
  },
  async intersticial() {
    this.ocupado = true; this.ultimaInter = Date.now(); this.ultimaPartidaInter = this.partidas;
    try {
      if (this.modo === 'sim') await juego.anuncioSimulado('inter');
      else {
        sonido.suspender();
        await this.AdMob.prepareInterstitial({ adId: ADS_CONFIG.intersticial, isTesting: ADS_CONFIG.prueba });
        await this.AdMob.showInterstitial();
      }
    } catch (e) {}
    finally { this.ocupado = false; if (this.modo === 'nativo') sonido.activar(); }
  },

  /* ----- Tiempos de espera guardados ----- */
  espera(clave) {
    let t = 0; try { t = +(JSON.parse(localStorage.getItem('malandrito_ads_cd') || '{}')[clave] || 0); } catch (e) {}
    return Math.max(0, Math.ceil((t - Date.now()) / 1000));
  },
  fijarEspera(clave, seg) {
    let o = {}; try { o = JSON.parse(localStorage.getItem('malandrito_ads_cd') || '{}'); } catch (e) {}
    o[clave] = Date.now() + seg * 1000; try { localStorage.setItem('malandrito_ads_cd', JSON.stringify(o)); } catch (e) {}
  },
};
ANUNCIOS.iniciar();

const ANUN = {
  /* ---------- Recompensas por video ---------- */
  premioBolosGratis() { return 300 + 40 * Math.min(40, PROG.nivel); },
  verVideoBolos() {
    const w = ANUNCIOS.espera('bolos'); if (w > 0) { this.avisar(`Otro video en ${Math.floor(w / 60)}:${String(w % 60).padStart(2, '0')}`); return; }
    ANUNCIOS.recompensa().then(ok => {
      if (!ok) { this.avisar('No hay video disponible ahora'); return; }
      const n = this.premioBolosGratis(); PROG.bolos += n; guardarProgreso(); ANUNCIOS.fijarEspera('bolos', ADS_CONFIG.esperaBolosGratis);
      this.avisar(`¡+${n} bolos gratis!`); sonido.efecto('fajo');
    });
  },
  verVideoDoble() {
    const r = this.resumen; if (!r || this.finDoblado) return;
    ANUNCIOS.recompensa().then(ok => {
      if (!ok) { this.avisar('No hay video disponible ahora'); return; }
      this.finDoblado = true; PROG.bolos += r.bolos; r.bolos *= 2; guardarProgreso(); sonido.efecto('fajo');
      this.flotar(`¡BOLOS x2!  +${r.bolos / 2}`, W / 2, H * .3, '#ffd23f');
    });
  },
  verVideoCaja() {
    if (this.finCaja) return;
    const w = ANUNCIOS.espera('caja'); if (w > 0) { this.avisar(`Otra caja gratis en ${Math.floor(w / 60)}:${String(w % 60).padStart(2, '0')}`); return; }
    ANUNCIOS.recompensa().then(ok => {
      if (!ok) { this.avisar('No hay video disponible ahora'); return; }
      this.finCaja = true; PROG.cajas++; guardarProgreso(); ANUNCIOS.fijarEspera('caja', ADS_CONFIG.esperaCajaGratis); sonido.efecto('cajaAbre');
      this.flotar('¡CAJA CLAP GRATIS!', W / 2, H * .3, '#ff8a7a');
    });
  },
  botonesVideoFin(c) {
    const r = this.resumen; if (!r || !ANUNCIOS.activo) return;
    const caja = ANUNCIOS.espera('caja');
    if (this.finDoblado) this.etiquetaEstado('¡BOLOS DOBLES!', W / 2 - 100, c + 290, 190, 44, '#7dffb0');
    else this.botonUI(`▶ VIDEO: BOLOS x2`, W / 2 - 100, c + 290, 190, 44, () => this.verVideoDoble(), 'verde', 13);
    if (this.finCaja) this.etiquetaEstado('¡CAJA RECLAMADA!', W / 2 + 100, c + 290, 190, 44, '#7dffb0');
    else this.botonUI(caja > 0 ? `CAJA en ${Math.floor(caja / 60)}:${String(caja % 60).padStart(2, '0')}` : '▶ VIDEO: CAJA CLAP', W / 2 + 100, c + 290, 190, 44, () => this.verVideoCaja(), caja > 0 ? 'oscuro' : 'azul', 13);
  },
  botonVideoTienda() {
    const w = ANUNCIOS.espera('bolos');
    this.botonUI(w > 0 ? `Otro video en ${Math.floor(w / 60)}:${String(w % 60).padStart(2, '0')}` : `▶ VIDEO: +${this.premioBolosGratis()} BOLOS GRATIS`, W / 2, 117, 290, 28, () => this.verVideoBolos(), w > 0 ? 'oscuro' : 'verde', 12);
  },

  /* ---------- Intersticial antes de empezar otra partida ---------- */
  mostrarIntersticial(luego) { ANUNCIOS.intersticial().then(luego); },

  /* ---------- Segunda oportunidad ---------- */
  ofertaRevivir() { return ANUNCIOS.activo && !this.revivido && this.distancia > 120 && !ANUNCIOS.ocupado; },
  verVideoRevivir() {
    if (this.estado !== 'revivir' || ANUNCIOS.ocupado) return;
    ANUNCIOS.recompensa().then(ok => { if (ok) this.revivir(); else if (this.estado === 'revivir') this.tRevivir = Math.max(this.tRevivir, ADS_CONFIG.segundosRevivir - 1.5); });
  },
  revivir() {
    this.revivido = true; this.estado = 'jugando'; this.tChoque = 0; this.camaraLenta = 0;
    const j = this.jugador;
    j.invulnerable = 3.2; j.y = 0; j.vy = 0;
    this.obstaculos = this.obstaculos.filter(o => o.z > 60 || o.z < -3);
    this.velocidad = Math.max(CONFIG.VEL_INICIAL, this.velocidad * .75);
    this.activos.casco = Math.max(this.activos.casco || 0, 3);
    const q = proyectar(j.x, 40, 0);
    this.explotar(q.x, q.y, '#7fe3ff', 1, 320, 'anillo'); this.explotar(q.x, q.y, '#bff1ff', 24, 360, 'chispa');
    this.flotar('¡SEGUNDA OPORTUNIDAD!', W / 2, HORIZONTE + 96, '#4cc9f0'); sonido.efecto('poder', 'casco');
    this.intro = null;
  },
  dibujarRevivir() {
    const e = suave(this.tRevivir / .35), resta = Math.max(0, ADS_CONFIG.segundosRevivir - this.tRevivir), t = this.tiempoAnim;
    ctx.fillStyle = `rgba(10,2,24,${.6 * e})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(0, (1 - e) * 120); ctx.globalAlpha = e;
    this.titular('¡SEGUNDA OPORTUNIDAD!', 190, 34, ['#ffffff', '#7fe3ff', '#1f8ad6']);
    const cx = W / 2, cy = 330;
    luz(cx, cy, 130, '#4cc9f0', .25 + .1 * Math.sin(t * 6), 40);
    ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.beginPath(); ctx.arc(cx, cy, 70, 0, TAU); ctx.stroke();
    ctx.strokeStyle = resta < 2 ? '#ff5a7d' : '#4cc9f0'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, 70, -Math.PI / 2, -Math.PI / 2 + TAU * (resta / ADS_CONFIG.segundosRevivir)); ctx.stroke();
    texto(String(Math.ceil(resta)), cx, cy + 2, 64, '#fff', 'center', ctx, true);
    texto(`${Math.floor(this.puntos)} puntos  ·  ${Math.floor(this.distancia)} m`, cx, 430, 18, '#ffd23f');
    texto('Mira un video corto y sigue corriendo', cx, 462, 15, '#e6dcff');
    texto('con casco de regalo y sin perder tu avance', cx, 484, 13, '#9bf6ff');
    const pulso = 1 + .04 * Math.sin(t * 8);
    ctx.save(); ctx.translate(cx, 560); ctx.scale(pulso, pulso); ctx.translate(-cx, -560);
    this.botonUI('▶  VER VIDEO Y SEGUIR', cx, 560, 340, 66, () => this.verVideoRevivir(), 'verde', 22);
    ctx.restore();
    this.botonUI('NO, GRACIAS', cx, 640, 220, 44, () => { if (!ANUNCIOS.ocupado) this.tRevivir = 99; }, 'oscuro', 16);
    ctx.restore();
  },

  /* ---------- Anuncio de mentira (solo con ?ads=sim, para probar) ---------- */
  anuncioSimulado(tipo) {
    return new Promise(res => { this.anuncioSim = { tipo, t: 0, dur: tipo === 'video' ? 5 : 3, res }; });
  },
  cerrarAnuncioSim(forzar) {
    const a = this.anuncioSim; if (!a || (!forzar && a.t < a.dur)) return;
    this.anuncioSim = null; a.res(a.tipo === 'video' ? a.t >= a.dur : true);
  },
  dibujarAnuncioSim() {
    const a = this.anuncioSim; if (!a) return;
    this.zonas = [];
    ctx.fillStyle = '#0a0a12'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = degradado(ctx, 0, 140, 0, 700, [[0, '#1d2b64'], [1, '#f8cdda']]); ctx.fillRect(30, 140, W - 60, 560);
    texto('ANUNCIO DE PRUEBA', W / 2, 400, 28, '#fff', 'center', ctx, true);
    texto(a.tipo === 'video' ? 'Aquí iría un video de AdMob' : 'Aquí iría un anuncio entre partidas', W / 2, 440, 14, '#e6dcff');
    const resta = Math.max(0, Math.ceil(a.dur - a.t));
    if (a.t < a.dur) texto(`Recompensa en ${resta} s`, W / 2, 760, 18, '#ffd23f');
    else this.botonUI(a.tipo === 'video' ? 'CERRAR Y RECLAMAR' : 'CERRAR', W / 2, 760, 300, 56, () => this.cerrarAnuncioSim(), 'verde', 20);
    if (a.tipo === 'video') this.botonUI('SALIR SIN PREMIO', W / 2, 820, 200, 32, () => this.cerrarAnuncioSim(true), 'oscuro', 12);
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(ANUN));
