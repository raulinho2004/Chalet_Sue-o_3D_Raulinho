# Informe Técnico — Motores Externos y Tuberías de Visualización Arquitectónica Avanzada

**Proyecto:** Villa Sitges Voladizo · Generación Next-Gen  
**Hardware de referencia:** NVIDIA GeForce RTX 3090 (24 GB VRAM) + compatibilidad con PCs modestos (*perfil Rendimiento*)  
**Estado:** Estudio técnico completado sin instalar motores externos ni migrar la aplicación web actual.

---

## 1. Resumen ejecutivo

Nuestra aplicación web actual basada en **Three.js (WebGL2) + 133 modelos GLB locales + 13 suites PBR 2K CC0 + GTAO + MSAA 4× + Bloom + PMREM interior + Path Tracer 4K progresivo con denoiser bilateral** ofrece hoy una combinación difícil de igualar en accesibilidad: se abre con un doble clic (`Abrir Villa Sitges.bat`), funciona **100 % en local sin dependencias externas**, escala desde portátiles básicos (*perfil Rendimiento*) hasta 2560 × 1440 a >60 FPS en la RTX 3090 (*perfil Ultra / Cinemático*), y conserva intactas las **192 interacciones domóticas, 33 asientos, 27 puertas/ventanas, 27 persianas/cortinas, planos 2D/técnicos y exportación a PDF/SVG**.

La pregunta clave es: **¿cuándo merece la pena dar el salto (o complementar) con motores como Unreal Engine 5, Twinmotion, Blender automatizado o WebGPU?**

| Solución | Salto visual en tiempo real | Compatibilidad PCs modestos | Conserva domótica, planos y web | Coste de mantenimiento | Veredicto |
|---|---|---|---|---|---|
| **Three.js WebGL2 actual (Next-Gen)** | Alto (ArchViz web de referencia + Path Tracer 4K) | Excelente (perfil *Rendimiento*) | 100 % nativa | Bajo | **Base óptima actual** |
| **Three.js + WebGPU / TSL** | Alto → Muy alto (compute shaders, SSR/GI futuros) | Buena (Chrome/Edge modernos) | 100 % nativa | Medio | **Evolución directa recomendada a corto plazo** |
| **Blender Headless (Python) + Lightmaps + gltf-transform (KTX2/Meshopt)** | **Muy alto** (rebotes Cycles horneados en la web actual) | **Excelente** (las texturas horneadas cuestan ~0 GPU extra) | 100 % nativa | Medio | **Mejor relación salto visual / esfuerzo** |
| **Twinmotion (Epic Games)** | Muy alto (Lumen en tiempo real, materiales y vegetación de cine) | Mala en local (requiere GPU dedicada) o Cloud de pago | Parcial (sin planos técnicos 2D ni domótica personalizada) | Bajo-Medio | **Ideal como complemento para vídeo/renders de promotora** |
| **Unreal Engine 5 (Lumen + Nanite)** | **Máximo** (fotorrealismo interactivo a 60 FPS en RTX 3090) | Imposible en local en PC patata (requiere *Pixel Streaming*) | Hay que reescribir toda la lógica en Blueprints/C++ | Muy alto | **Solo si se busca una app Windows dedicada 100 % fotorrealista** |

---

## 2. Análisis detallado por plataforma y herramienta

### 2.1. WebGPU + Three.js Shading Language (TSL)

* **Qué es:** El sucesor moderno de WebGL2 integrado ya en Chrome y Edge sobre Direct3D 12 / Vulkan. Three.js r184 incluye `WebGPURenderer` y `TSL` (nodos de shaders compilados a WGSL).
* **Ventajas:**
  * Reduce drásticamente el overhead de CPU por *draw call*, permitiendo escenas con cientos de muebles detallados a mayor FPS estable.
  * Abre la puerta a **Screen Space Reflections (SSR) de alta calidad**, **GTAO/SSGI basado en Compute Shaders**, y gestión avanzada de luces sin los límites de *uniforms* de WebGL2.
  * Mantiene el 100 % del proyecto dentro de la misma web interactiva, sin instalaciones para tus amigos o arquitectos.
* **Inconvenientes:**
  * Varios *addons* críticos que usamos hoy (`three-gpu-pathtracer`, `Reflector` personalizado con shader GLSL inyectado y el `onBeforeCompile` del parquet) aún requieren reescritura a TSL para funcionar al 100 % bajo WebGPU sin regresiones.
  * En equipos antiguos con GPU integrada vieja (PCs patata sin soporte D3D12 completo), el navegador cae al backend WebGL2 igualmente.
