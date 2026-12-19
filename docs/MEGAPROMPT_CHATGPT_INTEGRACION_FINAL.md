# MEGAPROMPT MAESTRO PARA CHATGPT CODEX — VILLA SITGES VOLADIZO | INTEGRACIÓN DE 206 NUEVOS MODELOS 3D + AUDITORÍA Y REPASO FINAL COMPLETO

Hola ChatGPT. Retomamos **Villa Sitges Voladizo**, mi chalet de ensueño en 3D interactivo, para llevarlo a su **versión definitiva de máximo realismo y calidad visual, libre de errores**.

---

## 1. REPOSITORIO ACTUAL Y CONTEXTO COMPLETO DE LO QUE HA PASADO DESDE TU ÚLTIMA VERSIÓN

**Repositorio oficial de GitHub (clona directamente la rama `main`):**
**https://github.com/raulinho2004/Chalet_Sue-o_3D_Raulinho**

Para que tengas el **100 % del contexto exacto** de todo lo ocurrido desde la última vez que trabajaste en este proyecto:

1. **Origen:** El proyecto nació con Gemini (Antigravity) y después tú (ChatGPT Codex) lo transformaste en la aplicación web inmobiliaria de lujo actual con visor 3D, modo paseo, planos 2D/PDF, galería de 24 renders, domótica, audio espacial y una primera prueba técnica de **20 modelos `.glb` (54 piezas)** y **5 texturas PBR** (ese estado exacto tuyo sigue intacto como respaldo en la rama `backup-chatgpt-v1` y etiqueta `v1-chatgpt-base`, commit `5ebf30e`).
2. **Fase Next-Gen ejecutada por Gemini (commits `95c8c0c` y `a180915` sobre `main`):**
   - Con el megaprompt que tú redactaste para Gemini, Gemini trabajó en una copia independiente y **conservó absolutamente todas tus mejoras y funcionalidades**, elevando la base a **133 modelos `.glb` contemporáneos integrados (279 piezas en `public/collection/`)** y **13 suites PBR 2K locales** (eliminando los 12 modelos vintage/rústicos fuera de estilo).
   - **Mejoras técnicas del motor gráfico que DEBES conservar y respetar:**
     - **Decodificador Draco local** en `public/draco/` (cero dependencias externas en ejecución) y MIME types `.wasm`/`.glb` añadidos en `villa.py`.
     - **5 perfiles gráficos escalables en vivo** en `src/stage.js` (`PROFILES`): **`Rendimiento`** (diseñado para que el proyecto funcione fluido incluso en **PCs modestos / «PCs patata»**, ~151–257 FPS en 1440p), **`Alto`**, **`Ultra`** (>60 FPS en 2560×1440 en mi NVIDIA RTX 3090 sin sobrecalentar ni saturar VRAM), **`Cinemático`** y **`Fotografía 4K`**.
     - **Postproceso y reflejos corregidos:** `EffectComposer` con **`msaa: 2`** *(¡IMPORTANTE: NO subir a `msaa: 4` porque Chrome ANGLE/D3D11 + HalfFloatType + GTAO/Reflector produce fotogramas en negro!)*, `GTAOPass` + `UnrealBloomPass` escalables, y **PMREM subterráneo cálido exclusivo para el sótano** (`buildInteriorEnv` / `bindBasementEnv`) para evitar que el cielo diurno se refleje en la barra VIP.
     - **Optimización de draw calls y shaders (`src/furniture.js` y `src/stage.js`):** unificación PBR (`toStandard()` + remapeo UV0 + texturas neutras `1×1`), fusión de mallas por material (`mergeByMaterial()`), pool de 8 luces dinámicas y culling inteligente por planta, garaje cerrado y distancia (`hero` / `mid` / `prop`).
     - **Trazador de rayos 4K corregido (`src/photo.js`):** 6 rebotes físicos, veta de parquet horneada, denoiser bilateral preservador de bordes, sincronización síncrona del backbuffer (`preserveDrawingBuffer: false`) y **cálculo dinámico de `tracer.textureSize` para que `RenderTarget2DArray` nunca supere 384 MB** *(¡CRÍTICO: si se fija a `1536×1536` con cientos de GLBs revienta `glTexImage3DRobustANGLE` y el PNG 4K sale negro!)*.
     - **24/24 renders IA** en `public/renders/` preservados byte a byte (verificados por SHA-256 en `tests/renders-preservados.json`).
3. **Nueva Fase recién terminada por Gemini (commits `5714496`, `b49ec6f` y `296e22c` en `main`):**
   - Gemini lanzó **4 subagentes auditores (uno por planta)** que revisaron todo el código fuente (`src/`) y las capturas reales (`public/refs/`, `public/looks/`, `tests/`) y documentaron **45 bugs reales de solapamiento, colisiones, objetos duplicados y errores geométricos** con archivo y número de línea exactos.
   - Después, usando mi cuenta gratuita en **Sketchfab** + catálogo abierto de **Poly Haven CC0**, Gemini **descargó, validó (100 % glTF 2.0 válido) y organizó 206 modelos `.glb` nuevos 100 % gratuitos** (184 Sketchfab + 22 Poly Haven CC0) en la carpeta **`nuevos_modelos_3d/`** — **SIN integrarlos todavía en el código `src/` ni en `public/collection/`**.
   - Sumados a los 133 existentes, el repositorio dispone ahora de **339 modelos 3D únicos** listos para convertir esta vivienda en una obra maestra.

