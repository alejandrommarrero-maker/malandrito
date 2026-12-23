/* =====================================================================
   v12 REMASTER VISUAL (arte 100% propio, dibujado con Canvas 2D)
   Capa añadida sobre el motor existente: no cambia colisiones ni mecánicas.
   Todo lo pesado se precalcula una vez (caché) y se apaga con CALIDAD baja.
   ===================================================================== */
const REMASTER = {
  granoAsfalto: null, tramaCuerda: null, gotas: null, bordeVel: null, rayosSol: null,
  /** Texturas precalculadas una sola vez. */
  preparar() {
    if (this.granoAsfalto) return;
    this.granoAsfalto = crearImagen(96, 96, c => {          // grano de asfalto + piedritas + grietas
      for (let i = 0; i < 520; i++) {
        const x = ruido(i * 1.7) * 96, y = ruido(i * 2.9 + 3) * 96, v = ruido(i + 11);
        c.fillStyle = v > .55 ? `rgba(255,255,255,${.05 + v * .09})` : `rgba(0,0,0,${.10 + v * .2})`;
        c.fillRect(x, y, 1 + v * 1.6, 1 + v * 1.2);
      }
      c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1;
      for (let k = 0; k < 3; k++) {                          // grietas
        let x = ruido(k * 7 + 1) * 96, y = ruido(k * 5 + 2) * 96; c.beginPath(); c.moveTo(x, y);
        for (let j = 0; j < 5; j++) { x += (ruido(k * 31 + j) - .5) * 22; y += (ruido(k * 17 + j + 4) - .3) * 14; c.lineTo(x, y); }
        c.stroke();
      }
    });
    this.tramaCuerda = crearImagen(2, 2, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 2, 1); });
    this.bordeVel = crearImagen(W, 4, c => {                // viñeta de velocidad (laterales)
      const g = c.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.16, 'rgba(255,255,255,0)');
      g.addColorStop(.84, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.5)');
      c.fillStyle = g; c.fillRect(0, 0, W, 4);
    });
    this.rayosSol = crearImagen(W, 360, c => {              // haces de luz tipo "god rays"
      for (let i = 0; i < 9; i++) {
        const x = ruido(i * 3.1) * W, a = 20 + ruido(i + 8) * 50;
        const g = c.createLinearGradient(x, 0, x - 120, 360);
        g.addColorStop(0, 'rgba(255,230,180,.55)'); g.addColorStop(1, 'rgba(255,230,180,0)');
        c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + a, 0); c.lineTo(x + a - 150, 360); c.lineTo(x - 150, 360); c.fill();
      }
    });
  },
  /** Intensidad de lluvia según el mundo (0..1). */
  lluvia(e) { return Math.max(e.factorZona('catatumbo') * 1, e.factorZona('delta') * .55, e.factorZona('selva') * .4, e.factorZona('neon') * .3); },
};

