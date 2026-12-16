# Plan de Implementación Definitivo v4 — Revisión Exhaustiva Interior, Distribución P+1, Ventana P+2 y Verificación Real de tus 43 Mods

## Objetivo

Ejecutar una **auditoría y corrección integral del interior** de `Villa Sitges Voladizo (Propuesta 1)` resolviendo **todos los fallos geométricos, espaciales y de decoración** detectados por ti y por un nuevo auditor 3D AABB que hemos pasado sobre las 198 piezas de mobiliario y las 4 plantas.

> [!IMPORTANT]
> **Límites estrictos que se respetan al 100% (NO se toca):**
> 1. **Fachada exterior intacta:** No se modifica la estructura, volúmenes, colores, madera, pizarra ni relieves de las 4 fachadas exteriores. El **único** cambio visible en exterior es el que pediste explícitamente en la fachada Norte de **Planta +2** (quitar la ventana detrás de la tele del Mega Dormitorio y abrir la ventanita alta de privacidad en la ducha del Mega Baño Spa).
> 2. **Renderizado visual de bloques intacto:** Se mantiene el motor visual actual sin reescribirlo.

---

## Diagnóstico Completo Realizado (Auditor 3D AABB + Catálogos reales `.jar`)

Antes de plantear cambios, hemos auditado `chalet-data.js` y `furniture-models.js` con cajas de colisión reales 3D rotadas (AABB) y cruzado todos los `mcId` contra los **3.449 IDs reales** extraídos de los `.jar` de tus 43 mods. Resultados exactos encontrados:

| Categoría de Auditoría | Fallos detectados en v3.1 | Objetivo v4 |
|---|---|---|
| **Huecos sin suelo interior** | **44 bloques faltantes** en P+1 (`X=5..15, Z=35..38` a cota `Y=7`) | **0 huecos** |
| **Pasillos muertos desperdiciados (P+1)** | **2** (extremo Oeste y extremo Este tras Distribuidor) | **0 pasillos muertos** |
| **Colisiones 3D Mueble ↔ Muro/Relieve** | **23 piezas** atravesando paredes, pilastras, baldas, espejos o techos | **0 colisiones** |
| **Solapes 3D Mueble ↔ Mueble** | **6 pares** (ej. nevera dentro de cocina L, fire-pit dentro del sofá P2, altavoces dentro del sofá salón) | **0 solapes** |
| **Muebles bloqueando paso de puertas** | **7 puertas** (Música con amplificador, Invitados con armario, Vestidor P2 con armario Norte, Trastero, Lavandería, Baño Invitados, Garaje) | **0 puertas bloqueadas** |
| **Tele frente a ventana (P+2)** | **1** (`mega_tv_51` delante de ventana Norte `X=19..24`) | **0 conflictos** |
| **Hueco de 1 bloque encima de puertas interiores** | Todas las puertas interiores (`height=3` en muro vs hoja `h=2`) | **Dintel limpio a `height=2`** |
| **IDs de mod inventados o mal escritos** | **30 IDs** no existentes en tus `.jar` (ej. `gym:*`, `tech:*`, `bardecor:neon_sign`, `refurbished_furniture:grill`, `moa_decor_lights:foco_estudio`...) | **0 IDs inválidos (100% verificados)** |

---

## Decisiones para tu Revisión

> [!NOTE]
> **1. Absorción del pasillo muerto Oeste de Planta +1 (`X=5..14, Z=35..38`):**
> Proponemos absorber ese espacio (con su suelo `Y=7` completo) dentro del **Estudio de Música** como zona de sofá + amplificador + vinilos, dejando la puerta de Música en `X=15, Z=36..37` (justo al final del pasillo, al lado de la puerta del Estudio Audiovisual en `X=16..17, Z=39..40`).
> *Por qué es la mejor opción:* mantiene la caja oscura y la pared Croma triple capa de Audiovisual (`X=6, Z=40..50`) completamente limpia y rectangular, añade un triple tabique acústico entre Música y Audiovisual (`Z=38/39/40`), y desahoga muchísimo el Estudio de Música. *(Si prefieres dárselo a Audiovisual en lugar de a Música, dímelo antes de aprobar y lo ajustamos).*
>
> **2. Hueco superior de 1 bloque en puertas interiores:**
> Aunque dijiste que no hacía falta tocarlo, cambiar `height=3` → `height=2` en las puertas interiores de `open_door()` es un ajuste limpio de 1 línea que deja el dintel pegado al marco exactamente como en Minecraft (altura libre = 2 bloques, 100% transitable en BFS y 1ª persona). La puerta principal de la calle mantiene su montante acristalado superior.

