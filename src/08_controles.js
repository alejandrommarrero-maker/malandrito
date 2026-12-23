/* =====================================================================
   12. CONTROLES (teclado, táctil y ratón) Y ARRANQUE
   ===================================================================== */
redimensionar();
crearArte();
const juego = new Juego();
window.addEventListener('resize', redimensionar);

const TECLAS = {
  ArrowLeft: 'izq', KeyA: 'izq',
  ArrowRight: 'der', KeyD: 'der',
  ArrowUp: 'arriba', KeyW: 'arriba', Space: 'arriba',
  ArrowDown: 'abajo', KeyS: 'abajo',
  KeyP: 'pausa', Escape: 'pausa',
};
// El audio se activa con la primera interacción del jugador
for (const tipo of ['pointerdown', 'pointerup', 'touchend', 'keydown'])
  window.addEventListener(tipo, () => sonido.activar(), { capture: true, passive: true });

window.addEventListener('keydown', e => {
  if (juego.anuncioSim) { e.preventDefault(); if (e.code === 'Enter' || e.code === 'Space') juego.cerrarAnuncioSim(); return; }
  if (juego.estado === 'logo') { e.preventDefault(); juego.saltarLogo(); return; }
  if (juego.editor) {                                   // escribiendo el nombre
    e.preventDefault();
    if (e.code === 'Backspace') juego.editorTecla('BORRAR');
    else if (e.code === 'Enter' || e.code === 'NumpadEnter') juego.editorTecla('OK');
    else if (e.code === 'Escape') juego.editorTecla('CANCELAR');
    else if (e.key && e.key.length === 1 && /^[\p{L}\p{N} ]$/u.test(e.key)) juego.editorTecla(e.key.toUpperCase());
    return;
  }
  if (e.code === 'KeyN') { if (!e.repeat && juego.estado !== 'fin') juego.siguientePista(); return; }
  if (e.code === 'KeyM') { if (!e.repeat) sonido.alternar(); return; }
  const esOk = e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space';
  const a = e.code === 'Backspace' ? 'pausa' : TECLAS[e.code];
  if (!a && !esOk) return;
  e.preventDefault();
  if (e.repeat) return;
  if (esOk && juego.estado !== 'jugando') juego.accion('ok');
  else if (a) juego.accion(a);
});

// Swipe: la acción se dispara en cuanto el dedo recorre unos píxeles
let gesto = null;
const UMBRAL = 26;
lienzo.addEventListener('pointerdown', e => {
  e.preventDefault();
  const r = lienzo.getBoundingClientRect();
  const x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  sonido.activar();
  if (juego.estado === 'logo') { juego.saltarLogo(); return; }
  const bm = juego.botonMusica;
  if (!juego.editor && !juego.anuncioSim && juego.estado === 'jugando' && x >= bm.x - 6 && x <= bm.x + bm.w + 6 && y >= bm.y && y <= bm.y + bm.h) { juego.siguientePista(); return; }
  const b = juego.botonSonido;
  if (!juego.editor && !juego.anuncioSim && x > b.x - 8 && y > b.y - 2 && y < b.y + b.h + 6) { sonido.alternar(); return; }
  for (const z of juego.zonas)                         // botones de los menús
    if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) { sonido.efecto('boton'); z.fn(); return; }
  if (x > 415 && y < 60 && (juego.estado === 'jugando' || juego.estado === 'pausa')) {
    juego.accion('pausa'); return;
  }
  gesto = { id: e.pointerId, x: e.clientX, y: e.clientY, usado: false, estado: juego.estado };
  if (lienzo.setPointerCapture) lienzo.setPointerCapture(e.pointerId);
});
lienzo.addEventListener('pointermove', e => {
  if (!gesto || gesto.usado || e.pointerId !== gesto.id) return;
  const dx = e.clientX - gesto.x, dy = e.clientY - gesto.y;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < UMBRAL) return;
  gesto.usado = true;
  juego.accion(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'der' : 'izq') : (dy > 0 ? 'abajo' : 'arriba'));
});
lienzo.addEventListener('pointerup', e => {
  if (!gesto || e.pointerId !== gesto.id) return;
  if (!gesto.usado && gesto.estado === juego.estado) juego.accion('toque');   // toque simple
  gesto = null;
});
lienzo.addEventListener('pointercancel', () => { gesto = null; });

// Pausa automática al cambiar de pestaña o ventana
const autoPausa = () => { if (juego.estado === 'jugando') juego.estado = 'pausa'; };
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { autoPausa(); sonido.suspender(); } else if (sonido.ac) sonido.activar();
});
window.addEventListener('blur', autoPausa);

requestAnimationFrame(t => juego.bucle(t));
</script>
</body>
</html>
