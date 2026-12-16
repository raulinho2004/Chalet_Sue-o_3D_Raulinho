# Plan de Implementación — Web 3D/2D Bloque a Bloque: Chalet Moderno de Ensueño (Propuesta 1)

## Descripción del Objetivo

Construir la **aplicación web interactiva definitiva bloque a bloque** (inspirada en la experiencia de la web del puente: **Vista 3D**, **Vista 3D + Plano 2D sincronizado**, **Plano 2D**, **corte por capas `Y`**, **modo bloques / sin bordes**, **inspector de coordenadas `(X, Y, Z)`** y **lista de materiales dinámica**) para tu **Chalet Moderno de Ensueño — Propuesta 1 (Villa Sitges Voladizo)** en `Minecraft 1.20.1 + Forge` con tus **43 mods**.

La aplicación funcionará en **dos modos conmutables en 1 clic**:
1. **🏗️ Modo Estructura (Sin Amueblar)** — tu guía principal de obra bloque a bloque (cimientos, doble capa exterior/interior, tabiques, relieves arquitectónicos, forjados en voladizo, escalera + pecera vertical, piscina negra, porches, valla y placas solares).
2. **🛋️ Modo Amueblado (43 Mods)** — propuesta completa y fiel de mobiliario, iluminación, setups, juegos y vehículos usando **IDs reales verificados** de los `.jar` de tus mods (`GamingDeco`, `WATERFrAMES`, `MOA Decor`, `Refurbished Furniture`, `Bar Decor`, `FunkyMonkey95`, `Macaw's`, `Connected Glass`, `Chipped`, `Beautify!`, `Immersive Vehicles`).

Además, incorporará **11 selectores en vivo de materiales estructurales** (con múltiples opciones Vanilla + `Chipped` + `Connected Glass`) que actualizan al instante tanto el 3D como el 2D y la lista de materiales con sus stacks exactos.

---

## Arquitectura de Niveles (`Y = -6` hasta `Y = +18`) y Doble Capa

```mermaid
flowchart TB
    R["Y = 17..18 · Azotea Plana + Peto Perimetral + Placas Solares"]
    P2["Y = 12..16 · Planta +2: Mega Suite, Mega Baño Spa, Vestidor U + Mega Terraza continua (50% cubierta madera / 50% solárium)"]
    F2["Y = 11 · Forjado Blanco en Voladizo (suelo P2 / techo P1)"]
    P1["Y = 7..10 · Planta +1: Audiovisual (Croma Lima + Techo Oscuro), Música (Cabina), Gaming (3 Monitores + LEDs), Baños, Invitados + Balcón Norte"]
    F1["Y = 6 · Forjado Blanco en Voladizo (techo madera Porche BBQ / suelo P1)"]
    P0["Y = 1..5 · Planta 0: Salón-Comedor-Cocina (Pared Este sólida con relieve TV), Lavandería + Tendedero, Garaje 2 coches + Trastero, Porche BBQ"]
    G0["Y = 0 · Cota del Césped: Suelo a ras de toda P0, Jardín artificial, Caminos, Piscina Negra LED (borde), Calle Sur"]
    B0["Y = -6..-1 · Planta -1 (Sótano): Sala Juegos/Fiesta/DJ, Gimnasio, Aseo, Depuradora bajo Piscina + Vaso profundo Piscina Negra"]
    R --> P2 --> F2 --> P1 --> F1 --> P0 --> G0 --> B0
```

