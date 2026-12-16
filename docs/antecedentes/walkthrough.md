# Walkthrough v2 — Rediseño Integral y Auditoría Exhaustiva: Villa Sitges Voladizo (Propuesta 1)

## Qué se ha corregido y reconstruido desde cero en esta v2

Todos los archivos han sido reconstruidos y auditados dentro de `minecraft-dream-chalet\`:

### 1. Orientación 100% Fiel a Propuesta 1 ([generate_chalet_3d.py](minecraft-dream-chalet/generate_chalet_3d.py))
- **Mirando desde la calle Sur (`Z = 65`) hacia el Norte (`Z = 0`):**
  - **Izquierda (Oeste `X = 5..18`):** **Garaje 2 Superdeportivos (`14×13`)** con calzada recta, portón ancho negro, **puerta interior directa al Almacenaje/Trastero (`X = 5..12, Z = 32..38`)** y **puerta interior directa al Recibidor**.
  - **Centro (`X = 19..27`):** **Recibidor Principal** + puerta peatonal moderna + camino con balizas LED y buzón.
  - **Centro-Derecha (`X = 28..35`):** **Escalera en U Helicoidal 4/4 Plantas + Pecera Vertical de 4 pisos (`3×4`)**.
  - **Derecha (Este `X = 36..43`):** **Aseo de Cortesía CON DUCHA walk-in (`8×10`)** + delante en el jardín (`X = 30..53, Z = 52..64`), tu **zona deportiva de césped artificial con portería pequeña del Decathlon y balón**.
- **Fuerte contraste negro exterior (como pediste):**
  - **Muro perimetral 100% negro** (`651` bloques en Baldosas de Pizarra Profunda) con **detalles blancos puntuales** (remate superior en cuarzo blanco + pilastras y dinteles en los accesos de la calle) + seto artificial verde recortado encima.
  - **Fachada con alto contraste arquitectónico (`943` bloques negros):** pilares gruesos de `2` bloques en baldosas de pizarra profunda, volumen intermedio de Planta +1 y volúmenes de garaje/baños en pizarra profunda contrastados con grandes voladizos en hormigón blanco, techos de madera oscura en porches/terraza y franjas verticales puntuales de madera oscura.
- **Doble/triple capa y doble forjado en todo el edificio:** triple capa protegiendo la pared entera de Croma Verde Lima (`X = 4, 5, 6`), doble capa en fachadas y tabiques entre salas contrastadas, y doble forjado entre todos los pisos (`Y = -1/0`, `6/7`, `12/13`, `18/19`).

### 2. Escalera en U Helicoidal 100% Real y Transitable
- Reemplazada la escalera solapada de la v1 por una **escalera en U helicoidal real** idéntica a la de un chalet real de 4 alturas:
  - **Tramo Oeste (`X = 28..29`)** sube hacia el Sur → **Rellano intermedio Sur (`Z = 47..50`)** frente al ventanal vertical de 3 pisos → **Tramo Este (`X = 33..34`)** sube hacia el Norte → **Rellano Norte (`Z = 39..42`)**.
  - **Peldaños en L reales** orientados con precisión (`N/S`) y **5 a 6 bloques de altura libre vertical** sobre cada escalón y rellano.
  - **Pecera Vertical de 4 alturas (`X = 30..32, Z = 43..46`)** subiendo por el ojo central con cristal conectado, arena blanca, iluminación LED azul y **6 peces tropicales 3D nadando**.
  - Incluye el botón rápido **`🪜 Corte Escalera en U`** arriba del 3D que activa el corte arquitectónico exacto (`X ≤ 34`) para inspeccionarla entera por dentro de un vistazo.

### 3. Librería de 128 Modelos 3D Multiparte Reconocibles ([furniture-models.js](minecraft-dream-chalet/furniture-models.js))
Adiós a los bloques sueltos verdes/azules: cada mueble de tus **43 mods** cuenta ahora con un **modelo 3D compuesto reconocible al instante** a escala real de Minecraft, con orientación verificada (`+Z` = frente) e inspeccionable con un clic:
- **Sótano Juegos / Fiesta / DJ:** **Mesa de Billar `3×5`** (marco roble, 4 patas, tapete verde, 6 troneras negras, triángulo de 10 bolas de colores, bola blanca y 2 tacos), **Ping-Pong `3×5`** (tablero azul torneo con líneas blancas, red central y 2 palas), **Futbolín `2×3`** (6 barras metálicas con jugadores rojos/azules), **2 máquinas Pinball arcade**, **Diana**, **Cabina DJ** (2 platos, mezclador, portátil, torres de sonido y **bola de discoteca colgante**), **Minibar en L** (reposapiés latón, 3 taburetes cuero negro, botellas y mini-nevera iluminada).
- **Gimnasio y Depuradora:** Cinta de correr, bici estática, banco press banca con barra y discos rojos/negros, rack de 6 pares de mancuernas, torre de poleas, saco de boxeo colgante, colchonetas, gran espejo y bombas/filtros de depuradora directamente bajo la piscina.
- **Planta Baja:** **2 Superdeportivos** (rojo y blanco perla con ruedas, llantas, cabina de cristal, faros LED y alerón), **Cocina en L + Isla con inducción + Campana extractora colgante + Nevera americana inox**, **Mesa comedor 8p con sillas**, **Sofá en L con cojines + Alfombra + Mesa centro**, **Mega TV 80"+ `WATERFrAMES` + 5 altavoces 5.1**, **Barbacoa de obra con brasas**, **Tumbonas + Sombrilla**, **Lavadora/Secadora + Tendederos con ropa colgada** y **Portería del Decathlon con balón**.
- **Planta +1 y Planta +2:** **Cámara de cine en trípode + Silla de director + Focos softbox + Escritorio edición doble Mac** (Audiovisual), **Batería completa con platillos dorados + Micrófono en cabina + Guitarras eléctricas en pared + Sintetizador 61 teclas** (Música), **Setup Gaming con 3 monitores curvos en ángulo + webcam + Torre PC cristal RGB + Silla Racing + Estanterías Kallax con LEDs RGB** (Gaming), **Cama King con murete cabecero bajo exento + Mesitas con lámparas cálidas**, **Bañera exenta + Ducha walk-in lluvia + Doble lavabo con espejo retroiluminado**, y **Vestidor en U con ropa colgada de colores + Vitrina central de relojes**.

### 4. Estudio Web 3D + 2D + Perfiles + 43 Selectores por Sala ([chalet-3d.html](minecraft-dream-chalet/chalet-3d.html))
- **Vistas y cortes:** `🧊 3D`, `⚡ 3D + 2D`, `🗺️ 2D`, **Corte Horizontal `Y = -7..+20`** + **Cortes Verticales de Perfil (`✂️ Perfil X` y `✂️ Perfil Z`)** para partir la casa en sección arquitectónica.
- **Modos:** **`🏗️ Solo Estructura`** ↔ **`🛋️ Amueblado (43 Mods)`**, **`🧊 Modo Bloques`** ↔ **`✨ Liso`**, **`🏷️ Etiquetas de Salas (3D y 2D)`**, y **`☀️ Día` / `🌅 Tarde` / `🌙 Noche`**.
- **Personalización granular en acordeón (`🎨 Por Sala (43)`):** **43 selectores independientes** divididos en 6 secciones plegables por planta (suelo y paredes de **cada habitación por separado**, 6 opciones de bloques oscuros, 6 de parquet, 5 de mármoles veteados, 4 de maderas, 4 de cristales) + **Atajo Maestro de Parquet Global** + lista de materiales y stacks recalculada en vivo.

---

## Resultados de la Auditoría Automatizada (`verify_chalet_3d.py`)

Se ejecutaron todas las pasadas de verificación (incluyendo corrección de cota en el pasillo técnico de la Depuradora detectada por el BFS y auditoría de matriz de rotación `ROT_Y` de todos los muebles 3D):

```text
=================================================================
VERIFICACION ARQUITECTONICA EXHAUSTIVA v2: 100% SUPERADA!
=================================================================
  [OK] Bloques Estructura:          20,973 (0 duplicados)
  [OK] Modelos 3D Mobiliario Mods:  128 piezas compuestas
  [OK] Selectores por sala/zona:    43 selectores independientes
  [OK] Orientacion Propuesta 1:     Garaje IZQ (Oeste) | Recibidor CENTRO | Aseo+Ducha & Porteria DER (Este)
  [OK] Contraste exterior negro:    651 blq muro negro + 943 blq pilares/fachada negra
  [OK] Escalera en U Helicoidal:    216 peldanos/rellanos con >=4 blq de altura libre vertical
  [OK] RECORRIDO A PIE BFS 3D:      30/30 estancias y terrazas 100% alcanzables a pie desde la calle! (5,579 celdas transitables)
  [OK] Doble/triple capa & forjado: 0 filtraciones exteriores ni entre pisos
  [OK] Pecera vertical 4 pisos:     38 blq agua interior + 102 placas solares
