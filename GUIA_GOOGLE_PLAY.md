# Guía: publicar Malandrito en Google Play y ganar con anuncios

> Lo que está listo en el juego: videos recompensados (segunda oportunidad, bolos x2, caja gratis, bolos gratis en la tienda) y un anuncio intersticial cada 3 partidas. En la web NO salen anuncios; solo en la app Android.

## 1. Cuentas (las haces tú)
1. **Google Play Console** — pago único de 25 USD: https://play.google.com/console
   - Cuenta personal nueva: Google exige una **prueba cerrada con 12 testers durante 14 días seguidos** antes de poder publicar en producción.
2. **AdMob** (gratis): https://admob.google.com — aquí se cobra la publicidad. Completa datos de pago e impuestos.

## 2. Crear tus anuncios en AdMob
1. Añade la app (Android). Copia el **ID de la app** (`ca-app-pub-XXXX~YYYY`).
2. Crea una unidad **Recompensado** y otra **Intersticial**. Copia sus IDs (`ca-app-pub-XXXX/ZZZZ`).
3. Abre `src/07h_anuncios.js`, busca `ADS_CONFIG` y cambia:
   - `appId`, `recompensado`, `intersticial` por los tuyos
   - `prueba: false`
4. Mientras `prueba: true` salen anuncios de prueba de Google (no pagan). **Nunca toques tus propios anuncios reales durante las pruebas**: AdMob puede suspender la cuenta.
5. En AdMob → Privacidad y mensajes, crea el mensaje de consentimiento (GDPR/UMP).

## 3. Llave de firma (una sola vez)
En tu computadora con Java:
```
keytool -genkeypair -v -keystore llave.jks -alias malandrito -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 llave.jks
```
**Guarda llave.jks y la clave en un lugar seguro. No la subas a GitHub.**
En GitHub → Settings → Secrets and variables → Actions, crea:
`KEYSTORE_BASE64` (el texto base64), `KEYSTORE_PASSWORD`, `KEY_ALIAS` (malandrito), `KEY_PASSWORD`.

## 4. Generar el AAB
GitHub → Actions → **Generar AAB firmado (Google Play)** → Run workflow. Descarga `malandrito-aab` (contiene `app-release.aab`). Cada ejecución sube el versionCode automáticamente.
Nota: en la primera subida activa **Play App Signing** (recomendado).

## 5. Ficha en Play Console
- Icono 512: `store/icono-512.png` · Gráfico principal: `store/grafico-principal-1024x500.png` · Capturas: `store/captura*.png`.
- **Política de privacidad (obligatoria)**: al publicar en GitHub Pages queda en `https://TU-USUARIO.github.io/malandrito/politica-de-privacidad.html`. Edita antes `public/politica-de-privacidad.html` y pon tu correo.
- Declara que la app **contiene anuncios**.
- Formulario **Seguridad de los datos**: se recopila ID de publicidad / datos de dispositivo por AdMob.
- **Clasificación de contenido**: el juego tiene persecución policial y choques caricaturescos, sin sangre.
- Público objetivo: 13+ (no lo marques para niños; las reglas de anuncios para niños son más estrictas).

## 6. Revisa antes de enviar
- La app puede ser rechazada si la ficha usa marcas de terceros. Revisa los nombres de motos y marcas en el juego.
- Asegúrate de que `prueba:false` y que tus IDs sean los tuyos.

## 7. Expectativas realistas
Los ingresos dependen de cuántos jugadores tengas. Un juego nuevo sin promoción suele ganar muy poco; lo que mueve el dinero son las descargas y la retención. No hay ganancias garantizadas.