---

## Cambios Propuestos

### 1. Planta +1: Eliminación de los 2 Pasillos Muertos y del Hueco Sin Suelo (`0` cambios en fachada exterior)

#### [MODIFY] [generate_chalet_3d.py](minecraft-dream-chalet/generate_chalet_3d.py) (`build_floor_1`, `build_interior_architectural_relief`, `ROOM_LABELS`)

```mermaid
flowchart LR
    subgraph P1_ANTES["❌ Planta +1 ANTES (v3.1)"]
        W_DEAD["Hueco muerto Oeste X=5..15\nSIN SUELO Y=7 (44 blq)"] --- DIST_OLD["Distribuidor X=16..40\nPuertas Música/AV/Gaming"]
        DIST_OLD --- E_DEAD["Pasillo muerto Este X=41..49\nsolo con espejito"]
    end
    subgraph P1_DESPUES["✅ Planta +1 DESPUÉS (v4)"]
        MUS_NEW["Estudio Música Ampliado\nX=5..18 + Alcoba Sofá/Amp X=5..14,Z=35..38\n(Suelo FL_MUSIC completo)"] -- "Puerta X=15,Z=36..37" --> DIST_NEW["Distribuidor Compacto X=16..35\nEscalera + AV + Gaming + Baño Comp."]
        DIST_NEW -- "Puerta X=36,Z=36..37" --> INV_NEW["Habitación Invitados Ampliada\nX=37..48, Z=23..37\n(Gran Armario 5.4 blq en pared Sur Z=37)"]
    end
```

1. **Extremo Oeste (`X=5..14, Z=35..38` — 44 bloques sin suelo):**
   - Rellenar el suelo `FL_MUSIC` en `Y=7` para `X=5..15, Z=35..38` (**0 agujeros**).
   - Quitar el antiguo tabique `Z=34` en `X=5..14` y cerrar el nuevo límite Sur del Estudio de Música en `Z=38` (`W_MUSIC`) + pared Oeste interior `X=5, Z=35..38` (`W_MUSIC`, manteniendo la fachada exterior `X=4` intacta).
   - Cerrar el Distribuidor por el Oeste en `X=15, Z=34..38` (cara interior `W_MUSIC`, cara pasillo `W_GUEST`) y colocar la **Puerta Estudio de Música** en `X=15, Z=36..37` (eje `z`), justo al lado de la **Puerta Estudio Audiovisual** (`X=16..17, Z=39..40`).
   - Reubicar el sofá (`9.5, 8, 36.8`, `rot=N`) y el amplificador+vinilos (`6.0, 8, 32.0`, `rot=E`) en esa zona nueva, dejando **más de 8 bloques libres** frente a la puerta de Música.
2. **Extremo Este (`X=37..49, Z=35..38` — pasillo muerto con espejito):**
   - Cortar el Distribuidor P1 en **`X=36`** (justo al borde de la torre de escalera `X=28..35`).
   - Eliminar el tabique `Z=34` en `X=36..49` y extender el suelo `FL_GUEST` (`Y=7`) a toda la estancia ampliada **`X=36..49, Z=23..38`**.
   - Levantar el tabique de cierre `X=36, Z=35..38` con la **Puerta Habitación Invitados** en **`X=36, Z=36..37`** (eje `z`), mirando directamente al distribuidor.
   - Eliminar el espejo/consola del antiguo pasillo muerto (`42.5, 8, 37.3`) y colocar un **Gran Armario Empotrado de 5.4 bloques** pegado a la nueva pared Sur (`43.8, 8, 36.95`, `rot=N`), a más de 4,5 bloques de la puerta de entrada.
   - *(Opcional en Distribuidor compactado)*: colocar una consola elegante pegada a la pared Sur del Baño Invitados (`32.5, 8, 34.6`, `rot=S`) frente a la escalera sin invadir el paso (`Z=35.5..38` libres).
   - **Fachada exterior `Z=39` y `X=50`: 0 bloques modificados.**

---

### 2. Planta +2: Intercambio de Ventana en Fachada Norte (Mega Dormitorio ↔ Ducha Mega Baño Spa)

