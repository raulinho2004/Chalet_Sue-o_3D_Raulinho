# Villa Sitges Voladizo

Chalet mediterráneo de cuatro plantas en una parcela conceptual de 30 × 34 m. El proyecto reúne el diseño de la casa, el paseo en primera persona, los planos amueblados y el archivo de decisiones de arquitectura e interiorismo.

![Acceso sur de Villa Sitges](public/renders/01_exterior_calle_dia.jpg)

**[Lanzador local para Windows](Abrir%20Villa%20Sitges.bat)** · [Dosier de 43 páginas](public/Dosier-Villa-Sitges.pdf) · [Planos amueblados](Planos%20Villa%20Sitges.pdf) · [Planos técnicos](Planos%20técnicos%20Villa%20Sitges.pdf)

La edición local integra 206 modelos nuevos y conserva 70 de los anteriores. Son **276 GLB activos**, con 670 colocaciones y 54 anclajes móviles, y 13 familias PBR. Las 63 referencias sustituidas se conservan fuera de la web. Los 339 archivos de partida no se cargan simultáneamente.

[Inventario de incorporaciones, medidas y créditos](docs/coleccion-206.md) · [Revisión de los 45 puntos](docs/revision-206.md) · [Resultados de las pruebas](docs/pruebas-locales.md)

## Visitar la casa

1. Clona la rama `main` o descarga y descomprime el ZIP de GitHub. Abre la carpeta que contiene `villa.py` y `dist`.
2. En Windows, con Python 3 instalado, ejecuta **Abrir Villa Sitges.bat**. Mantén abierta la consola durante la visita. En otros sistemas, ejecuta `python3 villa.py` desde la raíz.
3. En **Pasear**, acércate al acceso peatonal con **WASD** y pulsa **E** para abrirlo. **M** muestra el mapa. En **Explorar 3D**, pulsa **B** para comparar 18 vistas de mobiliario o **T** para ajustar luces y pantallas.

La visita funciona en el ordenador local. [Guía de controles y fotografía](LEEME.md) · [Cómo compilar y probar](DESARROLLO.md)

## Revisión y archivos de origen

Abre [Revisión del modelo 3D.html](Revisión%20del%20modelo%203D.html) en un navegador tras descargar el proyecto para consultar 64 capturas y 12 comparadores. El recorrido incluye 34 zonas y 200 objetivos de interacción.

Los [206 modelos originales](https://github.com/raulinho2004/Chalet_Sue-o_3D_Raulinho/tree/3834bcc5c389e4c4bf54983d8d62d1b9ec5614b9/nuevos_modelos_3d) se conservan en el historial junto con su [manifiesto SHA-256](nuevos_modelos_3d/originales-sha256.json). La visita utiliza las copias optimizadas de `public/collection` incluidas en `dist/collection`.

## Leer el proyecto

| Para consultar | Archivo |
|---|---|
| **Modelos incorporados (+206 GLB)** | [Catálogo de 206 nuevos GLBs](nuevos_modelos_3d/CATALOGO_NUEVOS_MODELOS_3D.md) · [Auditoría 4 plantas y 45 bugs](docs/auditoria-4-plantas-y-lista-3d.md) |
| **Evolución Next-Gen (Gemini → ChatGPT)** | [Handoff técnico y mejoras](docs/handoff-gemini-nextgen.md) · [Progreso y benchmarks FPS](PROGRESO.md) |
| **Inventario 3D (276 GLB · 717 piezas · 13 PBR)** | [Inventario completo](INVENTARIO_RECURSOS.md) · [Análisis UE5 / Blender / WebGPU](INFORME_MOTORES_EXTERNOS.md) |
| El programa de la casa y sus acabados | [34 fichas de estancias](Cuadro%20de%20estancias.csv) · [Alzado sur](Alzado%20sur.svg) |
| Cómo se llegó a la distribución actual | [Decisiones de diseño](docs/decisiones.md) · [Plan de trabajo](docs/plan.md) |
| El diálogo de proyecto | [Conversación](docs/conversacion.md) · [Encargo adjunto](docs/encargo-01.md) |
| La idea de partida | [Megaprompt](original/MEGA_PROMPT_VILLA_SITGES_REAL.md) · [Contexto de Antigravity](original/CONTEXTO_COMPLETO_PARA_CHATGPT.md) |
| La evolución visual | [Bocetos y versiones](docs/archivo.md) · [Revisión visual autónoma](Revisión%20del%20modelo%203D.html) |
| Las imágenes finales y su referencia | [24 renders](public/renders) · [39 vistas del modelo](public/refs) · [Antes y después](public/looks) |
| Los recursos de la casa | [Mobiliario y materiales](public/collection) · [Texturas y entornos](public/assets) · [Créditos](public/collection/CREDITOS.txt) |
| El desarrollo | [Código actual](src) · [Primera versión](original) · [Pruebas y capturas](tests) · [Licencias](public/LICENCIAS.txt) |

## Alcance

La geometría y los planos sirven para explicar la intención del propietario. Las imágenes generativas ilustran la atmósfera y pueden cambiar detalles. Para proyectar la obra se deberán comprobar parcela, normativa, estructura, instalaciones, accesibilidad, superficies y costes. Los recursos de terceros conservan sus licencias y derechos respectivos.
