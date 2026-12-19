# Handoff Técnico y Artístico — Villa Sitges Voladizo (Next-Gen Gemini → ChatGPT)

> **Fecha:** 2026-12-16 / 2026-12-19  
> **Base anterior (ChatGPT Codex):** commit `5ebf30e` — preservada íntegramente en la rama `backup-chatgpt-v1` y en la etiqueta `v1-chatgpt-base`.  
> **Estado actual (`main` y `nextgen-gemini`):** **133 modelos 3D GLB locales (279 piezas colocadas)**, **13 familias PBR 2K locales**, **5 perfiles gráficos escalables** (desde PCs modestos hasta RTX 3090 >60 FPS @ 1440p), **motor WebGL2 con MSAA 2× + GTAO + Bloom + PMREM subterráneo** y **Trazador de Rayos 4K corregido**.  
> **Verificación:** 100 % de las suites en verde (`delivery.mjs`, `local.mjs`, `visit.mjs` en Chrome y Edge, `supports.mjs` = 0 flotantes, 24/24 renders IA intactos por SHA-256).

---

## 1. Resumen de lo Investigado (Bibliotecas 3D y PBR Gratuitas)

Para cumplir con las reglas del propietario (**100 % gratuito, sin login obligatorio, licencias abiertas redistribuibles en repositorio público y 0 dependencias externas en ejecución**), se auditaron todas las bibliotecas solicitadas:

| Biblioteca | Estado de acceso automatizado (sin login) | Uso final en el proyecto |
|---|---|---|
| **BlenderKit (CC0)** | ✅ API pública abierta (`license=cc_zero`), descarga directa `.glb` | **Fuente principal (78 modelos GLB reales)**: Bugatti Chiron, Ferrari 12Cilindri, bañera exenta de diseño, sofás *Wade / Cotton / Leather / VIP*, butacas *Calin / Soave*, sillas *Carl Hansen / Teo / 360*, Sonos Arc y Sub, altavoces Canton, batería electrónica, guitarra, máquina arcade, lámpara Sputnik, copas, perfumes, relojes Rolex/Tissot, libros, lámparas y decoración. |
| **Poly Haven (CC0)** | ✅ API pública abierta, descarga directa `.gltf`/`.glb` y PBR 2K | **23 modelos GLB** (plantas, frutas, libros, cerámica, esculturas de bronce, diana, mesa redonda) + **5 suites PBR 2K** (revestimientos, madera, piedra, tejidos). |
| **ambientCG (CC0)** | ✅ API pública abierta, mapas 2K PBR | **8 suites PBR 2K nuevas** (`public/collection/pbr/`): `acg_travertine`, `acg_concrete_arch`, `acg_limestone_tile`, `acg_nero_marquina`, `acg_calacatta`, `acg_walnut_dark`, `acg_boucle_light`, `acg_fabric_charcoal`, `acg_metal_black`, `acg_grass_med`. |
| **Khronos glTF Sample Assets** | ✅ Repositorio abierto (CC0 / CC-BY 4.0 / Apache-2.0) | **8 modelos GLB** de alta precisión (zapatilla, gafas de sol, reloj cronógrafo, lámpara iridiscente, botella deportiva, taza, jarrón, maceta). |
| **Piezas escultóricas locales (`bespoke_*.glb`)** | ✅ Generadas en `tests/build_bespoke_glbs.py` (CC0) | **24 modelos "héroe" contemporáneos** para cubrir el hueco de grandes muebles de lujo ausentes en bibliotecas sin login (sofá Minotti en L, camas Master e Invitados con textiles drapeados, tumbonas Kettal, sofá terraza en L, olivo mediterráneo, 3 máquinas de gimnasio, barbacoa, cafetera espresso, cámara de cine, softboxes, micro broadcast, silla gaming, PS5, mesa DJ, sintetizador MIDI, WC suspendido Duravit, toallas spa, ropa doblada vestidor, armario garaje). |
| **Sketchfab / CGTrader / TurboSquid / Fab / 3dsky** | 🔒 Exigen cuenta iniciada / login interactivo (o licencias no redistribuibles / pago) | **Principal oportunidad para la siguiente ronda:** si el propietario descarga manualmente `.glb` gratuitos con su cuenta de 10–15 "piezas héroe" (ver Sección 6), se pueden sustituir directamente los `bespoke_*.glb`. |

