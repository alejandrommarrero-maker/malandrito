/* =====================================================================
   SONIDO Y MÚSICA (todo sintetizado con Web Audio, sin archivos)
   ===================================================================== */
const VOLUMEN = {
  general: 0.9,
  musica: 0.42,      // baja o sube la música
  efectos: 0.8,      // motor, sirenas, monedas, golpes...
};

/** Nota MIDI -> frecuencia en Hz. */
const nota = m => 440 * Math.pow(2, (m - 69) / 12);

/* Música original: 4 compases (La menor, Fa, Do, Sol) con ritmo urbano. */
const ACORDES = [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]];
const BAJOS = [33, 29, 36, 31];
const MELODIA = [
  { 0: 76, 3: 72, 6: 69, 8: 72, 11: 74, 14: 76 },
  { 0: 77, 3: 72, 6: 69, 10: 72, 12: 74 },
  { 0: 76, 3: 79, 6: 76, 8: 72, 11: 74, 14: 76 },
  { 0: 74, 3: 71, 6: 67, 10: 71, 12: 74, 14: 71 },
];

class Sonido {
  constructor() {
    this.ac = null;
    this.silencio = false;
    try { this.silencio = localStorage.getItem('malandrito_silencio') === '1'; } catch (e) {}
    this.paso = 0; this.proximoPaso = 0;
    this.marcha = 0; this.racha = 0; this.ultimaMoneda = 0;
    this.tFin = 0;
  }

  /** Los navegadores solo permiten audio tras un toque o una tecla. */
  activar() {
    const Contexto = window.AudioContext || window.webkitAudioContext;
    if (!Contexto) return;
    if (!this.ac) {
      try { this.ac = new Contexto(); this.montar(); } catch (e) { this.ac = null; return; }
    }
    if (this.ac.state !== 'running' && !document.hidden) this.ac.resume().catch(() => {});
  }
  suspender() { if (this.ac && this.ac.state === 'running') this.ac.suspend().catch(() => {}); }

  alternar() {
    this.silencio = !this.silencio;
    try { localStorage.setItem('malandrito_silencio', this.silencio ? '1' : '0'); } catch (e) {}
    this.activar();
    if (this.ac) this.fijar(this.general.gain, this.silencio ? 0 : VOLUMEN.general, .02);
  }

  /* ---------- Construcción de la mezcla ---------- */
  ganancia(valor, destino) {
    const g = this.ac.createGain(); g.gain.value = valor; g.connect(destino); return g;
  }
  filtro(tipo, f, q, destino) {
    const n = this.ac.createBiquadFilter(); n.type = tipo; n.frequency.value = f; n.Q.value = q; n.connect(destino); return n;
  }
  oscilador(tipo, f, destino) {
    const o = this.ac.createOscillator(); o.type = tipo; o.frequency.value = f; o.connect(destino); o.start(); return o;
  }
  bucleRuido(destino) {
    const s = this.ac.createBufferSource(); s.buffer = this.bufferRuido; s.loop = true; s.connect(destino); s.start(); return s;
  }
  paneo(destino) {
    if (!this.ac.createStereoPanner) return this.ganancia(1, destino);
    const p = this.ac.createStereoPanner(); p.connect(destino); return p;
  }
  fijar(param, valor, suavidad = .06) { param.setTargetAtTime(valor, this.ac.currentTime, suavidad); }

  montar() {
    const ac = this.ac;
    const compresor = ac.createDynamicsCompressor();
    compresor.threshold.value = -14; compresor.ratio.value = 6;
    compresor.connect(ac.destination);
    this.salida = compresor;
    this.general = this.ganancia(this.silencio ? 0 : VOLUMEN.general, compresor);
    this.efectos = this.ganancia(VOLUMEN.efectos, this.general);
    // La música pasa por un filtro: en cámara lenta suena "bajo el agua"
    this.filtroMusica = this.filtro('lowpass', 16000, .5, this.general);
    this.musica = this.ganancia(0, this.filtroMusica);
    // Eco para la melodía
    this.eco = ac.createDelay(1); this.eco.delayTime.value = .31;
    const vuelta = this.ganancia(.32, this.eco);
    this.eco.connect(vuelta);
    this.eco.connect(this.ganancia(.5, this.musica));

    this.bufferRuido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const datos = this.bufferRuido.getChannelData(0);
    for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;

    this.montarMotor();
    this.montarContinuos();
  }

