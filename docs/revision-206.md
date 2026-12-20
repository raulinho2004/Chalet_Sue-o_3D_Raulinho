# Villa Sitges · Seguimiento de las cuatro plantas

El número remite al [informe de partida](auditoria-4-plantas-y-lista-3d.md). Las modificaciones se han aplicado en conjunto y algunas afectan a más de un archivo. El listado registra decisiones de implementación. Las comprobaciones geométricas tienen el alcance que se detalla al final.

| N.º | Zona | Intervención | Referencia |
|---:|---|---|---|
| 1 | `bm_patio` | Se mantiene un único banco modular en el patio. | [construction.js](../src/construction.js) |
| 2 | `bm_wc` | Se retiró el suplemento luminoso que cruzaba el frente del espejo. | [interior.js](../src/interior.js) |
| 3 | `bm_wc` | El lavabo, la grifería, los textiles y el dispensador se sitúan en coordenadas del mueble de baño. | [collection-layout.js](../src/collection-layout.js) |
| 4 | `bm_games` | Arcade desplazado respecto al altavoz y taquero fijado a la pared. | [furniture.js](../src/furniture.js) |
| 5 | `bm_games` | Luminarias RGB trasladadas a los extremos del fondo. | [furniture.js](../src/furniture.js) |
| 6 | `bm_games` | Controlador importado y medición animada instalada sobre soporte independiente. | [interior.js](../src/interior.js) |
| 7 | `bm_games` | Se retiraron las bases duplicadas de las butacas. | [crafted.js](../src/crafted.js) |
| 8 | `bm_gym` | La bicicleta se sustituye por gym_spin_bike. | [collection-layout.js](../src/collection-layout.js) |
| 9 | `bm_gym` | Los accesorios se disponen por zonas de entrenamiento. | [collection-layout.js](../src/collection-layout.js) |
| 10 | `bm_games` | La bola, los pinballs y los indicadores conservan sus enlaces de animación. | [stage.js](../src/stage.js) |
| 11 | `bm_games` | Los bordes de billar y ping-pong dejan 1,15 m libres en X. | [collection-layout.js](../src/collection-layout.js) |
| 12 | `p0_living` | Se separan torre, planta de interior y subwoofer y se libera el recorrido de los paneles de vidrio. | [furniture.js](../src/furniture.js) |
| 13 | `p0_living` | Se separan torre, librería y lámpara. | [collection-layout.js](../src/collection-layout.js) |
| 14 | `p0_living` | Se retira el cuerpo anterior de la mesa y se colocan dos mesas de distinta altura. | [villa-3d-models.js](../src/villa-3d-models.js) |
| 15 | `p0_living` | Se conserva un juego de objetos para los nichos del salón. | [villa-3d-models.js](../src/villa-3d-models.js) |
| 16 | `p0_living` | Se retiran costuras y ribetes del sofá anterior. | [interior.js](../src/interior.js) |
| 17 | `p0_living` | Barra de sonido elevada a 1,34 m. Se conserva el fuego animado. | [furniture.js](../src/furniture.js) |
| 18 | `p0_dining` | Cubiertos y adornos se distribuyen en la misma referencia que la mesa. | [collection-layout.js](../src/collection-layout.js) |
| 19 | `p0_kitchen` | Los electrodomésticos y accesorios de encimera se recolocan sin el monitor de edición en la nevera. | [kitchen.js](../src/kitchen.js) |
| 20 | `p0_bath` | Se aplica la composición sanitaria común. Los cajones conservan la apertura. | [interior.js](../src/interior.js) |
| 21 | `p0_garage` | Dos cargadores en el muro norte y armario de herramientas en el lateral. Cristal del Chiron revisado. | [furniture.js](../src/furniture.js) |
| 22 | `p0_storage` y `ext_*` | La estantería pasa al este y se sustituyen las cajas blandas por maletas. Fregadero exterior, mobiliario hacia la piscina, vegetación y luz del recibidor revisados. | [collection-layout.js](../src/collection-layout.js) |
| 23 | `p1_music` | Se sustituye la pareja de altavoces por los monitores Yamaha. | [villa-3d-models.js](../src/villa-3d-models.js) |
| 24 | `p1_av` y `p1_guest` | Se revisan escritorios y monitores de invitados y audiovisual. | [collection-layout.js](../src/collection-layout.js) |
| 25 | `p1_av` | Se invierte la curvatura del encuentro entre fondo verde y suelo. | [villa-3d.js](../src/villa-3d.js) |
| 26 | `p1_guest` | Se elimina el cabecero redundante de invitados. | [villa-3d.js](../src/villa-3d.js) |
| 27 | `p1_guest` | Se retiran las luminarias duplicadas en la zona de cama. | [finishes.js](../src/finishes.js) |
| 28 | `p1_guest` | Se despeja el plano de acceso al baño de invitados. | [finishes.js](../src/finishes.js) |
| 29 | `p1_gbath` y `p1_sbath` | Los inodoros toman como referencia la cara del revestimiento. | [collection-layout.js](../src/collection-layout.js) |
| 30 | `p1_gbath` y `p1_sbath` | Se usa una composición por lavabo sin la capa común anterior. | [interior.js](../src/interior.js) |
| 31 | `p1_gbath` | Se retira el albornoz suelto y se montan toalleros en pared. | [furniture.js](../src/furniture.js) |
| 32 | `p1_gaming` | Se elimina cableado sin terminación bajo el escritorio gaming. | [interior.js](../src/interior.js) |
| 33 | `p1_music` y `p1_av` | Se retira la segunda capa de decoración en los escritorios de estudio. | [crafted.js](../src/crafted.js) |
| 34 | `p1_dist` | Se ajusta el acabado de la consola y se arrima el espejo al tabique. | [furniture.js](../src/furniture.js) |
| 35 | `p2_bath` | Doble seno con separación de 1,12 m y mueble desplazado fuera del arco de la puerta. | [collection-layout.js](../src/collection-layout.js) |
| 36 | `p2_master` | Se conserva una planta en maceta en la esquina junto al televisor. | [furniture.js](../src/furniture.js) |
| 37 | `p2_master` | Se revisan los adornos sobre la consola de televisión. | [finishes.js](../src/finishes.js) |
| 38 | `p2_master` | Las mesitas y lámparas se colocan por parejas a ambos lados de la cama. | [collection-layout.js](../src/collection-layout.js) |
| 39 | `p2_master` | Se retiran los antiguos apliques y remates de latón sin soporte. | [finishes.js](../src/finishes.js) |
| 40 | `p2_dressing` | Los zapatos, camisas y ropa doblada se distribuyen en los módulos sin las pilas anteriores. | [collection-layout.js](../src/collection-layout.js) |
| 41 | `p2_dressing` | Se evita la intersección del perfume con el vidrio de la isla. | [furniture.js](../src/furniture.js) |
| 42 | `p2_foyer` | Se ajusta la longitud de guía al paño libre. | [south.js](../src/south.js) |
| 43 | `p2_foyer` | Se retira la bandeja anterior y se libera la superficie del libro. | [finishes.js](../src/finishes.js) |
| 44 | `p2_terrace` | Se separan las macetas de terraza y jardín y se suprime vegetación duplicada. | [collection-layout.js](../src/collection-layout.js) |
| 45 | `p2_bath` y `roof` | Se ajusta el encuentro de pizarra en la ducha, se retira la rejilla duplicada y se colocan catorce paneles, inversor y dos equipos de climatización. | [villa-3d.js](../src/villa-3d.js) |