El detalle completo de cada archivo (autor, URL de origen, licencia, tamaño, polígonos y modificaciones) está en [`INVENTARIO_RECURSOS.md`](../INVENTARIO_RECURSOS.md) y [`public/collection/CREDITOS.txt`](../public/collection/CREDITOS.txt).  
El análisis comparativo sobre **Unreal Engine 5, Twinmotion, Blender y WebGPU** (sin instalar motores externos) está en [`INFORME_MOTORES_EXTERNOS.md`](../INFORME_MOTORES_EXTERNOS.md).

---

## 2. Sustitución Estética y Auditoría Visual de las 34 Zonas

### A. 12 Modelos GLB Vintage / Fuera de Estilo Eliminados
Retirados de `public/collection/` y `dist/collection/` por romper la dirección artística **Lujo Contemporáneo Italiano** (*Minotti / B&B Italia / Poliform / Kettal / Boffi / Flos*):
- `SheenWoodLeatherSofa.glb` (sofá clásico de cuero marrón del estudio musical → sustituido por `bk_sofa_wade.glb` contemporáneo).
- `SheenChair.glb`, `dining_chair_02.glb`, `mid_century_lounge_chair.glb`, `modern_arm_chair_01.glb` → sustituidos por `bk_chair_teo.glb`, `bk_chair_ch29.glb`, `bk_chair_360.glb`, `bk_armchair_calin.glb`, `bk_armchair_soave.glb` y `bk_armchair_soave_arms.glb`.
- `modern_coffee_table_01.glb`, `side_table_01.glb`, `throw_pillows_01.glb` → sustituidos por `bk_table_noguchi.glb`, `bk_table_imperial_black.glb`, `bk_table_glass_modern.glb`, `bk_table_round_walnut.glb`, `bk_table_toco.glb`, `bk_table_flatiron.glb`, `bk_table_outdoor_modern.glb` y `bk_cushion_modern.glb`.
- `vintage_video_camera.glb`, `gaming_console.glb` (Xbox 360 antigua), `wicker_basket_02.glb`, `wooden_bowl_01.glb`, `metal_tool_chest.glb` → sustituidos por `bespoke_cinema_camera.glb`, `bespoke_ps5_console.glb`, `bespoke_laundry_hamper.glb`, `bespoke_marble_fruit_bowl.glb` y `bespoke_garage_cabinet.glb`.

### B. Correcciones Geométricas y Visuales Aplicadas (Verificadas en 39 Vistas + 18 Pares)
- **Mega Terraza P+2 (`src/villa-3d.js`):** bajada la losa de `Y + H + 0.35` a `Y + H + 0.335` para eliminar por completo el *Z-fighting* blanco en el suelo.
- **Club VIP sótano (`src/furniture.js` y `src/villa-3d-models.js`):** corregido el brillo cian excesivo de `bk_sofa_vip_led` (tapicería a antracita carbón + cojines topo cálido + tira LED sutil) y reservada la mesa de centro procedural duplicada bajo `bk_table_glass_modern`.
- **Distribuidor P+1 y Recibidor P0 (`src/furniture.js`):** consola `bk_console_lugo` y espejo oval `bk_mirror_organic` pegados a ras del muro oeste (`x=11.12` / `x=10.94`); lámpara Sputnik `bk_chandelier_sputnik` volteada boca arriba (`PRE_ROT = [Math.PI, 0, 0]`, `y=2.69`) pegada al techo.
- **Superdeportivos del Garaje (`src/furniture.js`):** parabrisas de `bk_bugatti_chiron` y `bk_ferrari_12cilindri` oscurecidos a vidrio ahumado automotriz; compresión Draco local en `public/draco/`.
- **Cero piezas flotantes y cero duplicados procedurales:** corregida la altura Y de las lentes del mueble AV (`supports.mjs final` → **0 piezas sin apoyo aparente**), y ocultados los elementos procedurales duplicados cuando el GLB está activo (`src/villa-3d-models.js`, `src/kitchen.js`, `src/finishes.js`, `src/interior.js`, `src/crafted.js`, `src/walk.js`).
- **Paletas protegidas conservadas:** habitación Gaming en **Teal & Orange** (estanterías Kallax turquesas + iluminación RGB naranja), Club VIP nocturno y los **24 renders IA** en `public/renders/` intactos byte a byte (verificados con `tests/renders-preservados.json`).