  montarMotor() {
    this.motorVol = this.ganancia(0, this.efectos);
    this.motorFiltro = this.filtro('lowpass', 500, 3, this.motorVol);
    const pulso = this.ganancia(.75, this.motorFiltro);
    this.motor1 = this.oscilador('sawtooth', 70, pulso);
    this.motor2 = this.oscilador('square', 35, this.ganancia(.55, pulso));
    // Temblor que imita las explosiones del cilindro
    const profundidad = this.ac.createGain(); profundidad.gain.value = .25; profundidad.connect(pulso.gain);
    this.motorPulso = this.oscilador('sine', 24, profundidad);
  }

  montarContinuos() {
    // Derrape: chillido del caucho + metal raspando
    this.derrapeVol = this.ganancia(0, this.efectos);
    this.bucleRuido(this.filtro('bandpass', 2300, 7, this.ganancia(1.4, this.derrapeVol)));
    this.bucleRuido(this.filtro('highpass', 5200, .7, this.ganancia(.35, this.derrapeVol)));
    this.chillido = this.oscilador('sawtooth', 940, this.ganancia(.05, this.derrapeVol));
    // Viento y turbo
    this.vientoVol = this.ganancia(0, this.efectos);
    this.vientoFiltro = this.filtro('lowpass', 500, .8, this.vientoVol);
    this.bucleRuido(this.vientoFiltro);
    // Sirena policial: un oscilador barrido por otro más lento
    this.sirenaPan = this.paneo(this.efectos);
    this.sirenaVol = this.ganancia(0, this.sirenaPan);
    this.sirena = this.oscilador('square', 820, this.filtro('bandpass', 1100, 1.3, this.sirenaVol));
    const barrido = this.ac.createGain(); barrido.gain.value = 260; barrido.connect(this.sirena.frequency);
    this.sirenaRitmo = this.oscilador('triangle', .55, barrido);
    // Helicóptero: ruido grave cortado por las aspas
    this.heliPan = this.paneo(this.efectos);
    this.heliVol = this.ganancia(0, this.heliPan);
    const aspas = this.ganancia(.5, this.heliVol);
    this.bucleRuido(this.filtro('lowpass', 240, 1.5, aspas));
    const corte = this.ac.createGain(); corte.gain.value = .5; corte.connect(aspas.gain);
    this.oscilador('square', 13, corte);
  }

  /* ---------- Piezas básicas para efectos ---------- */
  tono({ f, f2 = null, tipo = 'sine', dur = .15, vol = .2, en = 0, bus = this.efectos, ataque = .005, cuando = null }) {
    const t = (cuando === null ? this.ac.currentTime : cuando) + en;
    const o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(bus);
    o.start(t); o.stop(t + dur + .03);
    return g;
  }
  golpeRuido({ dur = .2, vol = .3, tipo = 'bandpass', f = 1000, f2 = null, q = 1, en = 0, bus = this.efectos, ataque = .004, cuando = null }) {
    const t = (cuando === null ? this.ac.currentTime : cuando) + en;
    const s = this.ac.createBufferSource(), n = this.ac.createBiquadFilter(), g = this.ac.createGain();
    s.buffer = this.bufferRuido; s.loop = true;
    n.type = tipo; n.Q.value = q; n.frequency.setValueAtTime(f, t);
    if (f2) n.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(n); n.connect(g); g.connect(bus);
    s.start(t, Math.random()); s.stop(t + dur + .03);
  }