```
- **0 errores de soporte ni colisión de muebles 3D** contra muros estructurales.
- **100% de los `kind` de mobiliario** verificados en `furniture-models.js`, **100% de IDs del DOM** presentes en `chalet-3d.html`, y sintaxis/llaves JS validadas en todos los archivos.

---

## Cómo explorarla ahora

1. Abre [**chalet-3d.html**](minecraft-dream-chalet/chalet-3d.html) (pulsa `F5` si ya la tenías abierta).
2. De entrada verás la fachada desde la calle Sur: **muro perimetral 100% negro con detalles blancos**, **Garaje a la izquierda**, **Recibidor en el centro** y **zona de portería a la derecha**.
3. Pulsa los botones rápidos de cámara arriba del 3D:
   - **`🪜 Corte Escalera en U`** para ver el perfil completo de las 4 plantas con la nueva escalera helicoidal y la pecera vertical con peces nadando.
   - **`🎱 Sótano Juegos/Gym`** para inspeccionar el billar 3×5, ping-pong, futbolín, DJ con bola disco, barra de bar, gimnasio y depuradora.
4. Abre a la derecha **`🎨 Por Sala (43)`** para personalizar cualquier suelo o pared habitación por habitación, y usa el botón superior **`🏗️ Solo Estructura`** ↔ **`🛋️ Amueblado (43 Mods)`** cuando quieras construirla bloque a bloque.


---

## Remates Finales Aplicados (v3)

1. **Equilibrio exacto Blanco / Negro / Madera en fachada (punto medio perfecto):**
   - Ratio real verificado en `Y = 1..18`: **Blanco `44,4%`** · **Negro Baldosas Pizarra `24,9%`** · **Madera Oscura `30,7%`** (incluyendo techos de porches/terraza + franjas verticales cálidas). El muro perimetral se mantiene **100% negro (`696` bloques)** con remates y pilastras blancas + seto artificial.
2. **Relieve arquitectónico 3D real en las 4 fachadas (adiós al cubo plano):**
   - **Voladizos horizontales blancos salientes (`+1` bloque)** en los forjados `Y=6..7`, `Y=12..13` y `Y=18..19` generando sombras reales bajo cada planta.
   - **Marcos blancos flotantes en C/U** abrazando muros retranqueados de madera oscura y pizarra negra en Fachada Sur Calle, Fachada Norte Piscina, Torre de Escalera de 3 pisos y ventana del Mega Dormitorio P2.
   - **Visera volada de bienvenida** sobre la puerta principal del Recibidor (con techo interior de madera oscura y focos cálidos), **pérgola moderna de lamas blancas** en el borde de la cubierta de la Mega Terraza P2, pilares salientes negros/listones verticales en las 4 caras y pilastras rítmicas en el muro perimetral.
3. **Relieve interior en TODAS las estancias principales (no solo en la pared TV):**
   - **P0:** Foseado de techo perimetral + cajón sobre isla de cocina + pilastras y baldas iluminadas en pared Sur del salón + repisa iluminada en Recibidor + vigas de madera oscura en Porche BBQ.
   - **P-1:** Pilastras rítmicas y foseado oscuro club sobre DJ/Bar en Sala de Juegos + columnas enmarcando el espejo, vigas negras en techo y baldas en Gimnasio.
   - **P+1:** Costillas verticales acústicas y balda en Audiovisual + listones verticales de madera oscura en Música + balda superior LED RGB en Gaming + pilastras y repisa cabecero/TV en Invitados + 3 pórticos de madera en el techo del Distribuidor.
   - **P+2:** Foseado de techo + 2 columnas oscuras con baldas flanqueando la Mega TV en Dormitorio Principal + repisas de mármol en ducha y bañera del Baño Spa + marco de espejo y cajón LED sobre la isla de relojes del Vestidor en U.
4. **Modo Primera Persona (`🚶 Pasear (1ª Persona)` — idea de tu amigo!):**
   - Botón directo en la barra superior para meterte **dentro de la casa a altura real de jugador (`1.65` blq)**.
   - **`W A S D`** para caminar con colisión de muros, barreras de seguridad en barandillas de cristal y **subida/bajada automática de escalones** por la escalera en U helicoidal; **clic o arrastrar** para mirar 360°; **6 botones de teletransporte rápido** (`Entrada`, `Salón TV`, `Sótano DJ`, `Planta +1`, `Mega Suite`, `Terraza P2`) + toggle **`🚶 Caminar` ↔ `🕊️ Volar (Creativo)`**.
5. **Doble auditoría v3 100% superada:** `22.339` bloques estructurales con **0 bloques flotantes aislados**, **0 puertas bloqueadas**, **0 colisiones de muebles**, **0 filtraciones de doble/triple capa**, y **30/30 estancias alcanzables a pie por BFS 3D** (`5.520` celdas transitables).


---

## Repaso Final de Calidad + Primera Persona Arreglada + 198 Modelos Decorativos (v3.1)

1. **Modo Primera Persona completamente arreglado y verificado físicamente:**
   - **Causa raíz corregida:** antes la altura lógica de los pies se quedaba rezagada por el suavizado (`lerp`), haciendo que al subir al 2º escalón el jugador chocara contra una pared invisible, y los botones retenían foco haciendo que `Espacio` los pulsara por error.
   - **Solución:** separación de `groundY` (instantáneo en cada escalón) y `eyeY` (suavizado visual), sub-pasos de movimiento con radio de cuerpo `r = 0.22` (`camera.near = 0.10` para cero recorte en paredes), control por `e.code` (`W A S D`, `Shift` sprint, `F` alternar Volar/Caminar, `Espacio/E` subir y `Shift/Q` bajar en vuelo), `blur()` automático en botones, **8 teletransportes instantáneos** (`Entrada`, `Garaje`, `Salón TV`, `Sótano DJ`, `Planta +1`, `Croma`, `Mega Suite`, `Terraza P2`) y **etiqueta en vivo de la estancia y coordenadas `(X, Y, Z)`** mientras caminas.
   - **Prueba física continua superada:** simulación paso a paso (`paso = 0.14`, `r = 0.22`) recorriendo **Calle → Recibidor → Subir P0→P1→P2 → Bajar P2→P1→P0→Sótano P-1 (`Y=-6.0`)** 100% fluida sin una sola traba.
2. **Gran pase de consistencia decorativa (de `128` a `198` piezas 3D multiparte con tus 43 mods + vanilla):**
   - Añadidos **18 nuevos modelos 3D** en [furniture-models.js](minecraft-dream-chalet/furniture-models.js): cortinas suelo-techo (`Macaw's Windows`), lámparas colgantes 3 focos (comedor, porche y **lámpara clásica verde sobre el Billar**), **letrero de neón VIP** (`Bar Decor`), **Mesa de Ajedrez 3D mármol y oro** (`3D Chess`), **paneles hexagonales RGB Nanoleaf** sobre los 3 monitores Gaming (`GamingDeco`), **mesa chimenea Fire-Pit** en la Mega Terraza P2, **maceteros negros con plantas artificiales** (`Beautify!`) por jardín/porche/balcones/salas, **cafetera espresso + tostadora + frutero** (`MOA Cookery`), **banco herramientas rojo + cargador EV Wallbox** en Garaje, **galería de cuadros HD** (`Immersive Paintings`) en toda la casa y en la pared negra de 4 pisos de la escalera, **lámparas de pie arco**, **consolas con espejo circular LED**, **dispensador de agua + TV deportiva** en Gym, **vitrina de cámaras/lentes/claqueta** en Audiovisual, **amplificador + vinilos** en Música, **set bistró + sillones** en Balcón Norte, **sillón lectura + toalleros/albornoces** en Suite/Baños y **ducha exterior junto a la piscina**.
