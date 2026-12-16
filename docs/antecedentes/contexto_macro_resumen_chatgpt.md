# MACRO-RESUMEN COMPLETO DEL PROYECTO «VILLA SITGES VOLADIZO» (CONTEXTO ÍNTEGRO PARA CHATGPT)

> **Propósito de este documento:** Dar a ChatGPT (o a cualquier arquitecto / estudio 3D / IA) el **100% del contexto histórico, estético, funcional y técnico** de toda la conversación que dio vida a **«Villa Sitges Voladizo»**, la casa de ensueño real del propietario, junto con el mapa exacto de todos los archivos, el visor web 3D, los planos 2D, los **18/18 renders fotorrealistas en modo Calco 1:1**, sus gustos exactos y las **reglas innegociables** que surgieron tras múltiples rondas de correcciones.

---

## 1. RUTAS EXACTAS DE TODAS LAS CARPETAS Y ARCHIVOS EN EL PC

### A. Carpeta principal del proyecto REAL (LA QUE DEBES PASAR A CHATGPT)
- **Ruta:** `original`
- **Contenido exacto (100% arquitectura real, 0% Minecraft):**
  - `index.html` (`34 KB`) — Dossier web interactivo completo con 3 pestañas: **Visor 3D PBR interactivo**, **Planos 2D vectoriales SVG acotados en metros** y **Galería de las 18 Estancias** (con botones `🏛️ 3D`, `📐 Ref 3D` 1600×900, `📋 Calco IA` y `📝 Texto`).
  - `villa-data.js` (`34 KB`) — **Fuente única de verdad** en metros reales (`30×34 m`): metadatos, 4 plantas + azotea, `34` estancias y zonas exteriores con coordenadas exactas `(x, z, w, d)` y superficies en `m²`, `21` cámaras 3D preconfiguradas y ficha completa de los `18` renders.
  - `villa-3d.js` (`69 KB`) — Motor arquitectónico 3D en **Three.js PBR** (texturas procedurales, reflejos `PMREMGenerator`, iluminación conmutable `☀️ Día / 🌅 Hora Azul / 🌙 Noche LEDs`, despiece por plantas `-1 / 0 / +1 / +2 / Azotea`, cortes arquitectónicos X/Z, garaje animado en 3 modos, persianas/cortinas motorizadas animadas, LED rojo/azul en piscina y captura HD `1600×900`).
  - `villa-3d-models.js` (`102 KB`) — Librería de **56 constructores paramétricos 3D multiparte** (mobiliario detallado, los 5 baños equipados, piscina volcánica profunda con escalones sumergidos y ondas, superdeportivos, set de cine, cabina de música, Kallax turquesa, club VIP del sótano, gimnasio, suite spa, etc.).
  - `villa-2d.js` (`16 KB`) — Generador SVG de los **4 planos arquitectónicos 2D** en metros reales (vista 2×2 o planta individual con mobiliario a escala, proyección punteada de la piscina sobre la Depuradora y clic interactivo para inspeccionar y saltar al 3D).
  - `render-prompts.js` (`32 KB`) — Los **18 prompts v5** de texto con bloqueo espacial (`VILLA_RENDER_PROMPTS`) + los **18 prompts PRO Calco 1:1 Image-to-Image** (`VILLA_IMG2IMG_PROMPTS`).
  - `MEGA_PROMPT_VILLA_SITGES_REAL.md` (`38 KB`) — Especificación arquitectónica maestra completa lista para copiar/pegar en cualquier IA (`0%` menciones a Minecraft).
  - `CONTEXTO_COMPLETO_PARA_CHATGPT.md` — Copia local de este mismo macro-resumen dentro de la carpeta del proyecto.
  - `verify_villa_real.py` (`20 KB`) — Script Python de auditoría integral (valida sintaxis JS, 37 IDs del DOM, 0 solapes de habitaciones, alineación 4/4 de la escalera, depuradora 100% bajo piscina, 0 huecos solapados en muros, simetría de fachada Sur, 56 modelos, 5/5 baños y 18/18 renders).
  - `renders\` — **Los 18/18 renders fotorrealistas finales en formato `.jpg` (16:9 HD)**, nombrados `01_exterior_calle_dia.jpg` hasta `18_mega_terraza_p2.jpg` (`515 KB – 741 KB` cada uno, 100% sincronizados con `index.html`).

### B. Carpeta de la conversación, artefactos, capturas `Ref 3D` y transcripción completa
- **Ruta:** `docs/antecedentes`
- **Qué contiene:**
  - `walkthrough.md` — Historial ilustrado con carruseles de todos los avances (Minecraft v2→v4 + Villa Real v1→v5 con los 18 renders).
  - `implementation_plan_villa_sitges_real.md` — Plan de arquitectura real aprobado por el usuario tras la entrevista de gustos.
  - `scratch\refs3d\` — **Las 18 capturas brutas exactas `ref3d_01_*.jpg` .. `ref3d_18_*.jpg` (`1600×900`)** sacadas directamente del visor 3D Three.js (las que usamos como imagen base para el modo **Calco 1:1**).
  - `scratch\export_refs3d.py` — Script que exporta automáticamente en lote las capturas 3D desde Chrome headless.
  - `.system_generated\logs\transcript.jsonl` y `transcript_full.jsonl` — Registro íntegro en bruto de toda la conversación.
  - Imágenes originales timestamped generadas durante las rondas (`01_*.jpg` .. `18_*.jpg`).

### C. Carpeta del proyecto ORIGINAL de Minecraft (SOLO REFERENCIA HISTÓRICA — NO MEZCLAR CON LA OBRA REAL)
- **Ruta:** `minecraft-dream-chalet`
- **Qué contiene:** La versión original voxelizada de Minecraft (`chalet-3d.html`, `villa-sitges-chalet-3d.html` portable de un solo archivo, `generate_chalet_3d.py`, `furniture-models.js` con 198 piezas de 43 mods reales, `verify_chalet_3d.py`, `PROYECTO_CHALET.md`). El usuario decidió dejarla congelada tal cual para construirla él mismo en Minecraft y **NO debe tocarse ni mezclarse** con la casa de la vida real.

---

## 2. HISTORIA Y EVOLUCIÓN COMPLETA DE LA CONVERSACIÓN

1. **Fase 1 — Origen en Minecraft (`minecraft-dream-chalet`):**
   - El usuario empezó escribiendo un mega-prompt larguísimo describiendo la casa de sus sueños, originalmente pensado para construirlo en Minecraft con un pack de 43 mods (Macaw's, GamingDeco, WATERFrAMES, MOA Decor, etc.).
   - Sobre ese concepto se diseñaron propuestas de planos, el usuario eligió la **Propuesta 1 («Villa Sitges Voladizo»)**, y se pulió a lo largo de 4 versiones (`v1` → `v4`): orientación exacta desde la calle Sur, contraste exterior negro/blanco/madera, escalera en U helicoidal de 4 pisos con pecera vertical, 198 muebles sin colisiones, eliminación de pasillos muertos en Planta +1, intercambio de ventana Norte en Planta +2 (pared sólida detrás de la tele del dormitorio + ventanita alta privada en la ducha Spa), y modo 1ª persona `WASD`.

2. **Fase 2 — Salto a la VIDA REAL (`villa-sitges-real`, 0% Minecraft):**
   - Al quedar cerrada la versión Minecraft, el usuario pidió traducir su casa de ensueño a **arquitectura real de obra nueva de lujo**, realizando una entrevista en profundidad (`/grill-me` + `/plan`) para definir sus gustos reales de materiales, marcas/acabados, mobiliario, iluminación, climatización, domótica y mantenimiento — **eliminando cualquier rasgo de videojuego** (por ejemplo, quitó el acuario gigante de 4 pisos de la escalera por mantenimiento real).
   - Se construyó una aplicación web independiente (`index.html` + `villa-data.js` + `villa-2d.js` + `villa-3d.js` + `villa-3d-models.js`) en metros reales (`30×34 m`, `~618 m²` construidos + `~168 m²` exteriores).

3. **Fase 3 — Rondas de críticas reales del usuario y reformas `v2` → `v4`:**
   - **Crítica v2 (fachadas ciegas + efecto "cubo"):** El usuario notó que el 3D parecía demasiado "cubo" (focos como conos, cámaras como cajas) y que las fachadas Sur (calle) y Oeste (izquierda) estaban demasiado tapadas mientras la escalera era un ventanal gigante demasiado transparente. → *Solución:* se creó `villa-3d-models.js` con modelos multiparte realistas, se abrieron ventanas funcionales en Sur y Oeste, se añadieron persianas venecianas exteriores motorizadas y cortinas blackout animadas en toda la casa, y se protegió la privacidad de la escalera.
   - **Crítica v3 (más detalle, 5 baños vacíos, puerta de garaje faltante, piscina blanca, ajustes Sur):** El usuario pidió aún más detalle y decoración/cuadros/iluminación, equipar los 5 baños (estaban vacíos), arreglar la piscina (se veía como un cubo blanco en vez de agua negra volcánica profunda con LED rojo), quitar los listones de madera de la escalera Sur dejándola en **vidrio oscuro opaco** con dos franjas negras finas a los lados, quitar los cristales laterales de la puerta principal, reducir las ventanas de Audiovisual y Vestidor, y denunció que **faltaba la puerta del garaje en la valla y en la casa**. → *Solución:* se equiparon 5/5 baños completos, se reconstruyó la piscina volcánica profunda con 4 escalones sumergidos y LED rojo/azul conmutable, se crearon portón exterior + puerta seccional doble en la casa, y se elevaron los modelos multiparte a 56.
   - **Crítica v4 (bug de puerta de garaje tapada + simetría Sur + más negro):** El usuario vio que seguía sin verse la puerta del garaje en la propia casa (causa raíz: un bug en `wallX()` con dos huecos solapados que tapiaba la puerta) y señaló que las 4 ventanas de la fachada Sur eran asimétricas y demasiado enanas, además de pedir **más detalles negros** (pizarra/mármol negro) en la fachada principal sin caer en excesos. → *Solución:* se corrigió el hueco del garaje (con botón de 3 modos: `Puerta Visible / Todo Abierto / Todo Cerrado`), se alineó la fachada Sur **100% simétrica por ejes verticales** (`X=6,15 m` y `X=12,40 m`), se añadieron bandas horizontales continuas y pilares en pizarra negra antracita y se ampliaron detalles interiores/exteriores.

4. **Fase 4 — Solución PRO «Calco 1:1» y 18/18 renders fotorrealistas (`v5`):**
   - Al generar la primera tanda de renders por texto puro, la fachada Sur (`01`), el salón cine (`06`) y el club del sótano (`09`) cuadraron genial, pero el usuario detectó enseguida que `02` (Piscina: salió con 2 plantas en diagonal en vez de 3 plantas rectas), `03` (Porche), `04` (Recibidor: puso la escalera enfrente de la puerta en vez de al lado) y `05` (Cocina: salió en diagonal) **no replicaban la distribución real de su 3D**.
   - *Solución definitiva:* construimos el pipeline **Calco 1:1 (Image-to-Image)** exportando capturas `1600×900` exactas desde nuestro propio visor Three.js (`scratch\refs3d\`) con lente arquitectónica de `56°` y pasándolas como referencia bloqueada al generador de imagen junto con `VILLA_IMG2IMG_PROMPTS`. Resultado: **los 18/18 renders finales están instalados en `renders\` y respetan al milímetro las 3 plantas sobre rasante, el eje lineal, las puertas, ventanas y distribución de la casa 3D.**

---

## 3. PERFIL DE GUSTOS DEL PROPIETARIO Y REGLAS INNEGOCIABLES

> **MUY IMPORTANTE PARA CHATGPT:** Si mejoras el 3D, los planos o las imágenes, **RESPETA AL 100% ESTAS 16 REGLAS** (cada una viene de una preferencia o corrección explícita del usuario):

1. **Ubicación y entorno:** Parcela completamente **llana** de `30 × 34 m` (`1.020 m²`) en urbanización residencial costera moderna de chalets de lujo tipo **Sitges / Castelldefels (Barcelona)**. **PROHIBIDO** ambientarla en un bosque denso o montaña rústica.
2. **Estilo arquitectónico:** Villa contemporánea minimalista de alto standing con **volumetría escultórica** (grandes voladizos blancos salientes en cada forjado, marcos flotantes en C/U, profundidad real). **PROHIBIDO** hacer un cubo plano sin relieve.
3. **Paleta exterior equilibrada (`~45%` blanco / `~25%` pizarra negra / `~30%` nogal en porches y acentos):**
   - Base: estuco/SATE **blanco puro mate**.
   - Contraste fuerte (muy querido por el usuario): **porcelánico gran formato efecto pizarra negra antracita mate** en muro perimetral (con albardilla/pilastras blancas), pilares gruesos, pórtico de garaje, bandas horizontales en fachada Sur y volumen del aseo.
   - Calidez puntual: **listones 3D de madera tecnológica oscura (nogal/teca)** SOLO en techos de porches/voladizos (Porche BBQ, visera entrada, tendedero, mitad cubierta de Mega Terraza) y franjas verticales puntuales.
4. **Regla de Oro interior (100% acromática en escala de grises):**
   - Paramentos fijos exclusivamente en **blanco puro mate**, **negro mate / pizarra negra**, **mármol blanco Calacatta** (vetas negras/grises marcadas) y **mármol negro Nero Marquina** (vetas blancas finas).
   - **Suelo unificado en toda la casa:** **parquet laminado XL de lama ancha en tono gris claro-medio mate** (ni blanco ni oscuro). En los **5 baños**, continuidad exacta en porcelánico efecto madera gris idéntico, cambiando **SOLO** el plato de ducha walk-in a ras a **mármol Calacatta**.
   - **Únicas 3 excepciones de suelo técnico:** Garaje (**resina epoxi gris satinada sin juntas**), Gimnasio (**caucho técnico negro moteado**) y Depuradora (**gres industrial gris**).
   - **Color reservado solo a elementos móviles o puntuales** (sofás, textiles, cuadros) y al **único acento cromático fuerte de toda la casa**: la **Sala Gaming *Teal & Orange*** (estanterías Kallax azul turquesa + LEDs naranja cálido).
5. **Fachada principal Sur (Calle) — Simetría estricta y privacidad:**
   - **Doble puerta de garaje real:** portón doble batiente motorizado en la valla izquierda (`X=2,5..9,7`) + puerta seccional doble de 5 paneles con mirillas en la propia casa (`X=3,1..9,2`) a nivel de calle. **JAMÁS garaje subterráneo con rampa.**
   - **Puerta peatonal principal maciza negra mate** en portal de madera oscura **SIN cristales laterales**.
   - **Ventanas de calle 100% alineadas en 2 ejes verticales** (tamaño equilibrado — ni gigantes que quiten armarios ni enanas asimétricas) unidas por **bandas horizontales en pizarra negra**:
     - Eje izquierdo (`centro X=6,15 m`): Garaje → Audiovisual P+1 (`3,0×1,15 m`, oscura con persiana blackout) → Mega Vestidor P+2 (`3,0×0,85 m`, sobre cajonera baja para mantener almacenaje).
     - Eje central (`centro X=12,40 m`): Puerta principal → Baño P+1 (`2,5×1,15 m`, esmerilada) → Recibidor P+2 (`2,5×1,75 m`).
   - **Torre de Escalera Sur (`X=14,8..19,0 m`):** dos laterales estrechos de pizarra negra (`0,65 m`) + gran ventanal vertical central (`2,50 m`) en **vidrio oscuro muy opaco/reflectante** (cero transparencia hacia la calle y **SIN listones de madera**).
6. **Fachada izquierda (Oeste) viva:** nunca un muro ciego; incorpora ventanas prácticas de privacidad en Lavandería, Trastero, Garaje, Estudio de Música (triple vidrio acústico) y Mega Baño Spa (celosía orientable).
7. **Persianas motorizadas y cortinas blackout en TODAS las ventanas**, incluido el gran ventanal corredero de `16,6 m` del Salón-Comedor-Cocina hacia la piscina.
8. **Jardín de «Cero bichos / Mantenimiento mínimo»:** 100% césped artificial de altísima gama, seto artificial recortado coronando el muro perimetral negro, maceteros negros minimalistas con olivos/plantas arquitectónicas. Delante a la derecha (Este junto a la calle): zona despejada de césped artificial para **portería pequeña tipo Decathlon con balón**.
9. **Piscina Negra Volcánica Profunda (`11,0 × 4,8 m`) + Jacuzzi (`3,2 × 2,6 m`):** revestimiento oscuro en piedra volcánica negra mate (agua oscura profunda, **NUNCA agua clara/blanca**), **4 escalones sumergidos progresivos** (`0,35 m` → `1,85 m`) y **tira LED sumergida ROJA** por defecto (alternable a azul). Jacuzzi desbordante elevado + ducha exterior negra.
10. **Escalera en U protagonista de 4 plantas (`-1` a `+2`) — SIN ACUARIO:** peldaños volados en cuarzo blanco con LED cálido bajo cada huella, barandillas de vidrio gris ahumado, **pared continua de 4 pisos en pizarra negra** con **línea LED vertical continua de 4 alturas** y galería vertical de cuadros iluminados. **Posición exacta:** en Planta 0 está **al lado (al Este) de la puerta principal, NUNCA enfrente**.
11. **Eje Lineal Sagrado de Planta 0 (`18,0 × 7,6 m`, estrictamente RECTO Oeste → Este, JAMÁS diagonal):**
    Cocina en L negro mate sin tiradores → **Isla cascada Nero Marquina** (inducción mirando de frente hacia la TV) → **Comedor 8–10p** → **Sofá modular en L + 5.1** → **Pared Este 100% sólida** en pizarra negra con 2 columnas LED, **OLED `98"`** y **chimenea lineal panorámica**.