---

## 2. LECTURA OBLIGATORIA ANTES DE TOCAR UNA SOLA LÍNEA DE CÓDIGO

Clona `https://github.com/raulinho2004/Chalet_Sue-o_3D_Raulinho` (rama `main`, commit `296e22c`) y **lee completos en este orden**:

1. `docs/handoff-gemini-nextgen.md` — Arquitectura actual de `src/`, fixes de motor, bugs corregidos y reglas intocables.
2. `docs/auditoria-4-plantas-y-lista-3d.md` — **Auditoría completa de las 4 plantas y lista exacta de los 45 bugs reales de solapamiento/geometría con archivo y línea.**
3. `nuevos_modelos_3d/CATALOGO_NUEVOS_MODELOS_3D.md` y `nuevos_modelos_3d/catalogo_descargas.json` — Inventario estructurado de los **206 nuevos `.glb`** (ruta, estancia destino, qué sustituye, autor, licencia, tamaño MB y triángulos).
4. `nuevos_modelos_3d/CREDITOS_NUEVOS_MODELOS.txt` — Créditos y licencias Creative Commons listos para fusionar en `public/collection/CREDITOS.txt`.
5. `PROGRESO.md`, `INVENTARIO_RECURSOS.md`, `README.md` y `LEEME.md`.
6. Todo el código de escena actual: `src/furniture.js`, `src/stage.js`, `src/photo.js`, `src/villa-3d.js`, `src/villa-3d-models.js`, `src/interior.js`, `src/kitchen.js`, `src/finishes.js`, `src/crafted.js`, `src/joinery.js`, `src/construction.js`, `src/south.js`, `src/walk.js` y `src/main.js`.

---

## 3. TU MISIÓN EN DOS GRANDES FASES OBLIGATORIAS

1. **FASE A — Optimizar e integrar los 206 nuevos modelos `.glb` de `nuevos_modelos_3d/`** estancia por estancia en toda la casa, sustituyendo todos los placeholders `bespoke_*.glb`, los muebles procedurales hechos con cubos/cilindros y los pocos GLBs antiguos que aún desentonan, **y añadiendo los micro-detalles arquitectónicos modernos** (interruptores, enchufes, manillas, focos empotrados, termostato domótico y detector de humos) en las habitaciones.
2. **FASE B — Corrección de los 45 bugs ya localizados + Auditoría QA Exhaustiva de la Casa Completa (34 Zonas):** una vez integrados todos los modelos, recorrer **visual y funcionalmente** cada centímetro de las 4 plantas y exteriores para cazar y corregir cualquier fallo restante: paredes atravesadas, muebles mezclados, interruptores ocultos tras muebles, puertas que abran al revés o golpeen objetos, objetos flotando o en mitad de la nada, pasos bloqueados en modo primera persona, espejos con fallos o caídas de FPS.

---

## 4. REGLAS TÉCNICAS Y DE RENDIMIENTO INNEGOCIABLES (RTX 3090 + PCs MODESTOS)

Antes de mover archivos de `nuevos_modelos_3d/` a `public/collection/`, **ATENCIÓN AL PESO Y POLÍGONOS**:
Los 206 archivos en `nuevos_modelos_3d/` están guardados **bit-exactos sin modificar** (`1.704 MB` totales, `18,97 M` triángulos combinados). Varios modelos descargados de Sketchfab traen texturas PNG 4K descomprimidas o mallas sobredimensionadas para un prop pequeño (por ejemplo: `gym_kettlebell.glb` = 43,7 MB para 2.454 tris; `club_bar_stool.glb` = 43,2 MB para 3.304 tris; `garage_pressure_washer.glb` = 1,15 M tris; `roof_solar_inverter.glb` = 952k tris; `bedroom_draped_curtains.glb` = 717k tris; `bath_wall_hung_toilet.glb` = 635k tris; `master_king_bed.glb` = 597k tris; `gaming_webcam_insta360.glb` = 570k tris; `av_cinema_camera_red8k.glb` = 524k tris; `kitchen_fruit_bowl.glb` = 500k tris; `closet_modern_backpack.glb` = 500k tris).

