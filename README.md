# Carrington — Manual deportivo

Guía interactiva de nuestro modo carrera del Manchester United (FC 27), reutilizable durante las 12 temporadas: sin rivales, jugadores ni fechas de una temporada concreta. HTML, CSS y JavaScript vanilla; sin backend, npm ni CDN.

## Publicar en GitHub Pages
1. Descomprime este ZIP.
2. Crea un repositorio (por ejemplo `carrington-manual`).
3. Sube todos los archivos de la carpeta del proyecto **a la raíz del repositorio** (incluye `.nojekyll` y `assets/`).
4. En Settings → Pages, selecciona Deploy from a branch, rama main y /(root). Guarda.
5. Abre la URL que GitHub Pages muestre una vez publicado.

También puedes probar localmente abriendo index.html o usando `python -m http.server 8000` desde la carpeta y visitando http://localhost:8000. El modo offline necesita HTTPS o localhost.

En iPhone: abre el enlace en Safari, pulsa Compartir → Añadir a pantalla de inicio. Tras una primera carga online completa, el service worker conserva los recursos principales para consultar la guía sin conexión. La selección de partido se guarda en localStorage del dispositivo; no se sincroniza entre dispositivos.

Los roles y umbrales son aproximaciones de la guía de nuestra partida, no configuraciones oficiales de Pochettino ni datos verificados del menú de FC 27. Actualiza `CACHE` en sw.js si haces cambios que quieras invalidar explícitamente.
