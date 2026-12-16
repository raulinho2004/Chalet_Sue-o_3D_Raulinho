# Plan de Rediseño y Corrección Integral (v2) — Web 3D/2D: Villa Sitges Voladizo (Propuesta 1)

## Diagnóstico Honesto de Errores Detectados en la v1

Tras auditar de principio a fin los planos originales aprobados ([generate_floorplans_app.py](docs/antecedentes/scratch/generate_floorplans_app.py)), el plan maestro ([chalet_master_plan.md](docs/antecedentes/chalet_master_plan.md)) y cada mensaje de la conversación, se han identificado **5 fallos estructurales graves** que se corrigen desde cero en esta v2:

1. **Error de orientación y distribución de Planta Baja:** en el plano ganador original de Propuesta 1, mirando desde la calle Sur (`Z = 65`) hacia el Norte (`Z = 0`), el **Garaje (`14×13`) va a la IZQUIERDA (`X = 5..18`)** con puerta directa al **Almacenaje/Trastero (`X = 5..12, Z = 32..38`)**, el **Recibidor en el CENTRO (`X = 19..28`)**, la **Escalera en `X = 28..35`**, el **Aseo con ducha rápida a la DERECHA (`X = 36..43`)** y la **zona de césped artificial con portería/canasta delante a la DERECHA (`X = 30..53, Z = 52..64`)**. En la v1 se invirtió el garaje a la derecha y se perdió el acceso directo Garaje → Almacenaje y la zona deportiva delantera.
2. **Escalera físicamente imposible:** los tramos `P-1 → P0` y `P0 → P1` se solapaban en el mismo eje `X = 29..30` y los rellanos cerraban el paso hacia el sótano. En esta v2 se reemplaza por una **escalera en U helicoidal real** (como cualquier edificio real de 4 plantas) con **5–6 bloques de altura libre vertical sobre cada peldaño**, pecera vertical de 3–4 alturas (`3×4` bloques) en el ojo central sin tocar nunca ningún escalón ni muro exterior, y **verificación matemática 3D mediante BFS de jugador real** desde la calle hasta cada habitación de las 4 plantas.
3. **Fachada y muro perimetral demasiado blancos:** se revierte a tu estética real: **muro perimetral TODO NEGRO en Baldosas de Pizarra Profunda** con **detalles puntuales en blanco** (remate superior en losa de cuarzo blanco + pilastras/dinteles de accesos + seto artificial encima), y **mucho más contraste negro arquitectónico** en fachada (pilares gruesos de baldosas negras, volumen central de Planta +1 en baldosas de pizarra profunda, marcos profundos oscuros, combinados con grandes voladizos en hormigón blanco y techos/franjas puntuales de madera oscura).
4. **Mobiliario v1 demasiado abstracto (cubos sueltos irreconocibles):** en lugar de poner cubos verdes o azules, se crea un **motor de modelos 3D multiparte compuestos a escala exacta de tus 43 mods** (igual o superior al nivel de detalle del puente) + peldaños en L reales con orientación N/S/E/W + barandillas de cristal con pasamanos metálico + etiquetas 3D opcionales de salas y muebles.
5. **Personalización demasiado genérica (11 grupos):** se amplía a **34 selectores independientes organizados en acordeón por Planta y por Habitación** (paredes y suelos de **cada sala** por separado + un atajo global de parquet), con 4–6 bloques reales de Vanilla + `Chipped` + `Connected Glass` en cada uno.

---

## Arquitectura Corregida al 100% (Propuesta 1 Fiel)

### 1. Orientación Exacta de Planta Baja (`Y = 0` a ras de suelo)