**Pipeline obligatorio de optimización antes de integrarlos en `public/collection/`:**
1. **Compresión geométrica y simplificación inteligente:** aplica **compresión Draco** (compatible con nuestro `DRACOLoader` local en `public/draco/`) y simplificación controlada (`meshoptimizer` / `gltf-transform simplify` o decimation limpia) en piezas con `> 80k–120k` triángulos que sean props medianos/pequeños, preservando las siluetas y normales limpias (objetivo: ningún prop pequeño > 25k tris y ningún mueble héroe > 80–120k tris).
2. **Texturas limpias sin romper mapas PBR:** redimensiona texturas embebidas sobredimensionadas a **1024 px** (props/decoración) o **2048 px** (muebles héroe grandes), usando compresión limpia (**WebP/PNG** — evita artefactos de JPEG 4:2:0 en normal maps y mapas ORM metallicRoughness). Objetivo total para `public/collection/`: mantener el conjunto ágil y ligero para web local y GitHub.
3. **Inspección visual individual obligatoria antes de integrar:** comprueba cada GLB en un visor/captura de prueba antes de dejarlo definitivo (caja delimitadora real `W × D × H`, pivote `min.y = 0`, eje frontal `rotY`, escala métrica real y coherencia de materiales). **Si algún modelo concreto tuviera malla rota, caras invertidas o estética incompatible al verlo de cerca, arréglale el material/escala o descártalo limpiamente** en lugar de meter un objeto defectuoso (y documenta el motivo).
4. **Uso de `InstancedMesh` / reutilización de geometrías** para elementos repetidos masivamente: `arch_light_switch`, `arch_wall_socket`, `arch_door_handle`, `arch_recessed_spotlight`, `arch_smart_thermostat`, `arch_smoke_detector`, `roof_solar_panel_array` (14×), `dining_chair_modern` (8×), `kitchen_counter_stool` (4×), `club_bar_stool` (4×), `living_tower_speaker_51` (4×), `ext_sun_lounger` (6×), `bath_*` (en los 5 baños).
5. **Higiene absoluta con `this.reserve(...)`:** cada vez que un nuevo GLB sustituya un objeto procedural o un `bespoke_*.glb`, elimina/reserva **TODAS** sus submallas procedurales en `villa-3d.js`, `villa-3d-models.js`, `interior.js`, `kitchen.js`, `finishes.js`, `crafted.js`, `joinery.js`, `construction.js` y `south.js`. Cero objetos duplicados o atravesándose.
6. **Rendimiento objetivo irrenunciable:**
   - **Perfil `Rendimiento` (PCs modestos / «PCs patata»):** debe seguir funcionando totalmente fluido (sin ahogar GPU/RAM; puedes ocultar micro-props/interruptores/Kallax pequeños más allá de `propDist` en este perfil).
   - **Perfil `Ultra` (mi NVIDIA RTX 3090 a `2560 × 1440`):** **> 60 FPS reales sostenidos** en las 8 zonas de `tests/visit.mjs` y en el recorrido en movimiento, sin petar ni saturar la gráfica.
   - **Trazador de Rayos 4K (`src/photo.js`):** debe seguir produciendo PNGs `3840 × 2160` nítidos, iluminados y **0 errores WebGL** (verifica visualmente `tests/chrome-traced.png`!).
7. **Conservación total:** mantén intactos los **24 renders IA** (`public/renders/`, SHA-256), las **192+ interacciones**, puertas, ventanas, persianas, cortinas, hornos, asientos interactivos en `src/walk.js`, 7 escenas domóticas, 4 OLEDs, 8 espejos, sonido espacial, planos SVG/PDF, dosier PDF y comparador **`B`**. Retira los `bespoke_*.glb` que ya hayan sido completamente sustituidos para no arrastrar peso muerto.

---

## 5. PLAN DETALLADO DE INTEGRACIÓN DE LOS 206 MODELOS `.glb` (PLANTA POR PLANTA)

Cada archivo está exactamente en `nuevos_modelos_3d/<carpeta>/<estancia>/<archivo>.glb`. Mantén la dirección artística **Lujo Contemporáneo Italiano Acromático + Calidez Mineral** (*Minotti / B&B Italia / Poliform / Kettal / Boffi / Flos*), ajustando tintes/roughness con `tuneMaterial` cuando un modelo necesite integrarse con la paleta de la villa, y respetando **Teal & Orange** en `p1_gaming` y estética nocturna neón en `bm_games`.

### A. Elementos Arquitectónicos Globales y 5 Baños Compartidos (`00_compartidos_banos_arq/` — 15 modelos)
- **Micro-detalles en TODAS las estancias (`arquitectura_global/`, 6 modelos):**
  - `arch_light_switch.glb` → Interruptor moderno minimalista junto al marco interior de la puerta de cada estancia (altura `1,05 m` desde suelo de planta; **comprobar que NINGUNO quede tapado detrás de muebles, armarios, cabeceros o cortinas**).
  - `arch_wall_socket.glb` → Enchufes modernos en paredes libres (altura `0,30 m`, junto a mesitas, escritorios, salón TV, cocina y gimnasio; nunca bloqueados por muebles).
  - `arch_door_handle.glb` → Manilla moderna minimalista (acero/negro mate) en todas las puertas batientes interiores (respetando la bisagra y pivote animado de cada puerta en `site.js`/`doors`).
  - `arch_recessed_spotlight.glb` → Focos LED empotrados en techos interiores (incluyendo `p1_dist` de 39 m² que actualmente carece de luminarias de techo).
  - `arch_smart_thermostat.glb` → Panel termostato domótico inteligente en zonas principales (salón/recibidor, distribuidor P+1, Master Suite y Club VIP, altura `1,45 m`).
  - `arch_smoke_detector.glb` → Detector de humos minimalista en techo de pasillos/salón/cocina/dormitorios.