12. **Sótano `-1` de nivel club VIP (cero aspecto de sótano oscuro):** Sala de Juegos/Fiesta/DJ/Minibar (`99 m²`, insonorizada) + Gimnasio (`71 m²`) con **Patio Inglés acristalado** que mete luz natural real y ventilación + Aseo de cortesía + **Cuarto Depuradora (`30 m²`) situado hidráulicamente 100% debajo del vaso de la piscina** (cerrado, sin ventana subacuática).
13. **Planta +1 sin pasillos muertos:** 3 estudios agrupados en Oeste-Centro (**Audiovisual** con paredes y techo gris antracita muy oscuro mate anti-reflejos + ciclorama croma verde curvo sin balcón; **Música** ampliado en L con cabina acristalada de batería/micro y paneles nogal/fieltro sin balcón; **Gaming *Teal & Orange*** con 3 monitores curvos + pared entera de Kallax azul turquesa con LEDs naranja cálido y salida al Balcón Norte) + Baño Compartido Estudios + **Habitación de Invitados ampliada (`60 m²`) en solitario al Este** separada acústicamente de Gaming por su **Baño En Suite**, con salida solo al Gran Balcón Norte (sin balcón lateral Este).
14. **Planta +2 — Mega Suite exclusiva propietario (la joya de la corona):**
    - **Mega Dormitorio (`55 m²`):** Cama Super-King `200×200` italiana baja gris antracita contra pared sólida (NO murete exento en medio) con cabecero panelado LED pared a pared, **pared Norte 100% SÓLIDA (CERO ventanas detrás de la OLED `85"`)** y único gran ventanal corredero al Este hacia la Mega Terraza.
    - **Mega Baño Spa (`32 m²`):** Bañera ovalada exenta Solid Surface blanco mate junto a ventana Oeste con celosía, gran ducha walk-in lluvia en Calacatta con **ventanita horizontal alta de privacidad en pared Norte (por encima de la altura de la cabeza)**, doble lavabo negro mate y espejo XXL antivaho.
    - **Mega Vestidor en U (`43 m²`):** Armarios suelo-techo con puertas de vidrio ahumado negro e iluminación LED `2700K` en cada balda, isla central Calacatta con vitrina superior de relojes, gran espejo frontal flanqueado por 2 rasgaduras traslúcidas, y ventana horizontal superior Sur sobre cajonera baja.
    - **Mega Terraza Este Continua (`85 m²`):** **100% diáfana SIN cristal divisor en medio**; mitad cubierta (techo nogal 3D + chill-out + mesa chimenea Fire-Pit) y mitad solárium abierta (pérgola de lamas blancas + 3 tumbonas) con barandilla de vidrio ahumado.
