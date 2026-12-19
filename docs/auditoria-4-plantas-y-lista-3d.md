# Auditoría Completa por Plantas (4 Subagentes) — Villa Sitges Voladizo

> **Fecha:** 2026-12-19  
> **Objetivo:** Inventario exhaustivo de todos los elementos hechos con código procedural, placeholders `bespoke_*.glb` y objetos ausentes en las **34 zonas** de la vivienda para descargar modelos 3D gratuitos (`.glb`/`.gltf`) desde **Sketchfab** y **CGTrader**, más el registro de **45 bugs reales de solapamiento/geometría** (con archivo y línea exacta) para que **ChatGPT** los corrija al integrar los nuevos modelos.

---

## Resumen Cuantitativo por Planta

| Planta | Zonas cubiertas | Modelos 3D detectados | Placeholders `bespoke_*` a sustituir | Bugs/solapes de código detectados |
|---|---|---:|---:|---:|
| **Sótano (`f-1`)** | Club VIP, Gimnasio, Aseo sótano, Patio inglés, Distribuidor/Escalera, Cuarto técnico | **56** | 7 | **11** |
| **Planta Baja + Exterior (`f0`)** | Salón-Cine 5.1, Comedor, Cocina, Recibidor, Aseo P0, Garaje, Lavandería, Trastero, Porche BBQ, Piscina/Jacuzzi, Jardín, Fachada | **68** | 10 | **11** |
| **Planta +1 (`f1`)** | Estudio Música, Estudio Audiovisual, Habitación Gaming, Invitados, Baño Invitados, Baño Compartido, Balcón Norte, Distribuidor | **69** | 9 | **12** |
| **Planta +2 + Cubierta (`f2` / `roof`)** | Master Suite, Mega Vestidor, Mega Baño Spa, Mega Terraza/Solárium, Recibidor P+2, Cubierta Solar | **61** | 7 | **11** |
| **TOTAL** | **34 zonas completas** | **254 entradas (~200+ únicos sin duplicar baños/árboles)** | **24/24 sustituidos** | **45 bugs exactos para ChatGPT** |

---

## PARTE 1 — Registro Completo de 45 Bugs Visuales y de Solapamiento (Para ChatGPT)

### Sótano (`f-1`) — 11 Bugs
1. **`bm_patio` — Banco doble solapado** (`src/construction.js:18-21` vs `src/furniture.js:174`): banco procedural sin `reserve()` en `(25.22, -3.00, 15.325)` atraviesa `bk_bench_marina`.
2. **`bm_wc` — Barras LED cortando el espejo por delante** (`src/interior.js:234-243` vs `src/villa-3d-models.js:581-582`): marco LED fijo de `1,12 m` en `local z=0.075` atraviesa el espejo de `2,30 m` (`z=0.03`) y clava en las toallas.
3. **`bm_wc` — Triple colisión en encimera** (`villa-3d-models.js:576-580`, `interior.js:236-241`, `finishes.js:68-76`, `furniture.js:178-180`): `bespoke_towel_stack`, `potted_plant_04` y `bk_perfume_dark` colisionan con toallas/botellas procedurales (7+ botes apilados) y la losa Calacatta estrecha de `buildWC` (`537`) sobresale delante del muro Calacatta.
4. **`bm_games` — Máquina arcade bloquea y atraviesa el taquero de billar** (`furniture.js:148` vs `villa-3d-models.js:1874-1876`).
5. **`bm_games` — Lámpara RGB bloqueando la puerta de entrada al club** (`furniture.js:151` en `12.75, 19.35` vs hueco de puerta `villa-3d.js:443`).
6. **`bm_games` — Vúmetros y perillas DJ atravesando `bespoke_dj_deck`** (`interior.js:321-331` vs `furniture.js:147`; vigilar hook `e.meters` en `stage.js:374-377`).
7. **`bm_games` — Discos negros sin reservar bajo las butacas de ajedrez** (`crafted.js:26` vs `furniture.js:143-144`).
8. **`bm_gym` — `bespoke_gym_bike` sin pedales ni bielas** (`tests/build_bespoke_glbs.py:774-789` vs `crafted.js:31-42`).
9. **`bm_gym` — Colocación forzada de props** (`furniture.js:169-170`): `kh_water_bottle` en el suelo entre cesto y dispensador; `bespoke_towel_stack` en mitad de la esterilla de yoga.
10. **`bm_games` — Hooks animados a proteger al sustituir**: `e.pinballs` (`joinery.js:99-101`), `m.ball` bola disco (`villa-3d-models.js:1476`) y `e.meters` (`stage.js:368-377`).
11. **`bm_games` — Paso estrecho entre billar y ping-pong**: solo `0,90 m` entre `X=8.28` y `X=9.18`; reajustar ligeramente al integrar los nuevos modelos.

