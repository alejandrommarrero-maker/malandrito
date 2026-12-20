/* =====================================================================
   16. INTRO DE LA FUGA (la policía te persigue al arrancar) y MAPA DE RUTA
   ===================================================================== */

/** Patrulla vista desde atrás (la que te persigue). Origen: centro de la base. */
function dibujarPatrullaTrasera(t, fase) {
  const rojo = Math.floor(t * 8 + fase) % 2 === 0, bote = Math.sin(t * 24 + fase) * 1.2;
  elipse(ctx, 0, 2, 86, 12, 'rgba(0,0,0,.5)');
  for (const x of [-62, 38]) rectR(ctx, x, -34, 24, 34, 8, '#07070b');
  ctx.translate(0, bote);
  luz(rojo ? -70 : 70, -40, 130, rojo ? '#ff1744' : '#2979ff', .4, 50);
  // cabina y vidrio trasero con los dos agentes
  ctx.beginPath(); ctx.moveTo(-52, -92); ctx.quadraticCurveTo(-44, -148, -30, -151); ctx.lineTo(30, -151);
  ctx.quadraticCurveTo(44, -148, 52, -92); ctx.closePath();
  ctx.fillStyle = degradado(ctx, 0, -151, 0, -92, [[0, '#ffffff'], [1, '#aab0c8']]); ctx.fill();
  poligono(ctx, [[-43, -98], [43, -98], [29, -143], [-29, -143]], degradado(ctx, -40, -145, 40, -95, [[0, '#ffb592'], [.3, '#3f5480'], [1, '#0b1226']]));
  for (const x of [-16, 16]) { circulo(ctx, x, -116, 8, '#05070f'); rectR(ctx, x - 12, -109, 24, 13, 5, '#05070f'); rectR(ctx, x - 9, -128, 18, 5, 2, '#1a2f6a'); }
  poligono(ctx, [[-28, -141], [-8, -141], [-30, -100], [-40, -100]], 'rgba(255,255,255,.16)');
  // carrocería
  rectR(ctx, -66, -98, 132, 78, 18, degradado(ctx, 0, -98, 0, -20, [[0, '#ffffff'], [.35, '#e3e7f4'], [1, '#6a7090']]));
  rectR(ctx, -66, -74, 132, 20, 0, degradado(ctx, 0, -74, 0, -54, [[0, '#2f63d8'], [1, '#0e2564']]));
  texto('POLICÍA', 0, -64, 15, '#fff');
  linea(ctx, [[-60, -91], [60, -91]], 'rgba(90,96,130,.45)', 2);
  for (const x of [-50, 50]) { rectR(ctx, x - 14, -50, 28, 14, 5, '#ff2038'); luz(x, -43, 54, '#ff2038', .9, 32); }
  rectR(ctx, -24, -46, 48, 16, 3, '#f4f4f8'); texto('POL·112', 0, -38, 9, '#123a8c');
  rectR(ctx, -60, -30, 120, 12, 6, '#232838');
  circulo(ctx, 42, -16, 5, '#2a2f3e');
  // barra de luces
  rectR(ctx, -42, -166, 84, 14, 6, '#141628');
  rectR(ctx, -39, -170, 36, 17, 6, rojo ? '#ff2b52' : '#54091a');
  rectR(ctx, 3, -170, 36, 17, 6, rojo ? '#0e2260' : '#3c8bff');
  const x = rojo ? -21 : 21, c = rojo ? '#ff1744' : '#2979ff';
  luz(x, -162, 100, c, 1, 70); luz(x, -162, 200, c, .5, 7);
}

