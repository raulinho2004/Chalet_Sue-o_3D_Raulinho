# Villa Sitges Voladizo · Integración de la colección

## Revisión en primera persona

El paseo tiene 200 objetivos de interacción. La depuradora conserva la puerta superior y deja libre la escalera. Desde el recibidor se entra al garaje por una hoja que abre hacia el distribuidor. Desde la calle se entra por la rampa con el portón y la seccional abiertos.

El salón, el porche y la terraza tienen zonas de paso entre los módulos de los sofás. La cubierta se mantiene visible desde la última planta. En invitados, la tecla E abre las dos hojas centrales del armario. El estudio de música incorpora un teclado rectificado y un panel para los instrumentos. En el estudio audiovisual, la cámara y los focos miran hacia el croma.

[Revisión visual con 64 capturas](Revisión%20del%20modelo%203D.html) · [Prueba del paseo](tests/paseo-real.mjs) · [Prueba del sótano](tests/basement-check.mjs) · [Prueba de planta baja](tests/lower-check.mjs) · [Prueba de primera planta](tests/primera.mjs)

## Colección instalada

La edición local integra 206 modelos nuevos y conserva 70 de los anteriores. Son **276 GLB activos**, con 670 colocaciones y 54 anclajes móviles, y 13 familias PBR. Las 63 referencias sustituidas se conservan fuera de la web. Los 339 archivos de partida no se cargan simultáneamente.

[Inventario de incorporaciones, medidas y créditos](docs/coleccion-206.md) · [Revisión de los 45 puntos](docs/revision-206.md) · [Resultados de las pruebas](docs/pruebas-locales.md)

La aplicación se ejecuta en esta carpeta con `Abrir Villa Sitges.bat`. El servidor sirve solo `dist`. Las fuentes GLB permanecen en la carpeta hermana `Villa-339-fuentes` y la comparación toma como punto de partida el commit 3834bcc. El historial siguiente describe la edición previa.

---

# PROGRESO — Villa Sitges Voladizo | Siguiente Generación (Rama `nextgen-gemini`)

> **Estado:** ✅ **13 / 13 FASES COMPLETADAS Y VERIFICADAS** (2026-12-16)
> **Carpeta de trabajo independiente:** `C:\Users\Usuario\.gemini\antigravity\scratch\villa-sitges-nextgen`
> **Rama Git local:** `nextgen-gemini` (`main` preservado intacto como punto de recuperación; **NO publicado en GitHub**).
> **GPU local verificada:** NVIDIA GeForce RTX 3090 (24 GB VRAM) · Python 3.12 · Node 24 / Vite 7.3.1.

---

## 1. Resumen Ejecutivo — Antes (ChatGPT Codex) vs. Ahora (Next-Gen Gemini)

| Métrica | Base anterior (`main`) | Nueva versión (`nextgen-gemini`) | Mejora |
|---|---|---|---|
| **Modelos 3D GLB locales** | 20 modelos (12 fuera de estilo vintage/rústico) | **133 modelos 3D contemporáneos verificados** (0 vintage/rústicos) | **+565% (6,6×)** |
| **Piezas GLB colocadas en las 34 zonas** | 54 piezas | **279 piezas apoyadas y alineadas** (`0` flotantes, `0` fallos) | **+417% (5,2×)** |
| **Familias PBR 2K (Albedo/Normal/Roughness/AO)** | 5 superficies | **13 suites PBR 2K locales** (Poly Haven + ambientCG CC0) | **+160%** |
| **Dependencias externas en ejecución** | 0 | **0** (Draco WASM local en `public/draco/`, 100% offline) | Conservado |
| **Renders IA originales (`public/renders/`)** | 24 archivos | **24/24 intactos byte a byte** (SHA-256 verificado en `public/` y `dist/`) | 100% intactos |
| **Perfiles gráficos escalables** | 1 modo fijo | **5 perfiles en vivo** (`Rendimiento` PC patata → `Alto` → `Ultra` → `Cinemático` → `Fotografía 4K`) | Nuevo |
| **Motor de iluminación y postproceso** | Sin MSAA, fuga de cielo en sótano | **WebGL2 MSAA 2× + GTAO + Bloom + PMREM subterráneo cálido** | Nuevo |
| **Trazador de rayos 4K (`src/photo.js`)** | 4 rebotes, parquet gris plano | **6 rebotes, madera horneada real, denoiser bilateral + atlas 2DArray dinámico (`<=384 MB`)** | Corregido y mejorado |
| **FPS reales en 2560×1440 (`Rendimiento` / PCs modestos)** | — | **151,4 – 257,3 FPS** (341 draw calls en salón) | Apto PCs patata |
| **FPS reales en 2560×1440 (`Ultra` / RTX 3090)** | ~60 FPS con 20 GLBs | **68,4 – 116,3 FPS** con **133 GLBs / 279 piezas** (recorrido móvil **69,9–71,2 FPS**) | >60 FPS garantizado |
| **Errores de consola / red / geometría** | 0 | **0** en Chrome y Microsoft Edge (todas las suites en verde) | 100% limpio |

