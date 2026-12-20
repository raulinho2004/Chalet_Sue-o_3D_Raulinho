# Villa Sitges Voladizo · Desarrollo local

La edición local integra 206 modelos nuevos y conserva 70 de los anteriores. Son **276 GLB activos**, con 670 colocaciones y 54 anclajes móviles, y 13 familias PBR. Las 63 referencias sustituidas se conservan fuera de la web. Los 339 archivos de partida no se cargan simultáneamente.

[Inventario de incorporaciones, medidas y créditos](docs/coleccion-206.md) · [Revisión de los 45 puntos](docs/revision-206.md) · [Resultados de las pruebas](docs/pruebas-locales.md)


La distribución lista para visitar está en `dist`. El BAT y `villa.py` sirven esa carpeta con la biblioteca estándar de Python. El sitio funciona en una dirección de bucle local con preferencia por el puerto 58467 y selección automática de otro si está ocupado. La carpeta `original` es un archivo independiente del proyecto anterior.

## Volver a compilar

Usa Node 24, pnpm 11 y PowerShell en la carpeta raíz. Los paquetes ya están instalados en la estación utilizada para el desarrollo. Para restaurarlos desde el archivo de bloqueo usa `pnpm install --frozen-lockfile`. La visita no necesita descargar dependencias.

- `pnpm run dev` arranca Vite en la interfaz local.
- `pnpm run build` actualiza la versión servida por el lanzador.
- `node tests/architecture.mjs` comprueba propiedades medibles de las 16 reglas de partida, cámaras, colisiones entre rectángulos de superficie, equipamiento, escenas y movimiento de mecanismos.
- `node tests/routes.mjs` explora con una cuadrícula de 10 cm las cuatro plantas conectadas. Comprueba el acceso desde la puerta de calle, con las hojas abiertas, la proximidad de los puntos de visita a la ruta y que los objetos admitan una posición desde la que apuntarles.
- `node tests/revision.mjs` ejercita las 14 ventanas, 7 correderas, 20 persianas y 7 cortinas. Comprueba los reflejos en las ocho piezas, el cuadro de mandos de gaming, la entrada del club y los cuadros. Guarda capturas en tests/qa-*.jpg.
- `node tests/sound.mjs` mide las señales de la mezcla de Web Audio en Chrome, la atenuación, el pico y el silencio. Es una medición digital previa a los altavoces.
- `node tests/delivery.mjs` verifica las 24 huellas SHA-256 de los renders, los PDF, el CSV, el conjunto de referencias y los resultados de Chrome y Edge.
- `node tests/summary.mjs` prepara el resumen visual sin servidor a partir de las capturas de las pruebas. Compruébalo con `node tests/summary-check.mjs`.
- `node tests/visit.mjs chrome full moving` prueba la distribución compilada y las exportaciones. Admite `msedge`. La opción `full` incluye la descarga trazada de ocho muestras y `moving` añade un desplazamiento con W. La opción `quick` omite las mediciones de giro de cámara. Las pruebas guardan capturas y resultados bajo `tests` y actualizan los dos PDF de planos de la raíz.
- `node tests/photos.mjs` vuelve a capturar las referencias estáticas y las fichas adicionales a 1600 × 900. Se pueden indicar números concretos como argumentos. Compila de nuevo después de regenerar.

- `node tests/desk.mjs` prueba el cuaderno en varios anchos, los pares de imágenes, las 34 fichas, el SVG, la vuelta al plano y las pantallas OLED. Acepta `msedge`.
- `node tests/schedule.mjs` escribe el CSV de superficies y acabados y el alzado SVG. `node tests/book.mjs` imprime el dosier desde Chrome y rechaza solapamientos con pies de página. Ejecutar después de actualizar las referencias y antes de compilar.
- Las pruebas de navegación con `moving` miden el intervalo de los fotogramas del navegador y adicionalmente el tiempo transcurrido entre lecturas de un píxel del framebuffer. El campo `actual` usa esta segunda medición. Los ocho giros y el trayecto de entrada son pruebas cortas en navegador sin interfaz.

## Organización