---

## 3. Mejoras del Motor Gráfico, Rendimiento y Soluciones a Bugs Críticos

### A. Solución de Bugs Críticos Detectados en Pruebas Reales
1. **Fotogramas negros en Chrome ANGLE/D3D11 (`src/stage.js`):** `WebGLRenderTarget` con `HalfFloatType` + `samples: 4` MSAA combinado con `GTAOPass`, `UnrealBloomPass` y `Reflector` provocaba frames completamente negros en algunos ángulos (`balconySet`, fachada norte). Cambiar a **`msaa: 2`** lo solucionó al 100 % manteniendo bordes limpios.
2. **Compilación de shaders FXC de 66 s y caída a 33 FPS (`src/furniture.js`):** mezclar decenas de variantes de shaders GLB disparaba compilaciones masivas en Direct3D11. Se implementó `toStandard()` (conversión uniforme a `MeshStandardMaterial`, normalización a canal UV0, texturas neutras `1×1` compartidas `WHITE_TEX` / `WHITE_LIN` / `FLAT_NOR`) + **`mergeByMaterial()`** para fusionar sub-mallas por material dentro de cada GLB.
3. **Fuga de cielo diurno en el sótano (`src/stage.js`):** añadido `buildInteriorEnv()` + `bindBasementEnv()`, que asigna un mapa PMREM cálido subterráneo exclusivo a los materiales de `f-1` para que la barra de mármol y el gimnasio no reflejen el cielo exterior.
4. **Trazador de Rayos 4K salía negro (`src/photo.js`):** descubiertos y corregidos dos bugs simultáneos:
   - Con `preserveDrawingBuffer: false`, llamar a `await tick()` entre `tracer.renderSample()` y `denoiseCanvas(e.canvas)` limpiaba el búfer WebGL a negro antes de copiarlo. Ahora se ejecuta `tracer.pausePathTracing = true; tracer.renderSample()` **en el mismo tick síncrono** justo antes de `denoiseCanvas()`.
   - Con 133 GLBs + 13 PBR, `tracer.textureSize.set(1536, 1536)` superaba el límite de memoria de `glTexImage3DRobustANGLE` (>2 GB en `RenderTarget2DArray`). Ahora se calcula dinámicamente `texDim` para no superar **384 MB** (`256`–`1024`), logrando PNGs 4K reales de **16,1–19,7 MB** con **0 errores WebGL** y soporte seguro en cualquier escala DPI de Windows (`setPixelRatio(1)` temporal durante captura).
5. **MIME types en `villa.py`:** añadidos `".wasm": "application/wasm"` y `".glb": "model/gltf-binary"` para servir Draco WASM y GLBs locales sin advertencias.

### B. 5 Perfiles Gráficos (PCs Modestos + NVIDIA RTX 3090)
Definidos en `PROFILES` dentro de `src/stage.js` y seleccionables en vivo desde **Controles (`?`) → Perfil gráfico** o por URL (`?profile=performance`):