### Planta Baja + Exterior (`f0`) — 11 Bugs
12. **`p0_living` — Altavoz frontal izquierdo 5.1 atraviesa macetero + planta duplicada + subwoofer** (`villa-3d-models.js:1369` `buildSpeaker(23.95, 13.15)` atraviesa `buildPlanterTree(23.6, 12.9)`, `ph_potted_plant_01` y `bk_sonos_sub`).
13. **`p0_living` — Altavoz frontal derecho 5.1 pegado a `bk_lamp_corner_warm` y librería** (`villa-3d-models.js:1369`, `furniture.js:29`, `villa-3d.js:553`).
14. **`p0_living` — Caja blanca procedural de mesa de centro se traga `bk_open_book`** (`villa-3d-models.js:1348-1349` vs `furniture.js:30`).
15. **`p0_living` — Librerías sur (`buildLivingNiches`) con doble decoración superpuesta** (`villa-3d-models.js:1798-1827` sin `reserve()` choca con los 5 GLBs de `furniture.js:36-40`).
16. **`p0_living` — Tubos de ribete del antiguo sofá procedural atravesando el sofá L** (`interior.js:213-216`).
17. **`p0_living` — `bk_sonos_arc` flotando tras las llamas de la chimenea** (`furniture.js:26`, subir a `Y=1.34` bajo la OLED).
18. **`p0_dining` — Centro de mesa procedural choca con `kh_vase_flowers` y `bk_wine_set`** (`villa-3d-models.js:1304-1305`, `interior.js:285` vs `furniture.js:48-49`).
19. **`p0_kitchen` — Especieros y jarrones procedurales chocan en isla y encimera** (`interior.js:289-294`, `285`, `260-264`, `kitchen.js:116` vs tabla, limón, aguacate, croissant, `bk_chemex` y `bk_teapot_steel`). Además, la pantalla del frigorífico usa `screenDavinci` (`villa-3d-models.js:1280`).
20. **`p0_bath` — Cuádruple colisión en encimera** (mismo bug compartido de los 5 baños entre `villa-3d-models.js:579`, `interior.js:234-241`, `finishes.js:68-76` y `furniture.js:86-88`).
21. **`p0_garage` — Armario norte choca con Wallbox derecho (`finishes.js:79-90` vs `villa-3d.js:557`) + panel negro flotante oeste (`1211`) + ventanilla lateral beige opaca del Bugatti Chiron**.
22. **`p0_storage` y `ext_*` — Estantería tapa ventana oeste, cajas convertidas en "cojines" por `panel()` (`interior.js:12-23`), grifo BBQ sin caño ni fregadero (`1770`), `bk_sofa_cotton` exterior de espaldas a la piscina, `bk_chandelier_sputnik` multicolor retro en recibidor, `ph_pachira` como tocón en el césped y placa de número de calle en blanco**.