```mermaid
flowchart TB
    subgraph NORTE["▲ NORTE (Z = 0..24) — JARDÍN TRASERO Y PISCINA NEGRA"]
        SOL["Solárium & Hamacas<br/>X=3..15"] --- POOL["Piscina Negra LED Azul<br/>(Desnivel progresivo)<br/>X=17..38, Z=5..14"] --- JAC["Jacuzzi Negro<br/>(Burbujas + LED)<br/>X=40..46"]
        PORCH["Porche BBQ Cubierto (Suelo Blanco • Techo Madera Oscura)<br/>X=13..46, Z=18..24"]
    end
    subgraph CENTRO["CUERPO PRINCIPAL PLANTA 0 (Z = 25..38)"]
        DRY["Tendedero<br/>Cubierto<br/>X=1..4"] --- LAU["Lavandería<br/>X=5..12<br/>Z=25..31"]
        STO["Almacenaje<br/>Trastero<br/>X=5..12<br/>Z=32..38"]
        LIV["MEGA SALÓN - COMEDOR - COCINA (34×14 · X=13..46)<br/>Cocina L → Isla+Campana → Mesa 8-10p → Sofá L 5.1 → Pared Este SÓLIDA Oscura con Relieve Mega TV"]
    end
    subgraph SUR["FACHADA CALLE PLANTA 0 (Z = 39..51) — MIRANDO AL SUR"]
        GAR["GARAJE 2 COCHAZOS (IZQ)<br/>X=5..18, Z=39..51<br/>↑ Puerta directa a Almacenaje"] --- REC["RECIBIDOR PRINCIPAL<br/>X=19..27, Z=39..51"] --- ST["ESCALERA EN U +<br/>PECERA VERTICAL<br/>X=28..35, Z=39..51"] --- WC["ASEO + DUCHA<br/>X=36..43, Z=39..48"]
    end
    subgraph CALLE["▼ SUR (Z = 52..65) — MURO PERIMETRAL NEGRO + ACCESOS CALLE"]
        DRV["Calzada Garaje (Izq)<br/>Portón Negro X=7..16"] --- PTH["Camino Peatonal LED<br/>Puerta X=21..25"] --- SPT["Césped Artificial Deportivo<br/>Portería pequeña / Canasta<br/>X=30..53, Z=52..64"]
    end
    NORTE --> CENTRO --> SUR --> CALLE
```

### 2. Escalera en U Helicoidal Real (100% Transitable en las 4 Plantas)

Cada planta mantiene el **mismo patrón helicoidal en U** rodeando el ojo central (`X = 30..32, Z = 43..46`), donde sube la **Pecera Vertical de Cristal Conectado** con peces tropicales, corales y luz marina (sin tocar nunca ningún muro exterior ni escalón):

| Nivel | Rellano Norte (`Z=39..42`) | Tramo Oeste subida Sur (`X=28..29`) | Rellano Intermedio Sur (`Z=47..50`) | Tramo Este subida Norte (`X=33..34`) | Altura libre vertical sobre cada peldaño |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P-1 → P0** | `Y = -6` | `Z=43..45` (`Y=-5,-4,-3`) | `Y = -3` | `Z=46..44` (`Y=-2,-1,0`) | **5 a 6 bloques libres** |
| **P0 → P+1** | `Y = 0` | `Z=43..46` (`Y=1,2,3,4`) | `Y = 4` | `Z=46..44` (`Y=5,6,7`) | **5 a 6 bloques libres** |
| **P+1 → P+2** | `Y = 7` | `Z=43..45` (`Y=8,9,10`) | `Y = 10` | `Z=46..44` (`Y=11,12,13`) | **5 a 7 bloques libres** |
| **P+2 llegada** | `Y = 13` | Barandilla cristal seguridad | Ventanal vertical 3 pisos | Pared negra continua 4 pisos (`X=35`) | **4 a 5 bloques libres** |

- **Para subir:** desde cualquier rellano Norte (`Z=39..42`), entras directo al tramo **Oeste (`X=28..29`)**.
- **Para bajar:** desde cualquier rellano Norte (`Z=39..42`), bajas directo por el tramo **Este (`X=33..34`)**.
- **Resultado:** cero colisiones, cero escaleras tapándose entre sí, 100% construible en la vida real y verificado automáticamente por un **algoritmo 3D BFS de jugador Minecraft** (`altura=2, salto=1`).

---

## Revisión del Usuario Requerida

> [!IMPORTANT]
> Confirma si apruebas este **Plan v2** (pulsando **Proceder** o respondiendo *"¡dale!"*). En cuanto lo apruebes, reconstruiré todo en modo `/goal` con auditorías iterativas sucesivas hasta que **cada una de las 5 pruebas automáticas (incluido el recorrido a pie BFS por las 4 plantas y el renderizado de todos los muebles 3D multiparte)** supere el 100%.

---

## Cambios Propuestos

