/* =====================================================================
   7. JUGADOR: física, estado y animaciones (el dibujo de cada
   personaje está en la sección PERSONAJES)
   ===================================================================== */
class Jugador {
  constructor() { this.reiniciar(); }

  reiniciar() {
    this.carril = 1;        // carril destino
    this.x = 1;             // posición visual (animada)
    this.y = 0;             // altura sobre el suelo
    this.vy = 0;
    this.desliz = 0;        // tiempo restante derrapando
    this.tDesliz = 0;       // tiempo transcurrido del derrape
    this.ladoDesliz = 1;    // hacia qué lado se acuesta la moto
    this.bufferSalto = 0;   // recuerda un salto pulsado justo antes de aterrizar
    this.deslizAlCaer = false;
    this.invulnerable = 0;
    this.aire = 0;          // tiempo en el aire
    this.aplaste = 0;       // rebote al aterrizar
    this.direccional = 0;   // luz de cruce encendida
    this.ladoCambio = 1;
    this.giroTurbo = false; // voltereta del salto con turbo
    this.mirada = 0;        // tiempo que le queda mirando a la cámara
    this.proximaMirada = 3.5;
    this.festejo = 0;       // puño arriba
  }

  get enSuelo() { return this.y <= 0 && this.vy <= 0; }
  get alto() { return this.desliz > 0 ? CONFIG.ALTO_AGACHADO : CONFIG.ALTO_NORMAL; }

  mover(dir) {
    const nuevo = limitar(this.carril + dir, 0, 2);
    if (nuevo === this.carril) return false;
    this.carril = nuevo; this.ladoCambio = dir; this.direccional = 0.6;
    return true;
  }

  saltar(turbo) {
    if (!this.enSuelo) { this.bufferSalto = 0.15; return false; }
    this.desliz = 0;
    this.deslizAlCaer = false;
    this.aire = 0; this.giroTurbo = turbo;
    this.vy = turbo ? CONFIG.FUERZA_SUPERSALTO : CONFIG.FUERZA_SALTO;
    return true;
  }

  iniciarDesliz() {
    if (this.desliz <= 0) {
      this.tDesliz = 0;
      this.ladoDesliz = Math.abs(this.carril - this.x) > .15 ? Math.sign(this.carril - this.x)
        : (this.carril === 0 ? 1 : (this.carril === 2 ? -1 : -this.ladoDesliz));
    }
    this.desliz = CONFIG.DURACION_DESLIZ;
  }

  agacharse() {
    this.bufferSalto = 0;
    if (this.enSuelo) this.iniciarDesliz();
    else { this.vy = -1300; this.deslizAlCaer = true; }   // caída rápida
  }

  actualizar(dt, juego) {
    this.x += (this.carril - this.x) * (1 - Math.exp(-18 * dt));
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.direccional = Math.max(0, this.direccional - dt);
    this.aplaste = Math.max(0, this.aplaste - dt * 4);
    this.festejo = Math.max(0, this.festejo - dt);
    this.mirada = Math.max(0, this.mirada - dt);
    this.proximaMirada -= dt;
    if (this.proximaMirada <= 0) { this.mirada = 1.15; this.proximaMirada = azar(6, 10); }
    if (this.desliz > 0) { this.tDesliz += dt; this.desliz = Math.max(0, this.desliz - dt); }

    if (!this.enSuelo) {
      this.aire += dt;
      this.vy -= CONFIG.GRAVEDAD * dt;
      this.y += this.vy * dt;
      if (Math.random() < dt * 38) efectoPersonaje(juego, 'aire');
      if (this.y <= 0) {                       // aterrizaje
        this.y = 0; this.vy = 0; this.aplaste = 1;
        juego.efectoAterrizaje();
        if (this.deslizAlCaer) { this.iniciarDesliz(); this.deslizAlCaer = false; sonido.efecto('derrape'); }
        else if (this.bufferSalto > 0) { this.bufferSalto = 0; this.saltar(juego.activo('turbo')); juego.efectoSalto(); }
      }
    }
    if (this.direccional > .15 && Math.random() < dt * 40) efectoPersonaje(juego, 'cruzando');
    this.bufferSalto = Math.max(0, this.bufferSalto - dt);
  }

