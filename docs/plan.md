# Villa Sitges Voladizo — Experiencia 3D de lujo

## 1. Objetivo y diagnóstico

Convertir tu proyecto en una experiencia de arquitectura residencial de alta gama, con una presentación digna de una promotora de lujo y la posibilidad de **vivir virtualmente dentro de tu propia casa**.

He revisado el proyecto, el megaprompt, las 16 reglas de diseño, los 56 constructores de mobiliario, los 18 renders y sus respectivas capturas originales del visor.

La auditoría existente pasa correctamente, aunque he encontrado problemas que requieren una revisión más profunda.

| Elemento | Situación actual | Mejora prevista |
|---|---|---|
| Render 3D | Interiores sobreexpuestos y materiales planos | Iluminación física y materiales realistas |
| Piscina | El terreno tapa la superficie del agua | Vaso profundo con reflejos y LEDs sumergidos |
| Navegación | Movimiento libre sin colisiones | Paseo real en primera persona |
| Mobiliario | Geometrías excesivamente rectangulares | Modelos detallados, textiles y acabados |
| Renders IA | Algunas diferencias con la distribución | Colección revisada de 24 imágenes |
| Planos | Representación esquemática | Planos arquitectónicos amueblados |
| Web | Interfaz técnica con muchos controles | Presentación inmobiliaria premium |

**El proyecto original de Antigravity permanecerá intacto.** La nueva versión se desarrollará en `[carpeta de la villa]`.

## 2. Reconstrucción gráfica y arquitectónica

### Motor gráfico Ultra