Todos los archivos se actualizarán/crearán en `minecraft-dream-chalet\`:

### 1. Generador Modular Voxel + Manifiesto de Mobiliario Detallado

#### [MODIFY] `generate_chalet_3d.py`
Reescritura completa del constructor modular:
- **Orientación 100% fiel a Propuesta 1:** Garaje `14×13` en el **Oeste (`X=5..18`)** con puerta directa a `Almacenaje/Trastero [5, 32, 8, 7]` y puerta interior a `Recibidor [19, 39, 9, 13]`; `Aseo + Ducha P0 [36, 39, 8, 10]` en el **Este**; zona delantera deportiva `X=30..53` con portería pequeña/canasta.
- **Escalera en U real de 4 plantas** con peldaños orientados (`N/S`) y pecera vertical `3×4` en el ojo central `X=30..32, Z=43..46` + pared continua negra en `X=35` + ventanal vertical en fachada Sur `Z=51..52`.
- **Exterior de lujo con fuerte contraste negro:**
  - Muro perimetral **100% negro** (`Baldosas de Pizarra Profunda`) con detalles puntuales blancos (remate superior cuarzo blanco + pilastras/dinteles de puerta peatonal y portón garaje) + seto artificial verde.
  - Fachada con pilares estructurales gruesos negros, volumen central de Planta +1 fuertemente contrastado en baldosas de pizarra profunda + voladizos blancos limpios + techos de madera oscura en Porche BBQ, Tendedero y mitad cubierta de Mega Terraza + franjas verticales puntuales de madera oscura.
- **Doble y triple capa garantizada** en todas las fachadas y tabiques entre salas contrastadas (triple capa protegiendo el Croma Verde Lima, doble capa aislando Audiovisual oscuro, Gaming, Baños con mármol, Pared TV Salón, Garaje y Gimnasio, y doble forjado en todos los techos/suelos).
- **34 Material Slots independientes por habitación y elemento** (organizados en 6 bloques de acordeón).
- **Manifiesto `DATA.furniture` con ~75 piezas detalladas** (posición exacta, rotación, tamaño en bloques, ID exacto del mod de tus `.jar`, estancia y tipo de modelo 3D multiparte) + su huella exacta en el plano 2D para que al construir sepas exactamente cuántos bloques ocupa cada mueble.

---

### 2. Biblioteca de Modelos 3D Multiparte para tus 43 Mods

#### [NEW] `furniture-models.js`
Módulo Three.js dedicado que construye **modelos 3D compuestos y reconocibles al instante** (con patas, cojines, pantallas, barras, bolas, red, grifos, ruedas, platillos, focos, etc.) para cada mueble de tus mods:
- **Sótano Juegos / Fiesta / DJ:** `pool_table` (`3×5` con patas, troneras, bolas en triángulo y tacos), `ping_pong` (`3×5` azul con líneas blancas, red y palas), `foosball` (`2×3` con barras metálicas y jugadores rojos/azules), `pinball` (mueble arcade inclinado luminoso), `dartboard`, `dj_booth` (platos + mezclador + altavoces + bola disco colgante), `bar_counter` + `bar_stool` + `mini_fridge` con bebidas + letrero neón.
- **Gimnasio:** `treadmill`, `exercise_bike`, `bench_press` (con barra y discos), `dumbbell_rack`, `cable_machine`, `punching_bag`, `yoga_mat`.
- **Planta Baja:** `supercar` (2 deportivos estilizados con ruedas, parabrisas, faros y alerón), `kitchen_l`, `kitchen_island` con placa inducción + `range_hood` colgando del techo + `american_fridge`, `dining_table_8` con 8 sillas, `l_sofa` con cojines + `coffee_table` + alfombra, `mega_tv_51` (pantalla gigante `WATERFrAMES` con imagen de cine + barra central + 2 torres frontales + 2 altavoces traseros 5.1), `washing_machine`, `clothes_line`, `bbq_grill`, `sun_lounger`, `patio_umbrella`, `soccer_goal`, `mailbox`, `led_bollard`.
- **Planta +1:** `cinema_camera_tripod`, `director_chair`, `studio_softbox`, `editing_desk_mac` (Audiovisual); `drum_kit` completo con platillos dorados, `mic_stand`, `electric_guitar_wall`, `music_desk_synth`, `acoustic_panel` (Música); `gaming_setup_3mon` (escritorio recto XXL + **3 monitores curvos en ángulo** + torre PC Gaming RGB interior iluminado + silla gaming) + `kallax_led_shelf` (estanterías cuadradas con tiras LED RGB y coleccionables).
- **Planta +2 y Baños:** `king_bed` con cabecero, almohadas y mesitas con lámparas cálidas, `double_bed`, `freestanding_bathtub` ovalada con grifo de pie, `rain_shower` con ducha de lluvia, `double_vanity` con espejo retroiluminado, `toilet`, `walkin_closet_rack` (ropa colgada y zapateros) + isla central de relojes, `pump_unit` (depuradora con bombas y tuberías), `solar_array` (placas solares inclinadas sobre bastidor).
- **Acuario 3D animado:** peces tropicales de colores + corales + burbujas visibles dentro de la pecera vertical de 4 alturas!

---

### 3. Aplicación Web 3D + 2D + Perfiles/Secciones + 34 Selectores

#### [MODIFY] `chalet-3d.html`
Elevada al nivel de estudio arquitectónico profesional (superando a la web del puente):
- **Geometrías reales en estructura:** peldaños en **L reales orientados** (`N/S/E/W`), ventanas con marcos finos, barandillas de cristal con pasamanos oscuro, texturas pixel-art `16×16` nítidas estilo Minecraft (como el puente) con toggle instantáneo **`🧊 Modo Bloques`** ↔ **`✨ Modo Liso`**.
- **Modos de vista ampliados:**
  - `🧊 3D` | `⚡ 3D + 2D` | `🗺️ 2D`
  - **Corte Vertical / Perfil arquitectónico (`✂️ Sección Eje X` y `✂️ Sección Eje Z`):** además del deslizador horizontal `Y`, dos deslizadores de corte lateral para ver la casa "partida en perfil" (como una maqueta arquitectónica) y comprobar escalera, pecera, doble capa y piscina↔depuradora por dentro!
  - **Toggle `🏷️ Etiquetas de Salas`** (etiquetas limpias flotantes en 3D y 2D con el nombre de cada habitación).
  - **Toggle `🏗️ Solo Estructura` ↔ `🛋️ Amueblado (43 Mods)`** y **3 iluminaciones: `☀️ Día` / `🌅 Atardecer` / `🌙 Noche LED`**.
- **Panel derecho `🎨 Personalizar por Sala (34)`:** acordeón plegable por planta (`🌐 Global`, `🏛️ Exterior`, `🪜 Escalera`, `🛋️ Planta 0`, `🕳️ Planta -1`, `🎬 Planta +1`, `👑 Planta +2`) para cambiar suelos, paredes, mármoles, pilares, maderas y cristales **habitación por habitación** en tiempo real, con lista de materiales + stacks sincronizada e inspector clicable tanto para bloques como para los muebles 3D multiparte.

---

### 4. Verificador Arquitectónico Exhaustivo v2 (5 Pasadas + BFS Jugador 3D)

#### [MODIFY] `verify_chalet_3d.py`
Suite automática con 12 comprobaciones estrictas:
1. Orientación exacta de Propuesta 1 (Garaje Oeste `X=5..18`, Recibidor centro, Escalera `28..35`, Aseo+Ducha Este, Portería delantera Este, puerta Garaje→Almacenaje, Lavandería→Tendedero).
2. **Simulación 3D BFS de jugador Minecraft (`altura=2, paso=1`):** arranca en la calle Sur (`Z=64`) y comprueba matemáticamente que el jugador puede **caminar sin saltar muros ni chocar con techos hasta TODAS las salas de `Planta -1`, `Planta 0`, `Planta +1` y `Planta +2` + balcones + Mega Terraza + Depuradora**!
3. **Auditoría de altura libre de escalera:** `≥ 4` bloques libres verticales sobre cada peldaño y rellano.
4. **Doble/triple capa exterior e interior + doble forjado:** 0 filtraciones de croma verde, paredes oscuras o mármoles hacia fachadas ni hacia pisos adyacentes.
5. **Contraste exterior:** verifica que el muro perimetral es predominantemente negro (Baldosas de Pizarra Profunda) con detalles blancos y que la fachada tiene alto porcentaje de pilares/volúmenes oscuros.
6. **0 duplicados, 0 colisiones estructura/mobiliario, 0 muebles tapando puertas** y verificación completa de sintaxis/DOM de `chalet-3d.html`, `furniture-models.js` y `chalet-data.js`.

---

## Plan de Verificación

### Tests Automatizados
1. Ejecutar generador y suite completa v2 (incluyendo BFS de transitabilidad 3D por las 4 plantas):
   ```powershell
   python "minecraft-dream-chalet\generate_chalet_3d.py"
   python "minecraft-dream-chalet\verify_chalet_3d.py"
   ```
2. Auditoría visual directa abriendo `chalet-3d.html` y revisando todas las vistas, cortes y plantas (verificando cero errores JS en consola y legibilidad real de todos los muebles 3D).

### Verificación Manual (por ti en el navegador)
1. Abrir `chalet-3d.html` y verificar la fachada exterior negra/blanca + muro perimetral negro + Garaje a la izquierda (mirando desde la calle Sur).
2. Usar el deslizador `Y` y los **cortes laterales (Perfil X / Z)** para inspeccionar la nueva **escalera en U helicoidal** rodeando la pecera vertical con peces.
3. Activar `🛋️ Amueblado (43 Mods)` y `🏷️ Etiquetas de Salas` para inspeccionar el sótano (billar, ping-pong, futbolín, bar, DJ, gym), Planta 0 (cocina/isla/campana, comedor, salón 5.1, 2 superdeportivos), Planta +1 (croma/cámara, cabina música/batería, setup gaming 3 monitores + Kallax LED) y Planta +2 (Suite + Baño Spa + Vestidor U + Mega Terraza).
4. Probar el panel **`🎨 Personalizar por Sala (34)`** cambiando suelos y paredes de habitaciones concretas de forma independiente.
