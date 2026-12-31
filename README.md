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

## Corrección v5
Se corrigió el fallo de reasignación de una constante al aplicar alineaciones personalizadas. El once y banquillo guardados anteriormente se reutilizan sin duplicados. Elegir a un jugador que ya esté en otro puesto intercambia ambas selecciones. Los errores del formulario son visibles en la ventana de edición y el registro de resultados tiene una recuperación básica si no se puede calcular el once. Plantilla → Registrar lesión permite indicar una fecha de regreso o duración en días; el convocado lesionado queda excluido y se sustituye si es posible. Si no hay fecha, permanece lesionado hasta darle el alta manual. Los tests automatizados verifican el guardado, la recarga desde localStorage, el registro del partido y la conservación de las estadísticas iniciales.
Antes de actualizar, exporta un respaldo JSON en Configuración. Reemplaza los archivos en el mismo repositorio/origen de GitHub Pages (no borres almacenamiento ni cambies de URL); la clave localStorage no cambia. Si el navegador conserva una versión anterior, recarga forzadamente (Ctrl+F5) y espera a que se actualice la PWA. No se necesita reiniciar la partida.

## v6 — Posiciones reales, formación y profundidad
La primera carga actualiza exclusivamente las posiciones de los jugadores originales según la lista de Martín. Se conservan estadísticas iniciales, resultados, lesiones, fechas, edad, contratos, nuevos jugadores, movimientos y convocatorias. La corrección se aplica una sola vez por partida o respaldo antiguo; no reemplaza posiciones entrenadas después. Los jugadores originales no nombrados conservan solo su posición natural. DFI, DFD y EL son etiquetas de FIFA para los códigos internos LI, LD y EI.
En Plantilla → Editar, selecciona la posición principal y marca o desmarca las secundarias reales. El algoritmo solo recomienda posiciones declaradas, optimiza el once conjuntamente, prioriza un banco que cubra huecos y conserva las selecciones manuales compatibles. Las incompatibles o no disponibles se reemplazan cuando sea posible. Se añade profundidad por posición debajo de la plantilla e informes de mercado con titulares y secundarios, disponibilidad, riesgo de salidas y cobertura simultánea de un/dos onces sin duplicar jugadores.
Antes de actualizar, exporta el respaldo JSON desde Configuración y reemplaza archivos en el mismo repositorio y URL. Ctrl+F5 si se mantiene una versión antigua. La misma clave de localStorage se conserva.

## v7 — Jerarquía de porteros
Los arqueros no rotan por necesidad de minutos ni por enfrentarse a un rival inferior en liga. Se prioriza al titular habitual, con el segundo arquero en copas nacionales accesibles y como sustituto si el titular está lesionado, sancionado o tiene condición física inferior al 70%. Si hay al menos tres valoraciones recientes con promedio inferior a 6, y el suplente tiene evidencia suficiente de buen rendimiento (6,5 o más), puede recomendarse un cambio provisional. El tercer arquero es para emergencias. La jerarquía se deduce de la categoría y decisión deportiva y puede ajustarse explícitamente en Plantilla → Editar jugador → Jerarquía de portero (solo POR). El once manual continúa prevaleciendo si sus jugadores están disponibles. La clave de datos guardados sigue siendo la misma.

## v8 — Sanciones y preparación del rival
Una roja registrada en el historial deja al jugador fuera del once y del banquillo, aunque estuviera en una convocatoria manual. Por defecto se cumple un partido oficial del mismo ámbito (nacional o europeo); los amistosos no cuentan. El registro permite ajustar los partidos de sanción según FIFA, incluso a cero, y las rojas históricas sin duración computan como un partido. El historial ya existente se utiliza sin alterar sus estadísticas. Al programar un encuentro ya no se solicita estilo; al pulsar Preparar se pide uno de los siete estilos de FIFA. Se puede cambiar tras confirmar y se actualiza el enfoque táctico y, si está en Auto, la formación. Los encuentros antiguos también requieren confirmar el estilo al prepararlos. La clave de localStorage continúa intacta.

## v9 — Fotografías con ID de Sortitoutsi
Se han precargado los IDs de los 31 jugadores de la plantilla original, comprobados en las fichas de Sortitoutsi (Demirović y Mbeumo fueron proporcionados por Martín). La migración de una partida existente agrega únicamente el campo faceId cuando no existe, sin alterar estadísticas, lesiones ni otros datos. En Plantilla → Editar, cambia o borra el ID libremente. Los jugadores nuevos no necesitan ID; pueden usar la silueta. Las imágenes se cargan directamente desde el CDN externo por ID, no se almacenan en el repositorio; si no existen, no están disponibles sin conexión o el servidor las bloquea, se muestra la silueta. Los IDs se conservan al iniciar temporada y al exportar/importar el respaldo. Se muestran en la plantilla, el once y el banquillo.
