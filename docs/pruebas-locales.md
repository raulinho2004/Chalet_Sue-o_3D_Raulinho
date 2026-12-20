# Villa Sitges · Verificación local

El lanzador de la raíz del proyecto abre esta edición. Los renders de IA se mantienen como referencia artística. La geometría actual se puede ver en el paseo, el comparador B y las [capturas del visor](../public/refs/).

## Pruebas a 2560 × 1440

Medias en FPS con la RTX 3090 de este equipo y Playwright en Windows. Cada punto se mide girando la cámara durante algo más de dos segundos tras calentar el visor. Se sincroniza la GPU al terminar. La última fila cubre la entrada desde la calle hasta el interior. El perfil Rendimiento se ha medido en la misma gráfica. No equivale a una prueba en un PC de gama baja.

| Zona | Chrome Ultra | Edge Ultra | Chrome Rendimiento |
|---|---:|---:|---:|
| Acceso | 42,0 | 85,1 | 104,6 |
| Fachada | 35,0 | 93,7 | 71,0 |
| Salón | 49,9 | 35,2 | 47,4 |
| Gaming | 116,2 | 77,1 | 38,4 |
| Suite | 85,3 | 56,0 | 62,7 |
| Club | 52,8 | 46,8 | 108,6 |
| Piscina | 71,2 | 58,5 | 117,9 |
| Gimnasio | 29,8 | 46,2 | 56,6 |
| Recorrido en movimiento | 51,1 | 54,4 | 73,5 |
| Paseo lateral junto a la piscina | 68,6 | 63,4 | 100,4 |

Durante la revisión se midió entre un 51 % y un 70 % de utilización de GPU incluso con los navegadores de ensayo cerrados. Es una medición con carga compartida. No se han cerrado otras aplicaciones del equipo.

- chrome junto a la piscina, 436 fotogramas. El percentil 95 del tiempo entre fotogramas fue de 33,4 ms.
- msedge junto a la piscina, 404 fotogramas. El percentil 95 del tiempo entre fotogramas fue de 33,4 ms.
- chrome-performance junto a la piscina, 644 fotogramas. El percentil 95 del tiempo entre fotogramas fue de 16,7 ms.

Estas medias no garantizan un mínimo por fotograma. La compilación de sombreadores, una visita en frío, la resolución, otros procesos y los reflejos pueden cambiar el resultado. En la última prueba se recorren 13,35 metros junto al agua mirando hacia la piscina. Las fotos trazadas corresponden a las visitas completas anteriores a los últimos retoques de interiorismo.

## Comprobaciones

- El paseo de comprobación incluye la rampa y la puerta del recibidor en ambos sentidos, los huecos de los sofás del salón, el porche y la terraza, y los techos de la suite, el vestidor y el baño. [Resultados de los tramos](../tests/paseo-mapa.json).
- 276 modelos cargados, 670 colocaciones y 54 fijaciones móviles. Se registraron 0 fallos de carga en la colección.
- 26 puertas muestreadas. Se detectaron 0 cruces con las cajas de modelos. De 9 parejas de cajas con solape se confirmaron 0 intersecciones entre sus mallas. La prueba de apoyos devolvió 0 grupos sueltos.
- 200 objetivos de interacción y 0 sin acceso en la prueba de rutas. 163 comprobaciones de revisión, con 0 fallos. Se registraron 8 espejos, 20 persianas y 7 cortinas.
- [Serie de 45 intervenciones y límites de las pruebas](revision-206.md). Las pruebas de proximidad no descartan defectos de orientación, artefactos de materiales o solapes con cualquier pieza procedural. Conviene revisar las vistas a escala de persona.
- [Foto trazada en Chrome](../tests/chrome-traced.png) · [Foto trazada en Edge](../tests/msedge-traced.png) · [Revisión visual autónoma](../Revisión%20del%20modelo%203D.html).

## Primeros planos del visor

| Gaming | Garaje | Vestidor |
|---|---|---|
| ![Paneles](../tests/check-panel.jpg) | ![Cristal lateral](../tests/check-side.jpg) | ![Armarios](../tests/check-closet.jpg) |

| Aseo del club | Planta baja | Estudios | Invitados | Suite |
|---|---|---|---|---|
| ![Club](../tests/check-WC-club.jpg) | ![Baja](../tests/check-WC-baja.jpg) | ![Estudios](../tests/check-WC.jpg) | ![Invitados](../tests/check-WC-invitados.jpg) | ![Suite](../tests/check-WC-spa.jpg) |