15. **Los 5 baños 100% equipados** (Sótano Aseo, P0 Aseo+Ducha, P+1 Baño Estudios, P+1 Baño Invitados, P+2 Mega Baño Spa).
16. **Instalaciones invisibles de obra nueva:** Domótica KNX / HomeKit con escenas (`Cine`, `Fiesta`, `Trabajo/Directo`, `Noche`, `Todo Off`), luz `2700K` cálida en zonas de vida / `4000K` neutra en cocina-baños-garaje-gym / `RGBW` en piscina-club-gaming, aerotermia con suelo radiante/refrescante + aire por conductos con difusores lineales ocultos (cero splits), cubierta plana con 2 filas de placas solares negras + baterías, 2 Wallbox EV y aislamiento acústico profesional en Club, Música y Audiovisual.

---

## 4. SISTEMA DE COORDENADAS Y RESUMEN DE PLANTAS (PARA EDITAR EL 3D / 2D SIN ERRORES)

- **Sistema métrico exacto en `villa-data.js` y `villa-3d.js`:**
  - `X`: `0,0 m` (Oeste / Izquierda desde calle Sur) → `30,0 m` (Este / Derecha desde calle Sur).
  - `Z`: `0,0 m` (Norte / Jardín trasero y Piscina) → `34,0 m` (Sur / Calle residencial).
  - `Y` (cotas de suelo): Sótano `-1` = `-3,00 m` (`h = 2,85 m`) · Jardín = `0,00 m` · Planta `0` = `+0,35 m` (`zócalo +35 cm`, `h = 3,20 m`) · Planta `+1` = `+3,85 m` (`h = 2,90 m`) · Planta `+2` = `+7,10 m` (`h = 3,00 m`) · Cubierta Solar = `+10,45 m`.