3. **Verificación final 100% limpia (`verify_chalet_3d.py`):** `22.339` bloques estructurales (`0` duplicados, `0` bloques flotantes), `198` modelos 3D (`0` colisiones con muros ni mobiliario flotante), `43` selectores por sala, **30/30 estancias transitables en BFS 3D** y **recorrido continuo en 1ª Persona P0↔P2↔P-1 superado**.


---

## Auditoría Definitiva v4 — Interior sin Colisiones, P+1 sin Pasillos Muertos, Ventana P+2 y 100% IDs Reales de tus 43 Mods

### Cambios Ejecutados (respetando al 100% la fachada exterior y el motor visual de bloques)
1. **Planta +1 — Eliminados los 2 pasillos muertos y el hueco de 44 bloques sin suelo (`0` cambios en fachada exterior):**
   - **Extremo Oeste (`X=5..15, Z=35..38`):** rellenado el suelo `FL_MUSIC` (`Y=7`, **0 huecos faltantes**), absorbido en el **Estudio de Música** como zona de sofá + amplificador + vinilos, con triple barrera acústica hacia Audiovisual (`Z=38/39/40`) y puerta limpia en `X=15, Z=36..37` justo al lado de la puerta de Audiovisual (`X=16..17, Z=39..40`).
   - **Extremo Este (`X=36..49, Z=35..38`):** cortado el distribuidor en `X=35` alineado con la escalera, puerta de **Habitación Invitados** movida a `X=35, Z=36..37`, eliminado el espejito del pasillo muerto y convertida la habitación en un rectángulo amplio (`13×15` interior) con un **gran armario empotrado de 5,4 bloques** en la pared Sur (`43.8, 8, 36.95`) a >5 bloques de la puerta.
   - **Distribuidor P+1 compacto (`X=16..34, Z=35..38`):** consola con espejo LED recolocada frente a la llegada de la escalera (`32.5, 8, 34.82`) sin invadir el paso.
2. **Planta +2 — Intercambio exacto de ventana en fachada Norte:**
   - **Eliminada** la ventana Norte del Mega Dormitorio (`X=19..24, Y=15..16`) y su marco exterior (`Z=22`) → pared blanca 100% sólida detrás de la **Mega TV 8K AMOLED** (`21.5, 15, 24.62`).
   - **Añadida** ventanita horizontal alta de privacidad (**`3×1` en `X=9..11, Y=16, Z=23..24`**) en lo alto de la ducha walk-in del **Mega Baño Spa** (por encima de la altura de la cabeza, luz natural con privacidad total).
3. **Puertas interiores a ras (`height=2`):**
   - Cerrado el hueco superior de 1 bloque en todas las puertas interiores de las 4 plantas (incluidos los pasos en la pared negra de la escalera), manteniendo 100% el paso libre de jugador en BFS y 1ª persona.
4. **Cero colisiones 3D AABB en las 198 piezas de mobiliario ([generate_chalet_3d.py](minecraft-dream-chalet/generate_chalet_3d.py) y [furniture-models.js](minecraft-dream-chalet/furniture-models.js)):**
   - **Cocina:** Nevera americana sacada de los muebles y colocada limpia al extremo Este de la L (`19.9, 1, 36.8`, `rot=N`), cafetera/tostadora apoyadas a ras sobre la encimera Sur (`16.6, 2, 36.8`) y chimenea de campana rematada a ras del cajón de techo `Y=5.0`.
   - **Salón Cine:** barra de sonido de `mega_tv_51` elevada para apoyar sobre el mueble flotante en vez de atravesarlo; torres 5.1 frontales (`X=45.15`) y traseras (`X=34.45`) sin rozar columnas ni sofá; cortinas ajustadas a `h=4.4` bajo foseado; balda Sur en `Y=2` con cuadro panorámico encima en `Y=3`; maceteros despejados.
   - **Recibidor, Lavandería, Almacenaje y Garaje:** armario recibidor despejado de pilastra `Z=46`, lavadora/secadora en pared Sur dejando libre el paso Cocina ↔ Tendedero, estanterías Trastero despejando la puerta del Garaje y superdeportivos con `2,2` bloques libres ante la puerta del Recibidor.
   - **Sótano y Escalera:** bola disco DJ despejada de foseado; **TV Deportiva del Gimnasio** movida del espejo Este a la **pared sólida Sur (`36.0, -4, 32.38`)**; 3 cuadros de la galería de la escalera puestos a ras (`X=34.44`) a altura de los ojos en cada rellano Sur (`Y=5, 11, 15`) con focos LED encima (`Y=-1, 7, 13, 17`).
   - **Planta +1 y +2:** vitrina de cámaras Audiovisual centrada entre costillas `X=10..15`; escritorio Música, amplificador y sofá completamente despejados; eliminadas las baldas voxel duplicadas que atravesaban el Kallax 3D en Gaming; cama y armario Invitados sin rozar puertas; sanitarios Baño Compartido P1 a ras de pared `X=27`; módulo Norte del **Mega Vestidor P2** recortado (`w=7.6`) para despejar 100% la puerta (`X=18..19`); y mesa **Fire-Pit** de la Mega Terraza P2 centrada sin tocar el sofá chill-out (`0` solape).
