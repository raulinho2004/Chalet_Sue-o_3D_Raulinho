# Fase A — 3 Propuestas de Planos Planta Estilo Idealista + Maqueta 3D Exterior

¡Ya tienes listas las **3 propuestas arquitectónicas completas**, diseñadas a partir de tus **11 fotos de referencia**, tu descripción completa de las **4 plantas + jardín** y las medidas reales de tus **43 mods** (`Immersive Vehicles`, `Pool Table 3×5`, `Ping Pong 4×7`, `Foosball`, `GamingDeco`, `MOA Decor`, `WATERFrAMES`, `MrCrayfish`, `Macaw's`, `Chipped`)!

---

## 1. Cómo abrir el Visor Interactivo de las 3 Propuestas

Pulsa **`Windows + R`**, pega esta ruta y dale a **Enter** (o haz doble clic en [planos-chalet.html](minecraft-dream-chalet/planos-chalet.html)):

```
minecraft-dream-chalet\planos-chalet.html
```

### Qué puedes hacer dentro de la web
- **Arriba a la derecha:** cambia entre **Propuesta 1**, **Propuesta 2** y **Propuesta 3** al instante.
- **Barra de plantas:**
  - **`📐 Las 4 Plantas (2×2)`** para ver toda la casa de un vistazo estilo inmobiliaria, o entra en cada planta en grande (`-1`, `0`, `+1`, `+2`).
  - **`🏛️ Vista 3D Exterior (Volúmenes)`:** gira **360°** la maqueta 3D real de cada propuesta (con botón **`🌙 Noche (LEDs)`** para ver la piscina negra iluminada y las cristaleras!). *(Nota: el generador de imágenes IA dio saturación 503 en servidor hoy, así que te he integrado directamente esta maqueta 3D interactiva 100% fiel a las medidas reales de cada plano).*
- **Haz clic en cualquier habitación del plano 2D:** verás a la derecha sus **medidas exactas en bloques de Minecraft**, su **equivalencia real en m²** (escala `1,5:1`) y la **lista exacta de tus mods** previstos para esa sala.
- **Casillas arriba:** activa/desactiva el **mobiliario a escala**, la **cuadrícula 1×1 de bloques** y la **alineación vertical** (que demuestra que la escalera coincide 4/4 y la depuradora cae 100% debajo de la piscina negra).

---

## 2. Comparativa Rápida de las 3 Propuestas

| Característica | Propuesta 1: **Villa Sitges Voladizo** | Propuesta 2: **Villa L-Mediterránea & Pabellón** | Propuesta 3: **Villa Doble Altura & Patio Blanco** |
| :--- | :--- | :--- | :--- |
| **Inspiración directa** | Refs. 1, 3 y 8 *(voladizos blancos + núcleo oscuro)* | Refs. 2, 4 y 5 *(planta en L + pérgola de lamas)* | Refs. 6, 7 y 3 *(columnas blancas + deck madera)* |
| **Parcela (bloques)** | `56 × 66` blq | `58 × 64` blq | `60 × 62` blq |
| **Muro exterior** | Negro pizarra profunda + coronación blanca | Blanco moderno + portón negro | Blanco costero + detalles negros |
| **Garaje (2 cochazos)** | `14 × 13` blq *(delante izquierda)* | `14 × 14` blq *(delante izquierda)* | `14 × 12` blq *(delante derecha, pegado a cocina/trastero)* |
| **Mega Salón-Cocina 5.1** | `34 × 14` blq *(Oeste→Este, techo 5 blq)* | `16 × 34` blq *(Sur→Norte, techo 5 blq)* | `39 × 15` blq *(Este→Oeste, **DOBLE ALTURA 10 blq** en sofá/TV!)* |
| **Porche BBQ / Chill-Out** | Integrado bajo el Gran Balcón en L de P1 | **Pabellón semi-independiente** con pérgola junto a piscina | Pórtico de columnas blancas bajo balcón + gran deck madera |
| **Piscina Negra + Jacuzzi** | `22 × 10` blq — **LED Azul Eléctrico** | `16 × 12` blq — **LED Rojo Neón** | `26 × 8` blq alargada — **LED Azul Hielo** |
| **Escalera Protagonista** | **Pecera gigante vertical** (3 pisos) | **Línea LED vertical** en la rótula de la L | **Galería acristalada + Mega Cuadro HD** vertical |
| **Sótano (Juegos / Gym)** | Juegos `20×18` + Gym `20×14` + Aseo + Depuradora | Juegos `16×26` *(colosal)* + Gym `18×18` + Aseo + Depuradora | Juegos `18×20` + Gym `18×20` *(100% simétricos)* + Aseo + Depuradora |
| **Planta +1 (4 salas)** | Audiovisual `15×16` *(mayor)*, Música `15×12`, Invitados+baño `216 blq²`, Gaming `10×12` en voladizo | Audiovisual `16×16` *(mayor)*, Música `16×12`, Invitados+baño `248 blq²`, Gaming `11×10` | Vacío Doble Altura + Audiovisual `14×16` *(mayor)*, Invitados+baño `196 blq²`, Música `15×12`, Gaming `12×11` |
| **Planta +2 (Mega Suite)** | Suite desplazada oeste + **Mega Terraza en L** mirando piscina y calle | Suite en brazo este + **Mega Terraza Oeste descomunal (`25×28` blq!)** | Suite escultórica este + **Mega Terraza Solárium Oeste (`21×34` blq)** |

---

## 3. Verificación Matemática Pasada (`0` errores)

Se ejecutó validación automatizada sobre [proposals-data.js](minecraft-dream-chalet/proposals-data.js) y auditoría HTML sobre [planos-chalet.html](minecraft-dream-chalet/planos-chalet.html):
- **0 solapamientos** entre estancias en las 12 plantas diseñadas (`3 propuestas × 4 plantas`).
- **Alineación vertical 4/4:** el hueco de la escalera coincide al bloque exacto en Planta `-1`, `0`, `+1` y `+2` en las 3 propuestas.
- **Realismo hidráulico 100%:** en las 3 propuestas, la **Sala de Máquinas / Depuradora** de Planta `-1` queda **100% contenida debajo del rectángulo de la Piscina Negra** de Planta `0`.
- **Lavandería ↔ Tendedero:** la lavandería siempre da a muro exterior pegada al tendedero cubierto.
- **Restricciones de Planta 1 cumplidas al 100%:** Estudio Audiovisual = sala más grande y sin balcón; Estudio de Música = sin balcón; Invitados y Gaming = con salida directa al Gran Balcón en L; baño en suite en Invitados + baño compartido con ducha para tus 3 salas.

---

## 4. Siguiente Paso (Tu Decisión)

> [!IMPORTANT]
> Abre [planos-chalet.html](minecraft-dream-chalet/planos-chalet.html), revisa las **3 propuestas** (las 4 plantas 2D + la vista 3D exterior de cada una) y dime:
> 1. **¿Qué propuesta te gusta más (`1`, `2` o `3`)?**
> 2. **¿Qué detalles te gustaría mezclar o cambiar** antes de pasar a la **Fase B**? *(Por ejemplo: "Me quedo con la Propuesta 1 pero ponme la piscina LED roja y el pabellón BBQ de la 2", o "Quiero la Propuesta 3 pero con el muro negro de la 1")*.
