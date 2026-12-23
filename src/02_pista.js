/* =====================================================================
   3. PISTA: curvas, subidas, bajadas y proyección pseudo-3D
   La carretera solo cambia cómo se VE; los carriles y las colisiones
   siguen funcionando igual, así el juego es justo.
   ===================================================================== */
class Pista {
  constructor() { this.reiniciar(); }

  reiniciar() {
    this.curvas = [0, 0];                      // puntos de control de curvatura
    this.alturas = [0, 0];                     // puntos de control de altura
    this.tablaX = new Float32Array(CONFIG.Z_LEJOS + 3);
    this.d = 0; this.pendiente = 0; this.curva = 0;
    this.preparar(0);
  }

  /** Genera tramos nuevos a medida que se avanza. */
  asegurar(i) {
    const M = CONFIG.CURVA_MAXIMA, R = CONFIG.RELIEVE;
    while (this.curvas.length <= i) {
      const previa = this.curvas[this.curvas.length - 1];
      let c;
      do { c = elegir([0, M, -M, M * .65, -M * .65]); } while (c === previa);
      this.curvas.push(c);
      const hPrevia = this.alturas[this.alturas.length - 1];
      this.alturas.push(hPrevia > 0 ? azar(-R, -R * .5) : azar(R * .5, R));
    }
  }

  nodo(lista, s) {
    const t = Math.max(0, s) / CONFIG.LARGO_TRAMO, i = Math.floor(t);
    this.asegurar(i + 1);
    return lerp(lista[i], lista[i + 1], suave(t - i));
  }
  curvaEn(s) { return this.nodo(this.curvas, s); }
  alturaEn(s) { return this.nodo(this.alturas, s); }

  /** Calcula, una vez por fotograma, cuánto se desvía la calle a cada profundidad. */
  preparar(distancia) {
    this.d = distancia;
    this.curva = this.curvaEn(distancia + 8);
    this.pendiente = (this.alturaEn(distancia + 4) - this.alturaEn(distancia - 4)) / 8;
    let dx = 0, x = 0;
    for (let z = 0; z < this.tablaX.length; z++) {
      this.tablaX[z] = x;
      dx += this.curvaEn(distancia + z);
      x += dx;
    }
    this.base = this.alturaEn(distancia);
  }

  /** Desvío lateral de la calle a la profundidad z. */
  desvioX(z) {
    if (z <= 0) return 0;
    const i = Math.min(this.tablaX.length - 2, Math.floor(z));
    return lerp(this.tablaX[i], this.tablaX[i + 1], Math.min(1, z - i));
  }
  /** Altura relativa de la calle a la profundidad z. */
  desvioY(z) {
    const bruto = this.alturaEn(this.d + z) - this.base - this.pendiente * z * 0.5;
    return bruto * (1 + 1.6 * suave((z - 35) / 60));     // exagera las colinas lejanas
  }
  /** Línea del horizonte: se mueve al subir o bajar. */
  get horizonte() { return HORIZONTE + this.pendiente * 11; }
}

const pista = new Pista();
const camara = { x: 0 };                          // desplazamiento lateral de la cámara

/** Carril (0..2, admite decimales), altura y profundidad -> punto en pantalla. */
function proyectar(carril, altura, z) {
  const zz = Math.max(z, -4.5);
  const s = CONFIG.CAMARA / (CONFIG.CAMARA + zz);
  const hor = pista.horizonte;
  return {
    x: W / 2 + ((carril - 1) * CONFIG.ANCHO_CARRIL + pista.desvioX(zz) - camara.x) * s,
    y: hor + (SUELO - hor - pista.desvioY(zz) * suave(zz / 6)) * s - altura * s,
    s,
  };
}

/* =====================================================================
   4. ZONAS DE LA CIUDAD (cambian cada CONFIG.LARGO_ZONA metros)
   ===================================================================== */