- **`performance` (*Rendimiento* — PCs modestos / «PCs patata»):** pixelRatio `1`, MSAA `0`, postproceso OFF, sombras `1024`, `4` luces dinámicas, sin espejos planares ni reflejo de piscina, culling agresivo (`propDist: 7 m`). **Medido @ 2560×1440:** `151,4 FPS` en fachada, `257,3 FPS` en salón (`341` draw calls).
- **`high` (*Alto*):** MSAA `2×`, GTAO 6 muestras, Bloom, sombras `2048`. **Medido @ 1440p:** `86,8 FPS`.
- **`ultra` (*Ultra* — autodetección RTX 3090):** MSAA `2×`, GTAO 8 muestras, Bloom, sombras `4096`, `8` luces dinámicas, culling inteligente por planta/garaje cerrado/distancia (`propDist: 13,5 m`). **Medido @ 1440p:** **69,5–116,3 FPS** en Chrome y **68,4–114,2 FPS** en Edge (**69,9–71,2 FPS** en paseo continuo).
- **`cinematic` (*Cinemático*):** MSAA `2×`, GTAO 14 muestras, sombras en props, `propDist: 24 m`, DPR hasta `1,75×`. **Medido @ 1440p:** `72,4 FPS`.
- **`photo` (*Fotografía 4K*):** abre directamente el panel de trazado de rayos 4K progresivo (`src/photo.js`) con 6 rebotes, veta de parquet horneada y denoiser bilateral opcional.

---

## 4. Estructura de Archivos Clave Modificados o Nuevos

- `src/furniture.js`: catálogo de 133 GLBs, tabla de colocación de 279 instancias, `DRACOLoader` local (`/draco/`), unificación PBR `toStandard()`, fusión `mergeByMaterial()`, `tier` de culling (`hero` / `mid` / `prop`) y reserva `reserve()` para evitar duplicados procedurales.
- `src/materials.js`: 13 suites PBR 2K locales (`public/collection/pbr/` y `public/collection/`).
- `src/stage.js`: `PROFILES` (5 niveles), `detectProfile()`, `buildInteriorEnv()` / `bindBasementEnv()`, `msaa: 2`, pool de 8 luces y culling inteligente por planta/garaje/distancia en `update()` y `draw()`.
- `src/photo.js`: trazador de rayos 4K (`three-gpu-pathtracer`), presupuesto dinámico de textura 2DArray `<= 384 MB`, `bakedParquetTexture()`, `denoiseCanvas()` bilateral y sincronización de backbuffer.
- `src/main.js`: selector de 5 perfiles gráficos en el panel de controles y toggle de denoiser en Fotografía 4K.
- `tests/fetch_nextgen_assets.py`: descarga reproducible de los 109 GLBs y 8 suites PBR 2K desde APIs CC0/abiertas.
- `tests/build_bespoke_glbs.py`: generador de los 24 `bespoke_*.glb` (fácil de sustituir pieza por pieza).
- `tests/generate_inventory.py`: regenera `INVENTARIO_RECURSOS.md` y `public/collection/CREDITOS.txt` leyendo los GLBs reales.
- `tests/delivery.mjs`, `tests/collection.mjs`, `tests/local.mjs`, `tests/visit.mjs`, `tests/supports.mjs`: suites actualizadas y todas en verde.

---

## 5. Nueva Biblioteca Lista Para Integrar (`nuevos_modelos_3d/` — +206 Modelos `.glb` Gratuitos)

Además de los 133 modelos ya integrados en `public/collection/`, se ha ejecutado una auditoría completa con **4 subagentes (uno por planta)** y se han descargado, validado y organizado **206 modelos `.glb` gratuitos adicionales** (184 de Sketchfab + 22 de Poly Haven CC0, **339 modelos únicos en total en el repo**) en la carpeta `nuevos_modelos_3d/`:

- **Catálogo completo por planta y estancia:** [`nuevos_modelos_3d/CATALOGO_NUEVOS_MODELOS_3D.md`](../nuevos_modelos_3d/CATALOGO_NUEVOS_MODELOS_3D.md) y [`nuevos_modelos_3d/catalogo_descargas.json`](../nuevos_modelos_3d/catalogo_descargas.json)
- **Créditos y licencias CC listos para anexar:** [`nuevos_modelos_3d/CREDITOS_NUEVOS_MODELOS.txt`](../nuevos_modelos_3d/CREDITOS_NUEVOS_MODELOS.txt)
- **Auditoría de las 4 plantas y 45 bugs reales de solapamiento/geometría (archivo y línea exacta):** [`docs/auditoria-4-plantas-y-lista-3d.md`](auditoria-4-plantas-y-lista-3d.md)

### Distribución de los 206 nuevos `.glb` (aún sin integrar en `src/`):
- `00_compartidos_banos_arq/` (15 modelos): interruptores modernos, enchufes, manillas de puerta CC0, focos empotrados, termostato domótico Ecobee, detector de humos + sanitarios/ducha lluvia/lavabo/grifo/mueble baño/toallero/toallas para los 5 baños.
- `01_sotano_f-1/` (40 modelos): Club VIP completo (billar, futbolín, ping-pong, 2 pinballs, DJ, PA, bola de espejos, cabezas móviles, 19 botellas, grifo cerveza, coctelera, ajedrez futurista, sofá negro, mesa mármol, neón), Gimnasio completo (cinta, spinning, poleas Body Solid, rack sentadillas, mancuernas, banco, saco boxeo, kettlebell, yoga, agua, reloj LED), Patio inglés y Cuarto técnico (filtro arena, bomba, Powerwall, cuadro eléctrico, extintor, regletas LED).
- `02_planta_baja_f0/` (52 modelos): Salón 5.1 (4 torres altavoces Diapson Dynamis, sofá L italiano BertO Joey, chimenea, OLED, arco Bowood, 2 mesas centro, mando TV, cuadros), Comedor (mesa mármol, sillas modernas, lámpara Mantra, vajilla, candelabros), Cocina (horno Electrolux, frigo americano, inducción Caple, campana, fregadero/grifo, cafetera espresso, taburetes piel, tostadora, hervidor, KitchenAid, cuchillos, Le Creuset, frutero), Recibidor (lámpara techo moderna, consola mármol, banco piel, espejo, perchero), Garaje (BMW i-Home Wallbox EV, armario herramientas, hidrolimpiadora, llanta BBS, bici carretera, gato, casco SC04, taladro, carraca, bomba), Lavandería y Trastero.
- `03_planta_1_f1/` (58 modelos): Estudio Música (Fender Strat, Gibson Les Paul, Bajo PJ, Marshall, Yamaha HS8, MOTU M2, MIDI Edirol, micro estudio, ultrawide, auriculares, Technics SL-1210MK2, paneles acústicos, batería Tama, atril, ukelele), Estudio AV (RED Weapon 8K, softbox, boom mic, silla director, Mac Studio, Stream Deck, objetivo, DJI Mini 3 Pro, aro LED, Pelican, claqueta, silla ergonómica), Habitación Gaming + Kallax turquesas (26 modelos: silla gaming, PC RGB, monitor curvo, Logitech RGB, ratón, PS5 + DualSense, QuadCast, cascos, Xbox Series X, Switch, Insta360, Nanoleaf, Quest 2, puf, Funkos Deadpool y Harry Potter, Be@rBrick, cascos Mandalorian y Stormtrooper, GameBoy, Dark Astronaut, McLaren F1, luz PlayStation, libros y Razer Nommo) e Invitados (cama italiana BertO Chelsea, escritorio moderno, Apple Pro Display XDR, mueble, marco).
- `04_planta_2_f2/` (21 modelos): Master Suite (cama king moderna, mesita CC0, lámpara, mueble TV, butaca, cortinas drapeadas, cargador 4-en-1, marco), Mega Vestidor (camisa y chaqueta en perchas, ropa doblada, zapatillas beige, botines Chelsea, bolso Chanel, mochila, caja relojes, cajonera, otomana), Mega Baño Spa (bañera blanca exenta), Recibidor P+2 (busto mármol) y Escalera 4 plantas (lámpara vertical Saturno Lightstar).
- `05_exteriores_y_cubierta/` (20 modelos): Porche BBQ y Piscina (barbacoa gas inox, tumbonas piscina, sofá exterior, mesa brasero, parasol voladizo, mesa comedor exterior Catania, agave, ducha exterior, estufa terraza, farolillos, escalera piscina, flotador), Entrada/Tendedero (videoportero inteligente, cámara CCTV, portería fútbol + balón, tendedero) y Cubierta Solar (panel fotovoltaico, inversor solar y unidad exterior aerotermia/clima).