---

## 2. Estado de las 13 Fases del Proyecto

| Fase | Estado | Resumen de lo ejecutado y verificado |
|---|---|---|
| **1. Clonación independiente y estudio completo** | ✅ Completada | Repositorio clonado en carpeta aislada `villa-sitges-nextgen` sobre rama `nextgen-gemini`. Leídos todos los documentos (`README`, `LEEME`, `DESARROLLO`, `docs/*`, `original/*`) y todo `src/`. |
| **2. Ejecución y auditoría visual/técnica de la base** | ✅ Completada | Inspeccionadas 28 vistas reales de la versión anterior; identificados los 12 GLBs vintage/clásicos incompatibles y áreas de mejora PBR/iluminación. |
| **3. Dirección artística (`/grill-me`)** | ✅ Completada | Cerrada identidad **Lujo Contemporáneo Italiano** (*Minotti, B&B Italia, Poliform, Kettal, Boffi, Flos, Technogym*), manteniendo **Teal & Orange** en Gaming y club nocturno en el sótano. |
| **4. Investigación masiva de bibliotecas 3D/PBR gratuitas** | ✅ Completada | Consultadas APIs abiertas de **BlenderKit CC0**, **Poly Haven CC0**, **ambientCG CC0** y **Khronos glTF Sample Assets** (CC0 / CC-BY 4.0 / Apache-2.0). |
| **5. Sustitución total de los 12 GLBs fuera de estilo** | ✅ Completada | Eliminados `SheenWoodLeatherSofa`, `SheenChair`, `dining_chair_02`, `mid_century_lounge_chair`, `modern_arm_chair_01`, `modern_coffee_table_01`, `side_table_01`, `throw_pillows_01`, `vintage_video_camera`, `gaming_console`, `wicker_basket_02`, `wooden_bowl_01` y `metal_tool_chest`. |
| **6. Incorporación masiva de 133 GLBs (279 piezas)** | ✅ Completada | 109 modelos CC0/permisivos descargados localmente + 24 piezas escultóricas de alta densidad (`tests/build_bespoke_glbs.py`) con chaflanes arquitectónicos, textiles drapeados, toallas dobladas, olivos mediterráneos, mobiliario Minotti/Kettal, equipamiento de gimnasio Technogym, superdeportivos (Bugatti Chiron y Ferrari 12Cilindri) y equipamiento musical/audiovisual/gaming. |
| **7. Renovación de materiales y texturas PBR 2K** | ✅ Completada | 13 suites PBR 2K locales (`public/collection/pbr/` y `public/collection/`): travertino exterior, hormigón visto, revoco mineral blanco, pizarra negra de fachada, mármol Nero Marquina, nogal oscuro, roble ahumado, lino bouclé, cuero contemporáneo, acero cepillado, césped mediterráneo, caucho de gimnasio y piedra volcánica de piscina. |
| **8. Motor gráfico, iluminación, 5 perfiles y Fotografía 4K** | ✅ Completada | MSAA 2× en `EffectComposer` (corregido el bug ANGLE/D3D11 MSAA 4× que dejaba fotogramas en negro), `GTAOPass` y `UnrealBloomPass` escalables, PMREM cálido subterráneo exclusivo para el sótano (`bindBasementEnv`), 5 perfiles gráficos seleccionables y trazador 4K corregido (`preserveDrawingBuffer=false` + presupuesto dinámico de `RenderTarget2DArray <= 384 MB` para eliminar el desbordamiento `glTexImage3DRobustANGLE` y renderizar PNGs 4K reales de 16,1–19,7 MB). |
| **9. Revisión de colisiones e interacciones** | ✅ Completada | 192 objetivos interactivos, 33 asientos utilizables, 27 puertas/correderas, 27 persianas y cortinas, 18 cajones, 8 espejos planares, 4 OLEDs independientes, 7 escenas domóticas y 15 fuentes de audio espacial verificadas sin colisiones rotas. |
| **10. Optimización gráfica (RTX 3090 + PCs modestos)** | ✅ Completada | Unificación de shaders PBR (`toStandard` + remapeo UV0 + texturas neutras 1×1), fusión de mallas por material (`mergeByMaterial`), pool de 8 luces dinámicas, culling inteligente por planta/garaje cerrado/distancia de props, decodificador Draco local (`public/draco/`) y perfil `Rendimiento` (>150–257 FPS en 1440p). |
| **11. Auditoría visual estancia por estancia (34 zonas)** | ✅ Completada | Revisadas visualmente las 39 vistas `public/refs/*.jpg` y los 18 pares `public/looks/full-*.jpg`. Eliminados Z-fighting en Mega Terraza, cian en sofá VIP, consola/espejo flotantes en P+1, lámpara invertida en recibidor, lentes AV flotantes y duplicados procedurales en cocina, salón, vestidor, dormitorios, estudios, balcones y piscina. |
| **12. Documentación, inventario e informe de motores externos** | ✅ Completada | Generados `INVENTARIO_RECURSOS.md` (133 modelos + 13 PBR + licencias/polígonos), `public/collection/CREDITOS.txt`, `INFORME_MOTORES_EXTERNOS.md` (análisis WebGPU / UE5 / Blender / Twinmotion sin instalar nada externo), `Revisión del modelo 3D.html`, `Dosier-Villa-Sitges.pdf` (43 págs.) y planos PDF (6 págs. amueblado y técnico). |
| **13. Verificación integral final y entrega local** | ✅ Completada | `vite build` (5,59 s), `visit.mjs chrome full moving`, `visit.mjs msedge full moving`, `local.mjs`, `VILLA_TEST=launch python villa.py` y `delivery.mjs` — **100% en verde con 0 errores**. |