- Migrar desde Three.js r128 a Three.js r181, con módulos modernos, Vite y dependencias locales.
- Incorporar materiales PBR con texturas de alta resolución, relieve, rugosidad, reflejos y escala física.
- Utilizar recursos con licencia abierta de [Poly Haven](https://polyhaven.com/license), complementados con materiales y modelos propios.
- Implementar sombras suaves, oclusión ambiental, reflejos selectivos, iluminación indirecta precalculada y resplandor sutil en los LEDs.
- Recrear una urbanización costera mediterránea con chalets vecinos, aceras, vegetación cuidada y horizonte marítimo.
- Incorporar transiciones entre día, atardecer, hora azul y noche.

### Modo fotografía 4K

Añadir un modo independiente de renderizado progresivo mediante [three-gpu-pathtracer para WebGL2](https://github.com/gkjohnson/three-gpu-pathtracer/tree/v0.0.24), con iluminación y reflejos calculados mediante trazado de rayos.

Permitirá encuadrar cualquier rincón, ajustar la cámara y descargar fotografías de **3840 × 2160 píxeles**, sin interfaz. Incluirá indicador de progreso, cancelación y captura convencional alternativa si el dispositivo presenta incompatibilidades.

### Interiorismo de lujo vivido

Mantener íntegramente tu distribución, estética y materiales, enriqueciendo cada espacio con detalles específicos.

| Zona | Mejoras principales |
|---|---|
| Fachada | Pizarra texturizada, juntas, carpinterías, iluminación rasante y voladizos |
| Piscina y jardín | Agua oscura con ondas, profundidad, desbordamiento, burbujas, olivos y césped detallado |
| Cocina | Nero Marquina, electrodomésticos, cafetera, vajilla, utensilios y taburetes |
| Salón | Sofá acolchado, costuras, mantas, alfombra, arte, OLED y chimenea animada |
| Garaje | Superdeportivos con carrocerías curvas, interiores, llantas, frenos y cargadores |
| Escalera | Cuarzo, vidrio ahumado, iluminación individual y galería artística |
| Club VIP | Billar, pinballs, futbolín, minibar equipado, DJ y luces ambientales |
| Gimnasio | Máquinas completas, pesas, espejos funcionales y patio inglés iluminado |
| Estudios | Equipamiento audiovisual, instrumentos, cableado y ordenadores detallados |
| Gaming | Kallax turquesa, coleccionables, tres monitores curvos y RGB naranja |
| Dormitorios | Ropa de cama con pliegues, cabeceros, iluminación indirecta y textiles |
| Vestidor | Ropa, zapatos, relojes, accesorios y vitrinas iluminadas |
| Cinco baños | Sanitarios curvos, griferías, espejos, toallas, cosmética y mamparas |
| Terraza | Pérgola, mobiliario exterior, chimenea central y vistas mediterráneas |

También se completarán lavandería, trastero, distribuidores, instalaciones y cubierta solar.

## 3. Paseo en primera persona y domótica

### Explorar la casa

El paseo comenzará delante del acceso peatonal y permitirá recorrer la parcela y las cuatro plantas de forma continua.

| Control | Acción |
|---|---|
| WASD | Caminar |
| Ratón | Mirar alrededor |
| Mayús | Caminar más rápido |
| E | Interactuar |
| M | Abrir minimapa |
| F | Pantalla completa |
| Esc | Liberar el ratón y mostrar controles |

Se implementarán colisiones con paredes, cristales, muebles y puertas, movimiento independiente de los FPS, escaleras transitables, altura de ojos realista y recuperación de posición si el visitante queda bloqueado.

### Interacciones y simulación ampliada

- Abrir puertas, correderas, portones, armarios y cajones.
- Accionar persianas y cortinas individualmente o por estancia.
- Encender luces, televisores, chimeneas y equipos de sonido.
- Sentarse en sofás, sillas y tumbonas.
- Entrar en la piscina y utilizar el jacuzzi con hidromasaje.
- Activar ordenadores, iluminación de estudio, equipos DJ y recreativas mediante animaciones ambientales.
- Controlar independientemente los dos accesos del garaje.
- Incorporar sonido espacial opcional con pasos, agua, puertas, fuego y equipos electrónicos.

La domótica será una simulación local dentro de la vivienda.

### Escenas inteligentes

| Escena | Comportamiento |
|---|---|
| Bienvenida | Entrada iluminada, persianas abiertas y ambiente cálido |
| Cine | Cortinas cerradas, OLED encendida, chimenea y luz ambiental |
| Fiesta | Club activo, DJ, bola de discoteca y LEDs RGB |
| Trabajo / Directo | Estudios encendidos e iluminación técnica |
| Spa | Jacuzzi, iluminación suave y ambiente relajante |
| Noche | Fachada iluminada, piscina roja y luces interiores cálidas |
| Todo apagado | Desactivación general de equipos e iluminación |

## 4. Nueva web, galería y planos

### Presentación inmobiliaria

La web abrirá con una fotografía protagonista de la villa, tipografía editorial elegante, composición limpia y una paleta de negro, blanco y tonos cálidos.

Incluirá seis experiencias conectadas.

- **La Villa**, presentación fotográfica y recorrido por sus características.
- **Explorar 3D**, visor orbital con cámaras, plantas, cortes y alzados.
- **Pasear**, exploración interactiva en primera persona.
- **Tour cinematográfico**, recorrido automático con movimientos suaves, pausas y capítulos.
- **Planos**, navegación arquitectónica interactiva.
- **Galería**, fotografías a pantalla completa con comparación entre render y modelo.

Los controles técnicos permanecerán accesibles mediante paneles desplegables. Se conservarán las funcionalidades actuales de captura, cámaras, filtros y copia de prompts.

### Galería de 24 renders

Conservar las mejores imágenes actuales y utilizar ImageGen para regenerar aquellas que presenten problemas de fidelidad o calidad. Tendrán especial atención la fachada principal, el club VIP y la piscina.

Añadir seis fotografías nuevas.

1. Fachada principal nocturna con iluminación arquitectónica.
2. Piscina volcánica con LED azul eléctrico.
3. Vista aérea de toda la parcela.
4. Aseo de cortesía del sótano.
5. Baño compartido de los estudios.
6. Baño privado de invitados.

Cada fotografía nueva partirá de una captura del modelo actualizado. Se comprobarán manualmente perspectiva, distribución, ventanas, mobiliario y materiales antes de incorporarla. Los originales quedarán archivados.

La galería permitirá comparar mediante un deslizador cada imagen con su referencia 3D y entrar directamente en la estancia correspondiente.

### Planos arquitectónicos

- Cuatro plantas, parcela completa y cubierta solar.
- Dos estilos de visualización, técnico y comercial amueblado.
- Muros, puertas con arcos de apertura, cristaleras, mobiliario, cotas y superficies.
- Zoom, navegación, selección de habitaciones y posición del visitante.
- Exportación SVG y PDF.
- Corrección de las asociaciones erróneas entre estancias, cámaras e imágenes.

## 5. Arquitectura técnica, entrega y validación

**Implementación por fases**

1. Crear la copia independiente, conservar los datos originales y corregir la geometría.
2. Reconstruir materiales, iluminación, entorno y mobiliario.
3. Implementar navegación, colisiones, interacciones y domótica.
4. Desarrollar la presentación web, los planos y el modo fotografía.
5. Actualizar los renders utilizando el modelo definitivo.
6. Optimizar, probar y preparar el lanzamiento local.

La geometría, los planos, las colisiones y las cámaras compartirán una única descripción métrica de la vivienda. Se conservarán los identificadores existentes y se ampliarán con puertas, objetos interactivos, posiciones de acceso y estados domóticos.

**Criterios de aceptación**

- Recorrer las 34 zonas registradas y las cuatro plantas sin atravesar elementos sólidos.
- Verificar las 16 reglas arquitectónicas originales y los cinco baños equipados.
- Comprobar las 24 imágenes, sus cámaras y sus referencias.
- Probar todas las escenas, interacciones y exportaciones.
- Medir el rendimiento en tu RTX 3090 con el objetivo de alcanzar 60 FPS a 2560 × 1440 durante el paseo, ajustando la optimización según las mediciones reales.
- Verificar las fotografías 4K y el funcionamiento en Chrome y Edge.
- Entregar un lanzador de Windows `Abrir Villa Sitges.bat` que inicie el servidor local y abra automáticamente la web.

**Decisiones acordadas y supuestos**

- Prioridad gráfica máxima para PC.
- Estética de lujo vivido, manteniendo las reglas del proyecto original.
- La depuradora bajará a una cota aproximada de −4,35 m, con acceso escalonado desde el sótano, para resolver su interferencia con la piscina.
- Las medidas del modelo tendrán prioridad sobre las cifras contradictorias de superficie del dossier. Los planos seguirán siendo una representación conceptual.
- El fotorrealismo del paseo y la velocidad del render progresivo se evaluarán sobre el equipo real.
- La vivienda funcionará localmente, sin publicación pública ni dependencia de servicios externos durante la visita.

**El resultado buscado es poder llegar a tu chalet, abrir la puerta, recorrerlo entero, encender el cine, visitar tus estudios y terminar la noche en la terraza o en el jacuzzi, reconociendo en todo momento la casa que diseñaste.**