- **Equipamiento unificado para los 5 baños (`all_5_baths/`, 9 modelos — `bm_wc`, `p0_bath`, `p1_gbath`, `p1_sbath`, `p2_bath`):**
  - `bath_wall_hung_toilet.glb` → Sustituye `bespoke_wc_duravit` en los 5 baños (**¡atención! montar a ras del muro, NUNCA hundido dentro del muro Calacatta como ocurría en `p1_gbath` y `p1_sbath`**).
  - `bath_vessel_sink.glb` + `bath_modern_faucet.glb` → Sustituyen los lavabos `LatheGeometry` y grifos procedurales en los 5 baños (en `p2_bath`, **doble lavabo y doble grifo** bien espaciados).
  - `spa_bathroom_vanity.glb` → Mueble de baño flotante moderno donde encaje o como base optimizada en aseos/baños individuales.
  - `spa_rain_shower.glb` → Ducha de techo/mural efecto lluvia negro mate en `p0_bath`, `p1_gbath`, `p1_sbath` y `p2_bath` (sustituye `buildShowerFixtures`).
  - `bath_heated_towel_rail.glb` + `spa_hanging_towels_rail.glb` → Sustituyen `buildTowelWarmer` y sus toallas rígidas de caja.
  - `bath_folded_towels.glb` + `bath_soap_dispenser.glb` → Sustituyen `bespoke_towel_stack` y eliminan las cuádruples colisiones de botes/toallas procedurales en las 5 encimeras.

### B. Sótano (`01_sotano_f-1/` — 40 modelos)
- **Club VIP (`bm_games/`, 20 modelos):**
  - Juegos: `club_pool_table.glb` (sustituye billar procedural), `club_billiard_cue.glb` (tacos ordenados junto a billar — separar del arcade!), `club_ping_pong_table.glb` (asegurar paso libre >= 1,05 m entre billar y ping-pong!), `club_foosball_table.glb` (sustituye futbolín mal hecho), `club_pinball_01.glb` + `club_pinball_02.glb` (2 máquinas pinball distintas; proteger hook `e.pinballs` en `stage.js`), `club_chess_set.glb` (ajedrez futurista sobre mesa entre las 2 butacas `bk_armchair_soave`, eliminando los discos negros de `crafted.js:26`).
  - DJ & Club: `club_dj_controller.glb` (sustituye `bespoke_dj_deck` y elimina vúmetros atravesados `interior.js:321`, protegiendo `e.meters`), `club_pa_speaker.glb` (par de torres PA negras flanqueando cabina DJ), `club_disco_ball.glb` (sustituye bola procedural, conectar rotación a `m.ball`), `club_moving_head_light.glb` (focos robotizados en techo del club), `club_neon_bar_sign.glb` (en pared trasera barra/DJ), `club_linear_pendant.glb` (sobre mesa de billar).
  - Lounge & Barra: `club_luxury_sofa_black.glb` (sustituye `bk_sofa_vip_led`; adaptar asiento interactivo en `walk.js`), `club_marble_coffee_table.glb` (sustituye `bk_table_glass_modern`), `club_bar_stool.glb` (×4 frente a barra, sustituye `bk_stool_bar`; adaptar asientos en `walk.js`), `club_mini_fridge.glb` (nevera bajo barra), `club_liquor_bottles_pack.glb` (sustituye las 24 botellas cilindro), `club_beer_tap.glb` (tirador cerveza en barra), `club_cocktail_shaker.glb` (coctelera sobre barra). *(Recuerda mover `bk_lamp_corner_rgb` fuera del hueco de la puerta de acceso al club!)*
- **Gimnasio (`bm_gym/`, 11 modelos):**
  - `gym_treadmill.glb` (sustituye `bespoke_gym_treadmill`), `gym_spin_bike.glb` (sustituye `bespoke_gym_bike` que carecía de pedales), `gym_cable_machine.glb` (sustituye cruce de poleas procedural), `gym_squat_rack.glb` + `gym_weight_bench.glb` (sustituyen banco/barra procedurales), `gym_dumbbell_rack.glb` (sustituye `bespoke_gym_dumbbells`), `gym_punching_bag.glb` (saco colgado real), `gym_kettlebell.glb` (×3 escalados en zona pesas), `gym_yoga_mat.glb` (sin toallas tiradas encima), `gym_water_dispenser.glb` (recolocar `kh_water_bottle` encima/junto al banco, nunca en el suelo), `gym_led_wall_clock.glb` (en pared principal del gimnasio).
- **Patio Inglés (`bm_patio/`, 2 modelos), Distribuidor (`bm_dist/`, 1 modelo) y Cuarto Técnico (`bm_tech/`, 6 modelos):**
  - `patio_modular_bench.glb` (elimina el doble banco solapado `construction.js:18-21` + `bk_bench_marina`) y `patio_potted_tree.glb` (sustituye árbol procedural del patio).
  - `hall_abstract_sculpture.glb` (punto focal escultórico en el distribuidor / arranque de escalera `bm_dist`).
  - `tech_sand_filter_tank.glb` (×3 filtros arena piscina), `tech_water_pump.glb` (×2 bombas circulación), `tech_tesla_powerwall.glb` (batería solar mural), `tech_electrical_panel.glb` (cuadro eléctrico KNX), `tech_fire_extinguisher.glb` (extintor mural en `bm_tech` y `p0_garage`), `tech_led_batten_lights.glb` (regletas LED industriales en techo de `bm_tech`, `bm_corr` y `p0_storage`).