5. **100% de IDs de mods verificados contra los 3.449 bloques reales de tus 43 `.jar`:**
   - Corregidos los **30 IDs** inválidos/mal escritos (`mcwdoors:garage_black_door`, `gamingdeco:softbox`, `gamingdeco:oled_panel`, `bardecor:neon_bar_sign`, `chess3d:chess_table`, `pinball:deep_dark_pinball` / `ocean_pinball`, `moa_decor_art:tecladomusical` / `microfonoenpedestal`, `moa_decor_electronics:laptop_gris_codigo`, `refurbished_furniture:dark_oak_mail_box` / `black_grill` / `dark_range_hood` / `red_kitchen_drawer`, `mcwfurnitures:dark_oak_coffee_table`, etc.).
   - En los 3 conjuntos donde no existe un mod específico en tu pack (**máquinas de Gimnasio**, **bombas Depuradora** y **Portería Decathlon**), los falsos `gym:` / `tech:` se sustituyeron por sus bloques Vanilla reales y se etiquetaron claramente como *(Construcción Custom Bloques)*.

### Resultado de la Verificación Exhaustiva v4 ([verify_chalet_3d.py](minecraft-dream-chalet/verify_chalet_3d.py))

```text
=================================================================
VERIFICACION ARQUITECTONICA EXHAUSTIVA v4: 100% SUPERADA!
=================================================================
  [OK] Bloques Estructura:          22,359 (0 duplicados, 0 flotantes)
  [OK] Integridad Suelos 4 Plantas: 0 huecos faltantes (incl. P+1 ampliado!)
  [OK] Modelos 3D Mobiliario Mods:  198 piezas | 0 colisiones AABB muro/relieve | 0 solapes mueble/mueble | 0 puertas bloqueadas
  [OK] IDs Reales 43 Mods (.jar):   100% verificados (3,449 IDs catalogo cargados, 0 IDs inventados)
  [OK] Planta +2 Ventana Norte:     0 ventanas tras Mega TV dormitorio + ventanita alta privada Y=16 en ducha Spa (3x1)
  [OK] Equilibrio fachada (Y1..18): Blanco 44.7% | Negro 24.8% | Madera Oscura 30.5%
  [OK] Escalera en U Helicoidal:    216 peldanos/rellanos con >=4 blq altura libre
  [OK] RECORRIDO A PIE BFS 3D:      32/32 estancias/zonas alcanzables desde la calle! (5,525 celdas)
  [OK] SIMULACION 1a PERSONA WASD:  Calle -> P0 -> P1 -> P2 -> P1 -> P0 -> Sotano P-1 (Y=-6.0) 100% fluida!
  [OK] Pecera vertical 4 pisos:     38 blq agua + 102 placas solares
```
- **Diff matemático bloque a bloque contra v3.1:** comprobado que **no ha cambiado ni un solo bloque exterior de ninguna de las 4 fachadas**, salvo exactamente la ventana Norte del Mega Dormitorio eliminada (`X=19..24`), su marco `Z=22` retirado, la nueva ventanita alta `3×1` en `Y=16` de la ducha Spa (`X=9..11`) y los 2 bloques de dintel sobre la puerta del Tendedero (`height=2`).
- **Recorrido continuo 1ª Persona (`r=0.22`) por las puertas `height=2` y salas ampliadas P+1/P+2:** **5/5 rutas superadas al 100%** (Distribuidor → Música ampliada → Cabina, → Audiovisual, → Gaming → Balcón Norte, → Invitados ampliada → Baño En Suite, y Recibidor P2 → Mega Dormitorio → Baño Spa → Vestidor en U → Mega Terraza).


---

# Proyecto Independiente — Villa Sitges Voladizo (Arquitectura Real de Obra Nueva · 0% Minecraft)

Todos los archivos de la versión **100% real (obra nueva en Sitges / Castelldefels)** se han creado en una carpeta completamente independiente en `original\`, **sin tocar ni un solo archivo** del proyecto de Minecraft (`minecraft-dream-chalet\`).

## Entregables Creados y Verificados

1. **Mega-Prompt Arquitectónico Maestro (`32,8 KB` · 0% Minecraft):**
   - [MEGA_PROMPT_VILLA_SITGES_REAL.md](original/MEGA_PROMPT_VILLA_SITGES_REAL.md)
   - Documento maestro autocontenido listo para copiar y pegar en cualquier chat nuevo de IA o estudio 3D: parcela costera llana de `1.020 m²` (`30×34 m`), `~618 m²` construidos cerrados + `~168 m²` de porches/balcón/mega terraza, zócalo de `+35 cm` con peldaños flotantes LED, envolvente SATE blanco mate + porcelánico pizarra negra antracita + listones de nogal + aluminio negro perfil oculto, regla de oro interior 100% monocromática (blanco, negro, mármol Calacatta y Nero Marquina) sobre parquet laminado gris claro-medio XL unificado, escalera volada blanca de 4 alturas **sin acuario** con pared continua de pizarra negra y línea LED vertical de 4 pisos, **Sala Gaming *Teal & Orange* (Kallax azul turquesa + LEDs naranja cálido)**, Patio Inglés acristalado en Gimnasio, Mega Suite P+2 (pared Norte 100% sólida para OLED 85" + ventanita horizontal alta de privacidad en la ducha Spa), domótica KNX/HomeKit, escenas de luz `2700K/4000K`, aerotermia, placas solares y acústica profesional.
2. **Dossier Web Interactivo de Obra Nueva (3D PBR Realista + Planos 2D + Galería 18 Estancias):**
   - [index.html](original/index.html)
   - [villa-data.js](original/villa-data.js) — Fuente única de verdad en metros reales (`34` estancias y zonas exteriores, `18` cámaras interiores/exteriores y `18` fichas de renders).
   - [villa-2d.js](original/villa-2d.js) — Planos 2D vectoriales SVG en metros y m² útiles (vista 2×2 o planta individual con mobiliario dibujado, contorno punteado de la piscina sobre la Depuradora y clic en cualquier estancia para inspeccionar y saltar a 3D).
   - [villa-3d.js](original/villa-3d.js) — Motor 3D Three.js PBR con 8 texturas procedurales realistas (parquet laminado gris XL, mármol Calacatta, Nero Marquina, pizarra negra gran formato, listones nogal, caucho moteado de gimnasio, césped artificial y porcelánico exterior), iluminación **`☀️ Día` / `🌅 Hora Azul` / `🌙 Noche LEDs`**, despiece por plantas (`-1`, `0`, `+1`, `+2`, `Azotea`), cortes arquitectónicos X/Z y navegación suave por dentro de cada una de las 18 estancias (ratón 360° + `WASD`).
   - [render-prompts.js](original/render-prompts.js) — Los 18 prompts fotorrealistas listos para copiar con un clic (`📋 Copiar Prompt IA`) desde cada tarjeta de la galería.

## Correcciones Detectadas y Resueltas en la Auditoría ([verify_villa_real.py](original/verify_villa_real.py))

- **Hueco de escalera de 4 plantas:** recortados los forjados de Planta 0 y Planta +1 alrededor de `X=14.8..19.0, Z=21.1..26.4` para dejar el hueco vertical real completamente abierto desde el Sótano `-1` hasta la Planta `+2` sin losas atravesando los peldaños.
- **Puertas 100% libres en Mega Suite (Planta +2), Gimnasio, P0 y Estudios P+1:** reubicadas las puertas del Mega Vestidor (`X=8.0..9.1`) y Mega Dormitorio (`X=13.45..14.55`) con la Super-King y cabecero LED centrados en `X=9.25..13.25` (0 bloqueo); recortado el espejo del Gimnasio para despejar la puerta técnica a la Depuradora; añadida la puerta de acceso del Aseo+Ducha P0 y respetados los huecos de puerta en las capas interiores pintadas de Audiovisual y Gaming; cerrada la hierba perimetral alrededor del patio inglés con barandilla de seguridad acristalada.
- **Pureza 0% Minecraft en el Mega-Prompt:** eliminada la única mención residual al final del documento para dejarlo 100% limpio.

```text
========================================================================
  AUDITORÍA INTEGRAL — VILLA SITGES VOLADIZO (PROYECTO ARQUITECTÓNICO REAL)
