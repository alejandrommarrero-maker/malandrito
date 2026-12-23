/* =====================================================================
   18. GARAJE DE MOTOS e INTRO "MARRERO GAMES PRESENTA"
   ===================================================================== */
const GARAJE = {
  comprarMoto(m) {
    if (PROG.motos.pos[m.id] || !this.pagar(m.precio)) return;
    PROG.motos.pos[m.id] = true; PROG.motos.niv[m.id] = 1; guardarProgreso();
    this.ponerMoto(m); this.avisar(`¡${m.nombre} es tuya!`); sonido.efecto('fajo');
  },
  ponerMoto(m) {
    PROG.motos.sel = m.id; guardarProgreso(); aplicarSkins();
    ARTE.retratos = {}; this.pop = 1; sonido.efecto('arranque');
  },
  subirMoto(m) {
    const n = this.nivelMoto(m.id); if (n < 1 || n >= NIVEL_MOTO_MAX) return;
    if (!this.pagar(COSTO_MOTO(m)[n - 1])) return;
    PROG.motos.niv[m.id] = n + 1; guardarProgreso(); this.avisar(`${m.nombre}: ¡nivel ${n + 1}!`); sonido.efecto('nivel');
  },

  tiendaMotos(y0) {
    const POR = 6, paginas = Math.ceil(MOTOS.length / POR), pag = limitar(this.paginaMotos || 0, 0, paginas - 1), t = this.tiempoAnim;
    MOTOS.slice(pag * POR, pag * POR + POR).forEach((m, i) => {
      const y = y0 + i * 88, tiene = !!PROG.motos.pos[m.id], uso = PROG.motos.sel === m.id, n = this.nivelMoto(m.id);
      const color = m.perk ? PERKS_MOTO[m.perk].color : '#cfc4f2';
      this.tarjeta(y, 82);
      if (uso) { ctx.strokeStyle = '#7dffb0'; ctx.lineWidth = 2; rutaR(ctx, 14, y, W - 28, 82, 16); ctx.stroke(); }
      // vitrina con la moto
      ctx.save(); ctx.beginPath(); ctx.rect(20, y + 4, 98, 74); ctx.clip();
      luz(68, y + 62, 52, m.vehiculo ? m.pintura : this.personaje.color, .45, 20);
      elipse(ctx, 68, y + 66, 38, 6, 'rgba(0,0,0,.5)');
      dibujarMotoVista(m, 68, y + 64, .66, t + i, this.personaje);
      if (!tiene) { ctx.fillStyle = 'rgba(8,2,22,.28)'; ctx.fillRect(20, y + 4, 98, 74); texto('🔒', 32, y + 17, 14); }
      ctx.restore();
      texto(m.nombre, 126, y + 17, 13, tiene ? '#fff' : '#cfc4f2', 'left');
      if (m.perk) {
        texto(PERKS_MOTO[m.perk].txt(m.val * Math.max(1, n)), 126, y + 36, 11, color, 'left');
        if (tiene) { this.pips(130, y + 56, n, NIVEL_MOTO_MAX, color); texto('NIVEL ' + n, 130 + NIVEL_MOTO_MAX * 15 + 4, y + 57, 10, '#cfc4f2', 'left'); }
        else texto(`Hasta +${m.val * NIVEL_MOTO_MAX}% en nivel 3`, 126, y + 56, 10, '#9a8cc8', 'left');
      } else texto(m.desc, 126, y + 36, 10, '#cfc4f2', 'left');
      if (m.perk && !tiene) texto(m.desc, 126, y + 72, 9, '#9a8cc8', 'left');
      // botones
      const bx = W - 80;
      if (!tiene) this.botonBolos('', m.precio, bx, y + 41, 130, 50, () => this.comprarMoto(m), 14);
      else {
        if (uso) this.etiquetaEstado('EN USO', bx, y + 19, 124, 28, '#7dffb0');
        else this.botonUI('PONER', bx, y + 19, 124, 28, () => this.ponerMoto(m), 'verde', 13);
        if (m.perk && n < NIVEL_MOTO_MAX) { texto(`MEJORAR A NIVEL ${n + 1}`, bx, y + 42, 8.5, '#cfc4f2'); this.botonBolos('', COSTO_MOTO(m)[n - 1], bx, y + 62, 124, 30, () => this.subirMoto(m), 12); }
        else if (m.perk) this.etiquetaEstado('NIVEL MÁXIMO', bx, y + 56, 124, 26, '#ffd23f');
      }
    });
    const yy = y0 + POR * 88 + 14;
    this.botonUI('‹', 70, yy + 14, 80, 38, () => { this.paginaMotos = modulo(pag - 1, paginas); }, 'oscuro', 20);
    texto(`GARAJE ${pag + 1}/${paginas}  ·  sirven con cualquier piloto`, W / 2, yy + 14, 11, '#cfc4f2');
    this.botonUI('›', W - 70, yy + 14, 80, 38, () => { this.paginaMotos = modulo(pag + 1, paginas); }, 'oscuro', 20);
  },

  /* ---------- Intro de marca ---------- */
  saltarLogo() {
    if (this.estado !== 'logo' || this.tLogo < .35) return;
    this.estado = 'inicio'; this.fadeIn = .45;
  },
  avanzarLogo(dt) {
    this.tLogo += dt;
    if (!this.logoSonido && this.tLogo > .5 && sonido.ac && sonido.ac.state === 'running') { this.logoSonido = true; sonido.efecto('logo'); }
    if (this.tLogo > 5.1) { this.estado = 'inicio'; this.fadeIn = .6; }
  },
  dibujarLogo() {
    const t = this.tLogo, cx = W / 2, cy = H * .42;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    // línea de luz que se abre desde el centro
    const abre = suave((t - .5) / .9), fade = 1 - limitar((t - 4.5) / .6, 0, 1);
    if (!this._logoTxt) {
      this._logoTxt = crearImagen(W, 330, c => {
        const g = degradado(c, 0, 20, 0, 290, [[0, '#fff6c2'], [.45, '#ffc933'], [1, '#e4571c']]);
        texto('MARRERO', cx, 100, 82, g, 'center', c, true);
        texto('GAMES', cx, 220, 82, g, 'center', c, true);
      });
      this._logoAux = document.createElement('canvas'); this._logoAux.width = W; this._logoAux.height = 330;
    }
    ctx.save(); ctx.globalAlpha = fade;
    if (abre > 0) {
      const w = W * .78 * abre, y = cy + 4;
      luz(cx, y, w * .6, '#ffb531', .22 * abre, 30);
      ctx.fillStyle = degradado(ctx, cx - w / 2, 0, cx + w / 2, 0, [[0, 'rgba(34,211,238,0)'], [.2, '#22d3ee'], [.5, '#fff'], [.8, '#ff2f7e'], [1, 'rgba(255,47,126,0)']]);
      ctx.fillRect(cx - w / 2, y - 1.5, w, 3);
    }
    // texto: se revela con una cortina desde el centro y un destello
    const rev = suave((t - 1.1) / 1.1);
    if (rev > 0) {
      const aux = this._logoAux, a = aux.getContext('2d');
      a.clearRect(0, 0, W, 330); a.globalCompositeOperation = 'source-over';
      a.drawImage(this._logoTxt, 0, 0);
      const sx = -120 + ((t - 2.5) / 1.0) * (W + 240);
      if (t > 2.5 && t < 3.5) {
        a.globalCompositeOperation = 'source-atop';
        const g = a.createLinearGradient(sx - 60, 0, sx + 60, 0);
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        a.fillStyle = g; a.fillRect(0, 0, W, 330);
      }
      const ancho = W * rev;
      luz(cx, cy + 60, 230, '#ff8a1f', .12 * rev + .04 * Math.sin(t * 5), 60);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - ancho / 2, 0, ancho, H); ctx.clip();
      ctx.globalAlpha = fade * limitar(rev * 1.6, 0, 1);
      ctx.drawImage(aux, 0, cy - 140);
      ctx.restore();
    }
    // bandera tricolor
    const b = suave((t - 2.2) / .6);
    if (b > 0) {
      const w = 220 * b, y = cy + 112;
      ctx.fillStyle = '#ffcc00'; ctx.fillRect(cx - w / 2, y, w, 6);
      ctx.fillStyle = '#0b3fa8'; ctx.fillRect(cx - w / 2, y + 6, w, 6);
      ctx.fillStyle = '#cf142b'; ctx.fillRect(cx - w / 2, y + 12, w, 6);
    }
    // PRESENTA
    const p = limitar((t - 3.0) / .9, 0, 1);
    if (p > 0) {
      ctx.globalAlpha = fade * p * (.88 + .12 * Math.sin(t * 9));
      const letras = 'PRESENTA'.split(''), sep = 19 + (1 - p) * 10;
      letras.forEach((ch, i) => texto(ch, cx + (i - (letras.length - 1) / 2) * sep, cy + 170, 24, '#d9d6ea', 'center', ctx, false));
    }
    ctx.restore();
    texto('toca para saltar', cx, H - 40, 11, `rgba(255,255,255,${.22 * fade})`);
  },
};
Object.defineProperties(Juego.prototype, Object.getOwnPropertyDescriptors(GARAJE));
