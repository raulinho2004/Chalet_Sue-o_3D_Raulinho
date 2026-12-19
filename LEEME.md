# Villa Sitges Voladizo

## Entrar en la casa

Haz doble clic en **Abrir Villa Sitges.bat**. Si utilizas el ZIP, descomprímelo entero antes. Deja abierta la ventana del servidor durante la visita. Al cerrarla se detiene el servicio. El lanzador utiliza Python 3 instalado en Windows y abre el navegador predeterminado. También puedes copiar la dirección local de esa ventana a Chrome o Edge.

El enlace habitual es [Abrir Villa Sitges](http://127.0.0.1:58466/). Funciona mientras el servidor esté activo en este PC. Si el puerto está ocupado, el lanzador elige otro y abre la dirección correcta automáticamente.

La primera entrada al visor prepara la geometría, los materiales y las luces. Activa la aceleración gráfica del navegador. La experiencia está pensada para un ordenador con ratón, teclado y WebGL 2. La visita funciona sin Internet. El servidor escucha sólo en la interfaz local de tu equipo.

## Primera visita

1. Elige **Pasear** y haz clic en el centro de la imagen. Acércate con W a la puerta peatonal y pulsa E cuando aparezca «Abrir». Repite al llegar a la entrada principal.
2. En el recibidor, sigue recto hacia la zona de día. A tu derecha queda la escalera. Para subir, recorre el tramo izquierdo y gira en el descansillo. Para bajar, toma el derecho.
3. Pulsa Esc para recuperar el cursor. En el lateral derecho, abre el panel de domótica y elige **Cine**. Acércate al sofá y mira al asiento para sentarte con E. Vuelve a pulsar E para levantarte.
4. Abre el panel de navegación para saltar a otra estancia. Prueba **Fiesta** en el club, **Trabajo / Directo** en los estudios y **Spa** junto al jacuzzi. El sonido espacial es opcional y se activa con el altavoz de la cabecera.
5. Con **M** puedes ver tu posición y orientación en el plano. Si necesitas empezar otra vez, pulsa **R** para volver a la calle.

| Tecla | Acción |
| --- | --- |
| W, A, S, D | Avanzar, moverse a los lados y retroceder |
| Ratón | Mirar. También puedes arrastrar sin bloquear el puntero |
| Mayús | Andar más rápido |
| E | Usar lo que se indica en el centro, sentarse o levantarse |
| B | Ver el mobiliario y comparar las piezas con la versión anterior |
| T | Abrir Luz y pantallas en el visor o el paseo |
| V | Controlar ventanas, correderas, cortinas y persianas por estancia |
| M | Mostrar u ocultar el minimapa |
| F | Entrar o salir de pantalla completa |
| Esc | Liberar el ratón, cerrar un panel o cancelar una fotografía |
| R | Volver al acceso peatonal |
| Espacio y flechas | Pausar, reanudar o cambiar de capítulo en el tour |

**Visita de detalle**. En Explorar 3D, abre Estancias y elige «Cocina · Hornos y vitrina», «Cocina · Frente de columnas» o «Comedor · Mesa para ocho». Dentro del paseo puedes abrir los dos hornos apuntando a sus tiradores con E.

**Luz y pantallas**. Pulsa T y elige la zona, el tono y la intensidad. Selecciona después el televisor del salón, el gimnasio, la suite o el dormitorio de invitados. Cada uno admite cuatro programas animados, la vista mediterránea y cualquiera de las 24 fotos. Desde Domótica también puedes sincronizarlos. Las escenas recuperan el ajuste de luz original.

La domótica controla luces, persianas, cortinas, puertas, pantallas y efectos virtuales. La casa conserva estos cambios durante la sesión. Al recargar se vuelve al estado inicial. En **Domótica → Pantallas OLED** puedes controlar cada televisor y elegir la imagen común de las pantallas. La marina al atardecer es el fondo de televisión. También puedes mostrar la fachada, la piscina o la vista aérea de la villa. Las chimeneas y algunos equipos comparten el encendido. En **Domótica → Mezcla de sonido** puedes graduar el volumen general, los pasos, los mecanismos, la música y el ambiente por separado. El audio es de síntesis local. Las dos piezas instrumentales se preparan en segundo plano y pueden tardar unos segundos en empezar.

## Mobiliario y materiales

En **Explorar 3D**, pulsa **B** o el botón de la butaca. Elige una de las 18 vistas de detalle o pulsa **Comparar antes y ahora**. Arrastra la línea central para ver ambas versiones desde el mismo punto. **Ver en 3D** abre ese encuadre en el modelo y permite girar la cámara.

Las **279 piezas colocadas** utilizan **133 modelos 3D contemporáneos locales** (BlenderKit CC0, Poly Haven CC0, Khronos glTF y 24 piezas escultóricas a medida, con decodificador Draco local y cero dependencias externas), sustituyendo los 12 modelos vintage de la primera versión. Las **13 familias de texturas PBR 2K** incluyen travertino exterior, hormigón visto, revoco blanco mineral, pizarra negra, mármol Nero Marquina, Calacatta, nogal oscuro, roble ahumado, bouclé, lino carbón, metal negro cepillado, césped y caucho de gimnasio. Desde **Controles (`?`) → Perfil gráfico** puedes elegir entre **5 perfiles** (*Rendimiento* para PCs modestos, *Alto*, *Ultra* a >60 FPS en 1440p con RTX 3090, *Cinemático* y *Fotografía 4K* con trazado de rayos de 6 rebotes y reductor de ruido). Los cambios se ven en el recorrido, las 39 vistas del modelo y el dosier. Las 24 imágenes artísticas de la galería se conservan intactas.

## Qué probar en el modelo revisado

Abre **Revisión del modelo 3D.html** para ver 16 capturas del visor sin arrancar el servidor. Puedes alternar las luces de la fachada y comparar las posiciones de la ventana sur.

- En **Explorar 3D → Ir a una estancia → Detalles de la casa** hay siete encuadres nuevos. Permiten ver la columna de frío de la cocina, el espejo redondo, el sofá y el acceso del club, el patio visto desde el jardín, el descansillo y el sanitario de invitados.
- El aseo del sótano ocupa ahora una sola pieza de 3,80 × 6,20 m. El porche de gimnasio queda bajo el vuelo y el jardín se abre al cielo. En el club, la puerta gira hacia el distribuidor y la zona de estar se organiza junto al bar.
- Con **V** selecciona la habitación y pulsa en cada hoja, persiana o cortina. Abrir la hoja despeja su protección. Extender una protección cierra la hoja. En el paseo también se puede apuntar con **E** hacia la hoja, la parte alta de la persiana o el lado de la cortina. El paño opaco de la torre de escalera y las barandillas son fijos.
- Prueba los ocho espejos desde dentro de cada estancia. El visor calcula el reflejo cercano de la escena y limita la recursión entre espejos para mantener fluida la visita.
- Las 24 imágenes de IA se conservan como referencias de ambiente. Las 39 vistas de comparación y de las fichas muestran el modelo actualizado.

## Para hablar con un arquitecto y un interiorista

- Abre **Proyecto → Fachada**. Compara los renders de día y noche, cambia a **Modelo 3D** y mira el alzado inferior. Los huecos sobre el garaje se centran a 6,15 m del límite oeste. Los de la entrada, a 12,40 m. El retranqueo superior es de 1,60 m. El alzado frontal elimina la perspectiva y el cerramiento de la calle. Puedes exportarlo en SVG.
- **Proyecto → Piscina** muestra la misma escena con iluminación roja y azul. **34 estancias** enlaza cada ficha con la visita, la cámara y el plano. También puedes volver a la ficha desde el plano o pulsando Esc y seleccionando **Ficha** en el paseo.
- **Materiales** tiene 13 muestras orientativas. **Criterios y superficies** explica las medidas y permite descargar un CSV editable en una hoja de cálculo. La suma de los recintos interiores dibujados es de 1.065,00 m², incluidas escaleras e instalaciones. El balcón y la terraza este suman 140,28 m². Hay que volver a medir con el criterio de cómputo que corresponda a la parcela elegida.
- El botón **Descargar dosier PDF** proporciona 43 láminas A4 apaisadas. El archivo está también en `dist/Dosier-Villa-Sitges.pdf`. Acompáñalo de los dos PDF A3 de planos, de `Alzado sur.svg` y de `Cuadro de estancias.csv` si vas a trasladar el encargo. Para imprimir los planos elige tamaño real y verifica la escala gráfica.
- **Cuestiones abiertas**. La sala de instalaciones tiene 2,30 m de altura interior en el modelo. La cara inferior del vaso queda a −1,95 m y la cara superior del techo técnico a −1,96 m. El centímetro de separación gráfica debe resolverse junto con el espesor de las losas, la estanqueidad y los registros. También quedan pendientes el emplazamiento, el cálculo de los grandes vuelos, la acústica de los estudios y los pasos accesibles. El conjunto describe preferencias de diseño.

## Visor, planos y galería

- En **Explorar 3D**, arrastra con el botón izquierdo para girar, con el derecho para desplazar y utiliza la rueda para acercarte. El icono de capas abre plantas, cubierta y cortes en dos ejes. Restablece la vista para retirar los cortes. En la ayuda puedes desactivar oclusión ambiental y resplandor.
- El **Tour** enlaza 18 encuadres con movimientos de cámara. Puedes pausar y entrar a pie en la estancia que estás viendo.
- En **Planos**, elige una planta y selecciona cualquier habitación. Utiliza la rueda para ampliar y arrastra el plano ampliado. El PDF de **Conjunto** incluye parcela, sótano, planta baja, plantas +1 y +2 y cubierta. El SVG de conjunto presenta las cuatro plantas en una lámina. Se incluye un PDF amueblado ya exportado.
- En **Galería** abre cualquiera de las 24 vistas, selecciona **Comparar** y arrastra la división. La ficha permite descargar la imagen, su captura 3D y copiar los prompts. Las imágenes de IA son interpretaciones. Para comprobar un hueco, un material o una medida, consulta el modelo. Puede haber diferencias de encuadre, reflejos, mobiliario y vegetación.

## Fotografías

Abre la cámara en Explorar o Pasear. Ajusta el campo de visión y elige una salida. Se guarda sólo la escena. El encuadre se adapta a 16∶9, así que los bordes pueden cambiar si tu ventana tiene otras proporciones.

- Las capturas instantáneas permiten elegir 1600 × 900 o 3840 × 2160.
- El trazado progresivo a 3840 × 2160 usa la GPU. La preparación de la primera muestra puede tardar varios minutos. Ocho muestras sirven para previsualizar. Usa 32 o 96 para reducir el ruido. La fotografía progresiva recalcula la luz, los reflejos y las sombras. El agua, los vidrios, las partículas, el suelo y el brillo de los LED pueden verse diferentes al visor.
- Puedes cancelar con el botón del panel o Esc. Si hay cortes activos, retíralos primero. Ante falta de memoria gráfica o incompatibilidad con el trazador, selecciona **4K PNG**.

## Modelo y procedencia

La parcela mide 30 × 34 m. Las cotas del sótano, planta baja y plantas superiores son −3,00, +0,35, +3,85 y +7,10 m. La depuradora se ha situado a −4,35 m bajo el vaso de la piscina y se llega por el paso técnico del gimnasio. Las superficies se calculan sobre los contornos de las zonas modeladas. No equivalen a superficies legales construidas o útiles. El plano es conceptual.

La galería incluye 16 imágenes del proyecto original, entre ellas la fachada diurna de Gemini, y ocho interpretaciones nuevas. Se rehacen la piscina roja y el club. Se añaden la fachada nocturna, la piscina azul, la vista aérea y los tres baños que faltaban. La fachada nocturna toma como referencia directa la diurna y la piscina roja parte de la azul. Son variaciones generativas y pueden tener pequeños cambios en elementos secundarios. La imagen de Gemini muestra el acceso peatonal abierto y simplifica el ala derecha. El modelo conserva la ventana alta del baño de planta baja indicada en el encargo. La carpeta de desarrollo incluye una copia íntegra del original.

La vegetación, las viviendas vecinas y el mar componen un entorno mediterráneo conceptual. La navegación utiliza colisiones geométricas simplificadas. En elementos curvos, cerca de las hojas móviles o en huecos muy estrechos, puede haber diferencias de centímetros. La piscina simula el descenso por los peldaños y la flotación. Las escenas son una simulación local, sin conexión a equipos físicos.

## Recursos

En [los créditos del mobiliario](dist/collection/CREDITOS.txt) figuran los modelos de Poly Haven y Khronos, sus autores, las modificaciones y las licencias. No hay que instalar un editor 3D ni descargar modelos por separado.

Las texturas y los panoramas HDR de [Poly Haven](https://polyhaven.com/license) se distribuyen bajo CC0. Los nombres de los ficheros locales permiten identificar cada recurso. La tipografía combina Bodoni Moda y Manrope. Las licencias de bibliotecas y fuentes se incluyen en `dist/LICENCIAS.txt`. La aplicación y sus recursos se sirven desde la carpeta `dist`.