* **Posibilidad real de integración:** **Muy alta (6-12 meses).** En cuanto `three-gpu-pathtracer` madure su backend WebGPU, migrar `stage.js` a `WebGPURenderer` con *fallback* automático a WebGL2 será un paso limpio.

---

### 2.2. Blender mediante automatización (Headless Python) + Iluminación precalculada (Lightmaps)

* **Qué es:** Usar Blender en modo consola (`blender --background --python script.py`), **sin que tengas que abrir la interfaz ni modelar nada a mano**, como un compilador offline de activos e iluminación para nuestra web.
* **Qué aportaría exactamente a Villa Sitges Voladizo:**
  1. **Lightmaps horneados con Cycles (Global Illumination real):** Blender puede renderizar con trazado de rayos Cycles la luz indirecta real de las 34 estancias (rebotes cálidos en el nogal, oclusión real en esquinas, sombras suaves de ventanas y tiras LED) en mapas `lightMap` 2K por planta. Nuestra web ya soporta `uv1` + `lightMap` (`src/materials.js`), así que cargaríamos esos mapas directamente en Three.js.
  2. **Salto visual brutal SIN penalizar PCs patata:** Un *lightmap* horneado en Cycles se ve casi como un render de Corona/V-Ray y cuesta prácticamente **cero GPU en tiempo real** — funcionaría igual de bonito en un portátil antiguo que en la RTX 3090.
  3. **Conversión automática de OBJ/FBX/BLEND a GLB:** Permite incorporar modelos gratuitos de 3dsky, CGTrader, TurboSquid o BlenderKit que solo existen en `.blend` o `.fbx`, re-horneando sus texturas a PBR glTF 2.0 limpio.
  4. **Decimación inteligente y generación de LODs:** Crear automáticamente versiones `LOD0` (ultra para RTX 3090) y `LOD1` (ligera para perfil *Rendimiento*) de los superdeportivos y mobiliario complejo.
* **Inconvenientes:**
  * Requiere instalar Blender (gratuito, ~350 MB, código abierto) solo en el PC de desarrollo cuando se quieran re-hornear escenas.
  * Los *lightmaps* estáticos son fijos para una escena lumínica concreta (se suele hornear 1 juego para *Día* y 1 juego para *Noche/Atardecer*, combinándolo con luces dinámicas puntuales para los interruptores).
* **Veredicto:** **La mejor vía si en una futura fase quieres acercarte aún más a Corona/Blender Cycles sin abandonar tu web interactiva ni excluir a PCs modestos.**

---

### 2.3. Herramientas CLI de optimización geométrica y texturas (`gltf-transform`, `gltfpack` / Meshopt, Draco, KTX2 Basis Universal)

* **Qué son:** Utilidades ligeras de línea de comandos (Node/C++) que comprimen y optimizan los 133 GLB y las 13 suites PBR sin tocar el aspecto visual.
* **Impacto técnico medible:**
  * **Draco** *(ya activado en nuestro proyecto mediante decodificador WASM local en `public/draco/`)*: reduce entre un 60 % y un 85 % el tamaño en disco de mallas densas como el Bugatti Chiron, Ferrari 12Cilindri y mobiliario orgánico.
  * **Meshopt (`EXT_meshopt_compression`)**: descompresión aún más rápida que Draco en CPU (ideal para PCs modestos) y reordena los índices de vértices para maximizar la caché de GPU.
  * **KTX2 + Basis Universal (`ETC1S` para albedo / `UASTC` para normal maps)**: hoy las texturas JPG/PNG se descomprimen en VRAM a RGBA sin compresión (una textura 2K ocupa ~16 MB de VRAM). Con KTX2, las texturas permanecen comprimidas en VRAM (BC7 en la RTX 3090, ~4× menos VRAM y carga casi instantánea).
* **Inconvenientes:** Necesita compilar/instalar la herramienta nativa `KTX-Software` (`toktx`) y añadir el decodificador `basis_transcoder.wasm` (~450 KB locales).
* **Veredicto:** **Muy recomendable** si el catálogo crece por encima de 250 modelos o si se añaden texturas 4K masivas.

---

### 2.4. Twinmotion (Epic Games — Gratis para uso personal/no comercial)