  /* ---------- Efectos del juego ---------- */
  efecto(nombre, dato) {
    if (!this.ac || this.silencio || this.ac.state !== 'running') return;
    switch (nombre) {
      case 'logo':                           // sello de la marca
        this.tono({ f: 48, f2: 96, dur: 1.7, vol: .32, ataque: .5 });
        this.golpeRuido({ f: 200, f2: 3000, dur: 1.3, vol: .12, ataque: .9 });
        this.tono({ f: nota(52), tipo: 'sawtooth', dur: 1.3, vol: .08, en: 1.15, ataque: .03 });
        [64, 71, 76, 83, 88].forEach((m, i) => this.tono({ f: nota(m), tipo: 'triangle', dur: .55, vol: .12, en: 1.25 + i * .12 }));
        break;
      case 'arranque':                       // acelerón inicial y bocina
        this.tono({ f: 55, f2: 230, tipo: 'sawtooth', dur: .7, vol: .22, ataque: .08 });
        this.golpeRuido({ f: 300, f2: 2600, dur: .65, vol: .22 });
        this.tono({ f: 523, tipo: 'square', dur: .12, vol: .08, en: .05 });
        this.tono({ f: 784, tipo: 'square', dur: .18, vol: .08, en: .17 });
        this.marcha = 0;
        break;
      case 'carril':
        this.golpeRuido({ f: 600, f2: 2400, dur: .16, vol: .16, q: 1.5 });
        break;
      case 'salto':
        this.tono({ f: 130, f2: 390, tipo: 'sawtooth', dur: .3, vol: .12, ataque: .02 });
        this.golpeRuido({ f: 500, f2: 3000, dur: .3, vol: .17 });
        break;
      case 'aterrizaje':
        this.tono({ f: 150, f2: 45, dur: .2, vol: .45 });
        this.golpeRuido({ tipo: 'lowpass', f: 700, dur: .16, vol: .3 });
        break;
      case 'derrape':                        // la moto cae al asfalto
        this.tono({ f: 190, f2: 50, dur: .22, vol: .35 });
        this.golpeRuido({ f: 3400, f2: 900, dur: .55, vol: .35, q: 3 });
        for (let i = 0; i < 5; i++) this.tono({ f: azar(1500, 3800), tipo: 'square', dur: .05, vol: .04, en: i * .06 });
        break;
      case 'moneda': {                       // sube de tono si las recoges seguidas
        const ahora = this.ac.currentTime;
        this.racha = ahora - this.ultimaMoneda < .8 ? Math.min(10, this.racha + 1) : 0;
        this.ultimaMoneda = ahora;
        const base = nota(83 + this.racha);
        this.tono({ f: base, tipo: 'square', dur: .07, vol: .09 });
        this.tono({ f: base * 1.5, tipo: 'sine', dur: .22, vol: .18, en: .05 });
        break;
      }
      case 'fajo':                           // caja registradora
        this.golpeRuido({ tipo: 'highpass', f: 5000, dur: .1, vol: .22 });
        [76, 80, 83, 88].forEach((m, i) => this.tono({ f: nota(m), tipo: 'triangle', dur: .3, vol: .2, en: .05 + i * .055 }));
        break;
      case 'poder': {
        const escalas = { iman: [60, 64, 67, 72, 76], turbo: [55, 62, 67, 74, 79], doble: [72, 76, 72, 79, 84], casco: [64, 71, 76, 83, 88] };
        escalas[dato].forEach((m, i) => this.tono({ f: nota(m), tipo: dato === 'turbo' ? 'sawtooth' : 'square', dur: .2, vol: .1, en: i * .065 }));
        if (dato === 'turbo') this.golpeRuido({ f: 250, f2: 4500, dur: .9, vol: .35, ataque: .1 });
        break;
      }
      case 'trueno':                         // trueno lejano
        this.golpeRuido({ f: 120, f2: 40, dur: 1.4, vol: .22, ataque: .05 });
        this.tono({ f: 48, f2: 30, tipo: 'sawtooth', dur: 1.1, vol: .12, ataque: .1 });
        break;
      case 'tic':                            // la caja traquetea
        this.golpeRuido({ f: 700, f2: 1500, dur: .06, vol: .14, q: 2 });
        this.tono({ f: 260 + (dato || 0) * 45, tipo: 'square', dur: .05, vol: .06 });
        break;
      case 'cajaAbre':                       // ¡pop! y fanfarria
        this.golpeRuido({ f: 400, f2: 3000, dur: .25, vol: .3 });
        [72, 76, 79, 84, 88].forEach((m, i) => this.tono({ f: nota(m), tipo: 'triangle', dur: .3, vol: .16, en: .08 + i * .07 }));
        break;
      case 'finPoder':
        this.tono({ f: 520, f2: 260, tipo: 'triangle', dur: .25, vol: .12 });
        break;
      case 'bien':
        this.tono({ f: 660, f2: 990, tipo: 'triangle', dur: .14, vol: .13 });
        break;
      case 'porUnPelo':                      // golpe de cine en cámara lenta
        this.golpeRuido({ f: 4000, f2: 180, dur: .7, vol: .35, q: 2 });
        this.tono({ f: 90, f2: 35, dur: .6, vol: .4 });
        [81, 85, 88].forEach((m, i) => this.tono({ f: nota(m), dur: .45, vol: .12, en: .12 + i * .08 }));
        break;
      case 'disparo':                        // ráfaga policial a lo lejos
        for (let i = 0; i < 3; i++) {
          this.golpeRuido({ tipo: 'lowpass', f: 2600, f2: 300, dur: .11, vol: .2, en: i * .07 });
          this.tono({ f: 210, f2: 60, tipo: 'triangle', dur: .08, vol: .13, en: i * .07 });
        }
        break;
      case 'zumbido':                        // la bala pasa rozando
        this.tono({ f: 1800, f2: 320, tipo: 'sawtooth', dur: .2, vol: .09, ataque: .03 });
        this.golpeRuido({ f: 3200, f2: 700, dur: .2, vol: .15, q: 4 });
        break;
      case 'cascoRoto':
        this.golpeRuido({ tipo: 'highpass', f: 3000, dur: .45, vol: .4 });
        [1318, 1975, 2637, 3322].forEach((f, i) => this.tono({ f, tipo: 'triangle', dur: .4, vol: .12, en: i * .025 }));
        this.tono({ f: 160, f2: 50, dur: .3, vol: .5 });
        break;
      case 'choque':
        this.golpeRuido({ tipo: 'lowpass', f: 3500, f2: 90, dur: 1.1, vol: .7 });
        this.tono({ f: 120, f2: 28, dur: .9, vol: .6 });
        for (let i = 0; i < 9; i++) {        // piezas de metal rebotando
          this.tono({ f: azar(300, 1900), tipo: 'square', dur: azar(.05, .16), vol: .08, en: .08 + i * azar(.07, .11) });
          this.golpeRuido({ f: azar(900, 4000), q: 6, dur: .08, vol: .18, en: .1 + i * .1 });
        }
        break;
      case 'fin':
        [69, 65, 62, 57].forEach((m, i) => this.tono({ f: nota(m), tipo: 'sawtooth', dur: i === 3 ? .9 : .24, vol: .13, en: i * .22 }));
        break;
      case 'record':
        [72, 76, 79, 84, 79, 84].forEach((m, i) => this.tono({ f: nota(m), tipo: 'square', dur: .22, vol: .1, en: 1.1 + i * .1 }));
        for (let i = 0; i < 6; i++) this.golpeRuido({ tipo: 'highpass', f: 4000, dur: .18, vol: .14, en: 1.2 + i * .17 });
        break;
      case 'nivel':
        [67, 72, 76, 79].forEach((m, i) => this.tono({ f: nota(m), tipo: 'square', dur: .18, vol: .11, en: i * .09 }));
        break;
      case 'fuego':                          // fuegos artificiales lejanos
        this.golpeRuido({ tipo: 'lowpass', f: 900, f2: 120, dur: .5, vol: .09 });
        for (let i = 0; i < 5; i++) this.golpeRuido({ f: azar(2500, 6000), q: 8, dur: .04, vol: .07, en: .18 + i * azar(.03, .07) });
        break;
      case 'firma':                          // sonido propio de cada personaje
        if (dato === 'firulais') for (let i = 0; i < 2; i++) {
          this.tono({ f: 430, f2: 190, tipo: 'sawtooth', dur: .13, vol: .24, en: i * .17 });
          this.golpeRuido({ f: 900, q: 2, dur: .1, vol: .2, en: i * .17 });
        } else if (dato === 'barbero') for (let i = 0; i < 3; i++) this.golpeRuido({ tipo: 'highpass', f: 6000, dur: .045, vol: .3, en: i * .09 });
        else if (dato === 'gocha') for (let i = 0; i < 8; i++) this.golpeRuido({ f: azar(2500, 5200), q: 7, dur: .05, vol: .22, en: i * .035 });
        else if (dato === 'rosa') [1568, 2093, 1568, 2093].forEach((f, i) => this.tono({ f, tipo: 'triangle', dur: .14, vol: .13, en: i * .09 }));
        else if (dato === 'dj') { this.tono({ f: 1200, f2: 250, tipo: 'sawtooth', dur: .13, vol: .14 }); this.tono({ f: 250, f2: 1500, tipo: 'sawtooth', dur: .12, vol: .14, en: .13 }); }
        else if (dato === 'erick') [392, 523].forEach((f, i) => this.tono({ f, tipo: 'square', dur: .15, vol: .1, en: i * .13 }));
        else [659, 880, 1318].forEach((f, i) => this.tono({ f, tipo: 'triangle', dur: .1, vol: .13, en: i * .05 }));
        break;
      case 'boton':
        this.tono({ f: 440, f2: 880, tipo: 'triangle', dur: .1, vol: .15 });
        break;
    }
  }