### Planta +1 (`f1`) — 12 Bugs
23. **`p1_music` — Monitores de estudio amarillos procedurales solapados dentro de `bk_speaker_canton`** (`villa-3d-models.js:1086-1090` vs `furniture.js:189-190`).
24. **`p1_av` y `p1_guest` — Altavoces de `buildEditingDesk` solapados (`964-967`) + jarrón `interior.js:285` atravesando altavoz + `p1_guest` reutilizando escritorio de edición de vídeo DaVinci Resolve**.
25. **`p1_av` — Ciclorama verde convexo (tubo hacia fuera en vez de curva cóncava)** (`villa-3d.js:642`).
26. **`p1_guest` — Doble cabecero de cama** (`villa-3d.js:695` sin `reserve()` detrás de `bespoke_guest_bed`).
27. **`p1_guest` — Lámparas procedurales de mesita tragándose `bk_alarm_clock` y chocando con `bk_lamp_geometric`** (`villa-3d.js:698`, `crafted.js:65` vs `furniture.js:230-231`).
28. **`p1_guest` — Quad luminoso `finishes.js:114` solapándose con la puerta de `p1_gbath`**.
29. **`p1_gbath` y `p1_sbath` — Inodoros suspendidos hundidos a medias dentro del muro Calacatta** (`furniture.js:245`, `villa-3d-models.js:690`).
30. **`p1_gbath` y `p1_sbath` — Cuádruple colisión en encimeras (hasta 9 botes) + barras LED cortando espejos por delante** (`interior.js:234-243`, `finishes.js:68-77`, `villa-3d-models.js:576-580`).
31. **`p1_gbath` — `bk_bathrobe` flotando sin percha y textura marrón rugosa** (`furniture.js:250`).
32. **`p1_gaming` — Cable suelto bajo escritorio (`interior.js:265`) + cojín naranja solitario en el suelo sin puf (`furniture.js:218`)**.
33. **`p1_music` y `p1_av` — Libros procedurales (`crafted.js:77-81`) chocando con `bk_open_book` y `bk_coffee_set`**.
34. **`p1_dist` — Consola `bk_console_lugo` en roble rubio (fuera de paleta) + distribuidor de 39 m² sin luminarias de techo**.

### Planta +2 + Cubierta (`f2` / `roof`) — 11 Bugs
35. **`p2_bath` — Overlay de lavabo simple (`interior.js:234-246`) aplicado al mueble doble de `2,75 m`**: toallas enrolladas dentro del lavabo izquierdo, 3 botes dentro del lavabo derecho, barras LED cortando en 3 el espejo XXL y cajón estrecho de `1,17 m`.
36. **`p2_master` — Macetero olivo procedural y `ph_potted_plant_01` a 2,8 cm (superpuestos)** (`villa-3d-models.js:1626` vs `furniture.js:273`).
37. **`p2_master` — Jarrón procedural de consola TV y `bk_vase_marble` fusionados a 2 cm + caja flotando 1 cm** (`1910-1911` vs `furniture.js:271`).
38. **`p2_master` — Triple colisión en mesita derecha por signo X invertido (`rotY=PI`)** (`finishes.js:24,50`, `interior.js:285`, `bk_trinket_box`).
39. **`p2_master` — Apliques `bk_sconce_modern` tocando bordes del cabecero junto a lámparas colgantes duplicadas** (`furniture.js:274-275`).
40. **`p2_dressing` — Doble ropa doblada superpuesta en baldas sur** (`joinery.js:8-14` vs `furniture.js:307` `bespoke_folded_wardrobe`).
41. **`p2_dressing` — `bk_perfume_dark` atraviesa el cristal superior de la vitrina de la isla** (`furniture.js:300` vs `1664`).
42. **`p2_foyer` — Riel y cortina oeste penetran 26 cm dentro del muro del vestidor** (`south.js:37` vs `villa-3d.js:753`).
43. **`p2_foyer` — Bandeja de latón procedural (`finishes.js:65-66`) atraviesa `bk_open_book`** (`furniture.js:312`).
44. **`p2_terrace` — `ph_succulent` atraviesa `agave()` (`crafted.js:159` vs `furniture.js:325`) + sofá interior de cuero crema al aire libre + mesas `bk_table_toco` naranjas + `ph_calathea` sin maceta en `p2_bath` + bañera `bk_bathtub_designer` metálica cromada + 19 zapatillas azules sueltas idénticas en vestidor**.
45. **`p2_bath` y `roof` — Pilar exterior de pizarra sobresale 1 cm dentro de la ducha (`villa-3d.js:729`) + riesgo de Z-fighting en rejilla solar (`crafted.js:114-115` a 2 mm) + cubierta técnica SW vacía**.