const ZONAS = [
  {
    id: 'costa', nombre: 'LA COSTANERA',
    cielo: ['#1b1650', '#8a2f7e', '#ff6f61', '#ffc371'], sol: '#ffd27a', alturaSol: 62, estrellas: 0.25,
    asfalto: ['#3f3548', '#3d3346'], acera: ['#c98d86', '#bd827e'], borde: ['#fff1ea', '#ff4f74'],
    terreno: ['#7c4f66', '#73485f'], linea: '#ffe9d6', neblina: '#ff8a6b', reflejo: '#ff9a5a',
    flare: 1, mar: { orilla: '#e0a46c', agua: ['#2b5f93', '#31699b'], espuma: 'rgba(255,240,235,.75)', brillo: 'rgba(255,196,140,.5)' }, color: '#ff9a5a',
  },
  {
    id: 'neon', nombre: 'CENTRO NEÓN',
    cielo: ['#030314', '#0d0b33', '#35145e', '#8b2380'], sol: '#d9e4ff', alturaSol: 150, estrellas: 1,
    asfalto: ['#1c1a2f', '#1b192d'], acera: ['#37304f', '#312b47'], borde: ['#22e4ff', '#17142a'],
    terreno: ['#141129', '#120f25'], linea: '#bff6ff', neblina: '#a22a9a', reflejo: '#ff2fd0',
    fuegos: true, flare: .25, color: '#ff2fd0',
  },
  {
    id: 'barrio', nombre: 'EL BARRIO',
    cielo: ['#0e1440', '#35296b', '#a6466d', '#f29a5c'], sol: '#ffb36b', alturaSol: 30, estrellas: 0.6,
    asfalto: ['#36313a', '#343038'], acera: ['#84685c', '#7a5f55'], borde: ['#ffd23f', '#26222b'],
    terreno: ['#4a3138', '#432c33'], linea: '#ffe6a3', neblina: '#e07a5f', reflejo: '#ffb347',
    fuegos: true, flare: .25, color: '#ffb347',
  },
  {
    id: 'avila', nombre: 'EL ÁVILA', natural: true, postes: false, clima: 'nubes',
    cielo: ['#27406e', '#5f86c4', '#f2b5a0', '#ffe3b8'], sol: '#fff1d0', alturaSol: 48, estrellas: 0.1,
    asfalto: ['#45495a', '#424657'], acera: ['#9bb59a', '#90ac90'], borde: ['#ffffff', '#2a6a4a'],
    terreno: ['#3f6a46', '#3a6342'], servicio: '#2f5a3a', linea: '#f4ffe8', neblina: '#cfe0f4', reflejo: '#ffd9b0', flare: .7, color: '#9bd8a8',
  },
  {
    id: 'llanos', nombre: 'LOS LLANOS', natural: true, postes: false, clima: 'polvo',
    cielo: ['#3b2a6b', '#c2506a', '#ff8a3d', '#ffd166'], sol: '#fff0a8', alturaSol: 28, estrellas: 0.15,
    asfalto: ['#4b4240', '#483f3d'], acera: ['#b99a4e', '#af9046'], borde: ['#f2e2a0', '#8a6a2a'],
    terreno: ['#a8873a', '#9f7f35'], servicio: '#8a6a30', linea: '#fff1b8', neblina: '#ffb25c', reflejo: '#ffc46b', flare: .9, color: '#ffc46b',
  },
  {
    id: 'andes', nombre: 'LOS ANDES', natural: true, postes: false, clima: 'nieve',
    cielo: ['#2a3f7a', '#6f8fd0', '#f3b5c8', '#ffe6c2'], sol: '#fff1d0', alturaSol: 55, estrellas: 0.1,
    asfalto: ['#4a4e5c', '#474b59'], acera: ['#e8eef7', '#dbe3f0'], borde: ['#ffffff', '#cf2b3a'],
    terreno: ['#cfd9ea', '#c6d1e4'], servicio: '#aeb8cc', linea: '#ffffff', neblina: '#cfe0ff', reflejo: '#bcd4ff', flare: .6, color: '#bcd4ff',
  },
  {
    id: 'tovar', nombre: 'COLONIA TOVAR', natural: true, postes: false, clima: 'petalos',
    cielo: ['#3a2a6b', '#c0689a', '#ffb88a', '#ffe9b8'], sol: '#fff3cf', alturaSol: 50, estrellas: 0.05,
    asfalto: ['#4a4650', '#47434d'], acera: ['#d6c8a4', '#cdbe9a'], borde: ['#ffffff', '#cf2b3a'],
    terreno: ['#4f8a46', '#488340'], servicio: '#3f7a3a', linea: '#fff6e0', neblina: '#ffc0b0', reflejo: '#ffd0a8', flare: .8, color: '#ff8aa8',
  },
  {
    id: 'selva', nombre: 'CANAIMA', natural: true, postes: false, clima: 'luciernagas',
    cielo: ['#0b3a3a', '#1e7a64', '#7fc29a', '#d8f0b0'], sol: '#f3ffd0', alturaSol: 90, estrellas: 0,
    asfalto: ['#2f3a36', '#2c3733'], acera: ['#3c6b3a', '#376435'], borde: ['#d9f2a0', '#2a4a24'],
    terreno: ['#1f4d2c', '#1b4727'], servicio: '#2a4a30', linea: '#e8f6c0', neblina: '#9fd9b0', reflejo: '#c8f5a0', flare: .3, color: '#c8f5a0',
  },
  {
    id: 'delta', nombre: 'DELTA DEL ORINOCO', natural: true, postes: false, clima: 'bruma',
    cielo: ['#17383a', '#3f7a62', '#c9b87a', '#f4e2a8'], sol: '#fff0b0', alturaSol: 60, estrellas: 0.05,
    asfalto: ['#363b36', '#333833'], acera: ['#6a7a42', '#627238'], borde: ['#e8e2a8', '#3a4a22'],
    terreno: ['#2c4a2c', '#284528'], servicio: '#3a4a2a', linea: '#f0eac0', neblina: '#cfd9a0', reflejo: '#e8d890', flare: .5, color: '#d9d98a',
    mar: { orilla: '#6b5a3a', agua: ['#5a6a3a', '#66763f'], espuma: 'rgba(225,235,190,.5)', brillo: 'rgba(255,240,170,.45)' },
  },
  {
    id: 'catatumbo', nombre: 'CATATUMBO', natural: true, postes: true, clima: 'rayos',
    cielo: ['#05030f', '#14103a', '#2d2160', '#5b3d8a'], sol: '#c9d2ff', alturaSol: 140, estrellas: 0.4,
    asfalto: ['#22212f', '#201f2c'], acera: ['#3a3552', '#342f4b'], borde: ['#8aa6ff', '#18162b'],
    terreno: ['#0e1130', '#0c0f2c'], servicio: '#1a1830', linea: '#cfe0ff', neblina: '#5b46a8', reflejo: '#9ab8ff', flare: 0, color: '#9ab8ff',
    mar: { orilla: '#27345f', agua: ['#101a46', '#142058'], espuma: 'rgba(170,190,255,.5)', brillo: 'rgba(190,210,255,.55)' },
  },
  {
    id: 'medanos', nombre: 'LOS MÉDANOS', natural: true, postes: false, clima: 'arena',
    cielo: ['#7a4a9e', '#e0788a', '#ffb86b', '#ffe9a8'], sol: '#fff4c4', alturaSol: 40, estrellas: 0,
    asfalto: ['#4a4546', '#474243'], acera: ['#e7c98f', '#dfc086'], borde: ['#fff0cf', '#c8553d'],
    terreno: ['#e3c184', '#dab87b'], servicio: '#d5b374', linea: '#fff6dc', neblina: '#ffd199', reflejo: '#ffe0a8', flare: 1, color: '#ffe0a8',
  },
  {
    id: 'roques', nombre: 'LOS ROQUES', natural: true, postes: false, clima: 'brisa',
    cielo: ['#1b6fa8', '#4fc3e0', '#ffd2a8', '#fff1c9'], sol: '#fffbe0', alturaSol: 44, estrellas: 0,
    asfalto: ['#4e555e', '#4a515a'], acera: ['#f3e7c3', '#ebdeb8'], borde: ['#ffffff', '#2bc4d8'],
    terreno: ['#e9dcae', '#e0d2a2'], servicio: '#d8c892', linea: '#ffffff', neblina: '#bfeef2', reflejo: '#fff0c0', flare: 1, color: '#37d5d6',
    mar: { orilla: '#f3e7c3', agua: ['#18c0c8', '#23d3d0'], espuma: 'rgba(255,255,255,.88)', brillo: 'rgba(255,255,255,.55)' },
  },
];
const zonaEn = s => ZONAS[modulo(Math.floor(s / CONFIG.LARGO_ZONA), ZONAS.length)];
/** Zonas vecinas y cuánto se han mezclado (para fundir el cielo poco a poco). */
function mezclaZona(s) {
  const t = Math.max(0, s) / CONFIG.LARGO_ZONA, i = Math.floor(t);
  return { a: ZONAS[i % ZONAS.length], b: ZONAS[(i + 1) % ZONAS.length], m: suave((t - i - 0.82) / 0.18) };
}