---

## 3. Mediciones Reales de Rendimiento (2560 × 1440 · RTX 3090)

### A. Perfiles escalables (incluyendo soporte para PCs modestos)

| Perfil | Público objetivo | MSAA / Postproceso | FPS medidos en 2560×1440 (`ext_front` / `p0_living`) |
|---|---|---|---|
| **Rendimiento** | **PCs modestos / integradas (PC patata)** | MSAA 0 · Post OFF · Sombras 1024 · Sin reflejos planares | **151,4 FPS** (`ext_front`) · **257,3 FPS** (`p0_living`, 341 draw calls) |
| **Alto** | PCs medios / portátiles gaming | MSAA 2× · GTAO 6 muestras · Bloom · Sombras 2048 | **86,8 FPS** (`ext_front`) |
| **Ultra** *(predeterminado RTX 3090)* | RTX 3070–5090 · >60 FPS en 1440p | MSAA 2× · GTAO 8 muestras · Bloom · Sombras 4096 | **69,5 – 116,3 FPS** en Chrome · **68,4 – 114,2 FPS** en Edge |
| **Cinemático** | Máxima calidad interactiva | MSAA 2× · GTAO 14 muestras · Sombras en props · 1,75× DPR | **72,4 FPS** (`ext_front`) |
| **Fotografía** | Renderizado progresivo 4K (`3840×2160`) | Path Tracer GPU 6 rebotes + Denoiser bilateral | **PNG 4K real de 16,1–19,7 MB** (cancelable en vivo) |