---

## PARTE 2 — Lista Maestra Priorizada de Descarga por Planta (Sketchfab & CGTrader — 100 % GRATIS)

### Sótano (`f-1` — 56 ítems)
- **Club VIP (`bm_games`):** Mesa de billar negra 9ft + bolas, sofá modular lounge antracita, mesa centro mármol negro/cristal ahumado, mesa ping-pong negra, futbolín moderno negro/cromo, máquinas pinball (2 variantes), set Pioneer CDJ-3000 + DJM-A9, cabina DJ negra LED, torres PA + subwoofers club, taburetes barra cuero/negro (4×), mesa ajedrez mármol/latón, lámpara lineal billar 3 pantallas, taquero mural + tacos/triángulo, nevera bebidas puerta cristal, pack botellas licores premium, bola de espejos + cabezas móviles disco, grifo cerveza moderno, coctelera/cubitera/barware, letrero neón club, monitores + cascos DJ, palas ping-pong + bol travertino.
- **Gimnasio (`bm_gym`):** Cinta correr comercial moderna (Technogym), bici spinning moderna con pedales, máquina cruce de poleas doble, jaula/rack sentadillas + barra olímpica/discos, rack mancuernas 3 niveles, banco pesas regulable FID, máquina de remo (WaterRower/Concept2), saco boxeo cuero + guantes, rack kettlebells + balones medicinales, dispensador agua negro mate, esterillas yoga + foam roller + fitball, cesto toallas gimnasio, reloj cronómetro LED pared.
- **Aseo sótano (`bm_wc`):** WC suspendido moderno + pulsador negro, lavabo sobre encimera + grifo mural negro, radiador toallero negro + toallas drapeadas, bandeja spa/dispensadores/difusor/vela, toallas dobladas/enrolladas, banco nogal/bouclé, portarrollos/escobillero/papelera negra.
- **Patio inglés (`bm_patio`), Distribuidor (`bm_dist`/`bm_stairs`) y Cuarto técnico (`bm_tech`/`bm_corr`):** Banco lounge exterior con cojines, olivo mediterráneo en macetero negro, butaca exterior + mesa auxiliar, maceteros bajos agave/gramíneas, rocas río + farolillos/apliques, consola estrecha mármol negro, pedestal + escultura galería, ficus interior, lámpara pie + alfombra pasillo, filtros arena piscina (3×), bombas circulación piscina, batería solar Powerwall + hidrokit aerotermia, cuadro eléctrico KNX, colector tuberías/válvulas, extintor + regletas LED + estantería metálica.