(() => {
  const tramoOriginal = Escenario.prototype.dibujarTramo;
  const filtroOriginal = Escenario.prototype.dibujarFiltro;

  /** Tramo de calle + textura de asfalto, parches, baranda metálica y poyos de luz. */
  Escenario.prototype.dibujarTramo = function (cerca, lejos, indice, t) {
    tramoOriginal.call(this, cerca, lejos, indice, t);
    if (CALIDAD < .7 || cerca > 80) return;
    REMASTER.preparar();
    const zona = zonaEn(pista.d + (cerca + lejos) / 2);
    const a = proyectar(1, 0, lejos), b = proyectar(1, 0, cerca);
    if (b.y <= a.y + .15) return;
    const ax = u => a.x + u * 130 * a.s, bx = u => b.x + u * 130 * b.s;
    const cuad = (u1, u2, color) => {
      ctx.fillStyle = color; ctx.beginPath();
      ctx.moveTo(ax(u1), a.y - .5); ctx.lineTo(ax(u2), a.y - .5); ctx.lineTo(bx(u2), b.y + .5); ctx.lineTo(bx(u1), b.y + .5); ctx.fill();
    };
    // Grano de asfalto (se desplaza con la carretera)
    if (cerca < 55 && CALIDAD >= .8) {
      ctx.save(); ctx.beginPath();
      ctx.moveTo(ax(-1.62), a.y); ctx.lineTo(ax(1.62), a.y); ctx.lineTo(bx(1.62), b.y); ctx.lineTo(bx(-1.62), b.y); ctx.clip();
      ctx.globalAlpha = limitar((55 - cerca) / 30, 0, 1) * .7;
      const pat = ctx.createPattern(REMASTER.granoAsfalto, 'repeat');
      ctx.fillStyle = pat; ctx.translate(modulo(indice * 29, 96), modulo(indice * 41, 96));
      ctx.fillRect(-100, a.y - 100, W + 200, b.y - a.y + 200);
      ctx.restore();
    }
    // Parches de reparación y manchas de aceite (estables por tramo)
    const r = ruido(indice * 3.7 + 1);
    if (r > .72 && cerca < 60) {
      const u = (ruido(indice + 9) - .5) * 2.2, w = .35 + ruido(indice + 5) * .3;
      cuad(u - w, u + w, 'rgba(18,16,22,.28)');
    } else if (r < .12 && cerca < 60) {
      const u = (ruido(indice + 9) - .5) * 2.4, p = proyectar(1 + u, 0, (cerca + lejos) / 2);
      elipse(ctx, p.x, p.y, 34 * p.s + 2, 8 * p.s + 1, 'rgba(6,4,18,.34)');
      elipse(ctx, p.x - 3 * p.s, p.y - 1, 18 * p.s + 1, 3 * p.s + .5, 'rgba(120,200,255,.12)');
    }
    // Pasos peatonales cada cierto tramo en las zonas urbanas
    if ((zona.id === 'costa' || zona.id === 'barrio' || zona.id === 'neon') && modulo(indice, 41) === 0 && cerca < 70) {
      for (let k = -7; k <= 7; k += 2) cuad(k * .2 - .08, k * .2 + .08, 'rgba(255,255,255,.55)');
    }
    // Baranda metálica con postes (montaña, selva y delta) con reflejo
    if (cerca < 70 && ['avila', 'andes', 'tovar', 'selva', 'delta', 'catatumbo', 'llanos'].includes(zona.id)) {
      for (const lado of [-1, 1]) {
        if (lado === 1 && zona.mar) continue;
        const u = lado * 3.28, alt = 26;
        const x1 = ax(u), x2 = bx(u), s1 = a.s, s2 = b.s;
        const g = degradado(ctx, 0, b.y - alt * s2, 0, b.y, [[0, '#e9edf7'], [.5, '#8d96ad'], [1, '#3a3f55']]);
        ctx.fillStyle = g; ctx.beginPath();
        ctx.moveTo(x1, a.y - alt * s1); ctx.lineTo(x2, b.y - alt * s2); ctx.lineTo(x2, b.y - (alt - 9) * s2); ctx.lineTo(x1, a.y - (alt - 9) * s1); ctx.fill();
        ctx.fillStyle = '#2a2d3f'; ctx.fillRect(x2 - 1.6 * s2, b.y - alt * s2, 3.2 * s2, alt * s2);
        cuad(u - .06, u + .06, 'rgba(0,0,0,.35)');            // sombra al pie
      }
    }
  };

  /** Efectos de pantalla: lluvia, salpicaduras, haces de luz, velocidad en bordes. */
  Escenario.prototype.dibujarFiltro = function () {
    filtroOriginal.call(this);
    if (CALIDAD < .55) return;
    REMASTER.preparar();
    const t = juego.tiempoAnim, q = CALIDAD < .8 ? .5 : 1;
    const ll = REMASTER.lluvia(this);
    if (ll > .05) {
      ctx.save();
      ctx.strokeStyle = this.factorZona('neon') > .2 ? 'rgba(190,230,255,.45)' : 'rgba(215,225,245,.5)'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      const n = Math.floor(95 * ll * q), viento = 22 + pista.curva * -40;
      for (let i = 0; i < n; i++) {
        const k = modulo(t * (2.6 + ruido(i) * 1.2) + ruido(i + 3), 1);
        const x = ruido(i * 1.3) * (W + 60) - 30 + k * viento * .6, y = -30 + k * (H + 60), l = 14 + ruido(i + 7) * 16;
        ctx.moveTo(x, y); ctx.lineTo(x + viento * .09, y + l);
      }
      ctx.stroke();
      // salpicaduras en el asfalto
      ctx.fillStyle = 'rgba(210,230,255,.5)';
      for (let i = 0; i < 14 * q; i++) {
        const k = modulo(t * 3 + ruido(i * 5) * 3, 1), p = proyectar(1 + (ruido(i * 9) - .5) * 3, 0, 4 + ruido(i * 2) * 30);
        ctx.globalAlpha = (1 - k) * .6 * ll; ctx.beginPath(); ctx.ellipse(p.x, p.y, (3 + k * 9) * p.s * 2, (1 + k * 3) * p.s * 2, 0, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(20,30,60,${.1 * ll})`; ctx.fillRect(0, 0, W, H);     // cielo cargado
      ctx.restore();
    }
    // Haces de sol en zonas luminosas (costa, roques, tovar, avila, andes)
    const sol = Math.max(this.factorZona('costa'), this.factorZona('roques'), this.factorZona('tovar'), this.factorZona('avila') * .7, this.factorZona('andes') * .6);
    if (sol > .08 && CALIDAD >= .7) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = .07 * sol * (.7 + .3 * Math.sin(t * .6));
      ctx.drawImage(REMASTER.rayosSol, Math.sin(t * .2) * 10, 0, W, 360);
      ctx.restore();
    }
    // Velocidad: bordes luminosos que se estiran
    const v = juego.estado === 'jugando' ? limitar((juego.velocidad - 22) / 26, 0, 1) : 0;
    if (v > .05) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = v * .22;
      ctx.drawImage(REMASTER.bordeVel, 0, H * .3, W, H * .5);
      ctx.restore();
    }
  };

  /** Patrulla: neón de bajos, haz de luces y destello de la barra. */
  const patrullaOriginal = Obstaculo.prototype.dibujarPatrulla;
  Obstaculo.prototype.dibujarPatrulla = function (t) {
    if (CALIDAD >= .6) {
      const rojo = Math.floor(t * 8 + this.fase) % 2 === 0;
      ctx.save();
      luz(0, -4, 96, rojo ? '#ff1744' : '#2979ff', .28, 12);                       // luz proyectada al suelo
      ctx.globalCompositeOperation = 'lighter';
      for (const x of [-38, 38]) luz(x, -42, 22, '#fff6d0', .5, 14);               // faros
      ctx.restore();
    }
    patrullaOriginal.call(this, t);
    if (CALIDAD >= .6) {                                                           // reflejo especular del parabrisas
      ctx.save(); ctx.globalAlpha = .22;
      poligono(ctx, [[-36, -140], [-12, -146], [-22, -100], [-44, -100]], '#fff');
      ctx.restore();
    }
  };
})();