#### [MODIFY] [generate_chalet_3d.py](minecraft-dream-chalet/generate_chalet_3d.py) (`build_floor_2`, `build_exterior_architectural_relief`)

1. **Eliminar la ventana detrás de la tele en Mega Dormitorio:**
   - Borrar el hueco y cristal `X=19..24, Y=15..16, Z=23..24` → pared Norte completamente sólida (`EXT_WHITE` fuera, `W_MASTER` dentro) para la **Mega TV 8K AMOLED** (`21.5, 15, 24.62`, `rot=S`) flanqueada por sus 2 columnas negras interiores (`X=18` y `X=25`).
   - Eliminar el antiguo marco en C exterior de esa ventana (`Z=22, X=18..25`).
2. **Añadir ventanita alta privada en la ducha del Mega Baño Spa:**
   - Abrir hueco horizontal alto **`3×1` en `X=9..11, Y=16, Z=23..24`** con cristal conectado (`GLASS_WINDOW`, `pane_x`) justo en lo alto de la ducha walk-in (`X=8..11, Z=25..28`), integrado dentro del paño exterior de madera oscura (`X=9..14, Z=23`).
   - Al estar a **`Y=16`** (suelo `Y=13`, ojos del jugador `Y=15.1`), el alféizar queda por encima de la cabeza: entra luz natural directa a la ducha con **privacidad 100% desde el exterior**.

---

### 3. Corrección Integral de Todas las Colisiones 3D, Solapes, Puertas y Decoración (4 Plantas)

#### [MODIFY] [generate_chalet_3d.py](minecraft-dream-chalet/generate_chalet_3d.py) (`open_door`, `build_interior_architectural_relief`, `build_furniture_manifest`)
#### [MODIFY] [furniture-models.js](minecraft-dream-chalet/furniture-models.js) (ajustes milimétricos en altura de barra de sonido de `mega_tv_51`, chimenea de `range_hood` y cable de bola disco de `dj_booth`)

Resumen sala por sala de los **36 fallos geométricos** que se corrigen:

- **Puertas interiores (todas las plantas):** `open_door(..., height=2)` para cerrar el hueco de 1 bloque sobre las hojas `h=2` (manteniendo 100% el paso libre de jugador).
- **P0 · Cocina Americana:**
  - Encimera en L (`kitchen_l`) pegada limpiamente a pared Oeste `X=13` y Sur `Z=38` en `(16.1, 1, 34.0)`.
  - **Nevera Americana Inox** sacada del interior de los muebles y colocada en el extremo Este de la L en **`(19.9, 1, 36.8)` (`rot=N`)**, pegada a la pared Sur `Z=38`, justo junto a la encimera (`0` solape) y con `1.8` bloques de pasillo hacia la isla.
  - `kitchen_deco` (cafetera/tostadora/frutero) apoyada con precisión sobre la encimera Sur en `(16.6, 2, 36.8)` (fuera de los muebles altos de pared Oeste).
  - Chimenea de `range_hood` ajustada para rematar a ras del cajón de techo `Y=5.0` sin traspasarlo.
- **P0 · Salón Cine 5.1:**
  - Barra de sonido de `mega_tv_51` subida a ras de la base del televisor para que apoye **encima** del mueble flotante (`Y=1.5`) en lugar de atravesarlo; pantalla en `(46.38, 2, 31.5)`.
  - Altavoces frontales desplazados a `X=45.15` (sin morder las columnas salientes `X=46`) y traseros desplazados a `X=34.45` (sin tocar el sofá en L).
  - Cortinas reducidas a `h=4.4` para no perforar el foseado de techo `Y=5.0`; cortina Este en `X=44.6` y maceteros en `X=45.0, Z=26.6 / 36.6` (`h=1.35`) por debajo de las baldas `Y=2` y sin tocar cortinas.
  - Balda flotante Sur bajada a `Y=2` y cuadro panorámico encima en `(39.5, 3, 37.42)` (`0` choque con balda).
- **P0 · Recibidor, Lavandería, Almacenaje y Garaje:**
  - Armario gabanero Recibidor acortado a `d=3.4` en `(20.1, 1, 48.6)` (libre de la pilastra en `Z=46`).
  - Lavadora y secadora alineadas en pared Sur de Lavandería `(7.5, 1, 29.9)` y `(9.2, 1, 29.9)` (`rot=N`), dejando despejado el paso directo Cocina ↔ Tendedero.
  - Estanterías de Almacenaje pegadas a muros `X=6.0` y `X=12.0` (`d=4.4, Z=34.5`) con `1.3+` bloques libres ante la puerta del Garaje.
  - Superdeportivos centrados en `X=8.4` y `X=14.1` dando `2.2` bloques libres ante la puerta hacia el Recibidor.