### Planta Baja + Exterior (`f0` — 68 ítems)
- **Salón-Cine (`p0_living`):** Sofá modular L estilo Minotti bouclé claro, **4 torres altavoces Hi-Fi 5.1 (negro/nogal)**, mesas centro nido mármol Nero Marquina + cristal ahumado, alfombra lana/bouclé gran formato, olivo/ficus interior en macetero piedra, quemador bioetanol panorámico con piedras volcánicas, TV OLED 98" ultrafina, lámpara pie arco Flos, pack decoración librerías (monografías/jarrones/esculturas), bandeja mesa centro + vela + mandos cine, manta cachemir drapeada + cojines.
- **Comedor (`p0_dining`):** Mesa comedor 4 m piedra sinterizada/mármol oscuro, 8 sillas italianas tapizadas, lámpara colgante lineal arquitectónica negro/latón, vajilla completa 8 servicios (platos, cubiertos latón, servilletas, copas), centro travertino + candelabros.
- **Cocina (`p0_kitchen`):** Columna horno + microondas empotrados cristal negro (Gaggenau/Miele), frigorífico americano negro inoxidable, placa inducción 4 zonas enrasada, campana isla minimalista negra, fregadero bajo encimera negro + grifo latón extraíble, cafetera espresso pro (La Marzocco/Rocket), 4 taburetes barra tapizados con respaldo bajo, frutero pedestal mármol, tostadora + hervidor cuello cisne negros, batidora/robot cocina, taco magnético cuchillos + aceiteras + molinillos, olla hierro fundido Staub/Le Creuset + vajilla/botes vitrina.
- **Recibidor (`p0_foyer`) y Aseo P0 (`p0_bath`):** Lámpara techo contemporánea latón/cristal ahumado (reemplaza Sputnik multicolor), consola escultural mármol, banco tapizado entrada, espejo circular retroiluminado, alfombra pasillo lana, perchero/paragüero minimalista + set completo baño contemporáneo (WC, mueble flotante + lavabo/grifo, ducha techo lluvia, toallero, toallas, bandeja Aesop, accesorios).
- **Garaje (`p0_garage`), Lavandería (`p0_laundry`) y Trastero (`p0_storage`):** 2 Wallbox EV modernos con cable enrollado, armario herramientas + banco trabajo nogal + panel perforado equipado, carro detailing + hidrolimpiadora, rack mural llantas/neumáticos deportivos, bicicleta carbono/e-bike o superbike en caballete, gato hidráulico aluminio + extintor, estante cascos carbono; lavadora + secadora grafito modernas, estanterías negras + cajas organizadoras, maletas aluminio estilo Rimowa, fregadero inox lavandería, cesto ropa tejida, tabla planchar + plancha + detergentes, aspirador sin cable tipo Dyson + escalera aluminio.
- **Exteriores (`ext_porch`, `ext_pool`, `ext_dry`, `ext_front`):** Barbacoa gas empotrada acero inox, sofá modular L exterior Kettal/Tribù + alfombra exterior, 3 tumbonas piscina Kettal, mesa comedor exterior + 6 sillas cuerda/aluminio, parasol cuadrado voladizo con base piedra, olivos mediterráneos añosos en maceteros hormigón, cama balinesa con cortinas blancas, palmeras mediterráneas/agaves/lavanda, fregadero + grifo negro + nevera bebidas exterior, ducha piscina negra + toallero exterior, videoportero + buzón + placa número iluminada, estufa terraza + farolillos + utensilios BBQ, escalera piscina inox + colchoneta/bandeja flotante + tendedero moderno + balizas LED + portería fútbol/balón realistas.

### Planta +1 (`f1` — 69 ítems)
- **Estudio Música (`p1_music`):** **2 guitarras eléctricas modernas detalladas (Stratocaster + Les Paul/PRS)** + bajo eléctrico 4/5 cuerdas, teclado controlador MIDI 61/88 teclas (Arturia/NI/Nord), amplificador válvulas combo/stack, monitores referencia estudio (Yamaha HS8/Genelec/KRK), mesa mezclas/interfaz SSL/Apollo, micrófono condensador Neumann U87 en brazo + antipop, monitor curvo ultrawide DAW, soportes pared + pie guitarra, auriculares estudio + soporte, tocadiscos audiófilo + mueble vinilos, difusores acústicos madera Skyline + trampas graves, batería profesional + taburete, atril partituras.
- **Estudio Audiovisual (`p1_av`):** Cámara cine RED/Sony FX6 en trípode carbono cabezal fluido, 2 focos LED + softbox octogonal en C-stand, micro cañón boom con blimp en C-stand, silla director plegable negra, doble monitor referencia 32" en brazo, estación trabajo Mac Studio / torre pro, panel color DaVinci Resolve / ATEM + Stream Deck, set objetivos cine + dron DJI, teleprompter, tubos LED / aro luz, maletas rígidas Pelican, silla ergonómica Herman Miller Aeron/Embody, claqueta acrílica + RAID SSD.
- **Habitación Gaming Teal & Orange (`p1_gaming`):** Silla gaming ergonómica pro (Secretlab/Embody), triple monitor curvo / Odyssey G9, torre PC gaming cristal templado con GPU RTX + refrigeración líquida + RGB visible, teclado mecánico 65%/TKL + ratón inalámbrico + alfombrilla XXL, PlayStation 5 + DualSense + base carga, micro streaming Shure SM7B en brazo bajo, cascos gaming inalámbricos + soporte RGB, 3–4 figuras/coleccionables de diseño moderno para Kallax turquesa, Xbox Series X + Nintendo Switch OLED, cámara streaming + 2 paneles Elgato Key Light, paneles LED hexagonales Nanoleaf, mininevera gaming puerta cristal, puf lounge carbón + gafas VR.
- **Invitados (`p1_guest`), Baños (`p1_gbath`/`p1_sbath`), Balcón Norte (`p1_balcony`) y Distribuidor (`p1_dist`):** Cama plataforma italiana moderna con edredón realista, mesitas flotantes nogal, lámparas mesita a juego, escritorio arquitectónico nogal/negro (quita DaVinci), monitor Apple Studio Display + silla tapizada, consola TV flotante, banco pie de cama bouclé, alfombra lana, maleta Rimowa en portaequipajes; mobiliario/sanitarios modernos de ambos baños; mesa bistró exterior + sillas cuerda + butacas lounge Kettal + maceteros olivo + farolillos + banco exterior; consola mármol Nero Marquina en `p1_dist` + lámpara alabastro + apliques murales + arte relieve 3D + ficus alto + alfombra pasillo.