## Alcance de las pruebas

- `tests/supports.mjs final` evalúa agrupaciones conectadas en el modelo sin fusionar y con la colección cargada. Admite 12 mm de tolerancia. Es una prueba geométrica, sin cálculo físico de cargas.
- `tests/qa339.mjs views` guarda una vista de cada una de las 34 zonas. Mide cajas de los GLB en coordenadas de la parcela, consulta las mallas de las parejas con penetración de cajas superior a 14 mm y muestrea las hojas de las 26 puertas en once posiciones. Se conserva solo la puerta superior de la depuradora. No prueba todas las combinaciones posibles de objetos móviles.
- `tests/paseo-real.mjs views` ensaya nueve tramos en primera persona, con la rampa y el acceso interior del garaje, el sofá del salón y los conjuntos exteriores. Verifica los tres cierres de acceso al garaje, las dos caras de cada manilla batiente y la visibilidad de la cubierta durante el dibujo de la suite, el vestidor y el baño.
- `tests/inspection.mjs actual` comprueba con rayos seis puntos de apoyo por pieza de arte o pantalla registrada. `tests/routes.mjs` mide posiciones transitables, escaleras e interacciones. `tests/architecture.mjs` contrasta las dieciséis reglas, las escenas y el equipamiento.
- Los pares del comparador utilizan como referencia la colección que venía instalada en main, antes de esta edición. Las imágenes de IA son una galería separada con hashes congelados.
- Los planos y el dosier son conceptuales. Un profesional tendrá que verificar estructura, instalaciones, recorridos, normativa y medidas antes de una obra.