  /* ---------- Actualización continua (se llama en cada fotograma) ---------- */
  actualizar(juego, dt) {
    if (!this.ac || this.ac.state !== 'running') return;
    const estado = juego.estado, jugando = estado === 'jugando', j = juego.jugador;
    const lento = juego.camaraLenta > 0 || estado === 'chocando';

    // Motor con cambios de marcha
    let volMotor = 0, volDerrape = 0, volViento = 0;
    if (jugando) {
      this.marcha = Math.min(4.999, this.marcha + dt * .2);
      const rpm = .45 + .55 * (this.marcha % 1);
      let f = (40 + rpm * 52 + juego.velocidad * 1.15) * juego.personaje.motorTono;
      if (!j.enSuelo) f += 38;                        // la rueda queda libre en el aire
      if (j.desliz > 0) f -= 22;
      if (juego.activo('turbo')) f *= 1.16;
      if (lento) f *= .55;
      this.fijar(this.motor1.frequency, f, .05);
      this.fijar(this.motor2.frequency, f / 2, .05);
      this.fijar(this.motorPulso.frequency, f / 3.2, .08);
      this.fijar(this.motorFiltro.frequency, 260 + f * 5, .08);
      volMotor = j.desliz > 0 ? .07 : .12;
      volDerrape = j.desliz > 0 && j.enSuelo ? .17 : 0;
      volViento = .02 + (juego.velocidad - 20) * .002 + (juego.activo('turbo') ? .12 : 0) + (j.enSuelo ? 0 : .05);
      this.fijar(this.chillido.frequency, 880 + Math.sin(juego.tiempoAnim * 31) * 140, .02);
      this.fijar(this.vientoFiltro.frequency, juego.activo('turbo') ? 1900 : 550, .15);
    }
    this.fijar(this.motorVol.gain, volMotor, .05);
    this.fijar(this.derrapeVol.gain, volDerrape, .035);
    this.fijar(this.vientoVol.gain, Math.max(0, volViento), .1);

    // Sirena: más fuerte cuanto más cerca está la patrulla
    let volSirena = 0, pan = 0;
    if (jugando) {
      volSirena = .008;
      for (const o of juego.obstaculos) {
        if ((o.tipo !== 'patrulla' && o.tipo !== 'porton') || o.z < -2 || o.z > 70) continue;
        const v = .008 + .07 * Math.pow(1 - Math.max(0, o.z) / 70, 1.6);
        if (v > volSirena) { volSirena = v; pan = (o.carril - j.x) * .6; }
      }
    }
    this.tFin = estado === 'chocando' || estado === 'fin' ? this.tFin + dt : 0;
    if (this.tFin > 0) volSirena = .06 * limitar(1 - (this.tFin - 3) / 3, 0, 1);
    this.fijar(this.sirenaVol.gain, volSirena, .08);
    this.fijar(this.sirenaRitmo.frequency, this.tFin > 0 || volSirena > .04 ? 1.7 : .55, .2);
    if (this.sirenaPan.pan) this.fijar(this.sirenaPan.pan, limitar(pan, -1, 1), .1);

    // Helicóptero: sigue su posición en pantalla
    const heli = Math.sin(juego.tiempoAnim * .41);
    this.fijar(this.heliVol.gain, jugando ? .07 + .05 * (1 - Math.abs(heli)) : 0, .15);
    if (this.heliPan.pan) this.fijar(this.heliPan.pan, heli * .8, .15);

    // Música
    const volMusica = { jugando: 1, pausa: 0, chocando: .25, fin: .3 }[estado] ?? .75;
    this.fijar(this.musica.gain, VOLUMEN.musica * volMusica, estado === 'pausa' ? .03 : .25);
    this.fijar(this.filtroMusica.frequency, lento ? 480 : (estado === 'fin' ? 900 : 16000), .08);
    if (estado === 'pausa' || this.silencio) { this.proximoPaso = 0; return; }
    this.programarMusica(juego);
  }

