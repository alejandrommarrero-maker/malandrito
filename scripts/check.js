// Comprueba que el JavaScript resultante no tenga errores de sintaxis
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'index.html'), 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error('No se encontró <script>'); process.exit(1); }
const tmp = path.join(os.tmpdir(), 'malandrito_check.js'); fs.writeFileSync(tmp, m[1]);
execFileSync(process.execPath, ['--check', tmp], { stdio: 'inherit' });
console.log('Sintaxis OK');