- **P-1 · Sótano (Sala Juegos / DJ y Gimnasio):**
  - Foseado negro sobre cabina DJ recortado a `X=6` (o cable de bola disco acortado a ras `Y=-2.0`) para que la bola disco cuelgue limpia sin atravesar bloques.
  - **TV Deportiva del Gimnasio** quitada de encima del espejo Este (`X=45`) y colgada en la **pared sólida Sur `(36.0, -4, 32.42)` (`rot=N`)**, dejando el gran espejo `X=45` 100% limpio; póster fitness movido a la pared Norte `(39.0, -4, 18.62)`.
- **Escalera en U (4 Plantas):**
  - Los 3 cuadros de la galería de la pared negra continua movidos de `X=34.8` (embutidos dentro de `X=35`) a **`X=34.44`** (a ras de la cara visible), con los focos LED en `Y=4, 11, 17` iluminándolos desde arriba como focos de galería.
- **P+1 · Estudios, Gaming, Invitados y Baño Compartido:**
  - **Audiovisual:** costillas acústicas Norte reespaciadas en `X=8, 10, 15` para que la vitrina `camera_shelf` (`12.5, 8, 41.0`) encaje en su nicho con `0` colisión.
  - **Música:** escritorio de producción movido a `(14.5, 8, 24.5)` (libre de los listones madera `X=17`), discos de oro centrados encima en `(14.5, 9, 23.58)`, sofá y amplificador+vinilos en la nueva ampliación Sur (`Z=35..38`) con listones movidos a `Z=37` en `X=6` y `X=13`.
  - **Gaming:** eliminadas las baldas voxel duplicadas que atravesaban el modelo 3D `kallax_led_shelf`, dejando solo los 2 pilares laterales (`Z=24, 32`) + tira LED superior (`Y=11`) enmarcando el mueble Kallax 3D en `(28.05, 8, 28.0)`.
  - **Invitados:** cama desplazada a `(38.4, 8, 26.2)` (`1.2+` blq libres antes de la puerta del baño en suite `Z=30..31`), pilastras en `Z=24` y `Z=29`, TV 8K a `(48.38, 9, 26.2)` con barra sobre balda, escritorio en `(47.8, 8, 32.0)`, y gran armario empotrado `w=5.4` en `(43.8, 8, 36.95)` en la nueva zona Sur.
  - **Baño Compartido P1:** inodoro y lavabo desplazados a `X=25.98` (a ras de pared `X=27`, sin hundirse en ella) y mampara de ducha ajustada a `X=24` (`TRAY_SHOWER X=22..23`).
- **P+2 · Mega Vestidor en U y Mega Terraza Cubierta:**
  - **Mega Vestidor en U:** módulo Norte acortado a `w=7.6` en `(13.2, 14, 39.05)` para detenerse limpiamente antes de la puerta (`X=18..19, Z=38`), manteniendo la puerta 100% despejada y el vestidor Sur completo (`w=10.5`).
  - **Mega Terraza Cubierta:** sofá chill-out en L ajustado a `(35.0, 14, 31.0)` (`w=4.4, d=7.2`) y mesa `fire_pit_table` centrada en el hueco abierto de la L en `(33.2, 14, 31.8)` (`0` solape, `4.4` bloques de paso libre desde el ventanal corredero).

---

### 4. Limpieza al 100% de IDs contra los Catálogos Reales de tus 43 Mods

#### [MODIFY] [generate_chalet_3d.py](minecraft-dream-chalet/generate_chalet_3d.py) (`SLOTS` y `build_furniture_manifest`)