  /** Programa las próximas notas con un poco de antelación. */
  programarMusica(juego) {
    const ahora = this.ac.currentTime;
    if (this.proximoPaso < ahora) this.proximoPaso = ahora + .05;
    const base = this.genero === 'calle' ? 94 : GENERO(this.genero).bpm;
    const bpm = juego.estado === 'jugando' ? Math.min(base + 18, base + juego.nivel * 2) : base - 4;
    const dur = 60 / bpm / 4;
    while (this.proximoPaso < ahora + .22) {
      this.tocarPaso(this.paso, this.proximoPaso, dur, juego);
      this.paso = (this.paso + 1) % (16 * 16);
      this.proximoPaso += dur;
    }
  }

  tocarPaso(paso, t, dur, juego) {
    if (this.genero !== 'calle') { this.tocarGenero(this.genero, paso, t, dur, juego); return; }
    const i = paso % 16, compas = Math.floor(paso / 16), a = compas % 4;
    const seccion = Math.floor(compas / 4);          // 0 base · 1 y 2 melodía · 3 puente
    const bus = this.musica, activo = juego.estado === 'jugando' || juego.enMenu;
    if (activo) {
      // Batería (ritmo urbano "dembow")
      if (i % 4 === 0) this.tono({ f: 155, f2: 42, dur: .17, vol: .75, bus, cuando: t });
      if (i === 3 || i === 6 || i === 11 || i === 14) {
        this.golpeRuido({ tipo: 'bandpass', f: 1900, q: .8, dur: .11, vol: .4, bus, cuando: t });
        this.tono({ f: 230, f2: 140, tipo: 'triangle', dur: .07, vol: .22, bus, cuando: t });
      }
      if (i % 2 === 0 || (seccion === 2 && i % 4 === 3))
        this.golpeRuido({ tipo: 'highpass', f: 7800, dur: i % 4 === 2 ? .08 : .028, vol: .13, bus, cuando: t });
    }
    // Bajo
    if ([0, 3, 4, 7, 8, 11, 12, 14].includes(i)) {
      const m = BAJOS[a] + (i === 7 || i === 14 ? 12 : 0);
      this.tono({ f: nota(m), tipo: 'sawtooth', dur: dur * 1.7, vol: .17, bus, cuando: t, ataque: .012 });
      this.tono({ f: nota(m), dur: dur * 1.9, vol: .35, bus, cuando: t, ataque: .012 });
    }
    // Acordes de fondo
    if (i === 0) for (const m of ACORDES[a])
      this.tono({ f: nota(m), tipo: 'triangle', dur: dur * 15, vol: .055, bus, cuando: t, ataque: dur * 3 });
    // Melodía
    if ((seccion === 1 || seccion === 2) && MELODIA[a][i]) {
      const zona = zonaEn(juego.distancia).id;
      const g = this.tono({ f: nota(MELODIA[a][i]), tipo: { costa: 'triangle', neon: 'square', barrio: 'sawtooth' }[zona],
        dur: dur * 2.4, vol: zona === 'costa' ? .2 : .085, bus, cuando: t });
      g.connect(this.eco);
    }
    // Puente: arpegio
    if (seccion === 3 && i % 2 === 0)
      this.tono({ f: nota(ACORDES[a][(i / 2) % 3] + 12), tipo: 'square', dur: dur * 1.3, vol: .06, bus, cuando: t });
  }
}

const sonido = new Sonido();
