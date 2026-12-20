// Deja la app en vertical y a pantalla completa (se ejecuta después de "cap add android")
const fs = require('fs'), path = require('path');
const m = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
let x = fs.readFileSync(m, 'utf8');
if (!x.includes('screenOrientation')) x = x.replace('<activity', '<activity android:screenOrientation="portrait"');
fs.writeFileSync(m, x);
const est = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res', 'values', 'styles.xml');
if (fs.existsSync(est)) {
  let s = fs.readFileSync(est, 'utf8');
  if (!s.includes('windowFullscreen')) s = s.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, '$1\n        <item name="android:windowFullscreen">true</item>');
  fs.writeFileSync(est, s);
}
console.log('Android ajustado: vertical + pantalla completa');