- **Núcleos verticales fijos (4/4 alineación exacta):**
  - Escalera en U: `x = 14,8..19,0 m`, `z = 19,8..26,4 m` (`4,2 × 6,6 m`), con hueco limpio en forjados P0 y P+1.
  - Piscina Negra: `x = 8,5..19,5 m`, `z = 2,6..7,4 m` → Cuarto Depuradora (`bm_tech`) estrictamente debajo en `x = 10,0..18,0 m`, `z = 3,2..7,2 m`.

| Planta | Estancias principales y superficies aproximadas |
| :--- | :--- |
| **Exteriores** | Parcela `1.020 m²` · Piscina Negra `11×4,8 m` + Jacuzzi `3,2×2,6 m` (`61 m²`) · Porche BBQ `16×4 m` (`64 m²`) · Tendedero Oeste (`9 m²`) · Zona Deportiva Portería Sur-Este (`88 m²`) |
| **Planta `-1` (Sótano)** | Club VIP / Billar 9p / Ping-Pong / Futbolín / 2 Pinballs / Ajedrez 3D / DJ / Minibar (`99 m²`) · Gimnasio + Patio Inglés Acristalado (`71 m²`) · Aseo Sótano (`10 m²`) · Depuradora bajo piscina (`30 m²`) · Escalera (`28 m²`) |
| **Planta `0` (+0,35 m)** | Eje Lineal Cocina en L + Isla + Comedor + Salón Cine 5.1 (`137 m²`) · Garaje 2 Superdeportivos + 2 Wallbox (`52 m²`) · Recibidor (`33 m²`) · Escalera (`28 m²`) · Aseo+Ducha (`19 m²`) · Lavandería (`16 m²`) · Almacenaje/Trastero (`18 m²`) |
| **Planta `+1` (+3,85 m)** | Estudio Audiovisual Croma (`57 m²`) · Estudio Música + Cabina (`60 m²`) · Sala Gaming *Teal & Orange* (`35 m²`) · Habitación Invitados Ampliada (`60 m²`) · Baño En Suite Invitados (`19 m²`) · Baño Compartido Estudios (`14 m²`) · Distribuidor Compacto (`39 m²`) · Escalera (`28 m²`) · Gran Balcón Norte (`55 m²`) |
| **Planta `+2` (+7,10 m)** | Mega Dormitorio Principal (`55 m²`) · Mega Baño Spa (`32 m²`) · Mega Vestidor en U (`43 m²`) · Recibidor Privado (`20 m²`) · Escalera (`28 m²`) · Mega Terraza Este Continua (`85 m²`) |

