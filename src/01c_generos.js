/* =====================================================================
   RADIO: 8 géneros musicales sintetizados (se compran en la bodega o
   en la pausa). 'calle' es la música original y es gratis.
   ===================================================================== */
const GENEROS = [
  { id: 'calle',    nombre: 'CALLE ORIGINAL',      sub: 'Dembow urbano de la casa',   precio: 0,     bpm: 94,  color: '#ffd23f' },
  { id: 'salsa',    nombre: 'SALSA CARAQUEÑA',     sub: 'Clave, conga y trompetas',   precio: 6500,  bpm: 98,  color: '#ff9a3c' },
  { id: 'merengue', nombre: 'MERENGUE',            sub: 'Tambora, güira y acordeón',  precio: 7500,  bpm: 128, color: '#ffe27a' },
  { id: 'techno',   nombre: 'TECHNO HOUSE CRIOLLO', sub: 'Bombo, cuatro y maracas',   precio: 8500,  bpm: 124, color: '#37c8ff' },
  { id: 'andina',   nombre: 'MÚSICA ANDINA',       sub: 'Quena, charango y bombo',    precio: 9000,  bpm: 92,  color: '#2ee6a6' },
  { id: 'regueton', nombre: 'REGGAETON CLÁSICO',   sub: 'Dembow viejo y bajo 808',    precio: 10000, bpm: 90,  color: '#ff2f7e' },
  { id: 'metal',    nombre: 'ROCK METAL',          sub: 'Doble bombo y riffs',        precio: 11000, bpm: 136, color: '#ff3d3d' },
  { id: 'tokio',    nombre: 'HIP HOP TOKIO DRIFT', sub: '808, koto y derrapes',       precio: 15000, bpm: 100, color: '#b388ff' },
];
const GENERO = id => GENEROS.find(g => g.id === id) || GENEROS[0];