const INTRO = {
  iniciarIntro() {
    this.intro = { t: 0, lanzado: false, disparo: false, x: 2, lado: 1 };
    this.velocidad = 0;
    this.globo = { t: '¡ARRANCA, ARRANCA!', vida: 1.7 };
  },
  introRetiene() { return !!this.intro && this.intro.t < .9; },
  avanzarIntro(dt) {
    const i = this.intro; if (!i) return;
    i.t += dt;
    const objetivo = this.jugador.carril <= 1 ? 2 : 0;
    i.x += (objetivo - i.x) * Math.min(1, dt * 2.5);
    if (!i.lanzado && i.t >= .9) {                          // ¡sale quemando caucho!
      i.lanzado = true;
      this.polvo(26, 0); this.chispas(14); this.sacudida = Math.max(this.sacudida, 12);
      sonido.efecto('derrape'); this.jugador.festejo = .5;
      this.explotar(proyectar(this.jugador.x, 10, 0).x, proyectar(this.jugador.x, 10, 0).y, '#fff', 16, 240, 'humo');
    }
    if (!i.disparo && i.t >= 1.55) { i.disparo = true; sonido.efecto('disparo'); this.sacudida = Math.max(this.sacudida, 6); }
    if (i.t > 4.2) this.intro = null;
  },
  /** La patrulla pegada a tu cola: sirenas, gritos y un disparo; se va quedando atrás. */
  dibujarPerseguidor() {
    const i = this.intro; if (!i) return;
    const t = this.tiempoAnim;
    const z = -1.0 - 1.5 * suave((i.t - .9) / 1.9);
    const p = proyectar(i.x, 0, z);
    const caida = i.t > 2.8 ? Math.pow(i.t - 2.8, 1.7) * 120 : 0;
    const alfa = limitar(1 - (i.t - 3.3) / .9, 0, 1), s = p.s * .85, y = p.y + caida + Math.sin(t * 14) * 1.5;
    if (alfa <= 0) return;
    // luces de sirena sobre toda la escena
    const rojo = Math.floor(t * 4.4) % 2 === 0, fuerza = alfa * (i.t < 3 ? 1 : .5);
    luz(rojo ? 0 : W, H * .7, 300, rojo ? '#ff1744' : '#2979ff', .34 * fuerza, 330);
    ctx.save(); ctx.globalAlpha = alfa;
    conVolumen(p.x - 110 * s, y - 200 * s, 220 * s, 215 * s, () => {
      ctx.save(); ctx.translate(p.x, y); ctx.scale(s, s); dibujarPatrullaTrasera(t, 1.3); ctx.restore();
    }, { contorno: 1.8, grosor: 2, borde: .5 });
    // gritos del agente
    const gritos = [[.15, 1.05, '¡ALTO AHÍ, MENOR!'], [1.15, 2.1, '¡DETÉNGASE YA!'], [2.2, 3.2, '¡PÁRENLO, PÁRENLO!']];
    for (const [a, b, txt] of gritos) if (i.t > a && i.t < b) {
      ctx.globalAlpha = alfa * limitar(Math.min(i.t - a, b - i.t) * 6, 0, 1);
      this.dibujarGlobo(txt, limitar(p.x, 100, W - 100), Math.max(70, y - 198 * s - 12));
    }
    ctx.globalAlpha = alfa;
    // disparo desde la ventana: fogonazo y estela de bala
    if (i.t > 1.55 && i.t < 1.75) {
      const k = (i.t - 1.55) / .2, fx = p.x + 18 * s, fy = y - 110 * s, lejos = proyectar(i.x, 60, 22 + k * 8);
      luz(fx, fy, 90 * (1 - k * .5), '#fff2a8', 1);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      linea(ctx, [[fx, fy], [lerp(fx, lejos.x, k), lerp(fy, lejos.y, k)]], 'rgba(255,240,150,.9)', 3);
      ctx.restore();
      texto('¡PAM!', fx + 36, fy - 26 - k * 14, 22, '#ffd23f', 'center', ctx, true);
    }
    ctx.restore();
  },
  /** Barras de cine que se abren al arrancar. */
  dibujarIntroBarras() {
    const i = this.intro; if (!i || this.estado !== 'jugando') return;
    const b = 40 * (1 - suave(i.t / 2.4));
    if (b < .5) return;
    ctx.fillStyle = '#05010c'; ctx.fillRect(0, 0, W, b); ctx.fillRect(0, H - b, W, b);
  },

  /** Mapa de ruta: los mundos de Venezuela que vas recorriendo. */
  dibujarRuta() {
    const n = ZONAS.length, x0 = 74, x1 = W - 74, y = H - 24;
    const prog = (this.distancia / CONFIG.LARGO_ZONA) % n, actual = Math.floor(prog), zona = ZONAS[actual];
    rectR(ctx, x0 - 24, y - 17, x1 - x0 + 48, 34, 17, 'rgba(14,6,34,.62)');
    linea(ctx, [[x0, y + 5], [x1, y + 5]], 'rgba(255,255,255,.2)', 3);
    linea(ctx, [[x0, y + 5], [lerp(x0, x1, Math.min(1, prog / (n - 1))), y + 5]], zona.color || '#fff', 3);
    ZONAS.forEach((q, k) => {
      const x = lerp(x0, x1, k / (n - 1)), vivo = k <= actual;
      circulo(ctx, x, y + 5, vivo ? 5 : 3.5, vivo ? (q.color || '#fff') : 'rgba(255,255,255,.35)');
      if (k === actual) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y + 5, 8 + Math.sin(this.tiempoAnim * 5), 0, TAU); ctx.stroke(); }
    });
    texto(zona.nombre, W / 2, y - 6, 11, '#fff');
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(INTRO));