  /** 0 = erguido, 1 = completamente acostado (entrada y salida del derrape). */
  get posturaDesliz() {
    if (this.desliz <= 0) return 0;
    const e = limitar(this.tDesliz / .2, 0, 1), caida = 1 + 2.2 * Math.pow(e - 1, 3) + 1.2 * Math.pow(e - 1, 2);   // cae con un pequeño rebote
    const sube = limitar(this.desliz / .24, 0, 1);
    return Math.min(caida, suave(sube));
  }

  dibujar(juego) {
    if (this.invulnerable > 0 && Math.floor(this.invulnerable * 12) % 2 === 0) return;   // parpadeo

    const suelo = proyectar(this.x, 0, 0);
    const t = juego.tiempoAnim;
    const turbo = juego.activo('turbo');
    const k = this.posturaDesliz;
    const inclinacion = limitar((this.carril - this.x) * 0.42, -0.42, 0.42) + pista.curva * 0.2;
    const bx = suelo.x, by = suelo.y - this.y;

    // Sombra
    elipse(ctx, bx, suelo.y + 5, (50 + k * 40) * (1 - this.y / 700), 11 * (1 - this.y / 600), `rgba(8,0,16,${.55 - Math.min(this.y, 250) / 800})`);
    // Luz del faro sobre el asfalto
    const faro = proyectar(this.x, 0, 7);
    luz(faro.x, faro.y, 80, '#fff1c4', .22, 55);
    // Halo del color del personaje
    luz(bx, suelo.y, 70, juego.personaje.color, .22, 16);

    const cuerpo = () => {
      this.dibujarErguido(juego, bx, by, t, turbo, inclinacion, k);
    };
    // Piloto y moto con relieve (sombreado + contorno + grosor + filo de luz)
    conVolumen(bx - 150, by - 310, 300, 360, cuerpo, { contorno: 1.7, grosor: 3, borde: .65 });

    // Burbuja del escudo
    if (juego.activo('casco')) {
      const cy = by - this.alto * .6, rx = 74 + k * 30 + Math.sin(t * 7) * 3, ry = this.alto * .72 + 20;
      luz(bx, cy, rx * 1.2, '#4cc9f0', .2, ry * 1.2);
      ctx.strokeStyle = 'rgba(140,230,255,.8)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(bx, cy, rx, ry, 0, 0, TAU); ctx.stroke();
      ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(bx, cy, rx - 5, ry - 5, 0, t * 3, t * 3 + .9); ctx.stroke();
    }
    // Ondas del imán
    if (juego.activo('iman')) {
      for (let i = 0; i < 3; i++) {
        const f = (t * 1.4 + i / 3) % 1;
        ctx.strokeStyle = `rgba(255,77,109,${f * .75})`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(bx, by - 70, 25 + (1 - f) * 100, 0, TAU); ctx.stroke();
      }
    }
  }