### C. Planta Baja (`02_planta_baja_f0/` — 52 modelos)
- **Salón-Cine 5.1 (`p0_living/`, 11 modelos):**
  - `living_tower_speaker_51.glb` → **×4 torres altavoces Hi-Fi surround 5.1** sustituyendo los 4 altavoces procedurales `buildSpeaker` (**¡CRÍTICO: corregir el solape del altavoz frontal izquierdo con el macetero/planta y subwoofer, y del frontal derecho con `bk_lamp_corner_warm` y la librería!**).
  - `living_sofa_l_berto.glb` → Sustituye `bespoke_minotti_sofa_l` (borrar los tubos de ribete huérfanos `interior.js:213-216` y adaptar colisiones/asientos en `walk.js`).
  - `living_modern_fireplace.glb` (o integrar detalles en chimenea panorámica manteniendo fuego animado `e.fires` y subiendo `bk_sonos_arc` a `Y=1.34` libre de llamas), `living_smart_tv_oled.glb` (marco ultrafino conservando el plano/material interactivo `screenCinema` de la OLED), `living_arc_floor_lamp.glb`, `living_round_coffee_table.glb` + `living_modern_coffee_table.glb` (sustituyen mesas procedurales y eliminan caja blanca que tapaba `bk_open_book`), `living_tv_remote.glb`, `living_abstract_wall_art.glb`, `living_ceramic_vase_04.glb`, `living_books_encyclopedia.glb` (limpiando los libros/jarrones procedurales duplicados dentro de `buildLivingNiches`).
- **Comedor (`p0_dining/`, 5 modelos):**
  - `dining_marble_table.glb` (sustituye mesa procedural), `dining_chair_modern.glb` (×8 sillas alrededor, sustituye `bk_chair_teo`; actualizar asientos en `walk.js`), `dining_linear_chandelier.glb` (sustituye barra negra procedural), `dining_tableware_set.glb` (×8 servicios limpios sobre mesa), `dining_candle_holders.glb` (elimina colisiones de centro de mesa con `kh_vase_flowers` y `bk_wine_set`).
- **Cocina (`p0_kitchen/`, 14 modelos):**
  - `kitchen_built_in_oven.glb` (hornos empotrados en columna — **conservar la interacción de apertura de hornos con `E`!**), `kitchen_french_door_fridge.glb` (elimina el frigorífico procedural que tenía textura `screenDavinci`!), `kitchen_induction_cooktop.glb` (sustituye 4 toros rojos), `kitchen_range_hood.glb` (sustituye caja blanca cegadora), `kitchen_sink_faucet.glb` (sustituye fregadero plano y grifo toro), `kitchen_espresso_machine.glb` (sustituye `bespoke_espresso_machine`), `kitchen_counter_stool.glb` (×4 en isla, sustituye `bk_stool_tauari`; adaptar asientos en `walk.js`), `kitchen_toaster.glb`, `kitchen_electric_kettle.glb`, `kitchen_stand_mixer.glb`, `kitchen_knife_block.glb`, `kitchen_dutch_oven.glb`, `kitchen_fruit_bowl.glb` (sustituye `bespoke_marble_fruit_bowl`), `kitchen_cake_dessert.glb`. *(Eliminar especieros/tazas/jarrones procedurales solapados en `interior.js:260,285,289` y `kitchen.js:116`!)*
- **Recibidor (`p0_foyer/`, 5 modelos):**
  - `foyer_modern_ceiling_lamp.glb` (sustituye la lámpara multicolor retro `bk_chandelier_sputnik`), `foyer_console_table.glb` (sustituye consola procedural), `foyer_entry_bench.glb` (sustituye `bk_bench_marina`), `foyer_round_mirror.glb` (integrado con el espejo planar `Reflector`), `foyer_coat_stand.glb`.
- **Garaje (`p0_garage/`, 11 modelos):**
  - `garage_ev_wallbox.glb` (×2 cargadores EV sustituyendo cajas procedurales; **corregir colisión del armario norte `finishes.js:79-90` con el Wallbox derecho**), `garage_tool_cabinet.glb` (sustituye `bespoke_garage_cabinet` y elimina pegboard negro flotante), `garage_pressure_washer.glb` (simplificar malla antes de integrar!), `garage_alloy_wheel.glb` (×2–4 en rack lateral), `garage_road_bike.glb`, `garage_floor_jack.glb`, `garage_racing_helmet.glb` (×2 en estante), `garage_cordless_drill.glb`, `garage_ratchet_wrench.glb`, `garage_tire_pump.glb`, `garage_leather_care_can.glb`. *(Arreglar además la ventanilla lateral beige opaca del Bugatti Chiron en `tuneMaterial`!)*