| Módulo en src | Responsabilidad |
| --- | --- |
| villa-data.js, site.js | Contornos, cotas, datos revisados, cámaras, imágenes, puntos de inicio y registro de huecos |
| villa-3d.js, villa-3d-models.js, interior.js, joinery.js | Construcción paramétrica, mobiliario, mallas móviles y exteriores |
| south.js | Huecos y ejes comunes de fachada sur, alzado SVG |
| brief.js, program.js, brief.css | Fichas y muestras, cuaderno interactivo y dosier |
| materials.js, radiance.js | Mapas de superficie, UV en metros, fusión de piezas fijas, volúmenes de colisión y precálculo de irradiancia difusa |
| stage.js | Three.js r181, cuatro ambientes HDR, sombras, reflejos selectivos, oclusión ambiental y resplandor |
| walk.js | Altura, colisión, controles e interacción |
| crafted.js, kitchen.js, collection.js | Anclajes, terrazas, cocina y arte enmarcado |
| ambient.js | Paletas de luz y programas locales de los cuatro televisores |
| windows.js | Hojas móviles, asociación de persianas y textiles con huecos |
| construction.js | Escaleras, galería, porche, jardín inferior y vuelos de fachada |
| sound.js, foley.worker.js | Mezcla espacial, oclusión, síntesis de efectos e instrumentos |
| photo.js | PNG, captura progresiva con three-gpu-pathtracer 0.0.24 y cancelación |
| villa-2d.js | Dibujo SVG, mobiliario esquemático y cotas |
| main.js, ui.js, style.css | Presentación, visitas, domótica, comparador y exportación de planos |
| render-prompts.js | Prompts heredados de las primeras 18 imágenes. site.js añade las seis vistas nuevas |

Los planos leen los huecos del modelo. Los obstáculos fijos se extraen de las mallas antes de agruparlas. Los giros de puertas, el nivel de los peldaños y la flotación se evalúan durante el paseo. Los símbolos de mobiliario del plano y los puntos interactivos usan coordenadas en metros. Se deben revisar al cambiar la distribución.

La luz precalculada es una aproximación de primer rebote sobre suelo difuso. Para el paseo se eligen focos cercanos y se aplican los tonos por estancia a los emisores y a los mapas de luz. El trazador trabaja sobre una instantánea independiente de las mallas y las luces. Las pruebas de geometría no certifican confort, seguridad, normativa, aislamiento ni cálculos estructurales.

## Revisión de interiores

- `node tests/supports.mjs final` analiza contactos entre cajas envolventes de las piezas estáticas a 12 mm. Excluye hojas vegetales y entorno. El fichero final-sueltos.json debe quedar vacío. Este filtro puede pasar por alto separaciones entre piezas curvas.
- `node tests/inspection.mjs actual` comprueba la pared a seis puntos de cada cuadro, disco y OLED mediante rayos y entrega las vistas de plantas y terraza.
- `node tests/mood.mjs` prueba tonos, intensidad, cuatro televisores, galería, animaciones y apagado. `node tests/revision.mjs` incluye la apertura de ambos hornos.
- Generar el informe con `node tests/summary.mjs` y verificarlo con `node tests/summary-check.mjs` después de las capturas. Conservar tests/antes-art3.jpg como referencia de la versión anterior.

## Modelos y texturas locales

Los 20 GLB, los cinco juegos de mapas y sus créditos están en `public/collection`. La compilación solo necesita los archivos locales. El script opcional `tests/polyhaven.py` empaqueta los recursos de Poly Haven a partir de los catálogos y comprueba las descargas. Los dos GLB de Khronos se conservan por separado y sus enlaces de origen figuran en `CREDITOS.txt`.

`src/furniture.js` carga los recursos y ajusta cada pieza al modelo. Las reservas conservan la geometría anterior si un recurso falla. Las vistas de comparación están en `src/site.js`. Para actualizar las capturas se ejecutan `node tests/collection.mjs base` y `node tests/collection.mjs full` antes de compilar. El parámetro `?basic` sirve para comprobar el modelo sin la colección. `node tests/local.mjs` prueba el panel, el deslizador y el retorno al visor en Chrome y Edge contra la versión compilada en el puerto 58467.
