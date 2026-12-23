# Malandrito: Fuga en Moto

Endless runner HTML5 (Canvas 2D, sin librerías) hecho 100 % con código: gráficos, música y sonidos procedurales.
El resultado es **un solo archivo HTML**.

## Jugar
- Teclado: flechas / WASD (mover, saltar, agacharse), P pausa, M sonido, N cambiar canción.
- Móvil: deslizar el dedo.

## Compilar
```bash
npm run build   # genera dist/index.html
npm run check   # compila y revisa la sintaxis
```
Los módulos están en `src/` y se unen en orden alfabético (`00_inicio.html` + `01*.js … 08*.js`).
Para probar en local, abre `dist/index.html` en el navegador.

## Publicar en GitHub Pages
1. Sube este repo a GitHub (rama `main`).
2. En **Settings → Pages → Build and deployment → Source** elige **GitHub Actions**.
3. Cada `git push` compila y publica; el enlace aparece en la pestaña **Actions** y en Settings → Pages.
El workflow también guarda `index.html` como artefacto descargable.

## Datos guardados
Récord, ranking, nombre, progreso, canciones y rivales se guardan en el `localStorage` del navegador.

## Convertir a APK (Android)
Usa [Capacitor](https://capacitorjs.com/). Dos formas:

**A) En GitHub (sin instalar nada):** pestaña **Actions → "Generar APK (Android)" → Run workflow**. Al terminar, descarga `malandrito-apk` (contiene `app-debug.apk`) en la sección *Artifacts*. También se compila al subir un tag `v*` (ej. `git tag v8.0.0 && git push --tags`) y el APK queda en *Releases*.

**B) En tu PC** (Node 20, JDK 17 y Android SDK):
```bash
npm install
npm run apk:prep
node scripts/ajustar-android.js
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```
Instálalo en el teléfono activando "instalar apps de fuentes desconocidas". El APK *debug* sirve para uso personal; para Play Store hace falta firmarlo con tu propia llave (release).

## Monetización (v11)
Ver `GUIA_GOOGLE_PLAY.md`. Anuncios AdMob en `src/07h_anuncios.js` (IDs de prueba por defecto). Workflow `aab.yml` genera el .aab firmado.

## APK automático (sin web)
Al subir cambios a `main`, GitHub Actions compila el APK con el juego **empaquetado dentro** (funciona sin internet y sin enlace web) y lo publica en *Releases → APK más reciente*. GitHub Pages ya no se usa (solo manual).