- **Lavandería (`p0_laundry/`, 4 modelos) y Trastero (`p0_storage/`, 2 modelos):**
  - `laundry_washing_machine.glb` (×2 lavadora/secadora), `laundry_ironing_board.glb`, `laundry_cordless_vacuum.glb`, `laundry_hamper.glb` (sustituye `bespoke_laundry_hamper`).
  - `storage_steel_shelves.glb` (**¡colocar sin tapar la ventana oeste de `p0_storage`!** y eliminar cajas "cojín" deformadas por `panel()`), `storage_suitcase.glb` (×2–3 maletas modernas).

### D. Planta +1 (`03_planta_1_f1/` — 58 modelos)
- **Estudio de Música (`p1_music/`, 15 modelos):**
  - **Guitarras y bajos (petición explícita del usuario):** `music_electric_guitar_fender.glb` + `music_electric_guitar_lespaul.glb` (sustituyen las 2 guitarras hechas con código en la pared!) + `music_electric_bass_fender.glb` + `music_ukulele.glb` (junto a `bk_guitar_classic` ya existente).
  - **Producción y estudio:** `music_guitar_amp_marshall.glb`, `music_midi_keyboard.glb` (sustituye `bespoke_midi_synth`), `music_studio_monitor_yamaha.glb` (×2 en escritorio, eliminando los altavoces amarillos solapados `villa-3d-models.js:1086`), `music_audio_interface_motu.glb`, `music_studio_microphone.glb`, `music_ultrawide_monitor.glb`, `music_studio_headphones.glb`, `music_turntable_technics.glb`, `music_acoustic_panel.glb` (instanciados en pared acústica), `music_drum_kit_tama.glb` (sustituye `bk_edrums`), `music_sheet_stand.glb`.
- **Estudio Audiovisual y Streaming (`p1_av/`, 12 modelos):**
  - `av_cinema_camera_red8k.glb` (sustituye `bespoke_cinema_camera`), `av_studio_softbox.glb` (×2 sustituyendo `bespoke_studio_softbox`), `av_boom_microphone.glb` (sustituye micro boom procedural), `av_director_chair.glb` (sustituye silla director procedural), `av_mac_studio.glb` (sustituye cubo plateado), `av_elgato_stream_deck.glb`, `av_camera_lens.glb` (×3 objetivos reales en vitrina, sin lentes flotantes), `av_dji_mini_3_pro.glb` (sustituye dron caja), `av_ring_light.glb`, `av_pelican_flight_case.glb` (×2), `av_clapperboard.glb`, `av_ergonomic_chair.glb` (en `p1_av` y `p1_music` sustituyendo `bk_chair_office`; adaptar asientos). *(Corregir además el ciclorama verde convexo `villa-3d.js:642` a curva cóncava real y eliminar monitores duplicados `964-967`!)*
- **Mega Habitación Gaming «Teal & Orange» + Estanterías Kallax Turquesas (`p1_gaming/`, 26 modelos — conservar estrictamente identidad Teal & Orange):**
  - Setup principal: `gaming_chair_pro.glb` (sustituye `bespoke_gaming_chair`; asiento interactivo), `gaming_curved_monitor.glb` (×3 formando triple monitor curvo), `gaming_pc_rgb_tower.glb` (torre cristal RGB visible), `gaming_keyboard_rgb.glb`, `gaming_mouse_wireless.glb`, `gaming_ps5_console.glb` (sustituye `bespoke_ps5_console`), `gaming_ps5_dualsense.glb` (×2 en escritorio/Kallax), `gaming_mic_quadcast.glb` (sustituye `bespoke_broadcast_mic`), `gaming_headset.glb`, `gaming_webcam_insta360.glb`, `gaming_nanoleaf_panels.glb` (en pared, sustituye hexágonos gruesos procedurales), `gaming_razer_speakers.glb`, `gaming_bean_bag_pouf.glb` (colocar el cojín naranja `bk_cushion_modern` encima o sustituir el cojín solitario del suelo; esconder cable suelto `interior.js:265`).
  - **Decoración rica de las estanterías Kallax turquesas (sustituyendo los robots-esfera procedurales de `joinery.js:40-57`):** `gaming_xbox_series_x.glb`, `gaming_nintendo_switch.glb`, `gaming_vr_quest2.glb`, `kallax_funko_deadpool.glb`, `kallax_funko_harrypotter.glb`, `kallax_bearbrick_toy.glb`, `kallax_helmet_mandalorian.glb`, `kallax_helmet_stormtrooper.glb`, `kallax_retro_gameboy.glb`, `kallax_dark_astronaut.glb`, `kallax_f1_mclaren.glb`, `kallax_playstation_light.glb`, `kallax_books_magazines.glb`. *(Comprobar que cada objeto cabe limpiamente dentro de su hueco Kallax sin atravesar tableros!)*