Reemplazaremos los **30 IDs no verificados** por los IDs exactos extraídos de tus `.jar`:
- `mcwdoors:garage_door` → **`mcwdoors:garage_black_door`**
- `moa_decor_lights:foco_estudio` → **`gamingdeco:softbox`** *(¡GamingDeco trae focos Softbox reales!)*
- `gamingdeco:led_hex_panel` / `led_strip` → **`gamingdeco:oled_panel`** / **`moa_decor_lights:spot_n`**
- `bardecor:neon_sign` → **`bardecor:neon_bar_sign`**
- `chess3d:marble_chess_table` → **`chess3d:chess_table`**
- `pinball:pinball_machine` → **`pinball:deep_dark_pinball`** y **`pinball:ocean_pinball`**
- `moa_decor_art:teclado` → **`moa_decor_art:tecladomusical`**
- `moa_decor_electronics:laptop` → **`moa_decor_electronics:laptop_gris_codigo`**
- `moa_decor_bath:secadora` → **`moa_decor_bath:lavadoraabierta`** *(o `tabladeplanchar`)* y `ropa_colgada` → **`moa_decor_bath:tendederoconropamasculina`**
- `refurbished_furniture`: `dark_oak_mail_box`, `black_grill`, `dark_range_hood`, `red_kitchen_drawer`, `white_sofa`; mesas/sillas/camas a `mcwfurnitures:dark_oak_coffee_table`, `mcwfurnitures:birch_modern_chair`, `mcwfurnitures:oak_chair` y `minecraft:white_bed`.
- **Honestidad 100% donde no existe un mod específico** (máquinas de Gimnasio, bombas Depuradora, Portería Decathlon): sustituir los falsos `gym:*`, `tech:*` y `moa_decor_garden_:porteria` por los bloques Vanilla/Chipped reales con los que se construyen (`minecraft:anvil`, `minecraft:cauldron`, `minecraft:white_concrete`) y aclararlo en el nombre del objeto al hacer clic en la web, para que nunca busques en JEI un ID que no existe en tu carpeta `mods/`.

---

### 5. Actualización Permanente del Verificador Automático v4

#### [MODIFY] [verify_chalet_3d.py](minecraft-dream-chalet/verify_chalet_3d.py)

Añadiremos de forma permanente **5 nuevas comprobaciones estrictas** a `verify_chalet_3d.py`:
1. **Integridad de suelos interiores (0 agujeros):** comprueba todos los bloques interiores de `P-1 (Y=-6)`, `P0 (Y=0)`, `P1 (Y=7)` y `P2 (Y=13)`.
2. **Colisión 3D AABB Mueble ↔ Estructura:** exige `0` colisiones de cajas rotadas reales contra muros, pilastras, baldas, espejos o techos.
3. **Solape 3D AABB Mueble ↔ Mueble:** exige `0` solapes entre muebles (excepto pequeños accesorios apoyados sobre encimera).
4. **Despeje de Puertas (`±1.6` bloques):** exige `0` muebles invadiendo el paso libre de ninguna puerta interior ni exterior.
5. **Validación de IDs reales contra tus `.jar` + Ventana P2:** comprueba que el 100% de los `mcId` existen en `minecraft`, `chipped`, `mts` o los 25 catálogos reales de tus mods, que la pared Norte del Mega Dormitorio P2 tiene `0` cristales tras la tele y que la ducha del Mega Baño Spa tiene su ventanita alta en `Y=16`.

---

## Plan de Verificación

### Tests Automatizados
Ejecutar tras los cambios y garantizar salida `0 errores`:
```powershell
python minecraft-dream-chalet\generate_chalet_3d.py
python minecraft-dream-chalet\verify_chalet_3d.py
```
Además verificaremos con un diff de conteo que los bloques de la envolvente exterior (`EXT_WHITE`, `EXT_BLACK`, `EXT_WOOD`, `FENCE_MAIN`, `FENCE_ACCENT`) **no cambian en ninguna fachada** salvo el intercambio exacto de ventana Norte P2.

### Verificación Manual Recomendada en el Navegador
Abrir [chalet-3d.html](minecraft-dream-chalet/chalet-3d.html) y comprobar en vista 3D / 2D y `🚶 Pasear 1ª Persona`:
1. **Planta +1:** confirmar que los dos pasillos muertos han desaparecido, que hay suelo completo en todo el Estudio de Música ampliado y que Habitación Invitados ahora aloja el gran armario en la pared Sur sin tapar la puerta.
2. **Planta +2:** confirmar que la Mega TV del dormitorio está sobre pared blanca sólida sin ventana detrás, y que la ducha del Mega Baño Spa tiene su ventanita alta en `Y=16`.
3. **Interiores y clics de inspección:** pasear por Cocina (nevera limpia al extremo de la L), Música, Invitados, Gimnasio (espejo limpio, TV en pared Sur), Vestidor P2 y Terraza P2, y hacer clic en cualquier mueble para confirmar que todos los `mcId` corresponden a tus mods reales.