  /** Vista trasera: conducción, cambios de carril y saltos. */
  dibujarErguido(juego, bx, by, t, turbo, inclinacion, k) {
    const p = juego.personaje;
    const saltando = !this.enSuelo;
    const motor = saltando ? 0 : Math.sin(t * 41) * 1.1 + Math.sin(t * 13) * .8;
    ctx.save();
    ctx.translate(bx, by + motor);
    if (saltando && this.giroTurbo) {                     // voltereta completa con turbo
      const total = 2 * CONFIG.FUERZA_SUPERSALTO / CONFIG.GRAVEDAD;
      const giro = suave((this.aire / total - .12) / .72) * TAU;
      ctx.translate(0, -75); ctx.rotate(giro * this.ladoCambio); ctx.translate(0, 75);
    }
    // Derrape de película: toda la moto con el piloto se va acostando hacia un lado (sin cambios bruscos de vista)
    const d = this.ladoDesliz;
    if (k > 0) {
      const vibra = Math.sin(t * 58) * .012 * Math.min(1, k) + Math.sin(t * 23) * .01;
      ctx.translate(-d * k * 46, k * 4);                         // se recentra en el carril
      ctx.translate(d * 34, 0);                                  // gira apoyada en el costado
      ctx.rotate(d * k * 1.36 + vibra);
      ctx.translate(-d * 34, 0);
    }
    ctx.rotate(inclinacion * (1 - Math.min(1, k)) + (saltando ? Math.sin(this.aire * 5) * .07 : 0));
    const rebote = Math.sin(this.aplaste * Math.PI) * .14;
    const estira = saltando ? limitar(this.vy / 5000, -.08, .13) : 0;
    ctx.scale(1 + rebote - estira * .5 + k * .04, 1 - rebote + estira - k * .1);

    // Llamas del turbo
    if (turbo) for (const lado of [-26, 26]) {
      const largo = azar(34, 62);
      luz(lado, -16, 40, '#2ee6a6', .9);
      poligono(ctx, [[lado - 9, -26], [lado + 9, -26], [lado + azar(-3, 3), -26 + largo]], '#2ee6a6');
      poligono(ctx, [[lado - 4, -26], [lado + 4, -26], [lado, -26 + largo * .55]], '#f2fff9');
    }

    motoTrasera(p, t, this);
    const mirando = this.mirada > 0 ? Math.min(1, this.mirada * 6, (1.2 - Math.min(this.mirada, 1.15)) * 8 + .5) : 0;
    pilotoTrasero(p, t, {
      inclinacion, salto: saltando, agacha: Math.min(1, k),
      sube: saltando ? Math.min(14, this.aire * 60) : 0,
      viento: Math.sin(t * 19) * 2.2 + Math.sin(t * 11.3) * 1.5,
      mirando, ladoMirada: this.ladoCambio, guino: this.mirada < .75,
      habla: juego.globo !== null,
      mirandoLado: limitar((this.carril - this.x) * 1.1, -.75, .75),
      festejo: Math.min(1, this.festejo * 4),
      casco: juego.activo('casco'),
    });
    cargaTrasera(p, t, this);
    ctx.restore();
  }

  /** Derrape de película: la moto de lado, casi en el piso, con chispas. */
  dibujarDerrape(juego, bx, by, t, k) {
    const p = juego.personaje, d = this.ladoDesliz;
    ctx.save();
    ctx.translate(bx, by + Math.sin(t * 55) * 1.3);
    ctx.scale(d, 1);                                       // d = lado hacia el que avanza el frente
    ctx.rotate(-.22 * (1 - k));
    const e = .96 + .18 * k;
    ctx.scale(e, e * .96);
    // Marcas de luz y caucho quemado detrás de las ruedas
    for (const x of [-52, 50]) {
      poligono(ctx, [[x - 9, -4], [x + 9, -4], [x - 4, 105], [x - 40, 105]], degradado(ctx, 0, 0, 0, 105, [[0, 'rgba(255,150,60,.55)'], [.25, 'rgba(20,8,20,.55)'], [1, 'rgba(20,8,20,0)']]));
    }
    ctx.save(); ctx.scale(1, .7);                           // la moto acostada casi en el piso
    motoLateral(p, t, { luces: true });
    ctx.restore();
    pilotoAcostado(p, t, juego.activo('casco'));
    // Resplandor de la fricción
    luz(-76, -1, 34 + Math.random() * 14, '#ffae35', 1, 20);
    luz(-50, 0, 60, '#ff6a1f', .55, 14);
    ctx.restore();
  }

  /** Animación del choque: la moto sale girando y el piloto vuela. */
  dibujarChoque(juego, c) {
    const p = juego.personaje;
    const suelo = proyectar(this.x, 0, 0);
    const d = this.ladoCambio;
    const salto = Math.max(0, Math.sin(Math.min(c / 1.1, 1) * Math.PI));
    ctx.save();
    ctx.translate(suelo.x - d * Math.min(c, 1.1) * 95, suelo.y - 28 - salto * 80);
    ctx.rotate(-d * Math.min(c, 1.1) * 9.2);
    ctx.translate(0, 34);
    motoLateral(p, 0, { rodar: false });
    ctx.restore();
    ctx.save();
    ctx.translate(suelo.x + d * Math.min(c, 1.1) * 105, suelo.y - 40 - salto * 215);
    ctx.rotate(d * Math.min(c, 1.1) * 8.4);
    pilotoVolando(p, juego.tiempoAnim, c);
    ctx.restore();
    // Estrellitas de aturdimiento al caer
    if (c > 1.05) for (let i = 0; i < 4; i++) {
      const an = c * 5 + i * TAU / 4;
      texto('★', suelo.x + d * 105 + Math.cos(an) * 34, suelo.y - 94 + Math.sin(an) * 10, 18, '#ffd23f');
    }
  }
}