### Planta +2 + Cubierta Solar (`f2` / `roof` — 61 ítems)
- **Master Suite (`p2_master`):** Cama super-king italiana con cabecero acanalado y ropa de cama drapeada realista, banco pie de cama bouclé carbón, mesitas flotantes nogal/mármol, lámparas colgantes alabastro/latón, consola TV baja acanalada, butaca giratoria bouclé marfil + otomana, OLED 85" ultrafina, lámpara arco mármol, alfombra seda/lana, cortinas drapeadas suelo-techo, arte relieve yeso, olivo interior, cargador MagSafe + bandeja cuero, jarrones travertino + libros arte.
- **Mega Vestidor (`p2_dressing`):** Isla central mármol Calacatta + vitrina cristal relojes, filas realistas de camisas en perchas madera, trajes/americanas/abrigos en perchas, sudaderas/chaquetas en perchas, pilas reales de jerséis/camisetas dobladas, pantalones en perchas, 3–4 pares variados de zapatillas minimalistas, zapatos vestir/mocasines/botines Chelsea en pares, bolsos/totes de piel, mochila + bolsa viaje cuero, maletas aluminio Rimowa, cojines relojes + watch winder + bandeja joyería (`<11 cm`), otomana tapizada central, perfumes perfil bajo + cajas sombrereras.
- **Mega Baño Spa (`p2_bath`):** Bañera exenta ovalada blanco mate Solid Surface, grifo bañera de pie negro mate, mueble doble flotante acanalado negro + Calacatta + doble lavabo, ducha techo lluvia negro mate + mezclador + teleducha, WC suspendido + bidé blanco mate, bandeja nogal sobre bañera (vela/libro/copa), grifos murales lavabo (par), toallero térmico + toallas gofre, toallas spa dobladas/enrolladas, set cosmética Aesop/bandeja mármol/difusor, albornoz blanco gofre en percha + cesto ropa lino, calathea/helecho en macetero travertino, secador negro tipo Dyson + accesorios WC.
- **Mega Terraza (`p2_terrace`), Recibidor (`p2_foyer`) y Cubierta Solar (`roof`):** Sofá modular L exterior Kettal/Minotti, mesa brasero fuego hormigón/mármol con cristal cortavientos, 3 tumbonas piscina/solárium aluminio/malla, cama balinesa con visillos blancos, mesa comedor exterior + 4–6 sillas cuerda, 2 olivos en maceteros carbón, mesas auxiliares travertino, alfombra exterior, pack agaves/romero/gramíneas, farolillos exteriores; consola + espejo orgánico + escultura en pedestal + lámpara vertical multicaída para hueco escalera 4 plantas; 14 paneles fotovoltaicos inclinados con bastidor aluminio/lastre, 2 unidades exteriores aerotermia con celosía acústica, inversor solar + bandeja cableado, lucernario plano aluminio negro, trampilla mantenimiento + estación meteorológica.