### Reglas Estructurales Clave Integradas
- **Parcela exacta:** `56 × 66` bloques (`X = 0..55` Oeste→Este, `Z = 0..65` Norte jardín→Sur calle).
- **Muros exteriores de doble capa (2 bloques de grosor):** hoja exterior de fachada (blanco + baldosas oscuras + franjas puntuales de madera oscura) totalmente independiente de la hoja interior (paredes blancas, azulejos/mármol en baños, pared oscura en Sala Audiovisual/Gaming/Garaje/Gimnasio). Las ventanas quedan retranqueadas con profundidad real.
- **Planta Baja 100% a ras (`Y = 0`):** sin escalón de subida; la piscina se excava con **desnivel progresivo** (entrada poco profunda con escalones de obra sumergidos → zona profunda) y tiras LED azules perimetrales.
- **Escalera protagonista 4/4 plantas (`[29, 39, 7, 13]`):** peldaños en **Cuarzo Liso blanco**, barandilla en **cristal tintado oscuro**, pared continua de los 4 pisos en **Baldosas de Pizarra Profunda** con focos/cuadros, y **pecera vertical de 3 plantas en el ojo interior del hueco** (sin romper la doble capa exterior ni robar espacio a habitaciones).
- **Relieve arquitectónico anti-cubos planos:**
  - **Pared Este del Salón (`X = 47`, 100% sólida sin ventanas):** pared oscura con **dos columnas salientes** enmarcando el hueco de la Mega Pantalla `WATERFrAMES`, mueble bajo de obra y estanterías laterales.
  - Hornacinas, pilares integrados, foseados sutiles en techos blancos (excepto techo oscuro en Audiovisual) y murete cabecero bajo exento en la decoración de la Mega Suite P2.
- **Planta +1 (Agrupación final aprobada):** Audiovisual (`208 blq²`, croma verde lima pared entera), Música (`168 blq²`, puerta independiente + cabina acristalada para micro/batería) y Gaming (`132 blq²`, escritorio recto 3 monitores + pared enfrente con estanterías LED) agrupadas; Baño En Suite Invitados como barrera acústica; Invitados en solitario al Este sin balcón Este (solo Gran Balcón Norte).
- **Planta +2:** Mega Dormitorio con pared Norte sólida + **1 ventana normal**, mega ventanal corredero **solo al Este** hacia una **única Mega Terraza continua sin cristal separador en medio** (mitad cubierta con techo de madera oscura + voladizo blanco, mitad abierta solárium). Mega Baño con ducha walk-in abierta (plato de mármol blanco + mampara cristal) y bañera exenta separada.

---

## Revisión del Usuario Requerida

> [!IMPORTANT]
> **Confirma si apruebas este plan de arquitectura y archivos** (puedes pulsar **Proceder** o responder *"¡aprobado!"*). En cuanto lo apruebes, generaré el constructor modular en Python, ejecutaré todas las validaciones geométricas automáticas y montaré la Web 3D/2D completa lista para abrir en tu navegador.
>
> El generador está diseñado de forma **modular por estancia**, de modo que cuando la revises podamos aplicar fácilmente las 2–3 rondas de retoques de puertas, tabiques o distribución que necesites.

---

## Cambios Propuestos