- **Dormitorio Invitados (`p1_guest/`, 4 modelos) y Distribuidor (`p1_dist/`, 1 modelo):**
  - `guest_double_bed_berto.glb` (cama italiana BertO Chelsea sustituyendo `bespoke_guest_bed` + eliminando doble cabecero `villa-3d.js:695`), `guest_modern_desk.glb` + `guest_pro_display_xdr.glb` (**sustituyen el escritorio de edición de vídeo DaVinci Resolve mal colocado en `p1_guest`**; usar también `bedroom_nightstand.glb` + `bedroom_bedside_lamp.glb` eliminando las lámparas procedurales que se tragaban el reloj!), `guest_modern_cabinet.glb` (consola TV), `hall_hanging_frame.glb` (marcos limpios en `p1_dist` y pasillos).

### E. Planta +2 (`04_planta_2_f2/` — 21 modelos)
- **Master Suite (`p2_master/`, 8 modelos):**
  - `master_king_bed.glb` (sustituye `bespoke_master_bed` con textiles reales), `bedroom_nightstand.glb` (×2 flotantes), `bedroom_bedside_lamp.glb` (×2 limpias, eliminando colisión triple en mesita derecha y apliques duplicados), `bedroom_tv_console.glb`, `bedroom_reading_armchair.glb`, `bedroom_draped_curtains.glb` (cortinas drapeadas modernas; conservar o coordinar con el sistema de cortinas animadas), `bedroom_wireless_charger.glb`, `master_standing_frame.glb`. *(Eliminar solape de `buildPlanterTree` con `ph_potted_plant_01` y del jarrón de consola con `bk_vase_marble`!)*
- **Mega Vestidor (`p2_dressing/`, 10 modelos):**
  - `closet_hanging_shirt.glb` + `closet_hanging_jacket.glb` (sustituyen tubos cilíndricos de ropa en perchas), `closet_folded_clothes.glb` (sustituye `bespoke_folded_wardrobe` y elimina doble apilamiento de `joinery.js:8-14`), `closet_neutral_sneakers.glb` + `closet_chelsea_boots.glb` (sustituyen gran parte de las 19 zapatillas azules idénticas sueltas), `closet_luxury_handbag.glb`, `closet_modern_backpack.glb`, `closet_watch_box.glb` (dentro/sobre isla central, asegurando que ningún perfume atraviese la vitrina de cristal!), `dressing_drawer_cabinet.glb`, `dressing_modern_ottoman.glb` (sustituye puf pequeño).
- **Mega Baño Spa (`p2_bath/`, 1 modelo), Recibidor P+2 (`p2_foyer/`, 1 modelo) y Escalera (`p2_stairs/`, 1 modelo):**
  - `spa_white_bathtub.glb` (sustituye `bk_bathtub_designer` cromado metálico por bañera exenta blanca contemporánea; combinar con los modelos `bath_*` y `spa_*` de `all_5_baths/`).
  - `foyer_marble_sculpture.glb` (en `p2_foyer`, corrigiendo el riel de cortina que penetra 26 cm en el muro oeste `south.js:37` y la bandeja de latón que atraviesa `bk_open_book`).
  - `stairs_saturno_chandelier.glb` (lámpara colgante arquitectónica coronando el hueco de escalera de 4 plantas).

### F. Exteriores y Cubierta Solar (`05_exteriores_y_cubierta/` — 20 modelos)
- **Porche BBQ (`ext_porch/`, 3 modelos):** `ext_bbq_grill.glb` (sustituye `bespoke_bbq_grill` — arreglar además el grifo BBQ sin caño `1770`!), `ext_outdoor_dining_table.glb` (sustituye tablero procedural), `ext_patio_heater.glb`.
- **Piscina y Jardín Norte (`ext_pool/`, 6 modelos):** `ext_sun_lounger.glb` (×3 en piscina y ×3 en solárium P+2, sustituyendo `bespoke_kettal_lounger`; asientos interactivos), `ext_cantilever_parasol.glb` (sustituye cono negro procedural), `ext_agave_planter.glb` (sustituye agaves procedurales y el tocón `ph_pachira`), `ext_outdoor_shower.glb` (sustituye palo negro `433-437`), `ext_pool_ladder.glb` (sustituye escalera procedural), `ext_pool_float.glb` (sobre el agua de la piscina).
- **Mega Terraza P+2 (`p2_terrace/`, 3 modelos):** `ext_outdoor_sofa.glb` (sustituye `bespoke_terrace_sofa_l` y el sofá de cuero de interior `bk_sofa_leather_cream` + gira el chill-out exterior para que mire hacia la piscina), `ext_fire_pit_table.glb` (sustituye brasero procedural manteniendo fuego animado), `ext_outdoor_lantern.glb` (×3 sustituyendo farolillos procedurales).
- **Entrada Calle (`ext_front/`, 4 modelos) y Tendedero (`ext_dry/`, 1 modelo):** `ext_smart_intercom.glb`, `ext_security_camera.glb` (en esquinas exteriores de fachada), `ext_football_goal.glb` + `ext_soccer_ball.glb` (sustituyen portería/balón procedurales), `ext_drying_rack.glb` (sustituye tendedero procedural).
- **Cubierta Solar (`roof/`, 3 modelos):** `roof_solar_panel_array.glb` (×14 en las dos filas de cubierta sustituyendo las cajas planas con riesgo de Z-fighting), `roof_solar_inverter.glb` (simplificar malla antes de integrar!), `roof_hvac_aircon_unit.glb` (×2 unidades exteriores de aerotermia en la zona técnica SW de cubierta).