Object.assign(Sonido.prototype, {
  genero: 'calle',

  ponerGenero(id) {
    this.genero = GENERO(id).id;
    this.paso = 0; this.proximoPaso = 0;
  },

  /** Ritmo común: bombo, caja, hi-hat. */
  _bombo(t, bus, vol = .7, f = 150, f2 = 42, dur = .17) { this.tono({ f, f2, dur, vol, bus, cuando: t }); },
  _caja(t, bus, vol = .35, f = 1900) {
    this.golpeRuido({ tipo: 'bandpass', f, q: .8, dur: .11, vol, bus, cuando: t });
    this.tono({ f: 230, f2: 140, tipo: 'triangle', dur: .07, vol: vol * .55, bus, cuando: t });
  },
  _hat(t, bus, vol = .12, dur = .03) { this.golpeRuido({ tipo: 'highpass', f: 7800, dur, vol, bus, cuando: t }); },

  /** Un paso (semicorchea) del género elegido. */
  tocarGenero(g, paso, t, dur, juego) {
    const i = paso % 16, compas = Math.floor(paso / 16), a = compas % 4, sec = Math.floor(compas / 4);
    const bus = this.musica, activo = juego.estado === 'jugando' || juego.enMenu;
    const T = (o) => this.tono({ bus, cuando: t, ...o });
    const R = (o) => this.golpeRuido({ bus, cuando: t, ...o });
    const eco = (nodo) => { if (nodo) nodo.connect(this.eco); };
    const melodia = sec === 1 || sec === 2;

    if (g === 'salsa') {
      const bajo = [33, 38, 40, 33][a], acorde = [[57, 60, 64], [62, 65, 69], [64, 68, 71], [57, 60, 64]][a];
      const clave = compas % 2 === 0 ? [0, 6, 12] : [4, 8];
      if (activo) {
        if (clave.includes(i)) T({ f: 1800, tipo: 'square', dur: .035, vol: .08 });            // clave
        if (i % 2 === 0) T({ f: 590, tipo: 'square', dur: .05, vol: .05 });                    // campana
        if (i === 4 || i === 12) T({ f: 330, f2: 250, tipo: 'triangle', dur: .1, vol: .3 });   // conga abierta
        if (i === 2 || i === 6 || i === 10 || i === 14) T({ f: 470, f2: 400, tipo: 'triangle', dur: .05, vol: .16 });
        if (i % 4 === 2) R({ tipo: 'highpass', f: 6000, dur: .05, vol: .07 });                 // maracas
      }
      if (i === 6 || i === 12 || i === 0 && a === 0) {                                          // tumbao de bajo
        T({ f: nota(bajo), dur: dur * 3, vol: .4, ataque: .01 });
        T({ f: nota(bajo + 12), tipo: 'triangle', dur: dur * 2, vol: .1 });
      }
      if ([0, 3, 6, 8, 11, 14].includes(i)) {                                                   // montuno de piano
        const n = acorde[[0, 3, 6, 8, 11, 14].indexOf(i) % 3] + 12;
        eco(T({ f: nota(n), tipo: 'square', dur: dur * 1.4, vol: .06 }));
        T({ f: nota(n + 12), tipo: 'triangle', dur: dur * 1.2, vol: .06 });
      }
      if (melodia && (i === 0 || i === 6 || i === 8 || i === 14)) {                             // metales
        for (const n of acorde) eco(T({ f: nota(n + 12), tipo: 'sawtooth', dur: dur * 2.2, vol: .05, ataque: .01 }));
      }
    } else if (g === 'merengue') {
      const bajo = [36, 41, 43, 36][a], notas = [[76, 79, 76, 74, 72, 74, 76, 79], [77, 81, 77, 76, 74, 76, 77, 81], [79, 83, 79, 77, 76, 77, 79, 83], [76, 74, 72, 74, 76, 72, 67, 72]][a];
      if (activo) {
        if (i === 0 || i === 3 || i === 8 || i === 11) T({ f: 190, f2: 120, tipo: 'triangle', dur: .13, vol: .4 });    // tambora
        if (i % 4 === 2) R({ tipo: 'bandpass', f: 1300, dur: .04, vol: .22 });                                         // palo
        R({ tipo: 'highpass', f: 5600, dur: .03, vol: i % 2 === 0 ? .13 : .07 });                                      // güira
      }
      if (i % 4 === 0) T({ f: nota(i % 8 === 0 ? bajo : bajo + 7), dur: dur * 3, vol: .38, ataque: .01 });
      if (i % 4 === 2) for (const n of [60, 64, 67]) T({ f: nota(n + (a === 1 ? 5 : a === 2 ? 7 : 0)), tipo: 'sawtooth', dur: dur * 1.4, vol: .035 });
      if (melodia && i % 2 === 0) eco(T({ f: nota(notas[i / 2]), tipo: 'sawtooth', dur: dur * 1.7, vol: .06 }));          // acordeón
    } else if (g === 'techno') {
      const raiz = [0, -4, -2, -5][a], patron = [33, 0, 33, 45, 0, 33, 36, 0, 33, 0, 45, 33, 0, 40, 0, 36];
      if (activo) {
        if (i % 4 === 0) this._bombo(t, bus, .85, 170, 40, .2);
        if (i % 4 === 2) R({ tipo: 'highpass', f: 8200, dur: .09, vol: .18 });
        if (i === 4 || i === 12) R({ tipo: 'bandpass', f: 1500, q: .6, dur: .12, vol: .32 });
        R({ tipo: 'highpass', f: 9000, dur: .02, vol: .06 });                                                          // maracas
        if (i === 3 || i === 7 || i === 11) T({ f: 210, f2: 150, tipo: 'triangle', dur: .07, vol: .2 });                // tambor
      }
      if (patron[i]) T({ f: nota(patron[i] + raiz), tipo: 'sawtooth', dur: dur * 1.2, vol: .13, ataque: .004 });
      if (i % 2 === 0 && (sec === 1 || sec === 2)) {                                                                    // cuatro venezolano
        const n = [69, 72, 76, 72][(i / 2) % 4] + raiz;
        eco(T({ f: nota(n), tipo: 'triangle', dur: dur * 1.6, vol: .12 }));
      }
      if (a === 3 && i === 0) R({ tipo: 'bandpass', f: 400, f2: 7000, q: 2, dur: dur * 16, vol: .12, ataque: dur * 12 });  // subida
    } else if (g === 'metal') {
      const raiz = [40, 43, 41, 38][a];
      if (activo) {
        if (i % 2 === 0) this._bombo(t, bus, .55, 120, 50, .09);
        if (i === 4 || i === 12) this._caja(t, bus, .5, 2400);
        if (i % 2 === 0) R({ tipo: 'highpass', f: 7000, dur: .05, vol: .1 });
        if (i === 0 && a === 0) R({ tipo: 'highpass', f: 5500, dur: .9, vol: .2 });                                      // crash
      }
      if ([0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15].includes(i)) {                                                      // galope con palm mute
        const largo = i === 0 || i === 8 ? 1.6 : .75;
        for (const n of [raiz, raiz + 7, raiz + 12]) T({ f: nota(n), tipo: 'sawtooth', dur: dur * largo, vol: .055, ataque: .004 });
        T({ f: nota(raiz - 12), dur: dur * largo, vol: .3 });
      }
      if (melodia && [0, 3, 6, 8, 10, 12, 14].includes(i)) {                                                            // solo
        const esc = [64, 67, 69, 71, 74, 76, 79];
        eco(T({ f: nota(esc[(i * 3 + a * 2 + sec) % esc.length] + 12), tipo: 'sawtooth', dur: dur * 2.2, vol: .06 }));
      }
    } else if (g === 'andina') {
      const bajo = [45, 43, 41, 40][a], acorde = [[57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 55, 59]][a];
      const mel = [{ 0: 76, 2: 79, 4: 76, 6: 74, 8: 72, 12: 74, 14: 76 }, { 0: 72, 2: 74, 4: 76, 6: 74, 8: 72, 10: 69, 12: 72 },
        { 0: 74, 2: 76, 4: 79, 6: 76, 8: 74, 12: 76, 14: 79 }, { 0: 76, 4: 74, 6: 72, 8: 69, 12: 69 }][a];
      if (activo) {
        if (i === 0 || i === 8) T({ f: 95, f2: 52, dur: .24, vol: .75 });                                               // bombo
        if (i === 6 || i === 14) T({ f: 95, f2: 55, dur: .12, vol: .3 });
        if (i === 4 || i === 12) T({ f: 1900, tipo: 'triangle', dur: .03, vol: .12 });
      }
      if (i === 0 || i === 8) T({ f: nota(bajo), dur: dur * 6, vol: .3, ataque: .02 });
      if (i % 2 === 0 || i === 3 || i === 11) {                                                                         // charango
        const n = acorde[((i >> 1) + (i === 3 ? 1 : 0)) % 3] + 24;
        T({ f: nota(n), tipo: 'triangle', dur: dur * 1.3, vol: .1 });
      }
      if (melodia && mel[i]) {                                                                                          // quena
        eco(T({ f: nota(mel[i]), dur: dur * 3, vol: .17, ataque: .03 }));
        T({ f: nota(mel[i]) * 1.004, dur: dur * 3, vol: .1, ataque: .03 });
        R({ tipo: 'bandpass', f: 3200, q: 2, dur: dur * 2, vol: .035 });
      }
    } else if (g === 'regueton') {
      const raiz = [33, 29, 36, 31][a];
      if (activo) {
        if (i % 4 === 0) T({ f: 70, f2: 38, dur: .32, vol: .85 });                                                      // 808
        if (i === 3 || i === 6 || i === 11 || i === 14) {
          R({ tipo: 'bandpass', f: 3200, q: 1.2, dur: .07, vol: .38 });
          T({ f: 330, f2: 220, tipo: 'triangle', dur: .05, vol: .2 });
        }
        if (i % 2 === 0) this._hat(t, bus, i % 4 === 2 ? .16 : .09, i % 4 === 2 ? .07 : .025);
      }
      if ([0, 6, 8, 14].includes(i)) T({ f: nota(raiz + (i === 14 ? 7 : 0)), f2: nota(raiz + (i === 14 ? 7 : 0)) * .96, dur: dur * 3, vol: .5, ataque: .008 });
      if (i === 0 || i === 10) for (const n of [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]][a]) T({ f: nota(n + 12), tipo: 'sawtooth', dur: dur * 2.4, vol: .04 });
      if (melodia && [0, 3, 6, 10, 12].includes(i)) eco(T({ f: nota([81, 76, 79, 76, 72][[0, 3, 6, 10, 12].indexOf(i)] - (a % 2 ? 5 : 0)), tipo: 'square', dur: dur * 1.8, vol: .06 }));
    } else if (g === 'tokio') {
      const raiz = [38, 38, 41, 36][a], escala = [62, 64, 65, 69, 70, 74, 76, 77];
      if (activo) {
        if (i === 0 || i === 7 || i === 10) T({ f: 80, f2: 40, dur: .38, vol: .85 });                                   // 808
        if (i === 4 || i === 12) { R({ tipo: 'bandpass', f: 1500, q: .5, dur: .12, vol: .4 }); T({ f: 200, f2: 150, tipo: 'triangle', dur: .08, vol: .2 }); }
        if (i % 2 === 0 || (a % 2 === 1 && i >= 12)) this._hat(t, bus, .11, .025);
        if (a === 3 && i === 14) R({ tipo: 'bandpass', f: 2400, f2: 4200, q: 6, dur: .45, vol: .12 });                  // derrape
      }
      if ([0, 3, 7, 10, 14].includes(i)) T({ f: nota(raiz), f2: nota(raiz) * .985, dur: dur * 3.2, vol: .5, ataque: .008 });
      if (i === 0 && a % 2 === 0) T({ f: nota(raiz + 36), dur: dur * 8, vol: .07, ataque: .005 });                       // campana
      if (melodia || sec === 3) {                                                                                       // koto
        const patron = [0, 3, 5, 6, 8, 10, 11, 14];
        const k = patron.indexOf(i);
        if (k >= 0) {
          const n = escala[(k * 2 + a * 3) % escala.length];
          eco(T({ f: nota(n + 12), tipo: 'triangle', dur: dur * 2, vol: .13, ataque: .002 }));
          T({ f: nota(n + 24), dur: dur, vol: .04 });
        }
      }
    }
  },
});
