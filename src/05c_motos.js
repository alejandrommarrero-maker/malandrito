/* =====================================================================
   MOTOS: el garaje. Cada moto se compra con bolos, se mejora (nivel 1-3)
   y se puede usar con cualquier piloto. Cambia el dibujo, el sonido y
   da una ventaja (bolos, imán, poderes más largos o experiencia).
   ===================================================================== */
const NIVEL_MOTO_MAX = 3;
const PERKS_MOTO = {
  bolos: { txt: n => `+${n}% bolos al terminar`, color: '#ffd23f' },
  xp:    { txt: n => `+${n}% experiencia`,       color: '#9bf6ff' },
  iman:  { txt: n => `+${n}% alcance del imán`,  color: '#ff5fa8' },
  poder: { txt: n => `+${n}% duración de poderes`, color: '#2ee6a6' },
};
const MOTOS = [
  { id: 'propia',   nombre: 'LA DE SIEMPRE',      desc: 'La moto original de cada piloto', precio: 0,     vehiculo: null },
  { id: 'abuelo',   nombre: 'MOBY DEL ABUELO',    desc: 'Aguanta todo, no se rinde',       precio: 3500,  vehiculo: 'mobylette', pintura: '#f2e8c9', pintura2: '#c8281e', placa: 'ABUELO',   tono: 1.45, perk: 'bolos', val: 4 },
  { id: 'pantera',  nombre: 'LA PANTERA',         desc: 'Negra, dorada y sigilosa',        precio: 4500,  vehiculo: 'deportiva', pintura: '#15151d', pintura2: '#ffcf3a', placa: 'PANTERA',  tono: 1.05, perk: 'iman', val: 10 },
  { id: 'chola',    nombre: 'LA CHOLA ROSADA',    desc: 'Automática, fina y coqueta',      precio: 5000,  vehiculo: 'scooter',   pintura: '#ff7fb5', pintura2: '#ffffff', placa: 'CHOLA',    tono: 1.3,  perk: 'bolos', val: 5 },
  { id: 'rayo',     nombre: 'RAYO AMARILLO',      desc: 'Pasa como un flash por la autopista', precio: 6000, vehiculo: 'deportiva', pintura: '#ffd200', pintura2: '#14141c', placa: 'RAYO',  tono: 1.2,  perk: 'poder', val: 8 },
  { id: 'burbuja',  nombre: 'BURBUJA CELESTE',    desc: 'Suave como brisa de Margarita',   precio: 7000,  vehiculo: 'scooter',   pintura: '#58c8ff', pintura2: '#fff4d6', placa: 'BURBUJA',  tono: 1.35, perk: 'iman', val: 10 },
  { id: 'tigre',    nombre: 'TIGRE DE BENGALA',   desc: 'Naranja y con garras',            precio: 8000,  vehiculo: 'deportiva', pintura: '#ff7a1a', pintura2: '#1a1208', placa: 'TIGRE',    tono: 1.1,  perk: 'xp', val: 10 },
  { id: 'infierno', nombre: 'CHOPPER INFIERNO',   desc: 'Cromo, llamas y rugido grave',    precio: 11000, vehiculo: 'chopper',   pintura: '#17121a', pintura2: '#ff5a1f', placa: 'INFIERNO', tono: .66,  perk: 'bolos', val: 8 },
  { id: 'neon',     nombre: 'NEÓN ELÉCTRICA',     desc: 'Silenciosa y con luces de rumba', precio: 13000, vehiculo: 'electrica', pintura: '#12e29a', pintura2: '#ff2fd0', placa: 'NEON',     tono: 1.9,  perk: 'xp', val: 12 },
  { id: 'fantasma', nombre: 'FANTASMA CROMADA',   desc: 'Plata espejo con luz cian',       precio: 18000, vehiculo: 'deportiva', pintura: '#cfd8e6', pintura2: '#22d3ee', placa: 'FANTASMA', tono: .95,  perk: 'poder', val: 10 },
  { id: 'dragon',   nombre: 'DRAGÓN DE FUEGO',    desc: 'La reina del garaje',             precio: 25000, vehiculo: 'deportiva', pintura: '#c4121f', pintura2: '#ffb21f', placa: 'DRAGON',   tono: .85,  perk: 'bolos', val: 10 },
];
const MOTO = id => MOTOS.find(m => m.id === id) || MOTOS[0];
const COSTO_MOTO = m => [Math.round(m.precio * .5 / 50) * 50, Math.round(m.precio / 50) * 50];

/** Dibuja la moto (vista de atrás) en pequeño: para el garaje. */
function dibujarMotoVista(m, x, y, esc, t, piloto) {
  const base = piloto || PERSONAJES[0];
  const p = m.vehiculo ? { ...base, vehiculo: m.vehiculo, pintura: m.pintura, pintura2: m.pintura2, placa: m.placa, id: 'moto' } : base;
  ctx.save(); ctx.translate(x, y); ctx.scale(esc, esc);
  motoTrasera(p, t, { direccional: 0, ladoCambio: 0 });
  ctx.restore();
}
