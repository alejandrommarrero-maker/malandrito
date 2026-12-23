// Ajustes de Android tras "cap add android": vertical, pantalla completa, AdMob y versión.
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const man = path.join(raiz, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
let x = fs.readFileSync(man, 'utf8');
if (!x.includes('screenOrientation')) x = x.replace('<activity', '<activity android:screenOrientation="portrait"');
// ID de la app en AdMob: se lee de src/07h_anuncios.js (campo appId)
const cfg = fs.readFileSync(path.join(raiz, 'src', '07h_anuncios.js'), 'utf8');
const appId = (cfg.match(/appId:\s*'([^']+)'/) || [])[1];
if (!appId) { console.error('No encuentro appId en src/07h_anuncios.js'); process.exit(1); }
if (!x.includes('gms.ads.APPLICATION_ID'))
  x = x.replace('</application>', `    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${appId}"/>\n    </application>`);
fs.writeFileSync(man, x);
const est = path.join(raiz, 'android', 'app', 'src', 'main', 'res', 'values', 'styles.xml');
if (fs.existsSync(est)) {
  let s = fs.readFileSync(est, 'utf8');
  if (!s.includes('windowFullscreen')) s = s.replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, '$1\n        <item name="android:windowFullscreen">true</item>');
  fs.writeFileSync(est, s);
}
const vars = path.join(raiz, 'android', 'variables.gradle');
if (fs.existsSync(vars)) {
  let v = fs.readFileSync(vars, 'utf8');
  v = v.replace(/minSdkVersion\s*=\s*\d+/, 'minSdkVersion = 23');
  fs.writeFileSync(vars, v);
}
// versionCode / versionName (Google Play exige subir el número en cada versión)
const app = path.join(raiz, 'android', 'app', 'build.gradle');
const code = process.env.VERSION_CODE || '1';
const nombre = require(path.join(raiz, 'package.json')).version;
let g = fs.readFileSync(app, 'utf8');
g = g.replace(/versionCode\s+\d+/, `versionCode ${code}`).replace(/versionName\s+"[^"]*"/, `versionName "${nombre}"`);
fs.writeFileSync(app, g);
console.log(`Android ajustado: vertical, pantalla completa, AdMob ${appId}, versionCode ${code}`);