========================================================================
  [OK] MEGA_PROMPT_VILLA_SITGES_REAL.md    (32,863 bytes) · 0% Minecraft/vóxel
  [OK] index.html / villa-data.js / render-prompts.js / villa-2d.js / villa-3d.js
  [OK] Integridad DOM y sintaxis JS verificada (32 IDs)
  [OK] Referencias cruzadas: 18/18 renders · 18/18 prompts · 18/18 cámaras · 34 estancias
  [OK] Solapes geométricos entre salas interiores (4 plantas): 0
  [OK] Alineación vertical escalera 4/4 exacta: (14.8, 19.8, 4.2, 6.6)
  [OK] Depuradora 100% bajo piscina: (10.0..18.0, 3.2..7.2)
  [OK] Verificaciones 3D críticas (hueco escalera 4 pisos, puertas P+2, ventanita ducha, 0 acuario)
  [OK] Proyecto Minecraft intacto en minecraft-dream-chalet
========================================================================
RESULTADO: 100% VERIFICADO (0 errores estructurales, geométricos ni de código).
```

> [!WARNING]
> **Estado de los 18 Renders Fotorrealistas IA (`./renders/01_*.png` .. `18_*.png`):**
> El modelo de generación de imágenes devolvió **HTTP 429 (`RESOURCE_EXHAUSTED`)** con reseteo de cuota en ~3 horas (en torno a las **19:10**). Mientras tanto:
> - La pestaña **`📸 Galería 18 Estancias`** ya funciona al 100% generando en vivo una **captura PBR 3D HD (`1280×720`)** de cada estancia con el motor detallado v2, la etiqueta honesta *«Vista PBR 3D en vivo (PNG IA pendiente)»* y el botón **`📋 Copiar Prompt IA`** en cada tarjeta.
> - En cuanto se reinicie la cuota y guardemos los 18 PNG en `villa-sitges-real/renders/`, bastará con pulsar `F5` en `index.html` para que la galería los cargue automáticamente sin tocar código.

---

## Reforma v2 — Rediseño de Fachadas Sur/Oeste, Privacidad en Escalera, Persianas Animadas y Detalle 3D Multiparte

### 1. Rediseño Arquitectónico de Fachadas Sur (Calle) y Oeste (Izquierda) — Sincronizado en 3D, 2D, Prompts y Mega-Prompt
- **Escalera Sur con privacidad real (adiós efecto pecera):** eliminado el cristal transparente gigante de 3 pisos y sustituido por paños laterales ciegos en pizarra negra + marco blanco saliente + **rasgadura vertical esbelta en vidrio traslúcido mate al ácido (`1,4 m`) protegida por 9 lamas verticales de celosía de madera oscura**. Deja pasar luz suave sin que nadie vea quién sube o baja desde la calle.
- **Fachada Principal Sur (Calle) viva y equilibrada en las 3 plantas:**
  - *Planta 0:* franja horizontal traslúcida de luz sobre el portón seccional del Garaje + **2 fijos verticales acristalados de privacidad** flanqueando la puerta pivotante negra con tirador inox bajo visera con **listones 3D reales** + ventana alta enmarcada con persiana en Aseo+Ducha.
  - *Planta +1:* **gran ventana panorámica horizontal** en el Estudio Audiovisual (con marco blanco saliente + **persiana veneciana exterior motorizada blackout** + cortina interior para sellar 100% en rodajes), ventana alta traslúcida en Baño Estudios y **gran ventana panorámica Sur** en Habitación Invitados (reubicando su armario empotrado de `3,8 m` a la pared Este para colocar el escritorio mirando a la calle).
  - *Planta +2:* **ventana horizontal arquitectónica con brise-soleil motorizado de lamas orientables** en el Mega Vestidor (sobre mueble banco/cajonera) y **ventanal vertical de galería** con cortinas y persiana en el Recibidor Privado P+2.
- **Fachada Lateral Izquierda (Oeste) sin muros ciegos** *(añadida cámara dedicada `🪟 Fachada Izq. (Oeste)` en el 3D)*:
  - *Planta 0:* puerta acristalada + ventana horizontal sobre encimera en Lavandería, franja alta traslúcida en Trastero y **gran franja horizontal corrida de luz** en el Garaje.
  - *Planta +1:* **ventana panorámica acústica de triple vidrio** con persiana motorizada y cortinas en la zona lounge/ensayo del Estudio de Música + fachada en relieve con pizarra negra y listones verticales de nogal respaldando el muro ciego del ciclorama croma.
  - *Planta +2:* **ventana vertical spa protegida por celosía orientable exterior** junto a la bañera exenta del Mega Baño Spa + 2 rasgaduras verticales traslúcidas flanqueando el gran espejo del Mega Vestidor.
- **Persianas Motorizadas y Cortinas Blackout Plisadas en TODAS las ventanas principales:** añadido botón interactivo **`🪟 Persianas/Cortinas: Abiertas / Cerradas (Blackout)`** arriba del 3D que anima en vivo tanto las persianas venecianas exteriores como las cortinas blackout onduladas del gran ventanal del Salón (`16,6 m`), Gaming, Invitados, Audiovisual, Música, Recibidor P+2 y Mega Suite (y refresca la galería con el estado elegido).

### 2. Salto de Realismo 3D ([villa-3d-models.js](original/villa-3d-models.js) + [villa-3d.js](original/villa-3d.js))
- **Reflejos PBR reales (`THREE.PMREMGenerator`)** con mapa de entorno procedural para Día, Hora Azul y Noche reflejándose en vidrios, mármoles Calacatta/Nero Marquina, grifería, espejos y superdeportivos.
- **31 constructores paramétricos multiparte (cero cubos ni conos simples):**
  - **Audiovisual:** cámara de cine RED/ARRI con trípode doble de carbono, rótula fluida, monitor lateral, objetivo multianillo + matte-box + bandera francesa; 2 **softboxes piramidales reales** sobre pies C-Stand cromados; truss metálico en techo con 4 focos Fresnel; silla de director plegable; escritorio Mac Studio con 2 pantallas DaVinci Resolve y silla ergonómica; vitrina acristalada con lentes y dron.
  - **Música:** batería acústica de 5 piezas con 3 platillos de latón en pies cromados y taburete, micrófono condensador con antipop en brazo jirafa, 2 guitarras eléctricas esculpidas (`ExtrudeGeometry`) en pared, ampli de válvulas, teclado MIDI de 61 teclas blancas/negras y monitores Kevlar amarillo.
  - **Gaming *Teal & Orange*:** estantería modular **IKEA Kallax 4×5 de 20 cubos huecos reales** en azul turquesa con consolas/libros/figuras/macetas dentro y halo LED naranja trasero, 3 monitores curvos angulados, torre PC con ventiladores RGB visibles, silla gaming con acento Teal y hexágonos Nanoleaf.
  - **Garaje y Planta 0:** 2 superdeportivos esculpidos con 4 neumáticos/llantas multirradio/pinzas rojas/alerón/escapes/LED DRL + Wallbox EV con cable enrollado + banco taller rojo; cocina en L con grifo cuello cisne, cafetera, nevera inox y 4 taburetes esculpidos; comedor con patas cruzadas y lámpara lineal colgada; sofá modular con cojines separados, mesas redondas solapadas, lámpara arco, torres Hi-Fi 5.1 con conos metálicos, OLED 98" y chimenea con cristal y llamas.
  - **Sótano -1, Mega Suite y Exteriores:** billar 9 pies con triángulo de bolas/tacos/lámpara 3 tulipas, ping-pong con red, futbolín 6 barras, 2 pinballs inclinados, cabina DJ con platos y bola disco, barra Nero Marquina con botellero de botellas de cristal y neón VIP; cinta, spinning, press banca olímpico con barra y discos, torre poleas, rack mancuernas y saco; cama italiana con cabecero acanalado y colgantes globo, **bañera ovalada exenta** con grifo de pie, ducha con rociador techo y hornacina spa, **vestidor con ropa colgada multicolor y relojes en vitrina**, Fire-Pit, tumbonas ergonómicas reclinadas, olivos en macetero y portería tubular con red y balón.
- **Auditoría v2 (`verify_villa_real.py` + verificación de materiales):** **0 errores**, **0 materiales indefinidos**, **0 solapes de salas**, **31/31 modelos verificados**, **0% Minecraft en `MEGA_PROMPT_VILLA_SITGES_REAL.md`**, capturas de galería subidas a **`1280×720` HD**.

---

## Reforma v3 Hiperdetalle — Fachada Sur Definitiva, Garaje Animado, 5/5 Baños Completos, Piscina Volcánica LED Roja y 18 Prompts Ultra-Detallados

### 1. Fachada Principal Sur y Acceso Garaje (100% Exactos a tus Indicaciones)
- **Portón exterior de la valla + Puerta seccional doble del Garaje (reales y animados en vivo):**
  - En la valla Sur izquierda (`X=2,5..9,7`): **portón doble batiente motorizado** con marco en aluminio cepillado, 11 lamas horizontales grafito, umbral cromado, baliza LED ámbar, poste teclado, dintel blanco con 3 focos empotrados y **apertura de 92° hacia dentro de la parcela** (arranca abierto por defecto para ver de inmediato el acceso real a los 2 superdeportivos).
  - En la fachada de la casa (`X=3,1..9,2`): **puerta seccional doble retranqueada** con rampa hormigón, 5 paneles horizontales acanalados con juntas cromadas, 4 mirillas traslúcidas superiores y tira LED en el dintel que se enrolla suavemente hacia el techo del garaje con el botón **`🚗 Garaje: Abierto / Cerrado`**.
- **Puerta principal del Recibidor (`X=10,0..14,8`):** eliminados los cristales laterales → portal limpio y privado revestido en madera tecnológica oscura con puerta pivotante maciza negra, tirador largo inox, 2 bañadores LED verticales y visera con listones 3D.
- **Torre de Escalera Sur (`X=14,8..19,0`):** eliminados los listones de madera, estrechadas las dos franjas negras laterales (`0,65 m` cada lado) y colocado en el centro un **ventanal vertical amplio (`2,50 m`) en vidrio oscuro altamente opaco reflectante (`glassDarkOpaque`)** con parteluces finos negros.
- **Ventanas compactas en Audiovisual y Mega Vestidor (manteniendo intactas Baño P+1 y Recibidor P+2):**
  - **Estudio Audiovisual (`P+1 Sur`):** reducida a una **ventanita compacta opaca (`2,0 × 0,95 m`)** con persiana negra blackout cerrada por defecto.
  - **Mega Vestidor (`P+2 Sur`):** reducida a una **ventanita horizontal alta (`2,4 × 0,55 m` en `Y+2,18..Y+2,73`)** encima de los armarios completos continuos (0 cm de armario perdido).

### 2. Piscina Volcánica Negra Profunda con LED Rojo / Azul Conmutable
- Reconstruida desde cero en [villa-3d-models.js](original/villa-3d-models.js) (`buildLuxuryPool`):
  - Vaso profundo (`-1,85 m`) revestido en textura de **piedra volcánica negra oscura** con **4 escalones progresivos sumergidos** con huella visible y tira LED en cada filo + tira LED perimetral 360° + **3 luces puntuales subacuáticas reales**.
  - Lámina de agua oscura translúcida con **ondas animadas** y reflexión controlada (`envMapIntensity: 0.32`) para que se aprecie la profundidad negra real sin blanquearse.
  - Escalera inox en zona profunda, Jacuzzi desbordante con LED sincronizado, ducha exterior sobre tarima de teca y **botón en vivo `🔴 Piscina LED: Rojo / 🔵 Azul`** (por defecto en **Rojo**).

### 3. Los 5 Baños 100% Equipados + Lavandería/Trastero + Iluminación y Decoración Hiperdetallada
- **5/5 Baños completos** (incluyendo nuevas cámaras directas `🚿 Baño Estudios P+1` y `🚿 Baño Invitados P+1`): **Aseo Sótano `-1`**, **Aseo+Ducha P0**, **Baño Compartido Estudios P+1**, **Baño En Suite Invitados P+1** y **Mega Baño Spa P+2** — todos con duchas walk-in Calacatta + mampara + rociador techo + mezclador/teléfono + hornacina iluminada con botes, inodoros suspendidos con pulsador doble negro y portarrollos, muebles suspendidos con lavabos ovalados/grifería negra/espejos LED y toalleros calefactados con toallas dobladas (más bañera ovalada exenta con bandeja spa de nogal en P+2).
- **Más decoración, cuadros y luz en todas las estancias:** **Lavandería** (lavadora/secadora ojo de buey, pila, muebles altos, cesto + ropa tendida en Tendedero) y **Trastero** (estanterías llenas + maletas), **Recibidores P0 y P+2** completos, **cuadros contemporáneos enmarcados** con focos bañadores, **3 discos de Oro/Platino** en Música, **mesa de Ajedrez 3D mármol y latón + Diana de dardos** en el Club VIP, **dispensador de agua + esterillas** en Gimnasio, **maletas Pelican + claqueta + sofá revisión** en Audiovisual, **mesa comedor vestida** (manteles, platos, copas, velas), **hornos integrados + aros inducción + frutero** en Cocina, **bistró en Balcón Norte**, **foseados LED perimetrales + focos empotrados en techos** y **28 luces puntuales** interiores/exteriores (incluyendo baño cálido exterior de Fachada Sur).
- **18 Prompts Fotorrealistas Ultra-Detallados ([render-prompts.js](original/render-prompts.js), `28,1 KB`):** ampliados (`1.198–1.950` caracteres cada uno) incorporando fielmente todas las reformas de fachada, piscina volcánica LED roja, 5 baños y mobiliario detallado para lanzarlos cuando se restablezca la cuota de imágenes.
- **Auditoría v3 (`verify_villa_real.py`):** **0 errores**, `47` modelos verificados, `5/5` baños, `0` materiales indefinidos, `0` solapes de salas, `0%` Minecraft en el Mega-Prompt y proyecto de Minecraft intacto.

---

## Reforma v4 Definitiva — Puerta de Garaje Real, Fachada Sur 100% Simétrica con Más Negro, 56 Modelos 3D y 7/18 Renders Fotorrealistas IA Generados

### 1. Galería de los 7 Renders Fotorrealistas IA Ya Generados (Instalados en `villa-sitges-real/renders/`)

````carousel
![01 · Fachada Principal Calle Sur Simétrica — Día Mediterráneo](docs/antecedentes/01_exterior_calle_dia_1795979733241.jpg)
<!-- slide -->
![02 · Fachada Norte, Piscina Volcánica Negra LED Roja y Jacuzzi — Hora Azul](docs/antecedentes/02_exterior_piscina_atardecer_1795979708881.jpg)
<!-- slide -->
![03 · Porche BBQ Cubierto 3D Nogal y Chill-Out Exterior](docs/antecedentes/03_porche_bbq_jardin_1795979671506.jpg)
<!-- slide -->
![04 · Recibidor Principal y Escalera Volada 4 Plantas (Sin Acuario)](docs/antecedentes/04_recibidor_escalera_4pisos_1795979673002.jpg)
<!-- slide -->
![05 · Cocina Negro Mate, Isla Cascada Nero Marquina y Comedor 10p](docs/antecedentes/05_cocina_isla_comedor_1795979675452.jpg)
<!-- slide -->
![06 · Gran Salón Cine 5.1, OLED 98" y Chimenea Lineal Panorámica](docs/antecedentes/06_salon_cine_51_1795979712911.jpg)
<!-- slide -->
![09 · Sótano -1 · Club VIP, Billar, Ping-Pong, Ajedrez 3D, DJ y Minibar](docs/antecedentes/09_sotano_club_juegos_dj_1795979831182.jpg)
````

> [!NOTE]
> **Estado honesto de la cuota de generación de imágenes (`7/18` completados):**
> El modelo de generación de imágenes permite ~7 renders de máxima resolución por ventana de 5 horas: ya están generados e instalados en `villa-sitges-real/renders/` los **7 renders clave** (`01`, `02`, `03`, `04`, `05`, `06` y `09`). A partir del 8.º volvió a saltar `HTTP 429 RESOURCE_EXHAUSTED` (próximo reinicio en ~5 horas, alrededor de la **01:15**). Mientras tanto, las otras 11 estancias (`07`, `08`, `10`–`18`) muestran automáticamente las capturas 3D PBR HD `1280×720` con el botón **`📋 Copiar Prompt IA`** cargado con los nuevos prompts v4 (`> 1.344` caracteres cada uno).

### 2. Correcciones Estructurales y de Fachada Aplicadas en 3D/2D v4
- **Causa raíz corregida en la puerta del parking de la casa:** `wallX()` tenía dos huecos solapados en `X=3,1..9,2` (puerta + montante superior) provocando que el segundo hueco cerrara con muro blanco macizo toda la puerta del garaje. Unificado en un **único hueco limpio `3,1..9,2 × Y..Y+3,02`** (añadida regla anti-solapes en `verify_villa_real.py`) con **pórtico en pizarra negra**, puerta seccional 3D de 5 paneles con juntas cromadas, 4 mirillas, montante traslúcido, rampa y botón de **3 modos (`🚗 Garaje: Puerta Visible` / `Todo Abierto` / `Todo Cerrado`)** arrancando con la valla abierta y la puerta de la casa 100% visible.
- **Fachada Principal Sur 100% simétrica por ejes verticales + mayor contraste en porcelánico pizarra negra antracita:**
  - **Eje vertical izquierdo (`centro X = 6,15 m`):** Puerta seccional doble Garaje (`3,1..9,2`) → **ventana mediana equilibrada Audiovisual (`4,65..7,65 × 1,15 m`)** con persiana negra blackout → **ventana alineada Mega Vestidor (`4,65..7,65 × 0,85 m`)** sobre armarios continuos (manteniendo enorme almacenaje).
  - **Eje vertical central (`centro X = 12,40 m`):** Puerta principal pivotante maciza sin cristales → **ventana simétrica Baño P+1 (`11,15..13,65 × 1,15 m`)** a la misma cota exacta que Audiovisual → **ventana alineada Recibidor P+2 (`11,15..13,65 × 1,75 m`)** al mismo remate superior que Vestidor.
  - **Contraste negro arquitectónico equilibrado:** pórtico negro en Garaje, pilar separador negro, volumen de Aseo P0 en pizarra negra, **bandas horizontales continuas retranqueadas en pizarra negra** enlazando las ventanas de P+1 y P+2, y pilares negros de esquina.
  - **Torre Escalera Sur:** intacta como te gustó (laterales negros finos `0,65 m` + gran ventanal vertical de 3 pisos en **vidrio oscuro opaco** sin madera).
- **Refuerzo v4 de detalle 3D (`56` modelos multiparte verificados en [villa-3d-models.js](original/villa-3d-models.js)):** apliques arquitectónicos exteriores arriba/abajo en fachadas Sur y Norte, placa retroiluminada junto a puerta peatonal, losas paso lateral Oeste, mesitas con bebidas y toallero junto a la piscina, librería/hornacinas iluminadas en Salón, taquera de billar + 2 sillones cuero en Ajedrez 3D + coctelera/mininevera en Club VIP, kettlebells + cesta toallas + 3 vigas LED 4000K en Gimnasio, micro de pértiga en Audiovisual, tocadiscos con caja de vinilos en Música, mininevera gaming iluminada, banco pie de cama y jarrones en Mega Suite.
- **Auditoría final v4 (`verify_villa_real.py`):** **0 errores**, `0` huecos solapados en muros, `56` modelos, `5/5` baños equipados, `0` materiales indefinidos, `0` solapes de salas, `7/18` renders IA instalados y proyecto de Minecraft intacto.

---

## Mejora v5 — Sistema PRO «Calco 1:1» (Geometría Bloqueada al 3D + Prompts Espaciales v5)

Para resolver que algunos renders generados solo por texto (`02`, `03`, `04` y `05`) variaran el ángulo, el número de plantas o la posición de escalera/isla respecto al 3D y los planos 2D:

1. **Los 18 Prompts de Texto reescritos a v5 con bloqueo espacial estricto ([render-prompts.js](original/render-prompts.js)):**
   - **`r02` (Fachada Norte Piscina):** alzado frontal ortogonal estricto mirando al Norte (cero ángulo diagonal) imponiendo exactamente las **3 plantas completas sobre rasante (`Planta 0 + Planta +1 + Planta +2`)**, piscina recta paralela con 4 escalones a la izquierda, LED rojo y jacuzzi a la derecha.
   - **`r03` (Porche BBQ):** eje lineal estricto `16×4 m` idéntico al plano 2D.
   - **`r04` (Recibidor y Escalera):** encuadre desde esquina Noroeste mirando al Sureste dejando la puerta pivotante a la derecha (Sur) y la escalera en U de 4 pisos **pegada justo a su izquierda (Este)**, prohibiendo expresamente colocar la escalera enfrente de la puerta.
   - **`r05` (Cocina y Comedor):** perspectiva frontal de un solo punto mirando al Este con isla y mesa estrictamente paralelas (cero diagonales).
   - **Bloqueo `[LEFT] / [CENTER] / [RIGHT] / [FAR WALL]`** en las 18 estancias (`r01..r18`), además del nuevo diccionario **`window.VILLA_IMG2IMG_PROMPTS`** diseñado para *Image-to-Image / ControlNet*.
2. **Exportación directa de Captura 3D HD (`1600×900`) y botones Calco 1:1 en la web ([index.html](original/index.html) + [villa-3d.js](original/villa-3d.js) + [villa-data.js](original/villa-data.js)):**
   - Cada tarjeta de `📸 Galería 18 Estancias` y el visor ampliado incorporan ahora **`📐 Ref 3D`** (descarga limpia `1600×900` exacta del 3D sin cortes activos), **`📋 Calco IA`** (copia el prompt `Img2Img` de bloqueo 1:1) y **`📝 Texto`** (copia el prompt v5 de texto puro).
   - Ajustada la cámara `p0_stairs` para mostrar con total claridad la relación lateral entre la puerta principal y la escalera en U de 4 alturas.
3. **Tanda v5 ejecutada — 9 Renders Fotorrealistas 100% «Calco 1:1» Generados e Instalados (`12/18` completos):**
   Exportamos automáticamente las **18/18 capturas `Ref 3D` (`1600×900`)** directamente desde nuestro visor Three.js (mejorando el ángulo gran angular `FOV 56°` y reencuadrando `02 Piscina`, `05 Cocina`, `13 Gaming`, `15 Dormitorio`, `07 Garaje` y `10 Gimnasio`) y las pasamos como referencia bloqueada 1:1 al generador de imágenes. Resultado: **los 4 que se desviaban (`02`, `03`, `04`, `05`) ahora son calcados al milímetro** + **5 estancias nuevas clave (`13` Gaming Teal & Orange y toda la Planta +2 Mega Suite 4/4: `15`, `16`, `17`, `18`)** ya instaladas en `villa-sitges-real/renders/`:

````carousel
![02 · Calco 1:1 · Fachada Norte 3 Plantas Exactas, Piscina Volcánica LED Roja y Jacuzzi](docs/antecedentes/02_v5_calco_piscina_1795999091303.jpg)
<!-- slide -->
![03 · Calco 1:1 · Porche BBQ Lineal Nogal 3D, Jacuzzi Rojo y Conexión Salón](docs/antecedentes/03_v5_calco_porche_bbq_1795999056940.jpg)
<!-- slide -->
![04 · Calco 1:1 · Recibidor Puerta Maciza Derecha + Escalera Volada 4 Pisos Lateral](docs/antecedentes/04_v5_calco_recibidor_escalera_1795999055888.jpg)
<!-- slide -->
![05 · Calco 1:1 · Eje Lineal Recto Cocina Isla Nero Marquina + Comedor + Salón OLED 98"](docs/antecedentes/05_v5_calco_cocina_comedor_1795999082623.jpg)
<!-- slide -->
![13 · Calco 1:1 · Sala Gaming «Teal & Orange» (Kallax Turquesa LED Naranja + Setup)](docs/antecedentes/13_v5_calco_gaming_teal_orange_final_1795999078948.jpg)
<!-- slide -->
![15 · Calco 1:1 · Planta +2 Mega Dormitorio Suite (Pared Norte Sólida OLED 85")](docs/antecedentes/15_v5_calco_mega_dormitorio_1795999124606.jpg)
<!-- slide -->
![16 · Calco 1:1 · Planta +2 Mega Baño Spa (Bañera Exenta + Ducha Calacatta Ventanita Alta)](docs/antecedentes/16_v5_calco_mega_bano_spa_1795999188139.jpg)
<!-- slide -->
![17 · Calco 1:1 · Planta +2 Mega Vestidor en U (Vitrina Relojes + Vitrinas Ahumadas LED)](docs/antecedentes/17_v5_calco_mega_vestidor_1795999187083.jpg)
<!-- slide -->
![18 · Calco 1:1 · Planta +2 Mega Terraza Continua 85 m² (Pérgola + Nogal + Fire-Pit + Mar)](docs/antecedentes/18_v5_calco_mega_terraza_1795999082596.jpg)
````

4. **Cierre Final v5 — Los 6 Últimos Renders «Calco 1:1» Generados e Instalados (`18/18 — 100% COMPLETOS`):**
   Completada la galería íntegra de **Villa Sitges Voladizo** (`18/18` estancias interiores y exteriores en `villa-sitges-real/renders/`) con el mismo nivel de bloqueo geométrico 1:1 respecto al 3D y los planos 2D:

````carousel
![07 · Calco 1:1 · Garaje de Lujo para 2 Superdeportivos + 2 Wallbox EV y Trastero](docs/antecedentes/07_v5_calco_garaje_superdeportivos_v2_1796061934982.jpg)
<!-- slide -->
![08 · Calco 1:1 · Aseo de Cortesía con Ducha Walk-in Calacatta y Pizarra Negra (Planta 0)](docs/antecedentes/08_v5_calco_aseo_ducha_p0_final_1796061950786.jpg)
<!-- slide -->
![10 · Calco 1:1 · Sótano -1 · Gimnasio Privado con Patio Inglés Soleado y Espejo Integral](docs/antecedentes/10_v5_calco_sotano_gimnasio_1796061883230.jpg)
<!-- slide -->
![11 · Calco 1:1 · Planta +1 · Estudio Audiovisual, Ciclorama Croma Curvo, Cámara Cine y Vitrina](docs/antecedentes/11_v5_calco_estudio_audiovisual_1796061927223.jpg)
<!-- slide -->
![12 · Calco 1:1 · Planta +1 · Estudio de Música con Cabina Acristalada, Batería y Listones Nogal](docs/antecedentes/12_v5_calco_estudio_musica_1796061922541.jpg)
<!-- slide -->
![14 · Calco 1:1 · Planta +1 · Habitación Invitados Ampliada Hotel Boutique + Baño En Suite](docs/antecedentes/14_v5_calco_habitacion_invitados_1796061886078.jpg)
````

> [!NOTE]
> **Dossier 100% Terminado (`18/18` renders fotorrealistas instalados):**
> Abre [index.html](original/index.html) y pulsa **`Ctrl + F5`**: todas las tarjetas de **`📸 Galería 18 Estancias`** cargan ahora su fotografía arquitectónica fotorrealista definitiva sincronizada con las 18 cámaras del visor 3D PBR y los 4 planos 2D en metros reales.