---

## 5. ESTADO ACTUAL DEL PROYECTO (100% VERIFICADO)

- **Auditoría automatizada (`verify_villa_real.py`):** **0 errores** estructurales, geométricos ni de código (`0` solapes de salas, `0` huecos solapados en muros, `0` materiales indefinidos, `37` IDs del DOM verificados, `56` modelos 3D multiparte, `5/5` baños equipados).
- **Galería de renders IA (`renders\`):** **18/18 instalados (`100%`)**, todos revisados visualmente y fieles a la geometría del 3D:
  - Exteriores: `01_exterior_calle_dia.jpg`, `02_exterior_piscina_atardecer.jpg`, `03_porche_bbq_jardin.jpg`
  - Planta 0: `04_recibidor_escalera_4pisos.jpg`, `05_cocina_isla_comedor.jpg`, `06_salon_cine_51.jpg`, `07_garaje_superdeportivos.jpg`, `08_aseo_ducha_p0.jpg`
  - Sótano -1: `09_sotano_club_juegos_dj.jpg`, `10_sotano_gimnasio_patio.jpg`
  - Planta +1: `11_estudio_audiovisual_croma.jpg`, `12_estudio_musica_cabina.jpg`, `13_sala_gaming_teal_orange.jpg`, `14_habitacion_invitados.jpg`
  - Planta +2: `15_mega_dormitorio_p2.jpg`, `16_mega_bano_spa_p2.jpg`, `17_mega_vestidor_u_p2.jpg`, `18_mega_terraza_p2.jpg`

---

## 6. QUÉ PUEDE MEJORAR CHATGPT A PARTIR DE AQUÍ (SIN ROMPER LO YA LOGRADO)

Si el usuario te pasa la carpeta `villa-sitges-real` para llevar el proyecto al siguiente nivel, estas son las mejoras de mayor impacto **manteniendo intactas las 16 reglas y las coordenadas exactas**:

1. **Elevar el visor 3D web (`villa-3d.js` + `villa-3d-models.js`) a nivel casi fotorrealista en tiempo real:**
   - Actualizar de Three.js `r128` a una versión moderna (módulos ES) con **sombras suaves PCF/VSM reales**, **post-procesado (`EffectComposer` + `UnrealBloomPass` sutil para LEDs + `SSAO`/oclusión ambiental)**, **texturas PBR reales con mapas `normalMap` y `roughnessMap`** (mármol Calacatta/Nero Marquina, pizarra, madera nogal, parquet gris) y **HDRI real** de cielo mediterráneo.
   - Mejorar todavía más el modelado 3D curvo de muebles clave (superdeportivos con carrocería suave, sofás mullidos con pliegues, plantas/olivos realistas, lámparas de diseño) o soportar carga de modelos `.glb`.
   - Añadir **modo Paseo en 1ª Persona (`WASD` + colisiones + subida fluida de la escalera en U de 4 pisos)** y **secciones arquitectónicas (alzados Sur/Norte/Este/Oeste)**, tal como tenía la versión anterior de Minecraft.
2. **Mejoras de planos 2D técnicos (`villa-2d.js`):**
   - Añadir **cotas arquitectónicas exteriores e interiores automáticas**, arcos de abatimiento de puertas, simbología de mobiliario más rica, leyenda de materiales, exportación a **PDF / SVG / DXF (CAD)** y cuadro de superficies útiles vs construidas por planta.
3. **Mejoras en la galería y experiencia de presentación:**
   - Modo **Tour Virtual 360° / Comparador «Deslizador 3D ↔ Render IA»** en cada estancia (aprovechando que los 18 renders están en **Calco 1:1** exacto con las 18 cámaras del 3D!).
   - Variantes adicionales de renders (por ejemplo: fachada principal Sur de noche con LEDs encendidos, piscina en modo LED azul eléctrico, vistas aéreas dron, o renders de los 2 baños de Planta +1).
4. **Documentación técnica de obra real (para enseñar a un arquitecto real):**
   - Memoria de calidades detallada con referencias comerciales reales (Cortizo Cor Vision, Porcelanosa/Neolith/Dekton, Fenix NTM, Jung/KNX, Daikin Altherma, Technogym, etc.) y estimación orientativa de presupuesto de construcción llave en mano en la provincia de Barcelona (Sitges / Castelldefels).