Todos los archivos del proyecto se crearán dentro de `minecraft-dream-chalet\`:

### 1. Motor Generador Voxel Modular (Python)

#### [NEW] `generate_chalet_3d.py`
Script Python modular y reproducible que construye el chalet bloque a bloque con coordenadas exactas `(x, y, z)` y genera el archivo de datos compacto `chalet-data.js`:
- **Módulos separados por zona:** `build_plot_and_fence()`, `build_pool_jacuzzi_porch()`, `build_basement()`, `build_ground_floor()`, `build_floor_1()`, `build_floor_2()`, `build_roof_and_solar()`, `build_stairwell_and_aquarium()`, `build_interior_reliefs()`, `build_furniture_43_mods()`.
- **Sistema de Material Slots dinámicos (11 grupos personalizables):** cada bloque guarda un `slotId` semántico (ej. `DARK_ACCENT`, `PARQUET`, `WHITE_MARBLE`, `BLACK_MARBLE`, `EXT_WOOD`, `GLASS_PANE`, `TV_WALL`, `AV_WALL_CEIL`, `GAMING_WALL`, `GAMING_SHELF`, `GYM_FLOOR`, `FENCE_MAIN`) en lugar de un bloque rígido, permitiendo cambiar cualquier material en tiempo real desde la web.
- **Formato compacto de exportación:** arrays numéricos planos `[x, y, z, slotId, shapeId, dirId, isDecor, roomId]` para mantener `chalet-data.js` ligero y con carga instantánea.
- **Catálogo de mobiliario con IDs reales verificados de tus 43 mods:**
  - *Salón/Cocina:* `waterframes:big_tv`, `gamingdeco:speaker`, `refurbished_furniture:dark_oak_kitchen_cabinetry`, `refurbished_furniture:dark_oak_kitchen_sink`, `refurbished_furniture:range_hood`, `refurbished_furniture:grill`, `mcwwindows` cortinas, `mcwlights:white_ceiling_light`.
  - *Sótano Juegos/DJ/Bar:* `pooltable` (3×5), `pingpong`, `foosball`, `darts`, `pinball`, `bardecor:dark_oak_bar_counter`, `bardecor:black_leather_bar_stool`, `bardecor:mini_fridge`, `moa_decor_art:tocadiscos`.
  - *Planta +1:* `moa_decor_art:baterianegra`, `moa_decor_art:guitarraelectricablanca`, `gamingdeco:gaming_monitor_curved_nsi`, `gamingdeco:gaming_pc_1`, `gamingdeco:modern_tv`, `moa_decor_lights` focos de estudio.
  - *Planta +2 / Baños / Exterior:* `moa_decor_bath` bañera, ducha de pared, lavabos, lavadora y tendedero; `moa_decor_garden_:camastrorobleosc`, `mcwdoors:garage_remote`, `connectedglass:clear_glass_light_gray_pane`, `minecraft:daylight_detector` (placas solares en azotea).

---

### 2. Datos Voxel Compilados

#### [NEW] `chalet-data.js`
Archivo JavaScript generado automáticamente por `generate_chalet_3d.py` con:
- Metadatos de las 4 plantas, dimensiones, habitaciones y descripciones de cada capa `Y = -6..+18`.
- Definición completa de los **11 selectores de materiales** (con 2 a 5 opciones reales cada uno, nombre en español, ID exacto de Minecraft/mod y textura procedural).
- Lista comprimida de bloques estructurales y bloques de decoración (43 mods).

---

### 3. Aplicación Web Interactiva 3D + 2D (al estilo de la Web del Puente)

#### [NEW] `chalet-3d.html`
Aplicación web de alto rendimiento (60 FPS mediante **`THREE.InstancedMesh`** y texturas procedurales Minecraft `64×64`):
- **Barra superior:**
  - Vistas: `🧊 Vista 3D` | `⚡ 3D + Plano 2D` | `🗺️ Plano 2D`.
  - Modo de obra destacado: **`🏗️ Solo Estructura (Sin Amueblar)`** ↔ **`🛋️ Amueblado (43 Mods)`**.
  - Iluminación: **`☀️ Día`** ↔ **`🌙 Noche (LEDs)`** (resaltando LEDs azules de piscina, tiras LED de Gaming/Salón y focos cálidos/fríos).
- **Panel izquierdo (Control de Construcción):**
  - **Atajos por Planta:** `Todo`, `Planta -1 (Sótano)`, `Planta 0 (Baja)`, `Planta +1`, `Planta +2 (Suite)`, `Azotea`.
  - **Deslizador capa por capa `Y = -6 .. +18`** con botones `⬇ Bajar Y` / `⬆ Subir Y` / `👁 Todo` y atajos de teclado `↑ / ↓`.
  - **3 modos de corte idénticos al puente:** `🔨 Modo Construcción` (capa activa resaltada + inferiores translúcidas), `🧱 Progresivo Sólido` y `🎯 Solo Capa Actual`.
  - **Toggles clave:**
    - `🧊 Bordes de bloque (Modo Bloques / Sin Bloques)`
    - `📏 Reglas de coordenadas X / Z`
    - `🌿 Parcela exterior y calle`
  - **Cámaras rápidas:** Jardín/Piscina (Norte), Calle/Garaje (Sur), Mega Terraza (Este), Interior Salón, Vista Aérea, Planta Superior.
- **Panel derecho (Personalizador, Inspector y Materiales):**
  - **Pestaña 1 — Inspector + Lista de Materiales:** clic en cualquier bloque del 3D o 2D muestra nombre, ID exacto del mod, estancia, coordenadas `(X, Y, Z)` y orientación; debajo, **lista exacta de bloques + stacks** (filtrable al hacer clic para resaltar ese material en 3D y 2D) que se recalcula en vivo al cambiar estructura/amueblado o materiales.
  - **Pestaña 2 — 🎨 Selector de Materiales (11 zonas en vivo):**
    1. *Pilares y detalles negros (5 opciones)*
    2. *Parquet unificado de toda la casa (4 opciones)*
    3. *Mármol blanco veteado (3 opciones)*
    4. *Mármol negro veteado (3 opciones)*
    5. *Madera oscura exterior porches/franjas (3 opciones)*
    6. *Cristales y barandillas finas (3 opciones)*
    7. *Pared protagonista Mega Tele Salón (4 opciones)*
    8. *Paredes y techo Sala Audiovisual (4 opciones)*
    9. *Tema Sala Gaming (2 opciones: Paredes Blancas/Estanterías Negras ↔ Paredes Negras/Estanterías Blancas)*
    10. *Suelo Gimnasio (3 opciones: Moqueta/Caucho oscuro, Parquet, Terracota gris)*
    11. *Muro perimetral exterior (3 combinaciones blanco/negro)*

---

### 4. Script de Verificación Geométrica Automatizada

#### [NEW] `verify_chalet_3d.py`
Script de tests automáticos que valida el modelo voxel generado antes de entregártelo:
1. **0 bloques duplicados** en la misma coordenada `(x, y, z)` dentro de cada modo (Estructura y Amueblado).
2. **Integridad de doble capa exterior:** comprueba que ningún color interior especial (croma verde lima, paredes oscuras de Audiovisual/Gaming, mármol de baño) se filtre hacia las caras exteriores de la fachada.
3. **Verificación de reglas críticas del usuario:**
   - Pared Este del Salón (`X = 47`) 100% sólida (0 bloques de cristal).
   - Mega Dormitorio P2 con mega ventanal solo al Este y pared Norte sólida con 1 ventana normal.
   - Mega Terraza P2 continua sin barandilla de cristal dividiendo la mitad cubierta y la mitad abierta (`X = 39`).
   - Escalera alineada en las 4 plantas + pecera vertical contenida 100% dentro del ojo de escalera.
   - Cuarto de Depuradora (`Planta -1`) 100% bajo la proyección de la Piscina Negra (`Planta 0`).
   - Todas las puertas tienen paso libre (`≥ 2` bloques de altura libres) y cero muebles bloqueando accesos.
   - Existencia de ambos modos (`Estructura` y `Amueblado`) con recuento de bloques verificado y cero errores de sintaxis JS/HTML.

---

## Plan de Verificación

### Tests Automatizados
1. Ejecutar el generador y comprobar código de salida `0`:
   ```powershell
   python "minecraft-dream-chalet\generate_chalet_3d.py"
   ```
2. Ejecutar la suite completa de validación arquitectónica y de colisiones:
   ```powershell
   python "minecraft-dream-chalet\verify_chalet_3d.py"
   ```
3. Verificar que `chalet-data.js` y el bloque `<script>` de `chalet-3d.html` parsean sin errores de sintaxis JavaScript mediante `node --check` (o validación sintáctica equivalente).

### Verificación Manual (por ti en el navegador)
1. Abrir `chalet-3d.html` y comprobar:
   - Alternancia fluida entre **Vista 3D**, **3D + 2D** y **Plano 2D**, así como **Con bordes / Sin bordes de bloque**.
   - Alternancia **Solo Estructura** ↔ **Amueblado (43 mods)** y revisión de cada planta con el deslizador `Y = -6..+18`.
   - Probar varios selectores de materiales (baldosas negras, parquet, mármol veteado, pared TV, Sala Audiovisual, Sala Gaming) y verificar que la lista de materiales se actualiza en vivo.
   - Comprobar en **Vista Noche** las luces LED azules de la piscina y los ambientes cálidos/fríos.
2. Anotar cualquier ajuste de tabiques, puertas o mobiliario para la siguiente ronda de retoques.