* **Qué es:** Motor de visualización arquitectónica en tiempo real de Epic Games basado en Unreal Engine 5, con interfaz directa orientada a arquitectos.
* **Ventajas:**
  * **Lumen** (iluminación global dinámica en tiempo real) y **Path Tracer integrado** que aprovechan al 100 % los 24 GB de VRAM de tu RTX 3090.
  * Biblioteca integrada gigantesca de vegetación mediterránea (olivos hiperrealistas, césped 3D con viento), agua volumétrica con cáusticas reales, materiales arquitectónicos de Quixel Megascans y cielos físicos con nubes volumétricas.
  * Exporta **vídeos cinematográficos 4K**, panorámicas 360° y ejecutables *Twinmotion Presenter*.
* **Inconvenientes:**
  * No se integra dentro de nuestra web interactiva local (es una aplicación nativa aparte de varios GB).
  * No dispone de nuestros planos técnicos interactivos 2D/SVG/PDF, cuadro de superficies ni la lógica domótica específica de 192 puntos.
  * El ejecutable *Presenter* exige GPU potente para correr con fluidez; compartirlo con amigos en PCs patata requiere *Twinmotion Cloud* (dependencia externa de servidores).
* **Posibilidad real de integración:** Podemos añadir en el futuro un botón/script de **exportación directa de la villa completa a `.glb` único** (`GLTFExporter` de Three.js) para importarlo en 1 clic dentro de Twinmotion y generar allí un vídeo promocional 4K o renders adicionales para la galería de nuestra web.

---

### 2.5. Unreal Engine 5 (Lumen + Nanite + Ray Tracing)

* **Qué es:** El estándar absoluto de fotorrealismo interactivo en tiempo real a nivel mundial.
* **Ventajas:**
  * **Nanite** permite millones de polígonos reales (superdeportivos, vegetación foliar, arrugas textiles de camas y sofás, grifería) sin LODs manuales y a >60 FPS en 1440p con tu RTX 3090 + DLSS.
  * **Lumen Hardware Ray Tracing** resuelve iluminación global con múltiples rebotes y reflejos en tiempo real sobre mármoles, espejos, piscinas y cristales sin ningún truco de aproximación.
  * Acceso directo al ecosistema **Fab / Quixel Megascans**.
* **Inconvenientes:**
  * Instalación pesada (~45–60 GB en disco) y proyectos compilados de varios gigabytes.
  * **Incompatible de forma nativa con PCs patata:** un amigo sin tarjeta gráfica dedicada no podría abrir el ejecutable de UE5 (solo podría verlo mediante *Pixel Streaming* emitido desde tu propio PC o servidores en la nube de pago).
  * Migrar toda la experiencia actual (planos interactivos, comparadores, 192 interruptores, ventanas/persianas/cortinas, dosier PDF de 43 páginas, modo tour y 5 perfiles gráficos) supondría construir una aplicación independiente en C++/Blueprints.
* **Posibilidad real de integración:** Igual que Twinmotion, la estrategia más inteligente **no es sustituir la web**, sino usar un exportador `.glb`/`.fbx` desde nuestra arquitectura para crear una **versión «Showroom RTX 3090» en UE5/Twinmotion** como complemento exclusivo en tu PC, manteniendo la web actual como herramienta universal, ligera y compartible con arquitectos y amigos.

---

## 3. Hoja de ruta recomendada (si decides dar el siguiente paso)

1. **Hoy (0 instalaciones):** Seguir disfrutando y compartiendo esta versión **Next-Gen Web** (133 GLBs, 13 suites PBR 2K, 5 perfiles gráficos desde PC patata hasta RTX 3090, Path Tracer 4K con denoiser).
2. **Siguiente salto con mayor retorno (sin salir de la web):**
   * **A)** Exportar la arquitectura a `.glb`, hornear **Lightmaps 2K en Blender Cycles (Python headless)** para Día y Noche, y comprimir texturas a **KTX2 + Meshopt**. Resultado: estética casi de Blender Cycles/Corona dentro del navegador a >90 FPS incluso en PCs modestos.
3. **Salto «Showroom cinematográfico» exclusivo para tu RTX 3090:**
   * **B)** Importar el `.glb` maestro de la villa en **Twinmotion** (aprovechando tu cuenta de Epic Games) para sacar un tour en vídeo 4K/60 FPS y panorámicas 360° con Lumen + vegetación Megascans, o en **Unreal Engine 5** si quieres un ejecutable Windows fotorrealista con Hardware Ray Tracing.