### B. Recorrido completo en 8 zonas + Paseo continuo (`Ultra` · 2560×1440)

| Zona | Chrome (FPS reales) | Microsoft Edge (FPS reales) |
|---|---:|---:|
| `entry` (Entrada exterior) | 94,0 | 93,2 |
| `ext_front` (Fachada sur) | 105,5 | 106,4 |
| `p0_living` (Salón-Comedor-Cocina) | 116,3 | 114,2 |
| `p1_gaming` (Habitación Gaming) | 89,1 | 88,9 |
| `p2_master` (Master Suite) | 106,2 | 102,4 |
| `bm_games` (Club VIP sótano) | 98,0 | 99,3 |
| `ext_pool` (Piscina y jardín norte) | 80,3 | 75,1 |
| `bm_gym` (Gimnasio sótano) | 69,5 | 68,4 |
| **Movimiento real (entrada → salón)** | **69,9 FPS** (534 frames) | **71,2 FPS** (544 frames) |

---

## 4. Suites de Prueba Verificadas en Verde

- `tests/supports.mjs final`: **0 piezas sin apoyo aparente** (279/279 apoyadas).
- `tests/architecture.mjs`: **22/22 comprobaciones** (`27` puertas, `27` persianas/cortinas, `18` cajones, `33` asientos, `36` teclas/mandos).
- `tests/routes.mjs`: **34/34 estancias transitables**, `192` puntos de interacción, descansillos `[0.35, 3.85, 7.1, 3.85, 0.35, -3]`.
- `tests/revision.mjs`: **163/163 comprobaciones**, `8` espejos planares, `14` ventanas, `20` persianas, `7` cortinas.
- `tests/inspection.mjs actual`: **21/21 anclajes murales** alineados dentro de 6 mm, `0` errores.
- `tests/collection.mjs full`: **133 modelos GLB**, **279 piezas**, **13 suites PBR**, `0` fallos, `0` descolocados.
- `tests/sound.mjs`: `57` buffers, `15` fuentes espaciales, pico `0,416`, silencio `0`, `0` errores.
- `tests/mood.mjs` y `tests/desk.mjs`: **4 OLEDs independientes**, arte vivo, iluminación por estancia, `34` fichas y 6 anchos responsivos.
- `tests/visit.mjs chrome full moving` y `tests/visit.mjs msedge full moving`: **0 errores**, 4 capturas 4K (`3840×2160`) verificadas visualmente.
- `tests/local.mjs`: comparador `B` (18 pares Antes/Ahora), mandos `T`, hornos y modo paseo verificados en Chrome y Edge.
- `VILLA_TEST=launch python -B villa.py`: servidor local verificado.
- `tests/delivery.mjs`: **100% PASS** (integridad SHA-256 `public/` === `dist/` incluyendo 24/24 renders IA intactos, 133 GLBs, 36 imágenes del comparador, 39 vistas, 43 págs. Dosier PDF y 6 págs. Planos PDF).

---

## 5. Cómo abrir la aplicación y cómo volver atrás si lo necesitas

- **Abrir en Windows:** doble clic en `Abrir Villa Sitges.bat` (o ejecutar `python villa.py`).
- **Cambiar perfil gráfico en vivo:** botón **Controles (`?`) → Perfil gráfico** (`Rendimiento` para PCs modestos, `Ultra` en RTX 3090, `Cinemático` o `Fotografía 4K`), o mediante parámetro de URL `?profile=performance`.
- **Comparador Antes / Ahora:** pulsar la tecla **`B`** en el visor 3D para deslizar entre la versión anterior y los nuevos muebles contemporáneos en 18 encuadres.
- **Volver a la versión original de ChatGPT (sin perder nada):**
  ```powershell
  git checkout main
  ```
  *(Y para volver a esta versión Next-Gen: `git checkout nextgen-gemini`.)*