---

## 6. FASE B — CORRECCIÓN DE LOS 45 BUGS DOCUMENTADOS + AUDITORÍA QA FINAL DE TODA LA CASA

Después de integrar los modelos, **NO des la casa por terminada hasta completar este protocolo estricto de control de calidad**:

1. **Corregir los 45 bugs exactos listados en `docs/auditoria-4-plantas-y-lista-3d.md`** (en especial: overlay de lavabo simple `interior.js:234-246` cortando espejos y metiendo toallas dentro del lavabo doble de `p2_bath`; altavoz 5.1 del salón atravesando la planta; inodoros hundidos en el muro de `p1_gbath`/`p1_sbath`; cortina de `p2_foyer` entrando 26 cm en el muro del vestidor; ciclorama verde convexo en `p1_av`; pilar exterior de pizarra sobresaliendo en ducha `p2_bath`; armario de garaje tocando Wallbox; cajas "cojín" y ventana tapada en `p0_storage`; lámpara RGB bloqueando puerta del Club VIP; arcade tapando taquero; doble banco en `bm_patio`; doble cabecero y lámparas solapadas en `p1_guest`; pantalla `screenDavinci` en nevera; ventanilla beige del Bugatti Chiron; y todos los duplicados procedurales).
2. **Repaso exhaustivo estancia por estancia (las 34 zonas + pasillos + escaleras + exteriores) mediante capturas reales del visor:**
   - **Paredes y forjados:** cero paredes, pilares o muebles atravesándose entre habitaciones contiguas ni Z-fighting en suelos/techos/cubierta.
   - **Objetos mezclados o flotantes:** `node tests/supports.mjs final` debe devolver **`0 piezas sin apoyo aparente`**. Nada flotando en el aire ni hundido en suelos o encimeras.
   - **Interruptores, enchufes y apliques:** verificar que ningún interruptor o enchufe quede enterrado detrás de un mueble, cortina o televisor.
   - **Puertas y ventanas:** comprobar que **las 27 puertas/correderas** abren en el sentido arquitectónico correcto sin atravesar muebles, paredes ni bloquear pasillos, y que sus manillas se mueven solidarias con la hoja.
   - **Pasabilidad real en Primera Persona (`src/walk.js`):** verificar que el jugador puede caminar con fluidez sin quedarse atascado por **las 34 estancias**, rodear la mesa de billar, el ping-pong, la mesa de comedor, la isla de cocina, la isla del vestidor, las máquinas del gimnasio y subir/bajar los 4 tramos de escalera (`tests/routes.mjs`).
   - **Objetos fuera de sitio:** verificar que no quede ningún objeto suelto en mitad de la nada ni modelos mal orientados (p. ej. mirando a la pared).
   - **Espejos (`8`), luces, OLEDs (`4`) y Trazador 4K:** comprobar las capturas de los 8 espejos, el modo noche/hora azul y verificar visualmente `tests/chrome-traced.png` (nunca negro).
3. **Regeneración completa de entregables y verificación 100 % en verde:**
   - Actualizar `public/collection/CREDITOS.txt`, `INVENTARIO_RECURSOS.md`, `PROGRESO.md` y regenerar las **39 vistas 3D (`public/refs/`)**, los **18 pares del comparador `B` (`public/looks/`)**, el **Dosier PDF (43 págs.)**, los **Planos PDF (6 págs.)** y `Revisión del modelo 3D.html`.
   - Compilar `pnpm run build` y pasar **TODAS** las suites con `0` errores en Chrome y Edge:
     - `node tests/supports.mjs final` (`0` flotantes)
     - `node tests/architecture.mjs`
     - `node tests/routes.mjs` (34/34 estancias transitables)
     - `node tests/revision.mjs` (163/163)
     - `node tests/inspection.mjs actual`
     - `node tests/collection.mjs full`
     - `node tests/sound.mjs`, `tests/mood.mjs`, `tests/desk.mjs`
     - `node tests/visit.mjs chrome full moving` y `node tests/visit.mjs msedge full moving` (**>60 FPS @ 2560×1440 en `Ultra` + verificación visual de `4k.png` y `traced.png`** + comprobación de fluidez en `?profile=performance`)
     - `node tests/local.mjs`, `VILLA_TEST=launch python -B villa.py` y `node tests/delivery.mjs` (incluyendo **24/24 renders IA intactos por SHA-256**).
   - Una vez integrados y verificados en `public/collection/` y `dist/collection/`, limpia o archiva `nuevos_modelos_3d/` según convenga para no duplicar gigabytes innecesarios en el repositorio final, conserva siempre `backup-chatgpt-v1` / `v1-chatgpt-base` y **no hagas push a GitHub hasta que yo te lo pida expresamente** (trabaja en local/rama nueva y enséñame antes las comparativas visuales y los FPS medidos).

Trabaja de forma metódica, autónoma, estancia por estancia, verificando visualmente con capturas reales cada bloque que integres. ¡Vamos a dejar **Villa Sitges Voladizo** absolutamente impecable!
