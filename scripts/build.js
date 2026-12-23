// Une src/00_inicio.html + src/01..08*.js en un único HTML: dist/index.html
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'src'), out = path.join(__dirname, '..', 'dist');
const archivos = fs.readdirSync(src).sort();
const inicio = archivos.find(f => f === '00_inicio.html');
const js = archivos.filter(f => /^0[1-8].*\.js$/.test(f));
if (!inicio || !js.length) { console.error('Faltan archivos en src/'); process.exit(1); }
const html = [inicio, ...js].map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
if (fs.existsSync(path.join(__dirname,'..','public'))) fs.cpSync(path.join(__dirname,'..','public'), out, {recursive:true});
console.log(`OK dist/index.html (${(html.length / 1024).toFixed(0)} KB, ${js.length} módulos)`);
