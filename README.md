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

## Actualización: centro deportivo
Abre index.html para el gestor; el manual anterior sigue disponible en manual.html. Incluye plantilla de 31 jugadores al cierre del verano 2027/28, calendario, alineaciones y banquillo, registro de resultados, informes y temporadas archivables. El algoritmo utiliza rendimiento, posiciones, categoría y carga reciente; los datos faltantes son neutrales y la condición física sin dato se estima a partir de minutos y fechas. Puede editarse la alineación. No lee datos del juego. Las posiciones, categorías y contratos precargados son supuestos editables; confirma las renovaciones realizadas. Los números de la temporada anterior no se mezclan con esta. El registro de marcador solo no genera estadísticas de jugadores. Los datos se guardan localmente; exporta JSON regularmente.

## Carga inicial de estadísticas (v4)
En Plantilla → Cargar estadísticas iniciales, elige la fecha del último partido incluido e introduce por jugador los acumulados de la temporada actual. PJ es obligatorio; minutos, goles, asistencias, invictos (porteros) y valoración son opcionales. La fecha de corte es inclusiva: los partidos registrados hasta ese día se conservan pero sus totales no se vuelven a sumar. Se añaden solo los posteriores. Si omites un dato se muestra un mínimo conocido; las valoraciones iniciales se combinan por partidos de forma aproximada. El registro de equipo se mantiene separado y puedes actualizar sus puntos y posición en Mercado e informes. Puedes editar o borrar la carga inicial; al iniciar otra temporada se archiva y se reinicia. El almacenamiento local utiliza la misma clave de la versión anterior.