---

## 6. Cómo Continuar desde ChatGPT (Recomendaciones Prácticas)

### Si el objetivo es elevar aún más el realismo sustituyendo "muebles héroe"
Las **12–15 piezas con mayor retorno visual** si el propietario descarga modelos `.glb` gratuitos con cuenta propia (Sketchfab Free / Fab Free / CGTrader Free / 3dsky Free) y sustituye los `bespoke_*.glb` actuales son:
1. `bespoke_minotti_sofa_l.glb` → Sofá modular contemporáneo en L con cojines esculpidos y manta real (Salón P0).
2. `bespoke_master_bed.glb` y `bespoke_guest_bed.glb` → Camas italianas contemporáneas con edredón y almohadas con pliegues reales de Marvelous Designer (Master P+2 e Invitados P+1).
3. `bespoke_terrace_sofa_l.glb` y `bespoke_kettal_lounger.glb` → Sofá exterior en L y tumbonas Kettal/Vondom (Mega Terraza P+2 y Piscina).
4. `bespoke_olive_tree.glb` → Olivo mediterráneo 3D realista con copa detallada (Jardín / Porche).
5. `bespoke_gym_treadmill.glb`, `bespoke_gym_bike.glb`, `bespoke_gym_dumbbells.glb` → Equipamiento Technogym realista (Gimnasio sótano).
6. `bespoke_gaming_chair.glb` → Silla ergonómica / gaming realista (Habitación Gaming P+1).
7. `bespoke_cinema_camera.glb`, `bespoke_studio_softbox.glb`, `bespoke_broadcast_mic.glb` → Cámara RED/Sony FX3 en trípode, softbox con difusor y brazo Shure SM7B (Estudio Audiovisual P+1).
8. `bespoke_bbq_grill.glb` → Barbacoa de obra / cocina exterior de acero inoxidable (Porche P0).
9. `bespoke_dj_deck.glb` y `bespoke_midi_synth.glb` → Pioneer CDJ/DJM realista y sintetizador de estudio (Club VIP y Estudio Música).

### Flujo exacto para sustituir o añadir cualquier GLB nuevo
1. Guardar el `.glb` optimizado (idealmente `< 8 MB`, con Draco si supera `100k` tris) en `public/collection/<id>.glb`.
2. Registrarlo o reemplazar la ruta en `src/furniture.js` (manteniendo `tier: 'hero' | 'mid' | 'prop'`, altura `min.y = 0` automática y `reserve()` si reemplaza algún mueble procedural).
3. Si reemplaza un asiento, revisar su entrada en `src/walk.js` para mantener la interacción con **`E`**.
4. Recompilar y validar antes de cerrar:
   ```powershell
   pnpm run build
   node tests/supports.mjs final
   node tests/collection.mjs full
   node tests/visit.mjs chrome full moving
   node tests/delivery.mjs
   ```

### Reglas intocables del proyecto
- **Nunca modificar** los 24 renders IA en `public/renders/` (comprobados por SHA-256 en `tests/renders-preservados.json`).
- **Conservar el perfil `Rendimiento`** ágil para ordenadores modestos («PCs patata») y **`Ultra` > 60 FPS @ 2560×1440** en RTX 3090 sin saturar GPU/VRAM.
- **Cero dependencias externas en tiempo de ejecución** (todo local en `public/` y compilado a `dist/`).
- **No instalar motores externos** (Unreal Engine / Blender / Twinmotion) sin aprobación explícita del propietario.
