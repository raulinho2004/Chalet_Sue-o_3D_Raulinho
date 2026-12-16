/* ============================================================================
 * Villa Sitges Voladizo — Fuente Única de Verdad (Arquitectura Real en Metros)
 * Parcela: 30.0 m (E-O) × 34.0 m (N-S) = 1.020 m² | 4 plantas. Las superficies se calculan en site.js.
 * Coordenadas reales en metros:
 *   X: 0.0 (Oeste) -> 30.0 (Este)
 *   Z: 0.0 (Norte, Jardín Trasero / Piscina) -> 34.0 (Sur, Calle Residencial)
 *   Y: -3.00 (P-1), 0.00 (Jardín), +0.35 (P0 zócalo), +3.85 (P+1), +7.10 (P+2), +10.45 (Azotea)
 * ============================================================================ */
window.VILLA_REAL_DATA = {
  meta: {
    name: "Villa Sitges Voladizo",
    subtitle: "Residencia Unifamiliar Contemporánea de Obra Nueva · Costa de Barcelona",
    location: "Urbanización Costera Residencial (Sitges / Castelldefels)",
    plotW: 30.0,
    plotD: 34.0,
    plotArea: 1020,
    originalDossier: {builtArea:618, terraceArea:168},
    floorsCount: 4,
    bedrooms: "2 Suites (Mega Suite P+2 + Suite Invitados P+1)",
    bathrooms: "4 Baños completos con ducha + 1 Aseo Sótano",
    creativeStudios: "3 Estudios (Audiovisual Croma + Música + Gaming Teal & Orange)",
  },

  levels: [
    { id: "all",  label: "🏠 Villa Completa",  short: "Todo",     y: 0.0,   h: 13.5, desc: "Vista completa de la parcela de 1.020 m² y las 4 plantas arquitectónicas." },
    { id: "f-1",  label: "🎱 Planta -1 (Sótano)", short: "P-1 (-3.0m)", y: -3.00, h: 2.85, desc: "Sótano de lujo: Club VIP/Juegos/DJ/Bar (99 m²), Gimnasio con patio inglés acristalado (71 m²), Aseo cortesía y Cuarto Depuradora 100% bajo la piscina." },
    { id: "f0",   label: "🛋️ Planta 0 (Día)",   short: "P0 (+0.35m)", y: 0.35,  h: 3.20, desc: "Zócalo elevado +35 cm: Eje lineal sagrado Cocina-Isla-Comedor-Salón Cine 5.1 (137 m²), Garaje 2 superdeportivos (izq.), Recibidor, Escalera blanca volada, Lavandería ↔ Tendedero, Almacenaje y Aseo + Ducha (der.)." },
    { id: "f1",   label: "🎮 Planta +1 (Estudios)", short: "P+1 (+3.85m)", y: 3.85,  h: 2.90, desc: "3 estudios agrupados sin pasillos muertos: Audiovisual con ciclorama croma curvo (57 m²), Música ampliado + cabina (60 m²), Gaming Teal & Orange (35 m²), Habitación Invitados ampliada con baño barrera acústica y Gran Balcón Norte." },
    { id: "f2",   label: "👑 Planta +2 (Suite)", short: "P+2 (+7.10m)", y: 7.10,  h: 3.00, desc: "Planta exclusiva propietario: Mega Dormitorio (55 m², pared Norte sólida para OLED 85\"), Mega Baño Spa (ducha Calacatta con ventanita alta privada + bañera exenta), Mega Vestidor en U cristal ahumado y Mega Terraza Este continua (85 m²)." },
    { id: "roof", label: "☀️ Cubierta Solar",   short: "Azotea",   y: 10.45, h: 1.20, desc: "Cubierta plana minimalista blanca con peto perimetral y 2 filas de placas solares monocristalinas negras de perfil bajo." },
  ],

  // 18 Renders Fotorrealistas de Obra Nueva (vinculados a plantas, salas y cámaras 3D)
  renders: [
    {
      id: "r01", file: "./renders/01_exterior_calle_dia.jpg",
      title: "Fachada Principal Calle Sur — Día Mediterráneo",
      floor: "f0", roomId: "ext_front", camId: "ext_front", category: "Exterior",
      lighting: "Día soleado mediterráneo",
      desc: "Fachada principal Sur 100% simétrica por ejes verticales y con mayor contraste en porcelánico pizarra negra antracita: a la izquierda, portón doble batiente motorizado en valla y puerta seccional doble real en pórtico negro de garaje alineada exactamente bajo las ventanas medianas de Audiovisual (3,0×1,15 m) y Mega Vestidor (3,0×0,85 m sobre armarios); en el centro, puerta pivotante maciza sin cristales alineada bajo Baño P+1 (2,5×1,15 m) y Recibidor P+2 (2,5×1,75 m) unidos por bandas horizontales negras; torre escalera con laterales negros finos y gran vidrio oscuro opaco (sin madera).",
      materials: ["SATE Blanco Mate", "Bandas Pizarra Negra Antracita", "Doble Portón + Seccional Garaje", "Escalera Vidrio Oscuro Opaco", "Simetría Vertical 3 Plantas"]
    },
    {
      id: "r02", file: "./renders/02_exterior_piscina_atardecer.jpg",
      title: "Fachada Norte, Piscina Negra LED y Jacuzzi — Hora Azul",
      floor: "f0", roomId: "ext_pool", camId: "ext_pool", category: "Exterior",
      lighting: "Hora azul al atardecer + LEDs",
      desc: "Piscina de 11×4,8 m revestida en piedra volcánica negra mate con agua oscura profunda de efecto espejo, 4 escalones progresivos sumergidos visibles y tira LED roja sumergida recorriendo el perímetro y peldaños (alternable a azul), jacuzzi desbordante anexo, zócalo de +35 cm con 2 peldaños flotantes LED, Porche BBQ con listones 3D de nogal y fachada Norte escalonada.",
      materials: ["Piedra Volcánica Negra Profunda", "Tira LED Sumergida Roja / Azul", "Zócalo +35 cm LED 2700K", "Vidrio Laminado Gris Ahumado", "Techo Listones 3D Nogal"]
    },
    {
      id: "r03", file: "./renders/03_porche_bbq_jardin.jpg",
      title: "Porche BBQ Cubierto y Chill-Out Exterior",
      floor: "f0", roomId: "ext_porch", camId: "ext_porch", category: "Exterior",
      lighting: "Luz dorada de tarde",
      desc: "Porche de 16×4 m integrado bajo el voladizo de Planta +1: techo en listones de madera tecnológica oscura con vigas y focos 2700K, cocina exterior completa en granito negro con barbacoa de obra, mesa comedor exterior para 6–8 personas, zona chill-out y conexión directa al salón mediante ventanal de hoja oculta.",
      materials: ["Listones Nogal Tecnológico", "Granito Negro Mate Exterior", "Porcelánico Antideslizante Claro", "Pilares Pizarra Antracita"]
    },
    {
      id: "r04", file: "./renders/04_recibidor_escalera_4pisos.jpg",
      title: "Recibidor Principal y Escalera Volada de 4 Plantas",
      floor: "f0", roomId: "p0_foyer", camId: "p0_stairs", category: "Planta 0",
      lighting: "Luz natural + LED vertical 2700K",
      desc: "Escalera escultórica en U (sin acuario para cero mantenimiento): peldaños volados en piedra blanca/cuarzo con tira LED bajo cada huella, barandillas de vidrio laminado gris ahumado y pared continua de 4 alturas en porcelánico pizarra negra atravesada por una línea LED vertical de 4 pisos y galería de arte gran formato.",
      materials: ["Parquet Laminado Gris Claro-Medio XL", "Peldaños Volados Cuarzo Blanco", "Pared 4 Pisos Pizarra Negra", "Vidrio Laminado Gris Ahumado", "Línea LED Vertical 4 Alturas"]
    },
    {
      id: "r05", file: "./renders/05_cocina_isla_comedor.jpg",
      title: "Cocina en L Negro Mate, Isla Nero Marquina y Comedor",
      floor: "f0", roomId: "p0_living", camId: "p0_kitchen", category: "Planta 0",
      lighting: "Luz mediterránea + 4000K cocina",
      desc: "Inicio del eje lineal sagrado de 18×7,6 m: mobiliario sin tiradores negro mate antihuellas, encimera e isla escultórica en cascada de mármol negro Nero Marquina con vetas blancas, inducción orientada hacia la TV, campana negra minimalista, nevera americana integrada, comedor para 8–10 personas y vista directa al salón cine y a la piscina.",
      materials: ["Laca Fenix Negro Mate sin Tiradores", "Mármol Nero Marquina Vetas Blancas", "Parquet Gris Claro-Medio XL", "Campana Minimalista Negra"]
    },
    {
      id: "r06", file: "./renders/06_salon_cine_51.jpg",
      title: "Gran Salón Cine 5.1 y Chimenea Lineal Panorámica",
      floor: "f0", roomId: "p0_living", camId: "p0_living", category: "Planta 0",
      lighting: "Escena Cine 2700K atardecer",
      desc: "Mega sofá modular en L gris perla/marengo con 2 altavoces traseros 5.1, mesa de centro Nero Marquina y pared protagonista Este 100% sólida en porcelánico pizarra negra con 2 columnas salientes iluminadas, OLED 98\", mueble flotante con chimenea lineal panorámica de vapor/bioetanol, 3 altavoces frontales 5.1 y cortinas blackout motorizadas ocultas.",
      materials: ["Porcelánico Pizarra Negra con Relieve", "Chimenea Lineal Vapor/Bioetanol", "Sofá Modular Gris Perla", "Sistema Hi-Fi 5.1 Integrado", "Foseado LED 2700K KNX"]
    },
    {
      id: "r07", file: "./renders/07_garaje_superdeportivos.jpg",
      title: "Garaje de Lujo para 2 Superdeportivos + Wallbox EV",
      floor: "f0", roomId: "p0_garage", camId: "p0_garage", category: "Planta 0",
      lighting: "Iluminación lineal técnica 4000K",
      desc: "Garaje a nivel de calle de 51,7 m² con suelo industrial continuo de resina epoxi gris satinada, paredes gris oscuro, iluminación lineal LED en techo, 2 cargadores EV Wallbox, banco de herramientas modular y accesos interiores directos al Trastero y al Recibidor.",
      materials: ["Resina Epoxi Gris Satinada sin Juntas", "Paredes Gris Antracita Mate", "2 Cargadores EV Wallbox", "Portón Seccional Negro Mate"]
    },
    {
      id: "r08", file: "./renders/08_aseo_ducha_p0.jpg",
      title: "Aseo de Cortesía con Ducha Walk-in (Planta 0)",
      floor: "f0", roomId: "p0_bath", camId: "p0_bath", category: "Planta 0",
      lighting: "Luz limpia neutra 4000K",
      desc: "Baño completo de cortesía en planta baja: continuidad del suelo en porcelánico efecto madera gris claro-medio, zona húmeda y plato walk-in a ras en mármol blanco Calacatta con vetas negras, grifería empotrada negro mate, mueble suspendido negro y espejo retroiluminado.",
      materials: ["Porcelánico Efecto Parquet Gris", "Mármol Blanco Calacatta Vetas Negras", "Grifería Empotrada Negro Mate", "Mampara Extraclara Sin Perfil"]
    },
    {
      id: "r09", file: "./renders/09_sotano_club_juegos_dj.jpg",
      title: "Sótano -1 · Club VIP, Billar, Ping-Pong, DJ y Minibar",
      floor: "f-1", roomId: "bm_games", camId: "bm_games", category: "Sótano -1",
      lighting: "Escena Fiesta Club VIP RGBW",
      desc: "99 m² insonorizados de ocio nocturno de lujo: billar americano 9 pies negro, ping-pong negro de diseño, futbolín profesional, 2 pinballs, diana, ajedrez 3D mármol y latón, cabina DJ elevada con bola disco motorizada, barra de bar en L Nero Marquina con taburetes y sofá lounge.",
      materials: ["Parquet Gris Claro-Medio XL", "Mármol Nero Marquina en Barra", "Pizarra Negra con Hornacinas RGBW", "Insonorización Acústica Pro"]
    },
    {
      id: "r10", file: "./renders/10_sotano_gimnasio_patio.jpg",
      title: "Sótano -1 · Gimnasio Privado con Patio Inglés Acristalado",
      floor: "f-1", roomId: "bm_gym", camId: "bm_gym", category: "Sótano -1",
      lighting: "Luz natural patio inglés + LED 4000K",
      desc: "71 m² con pavimento profesional de caucho técnico negro moteado, paredes gris oscuro, espejo suelo-techo íntegro, patio inglés acristalado lateral que aporta luz natural y ventilación real al entrenar, 2 máquinas cardio, 3 estaciones de fuerza, rack de mancuernas, saco y TV deportiva en pared sólida.",
      materials: ["Caucho Técnico Profesional Negro", "Patio Inglés Acristalado Blanco", "Espejo Suelo-Techo Enmarcado", "Vigas Negras con LED Lineal"]
    },
    {
      id: "r11", file: "./renders/11_estudio_audiovisual_croma.jpg",
      title: "Planta +1 · Estudio Audiovisual y Ciclorama Croma Curvo",
      floor: "f1", roomId: "p1_av", camId: "p1_av", category: "Planta +1",
      lighting: "Estudio cinematográfico + Softboxes",
      desc: "La sala más grande de Planta +1 (57 m², sin balcón): paredes y techo en gris antracita muy oscuro mate anti-reflejos, ciclorama verde lima profesional curvo de pared a suelo, carriles técnicos en techo, cámara de cine en trípode, softboxes, vitrinas de lentes y zona de edición profesional Mac.",
      materials: ["Pintura Gris Antracita Mate Anti-Reflejos", "Ciclorama Curvo Verde Croma", "Carriles Iluminación Techo", "Parquet Gris Claro-Medio XL"]
    },
    {
      id: "r12", file: "./renders/12_estudio_musica_cabina.jpg",
      title: "Planta +1 · Estudio de Música + Cabina Acristalada",
      floor: "f1", roomId: "p1_music", camId: "p1_music", category: "Planta +1",
      lighting: "Estudio cálido arquitectónico",
      desc: "60 m² ampliados sin pasillos muertos ni balcón para máxima acústica: paneles profesionales de listones de madera oscura sobre fieltro acústico negro, cabina acristalada insonorizada con batería negra y micrófono condensador, escritorio de producción Mac + teclado 61 teclas, guitarras, amplificador y sofá jam.",
      materials: ["Paneles Acústicos Nogal + Fieltro Negro", "Doble Vidrio Acústico Cabina", "Difusores Acústicos", "Parquet Gris Claro-Medio XL"]
    },
    {
      id: "r13", file: "./renders/13_sala_gaming_teal_orange.jpg",
      title: "Planta +1 · Sala Gaming «Teal & Orange» (3 Monitores)",
      floor: "f1", roomId: "p1_gaming", camId: "p1_gaming", category: "Planta +1",
      lighting: "Escena Directo Teal & Orange",
      desc: "35 m² con salida al Balcón Norte: paredes gris medio-oscuro mate acogedor, escritorio recto XXL negro mate con 3 monitores curvos, cámara streaming centrada y PC RGB, y toda la pared trasera revestida de estanterías modulares IKEA Kallax en azul turquesa/teal con LEDs RGB en naranja cálido (contraste cinematográfico Teal & Orange estilo El Rubius).",
      materials: ["Paredes Gris Medio-Oscuro Mate", "Estanterías Kallax Azul Turquesa (Teal)", "Tiras LED RGB Naranja Cálido", "Escritorio XXL Negro Mate", "Parquet Gris Claro-Medio XL"]
    },
    {
      id: "r14", file: "./renders/14_habitacion_invitados.jpg",
      title: "Planta +1 · Habitación Invitados Ampliada (Hotel Boutique)",
      floor: "f1", roomId: "p1_guest", camId: "p1_guest", category: "Planta +1",
      lighting: "Luz mediterránea natural",
      desc: "60,5 m² en solitario al Este (separada acústicamente por su baño en suite, salida solo al Balcón Norte): estética neutra de hotel boutique blanco/gris/negro, cama de matrimonio, TV 8K, escritorio completo para setup de invitado/compañero y gran armario empotrado sin tiradores en la pared Sur ampliada.",
      materials: ["Parquet Gris Claro-Medio XL", "Armario Empotrado Laca Mate sin Tiradores", "Carpintería Negra Perfil Oculto", "Textiles Hotel Blanco/Gris"]
    },
    {
      id: "r15", file: "./renders/15_mega_dormitorio_p2.jpg",
      title: "Planta +2 · Mega Dormitorio Principal (Suite Exclusiva)",
      floor: "f2", roomId: "p2_master", camId: "p2_master", category: "Planta +2",
      lighting: "Atardecer cálido 2700K",
      desc: "55 m² de pura serenidad: cama Super-King 200×200 baja italiana tapizada en gris antracita apoyada contra cabecero arquitectónico panelado pared a pared con LED cálido perimetral, mesitas flotantes con colgantes, pared Norte 100% sólida (0 ventanas) con OLED 85\" entre columnas oscuras, rincón de lectura y mega ventanal corredero Este hacia la Mega Terraza.",
      materials: ["Cabecero Panelado Gris/Negro LED 2700K", "Cama Super-King Gris Antracita", "Parquet Gris Claro-Medio XL", "Pared Norte Sólida OLED 85\"", "Blackout Motorizado Oculto"]
    },
    {
      id: "r16", file: "./renders/16_mega_bano_spa_p2.jpg",
      title: "Planta +2 · Mega Baño Spa En Suite (Ventanita Alta Ducha)",
      floor: "f2", roomId: "p2_bath", camId: "p2_bath", category: "Planta +2",
      lighting: "Luz spa natural + retroiluminación",
      desc: "32 m² estilo spa de hotel 5 estrellas: continuidad en porcelánico gris madera, zona húmeda en mármol blanco Calacatta con vetas negras, gran ducha walk-in lluvia con plato a ras Calacatta y ventanita horizontal alta de privacidad por encima de la cabeza, bañera exenta ovalada Solid Surface blanco mate, doble lavabo suspendido negro mate, grifería empotrada negra y espejo XXL antivaho.",
      materials: ["Mármol Blanco Calacatta Vetas Negras", "Bañera Exenta Solid Surface Blanco Mate", "Grifería Empotrada Negro Mate", "Ventanita Alta Privacidad Ducha", "Espejo XXL LED Antivaho"]
    },
    {
      id: "r17", file: "./renders/17_mega_vestidor_u_p2.jpg",
      title: "Planta +2 · Mega Vestidor en U con Vitrinas Cristal Ahumado",
      floor: "f2", roomId: "p2_dressing", camId: "p2_dressing", category: "Planta +2",
      lighting: "Boutique cálida 2700K integrada",
      desc: "42,6 m² en distribución simétrica en U: armarios suelo-techo con puertas de vidrio ahumado negro, perfiles aluminio negro, tiras LED cálidas en cada balda y barra, isla central de mármol Calacatta con vitrina superior de cristal para relojes/gafas y gran espejo suelo-techo frontal para ver el outfit completo.",
      materials: ["Vitrinas Vidrio Ahumado Negro", "Tiras LED 2700K Integradas", "Isla Mármol Calacatta + Vitrina", "Gran Espejo Suelo-Techo Frontal"]
    },
    {
      id: "r18", file: "./renders/18_mega_terraza_p2.jpg",
      title: "Planta +2 · Mega Terraza Este Continua (Cubierta + Solárium)",
      floor: "f2", roomId: "p2_terrace", camId: "p2_terrace", category: "Planta +2",
      lighting: "Hora dorada atardecer mediterráneo",
      desc: "85 m² continuos sin barreras intermedias: mitad cubierta con techo de listones madera oscura, sofás chill-out gris claro y mesa chimenea fire-pit; mitad abierta solárium con tumbonas y pérgola de lamas blancas en la transición; barandilla perimetral de vidrio ahumado mirando al jardín, la piscina negra y la costa.",
      materials: ["Techo Listones Madera Oscura", "Pérgola Lamas Blancas", "Mesa Chimenea Fire-Pit", "Vidrio Laminado Gris Ahumado", "Porcelánico Claro Exterior"]
    }
  ],

  // Habitaciones y zonas con coordenadas exactas en METROS reales (x, z, w, d) para 2D SVG y fichas
  // Convención: x = borde Oeste (m), z = borde Norte (m), w = ancho E-O (m), d = fondo N-S (m)
  rooms: [
    // --- EXTERIOR PARCELA (0..30 x 0..34) ---
    { id: "ext_pool",  floor: "f0", isExt: true, name: "Piscina Negra LED + Jacuzzi", short: "Piscina Negra", x: 8.5, z: 2.6, w: 15.2, d: 4.8, area: 61, color: "#0c2d42", renderId: "r02", camId: "ext_pool",
      summary: "Piscina de 11×4,8 m en piedra volcánica negra con playa de entrada progresiva y LED azul/rojo sumergido + Jacuzzi desbordante anexo (3,2×2,6 m) + ducha exterior negra." },
    { id: "ext_porch", floor: "f0", isExt: true, name: "Porche BBQ Cubierto (+0,35 m)", short: "Porche BBQ", x: 7.0, z: 8.2, w: 16.0, d: 4.0, area: 64, color: "#3d2c20", renderId: "r03", camId: "ext_porch",
      summary: "Porche cubierto de 16×4 m con techo de listones de madera oscura, cocina exterior granito negro, mesa 6-8p, chill-out y 2 peldaños flotantes LED hacia el jardín." },
    { id: "ext_dry",   floor: "f0", isExt: true, name: "Tendedero Cubierto", short: "Tendedero", x: 0.6, z: 12.2, w: 1.8, d: 5.0, area: 9, color: "#334155", renderId: "r01", camId: "ext_front",
      summary: "Porche técnico cubierto en madera oscura conectado por puerta directa a la Lavandería." },
    { id: "ext_front", floor: "f0", isExt: true, name: "Zona Deportiva Portería (Césped Artificial)", short: "Zona Portería", x: 15.5, z: 27.0, w: 13.5, d: 6.5, area: 88, color: "#1d4d2b", renderId: "r01", camId: "ext_front",
      summary: "Césped artificial premium delantero derecho con portería compacta tipo Decathlon + calzada izquierda y camino peatonal central con balizas LED." },

    // --- PLANTA -1 (SÓTANO, Y = -3.00 m) ---
    { id: "bm_games", floor: "f-1", name: "Sala Juegos / Club VIP / DJ / Bar", short: "Club Juegos / DJ", x: 2.4, z: 10.6, w: 10.8, d: 9.2, area: 99, color: "#2b2140", renderId: "r09", camId: "bm_games",
      summary: "99 m² cerrados e insonorizados: billar 9 pies, ping-pong negro, futbolín, 2 pinballs, diana, ajedrez 3D, cabina DJ + bola disco, barra L Nero Marquina y sofá lounge." },
    { id: "bm_gym",   floor: "f-1", name: "Gimnasio Privado", short: "Gimnasio", x: 13.2, z: 10.0, w: 10.2, d: 7.0, area: 71, color: "#1e293b", renderId: "r10", camId: "bm_gym",
      summary: "71 m² con caucho técnico negro moteado, espejo suelo-techo, 2 cardio + 3 multiestaciones fuerza + mancuernas + TV en pared sólida + luz natural del patio inglés." },
    { id: "bm_patio", floor: "f-1", isExt: true, name: "Patio Inglés Acristalado", short: "Patio Inglés", x: 23.4, z: 11.2, w: 2.4, d: 4.6, area: 11, color: "#3b526b", renderId: "r10", camId: "bm_gym",
      summary: "Patio inglés hundido abierto al cielo con muros blancos reflectantes y corredera acristalada para dar luz natural y ventilación real al Gimnasio." },
    { id: "bm_dist",  floor: "f-1", name: "Distribuidor Sótano", short: "Distribuidor -1", x: 13.2, z: 17.0, w: 5.8, d: 2.8, area: 16, color: "#272e3a", renderId: "r04", camId: "bm_games",
      summary: "Conexión limpia desde la escalera en U hacia Sala de Juegos, Gimnasio y Aseo de cortesía." },
    { id: "bm_stairs",floor: "f-1", name: "Escalera en U (Arranque -1)", short: "Escalera U", x: 14.8, z: 19.8, w: 4.2, d: 6.6, area: 28, color: "#171c24", renderId: "r04", camId: "p0_stairs",
      summary: "Peldaños volados blancos LED, cristal gris ahumado y pared continua de pizarra negra con línea LED vertical de 4 pisos." },
    { id: "bm_wc",    floor: "f-1", name: "Aseo Cortesía Sótano", short: "Aseo -1", x: 19.0, z: 19.8, w: 3.8, d: 3.4, area: 13, color: "#334155", renderId: "r08", camId: "bm_games",
      summary: "Aseo de cortesía sin ducha (inodoro suspendido + lavabo mármol Calacatta) para la planta sótano." },
    { id: "bm_tech",  floor: "f-1", name: "Cuarto Depuradora + Aerotermia", short: "Depuradora", x: 10.0, z: 3.2, w: 8.0, d: 4.0, area: 32, color: "#1f2937", renderId: "r02", camId: "bm_gym",
      summary: "100% directamente debajo del vaso de la Piscina Negra: bombas silenciosas, filtración salina, aerotermia y baterías solares." },
    { id: "bm_corr",  floor: "f-1", name: "Paso Técnico", short: "Paso Téc.", x: 13.6, z: 7.2, w: 2.0, d: 2.8, area: 6, color: "#1f2937", renderId: "r10", camId: "bm_gym",
      summary: "Acceso técnico discreto desde el Gimnasio al cuarto de depuradora bajo la piscina." },

    // --- PLANTA 0 (PLANTA BAJA, Y = +0.35 m) ---
    { id: "p0_laundry", floor: "f0", name: "Lavandería", short: "Lavandería", x: 2.4, z: 12.2, w: 4.2, d: 3.8, area: 16, color: "#2d3748", renderId: "r05", camId: "p0_kitchen",
      summary: "Lavadora, secadora, pila y almacenaje de limpieza con puerta discreta a la esquina de la cocina y salida directa al tendedero exterior cubierto." },
    { id: "p0_storage", floor: "f0", name: "Almacenaje / Trastero", short: "Trastero", x: 2.4, z: 16.0, w: 4.2, d: 3.8, area: 16, color: "#2d3748", renderId: "r07", camId: "p0_garage",
      summary: "Cuarto de almacenaje con estanterías suelo-techo y acceso directo desde el Garaje para descargar la compra y equipaje." },
    { id: "p0_living",  floor: "f0", name: "Mega Salón · Comedor · Cocina 5.1", short: "Salón · Comedor · Cocina", x: 6.6, z: 12.2, w: 18.0, d: 7.6, area: 137, color: "#252b36", renderId: "r06", camId: "p0_living",
      summary: "Eje lineal sagrado de 18×7,6 m: Cocina en L negro mate → Isla cascada Nero Marquina → Comedor 8-10p → Sofá L gris → Pared Cine Este pizarra negra + OLED 98\" + chimenea lineal + 5.1." },
    { id: "p0_garage",  floor: "f0", name: "Garaje 2 Superdeportivos", short: "Garaje (2 Coches)", x: 2.4, z: 19.8, w: 7.6, d: 6.8, area: 52, color: "#1f242d", renderId: "r07", camId: "p0_garage",
      summary: "A nivel de calle a la izquierda: suelo epoxi gris satinado, 2 plazas amplias, 2 cargadores Wallbox EV, banco de herramientas y puertas directas a Trastero y Recibidor." },
    { id: "p0_foyer",   floor: "f0", name: "Recibidor Principal", short: "Recibidor", x: 10.0, z: 19.8, w: 4.8, d: 6.8, area: 33, color: "#2c3442", renderId: "r04", camId: "p0_stairs",
      summary: "Puerta pivotante negra bajo visera de madera, armario gabanero sin tiradores, banco descalzador y consola con espejo circular LED." },
    { id: "p0_stairs",  floor: "f0", name: "Escalera Protagonista 4 Pisos", short: "Escalera U", x: 14.8, z: 19.8, w: 4.2, d: 6.6, area: 28, color: "#171c24", renderId: "r04", camId: "p0_stairs",
      summary: "Peldaños blancos volados LED, barandilla cristal ahumado, pared negra 4 alturas con línea LED vertical continua y galería de arte." },
    { id: "p0_bath",    floor: "f0", name: "Aseo Cortesía + Ducha P0", short: "Aseo + Ducha", x: 19.0, z: 19.8, w: 4.2, d: 4.6, area: 19, color: "#334155", renderId: "r08", camId: "p0_bath",
      summary: "Aseo de cortesía con ducha walk-in en mármol blanco Calacatta, grifería negra mate y suelo continuo porcelánico madera gris." },

    // --- PLANTA +1 (ESTUDIOS + INVITADOS, Y = +3.85 m) ---
    { id: "p1_balcony", floor: "f1", isExt: true, name: "Gran Balcón Norte", short: "Gran Balcón Norte", x: 6.5, z: 8.6, w: 19.7, d: 2.8, area: 55, color: "#2b394a", renderId: "r02", camId: "ext_pool",
      summary: "Balcón panorámico mirando al jardín y piscina (sin balcón lateral Este), accesible desde Sala Gaming e Invitados, con barandilla vidrio gris ahumado." },
    { id: "p1_music",   floor: "f1", name: "Estudio de Música + Cabina", short: "Estudio Música", x: 2.4, z: 11.4, w: 7.6, d: 6.0, area: 60, color: "#382c26", renderId: "r12", camId: "p1_music",
      extraRect: { x: 2.4, z: 17.4, w: 6.0, d: 2.4 },
      summary: "60 m² ampliados (absorbiendo el antiguo pasillo Oeste): paneles acústicos nogal/fieltro negro, cabina acristalada (batería+micro), mesa Mac + teclado, guitarras, amp y zona jam." },
    { id: "p1_gaming",  floor: "f1", name: "Sala Gaming Teal & Orange", short: "Gaming Teal&Orange", x: 10.0, z: 11.4, w: 5.8, d: 6.0, area: 35, color: "#153d47", renderId: "r13", camId: "p1_gaming",
      summary: "Paredes gris medio-oscuro, escritorio XXL negro con 3 monitores curvos + cámara streaming + PC RGB, y pared opuesta entera de Kallax azul turquesa (teal) con LEDs naranja cálido." },
    { id: "p1_gbath",   floor: "f1", name: "Baño En Suite Invitados", short: "Baño Invitados", x: 15.8, z: 11.4, w: 3.2, d: 6.0, area: 19, color: "#334155", renderId: "r08", camId: "p1_gbath",
      summary: "Baño privado completo de la Habitación de Invitados (ducha walk-in Calacatta, lavabo negro mate, espejo LED e inodoro suspendido) actuando además de barrera acústica con la Sala Gaming." },
    { id: "p1_guest",   floor: "f1", name: "Habitación Invitados Ampliada", short: "Hab. Invitados", x: 19.0, z: 11.4, w: 7.2, d: 8.4, area: 60, color: "#2c3442", renderId: "r14", camId: "p1_guest",
      summary: "60,5 m² en solitario al Este (absorbiendo antiguo pasillo Este): hotel boutique blanco/gris/negro, cama matrimonio, TV, escritorio completo, gran armario Sur (4 m) y salida a Balcón Norte." },
    { id: "p1_dist",    floor: "f1", name: "Distribuidor Compacto P+1", short: "Distribuidor P+1", x: 8.4, z: 17.4, w: 10.6, d: 2.4, area: 39, color: "#272e3a", renderId: "r04", camId: "p0_stairs",
      extraRect: { x: 10.8, z: 19.8, w: 4.0, d: 3.4 },
      summary: "Distribuidor compacto sin pasillos muertos conectando de forma independiente Música, Audiovisual, Gaming, Baño Compartido, Escalera e Invitados." },
    { id: "p1_av",      floor: "f1", name: "Estudio Audiovisual (Croma)", short: "Estudio Audiovisual", x: 2.4, z: 19.8, w: 8.4, d: 6.8, area: 57, color: "#1d2229", renderId: "r11", camId: "p1_av",
      summary: "57 m² sin balcón: paredes y techo gris antracita mate anti-reflejos, ciclorama verde croma curvo profesional, carriles techo, cámara cine, softboxes, vitrinas y edición Mac." },
    { id: "p1_sbath",   floor: "f1", name: "Baño Compartido + Ducha", short: "Baño Estudios", x: 10.8, z: 23.2, w: 4.0, d: 3.4, area: 14, color: "#334155", renderId: "r08", camId: "p1_sbath",
      summary: "Baño completo con ducha walk-in Calacatta, mueble lavabo negro mate, espejo LED, toallero e inodoro suspendido al servicio de los 3 estudios de Planta +1." },
    { id: "p1_stairs",  floor: "f1", name: "Escalera en U (Planta +1)", short: "Escalera U", x: 14.8, z: 19.8, w: 4.2, d: 6.6, area: 28, color: "#171c24", renderId: "r04", camId: "p0_stairs",
      summary: "Línea arquitectónica LED vertical continua sobre pizarra negra y cuadros de gran formato." },

    // --- PLANTA +2 (MEGA SUITE EXCLUSIVA, Y = +7.10 m) ---
    { id: "p2_bath",    floor: "f2", name: "Mega Baño Spa En Suite", short: "Mega Baño Spa", x: 3.6, z: 11.8, w: 4.2, d: 7.6, area: 32, color: "#334155", renderId: "r16", camId: "p2_bath",
      summary: "32 m²: ducha walk-in Calacatta con ventanita horizontal alta privada, bañera exenta Solid Surface blanca mate, doble lavabo negro mate, grifería empotrada negra y espejo XXL LED." },
    { id: "p2_master",  floor: "f2", name: "Mega Dormitorio Principal", short: "Mega Dormitorio", x: 7.8, z: 11.8, w: 7.2, d: 7.6, area: 55, color: "#28303e", renderId: "r15", camId: "p2_master",
      summary: "55 m²: Super-King 200×200 gris antracita con cabecero panelado retroiluminado pared a pared, pared Norte 100% sólida con OLED 85\", rincón lectura y mega ventanal Este a Terraza." },
    { id: "p2_dressing",floor: "f2", name: "Mega Vestidor en U", short: "Mega Vestidor U", x: 3.6, z: 19.4, w: 7.6, d: 5.6, area: 43, color: "#2e2926", renderId: "r17", camId: "p2_dressing",
      summary: "43 m² en U: armarios suelo-techo de vidrio ahumado negro con tiras LED cálidas en cada balda, isla central Calacatta vitrina de relojes y gran espejo suelo-techo frontal." },
    { id: "p2_foyer",   floor: "f2", name: "Recibidor Privado P+2", short: "Recibidor P+2", x: 11.2, z: 19.4, w: 3.6, d: 5.6, area: 20, color: "#272e3a", renderId: "r04", camId: "p2_master",
      summary: "Acceso privado desde la escalera en U hacia la Mega Suite con consola y espejo LED." },
    { id: "p2_stairs",  floor: "f2", name: "Escalera en U (Llegada P+2)", short: "Escalera U", x: 14.8, z: 19.8, w: 4.2, d: 6.6, area: 28, color: "#171c24", renderId: "r04", camId: "p0_stairs",
      summary: "Remate superior de la escalera blanca volada y de la línea LED vertical de 4 pisos." },
    { id: "p2_terrace", floor: "f2", isExt: true, name: "Mega Terraza Este Continua (Cubierta + Solárium)", short: "Mega Terraza (85 m²)", x: 15.0, z: 11.8, w: 11.2, d: 7.6, area: 85, color: "#3d2f24", renderId: "r18", camId: "p2_terrace",
      summary: "85 m² continuos sin cristal en medio: mitad cubierta (techo madera oscura + sofás chill-out + mesa fire-pit) y mitad solárium abierta (pérgola lamas blancas + 3 tumbonas)." },
  ],

  // 19 Cámaras 3D preconfiguradas para navegar cómodamente por exterior (Sur, Oeste, Norte) y POR DENTRO de cada habitación
  cameras: [
    { id: "ext_front",  group: "Exterior",  label: "🏛️ Fachada Calle Sur",   floor: "all", pos: [14.5, 6.2, 46.5],  target: [14.5, 4.4, 22.0] },
    { id: "ext_west",   group: "Exterior",  label: "🪟 Fachada Izq. (Oeste)", floor: "all", pos: [-11.5, 5.8, 22.0], target: [8.0, 4.2, 18.0] },
    { id: "ext_pool",   group: "Exterior",  label: "🏊 Piscina Negra y Norte", floor: "all", pos: [14.5, 9.6, -5.8],  target: [14.5, 3.2, 11.4] },
    { id: "ext_porch",  group: "Exterior",  label: "🔥 Porche BBQ",           floor: "all", pos: [8.4, 2.15, 8.9],   target: [16.5, 1.35, 10.7] },
    { id: "p0_kitchen", group: "Planta 0",  label: "🍳 Cocina e Isla",        floor: "f0",  pos: [7.1, 2.05, 15.9],  target: [16.5, 1.55, 16.0] },
    { id: "p0_living",  group: "Planta 0",  label: "📺 Salón Cine 5.1",       floor: "f0",  pos: [16.0, 2.0, 16.0],  target: [24.2, 1.7, 16.0] },
    { id: "p0_stairs",  group: "Planta 0",  label: "🪜 Escalera 4 Pisos",     floor: "all", pos: [10.6, 2.05, 20.4], target: [16.8, 2.6, 25.0] },
    { id: "p0_garage",  group: "Planta 0",  label: "🏎️ Garaje 2 Cochazos",    floor: "f0",  pos: [6.2, 2.05, 26.15], target: [6.2, 1.15, 20.4] },
    { id: "p0_bath",    group: "Planta 0",  label: "🚿 Aseo + Ducha P0",      floor: "f0",  pos: [19.6, 2.1, 20.2],  target: [21.6, 1.35, 23.0] },
    { id: "bm_games",   group: "Sótano -1", label: "🎱 Club Juegos / DJ",     floor: "f-1", pos: [12.0, -1.2, 18.2], target: [5.0, -1.7, 13.5] },
    { id: "bm_gym",     group: "Sótano -1", label: "🏋️ Gimnasio + Patio",     floor: "f-1", pos: [16.6, -1.15, 16.4], target: [23.6, -1.5, 13.0] },
    { id: "p1_av",      group: "Planta +1", label: "🎬 Audiovisual Croma",    floor: "f1",  pos: [8.4, 5.55, 25.4],  target: [4.2, 5.05, 22.8] },
    { id: "p1_music",   group: "Planta +1", label: "🎸 Estudio Música",       floor: "f1",  pos: [8.8, 5.5, 16.8],   target: [4.6, 5.0, 13.2] },
    { id: "p1_gaming",  group: "Planta +1", label: "🎮 Gaming Teal & Orange", floor: "f1",  pos: [12.9, 5.45, 17.15], target: [12.9, 5.05, 12.6] },
    { id: "p1_guest",   group: "Planta +1", label: "🛏️ Hab. Invitados",       floor: "f1",  pos: [24.8, 5.6, 12.4],  target: [21.2, 4.9, 17.2] },
    { id: "p1_sbath",   group: "Planta +1", label: "🚿 Baño Estudios P+1",    floor: "f1",  pos: [13.2, 5.5, 23.7],  target: [12.4, 4.9, 25.9] },
    { id: "p1_gbath",   group: "Planta +1", label: "🚿 Baño Invitados P+1",   floor: "f1",  pos: [17.4, 5.5, 16.7],  target: [17.4, 4.9, 12.4] },
    { id: "p2_master",  group: "Planta +2", label: "👑 Mega Dormitorio",      floor: "f2",  pos: [14.65, 8.85, 18.95], target: [10.5, 8.2, 14.8] },
    { id: "p2_bath",    group: "Planta +2", label: "🛁 Mega Baño Spa",        floor: "f2",  pos: [6.4, 8.8, 18.7],   target: [4.6, 8.2, 14.8] },
    { id: "p2_dressing",group: "Planta +2", label: "👔 Mega Vestidor U",      floor: "f2",  pos: [10.4, 8.8, 22.2],  target: [4.4, 8.4, 22.2] },
    { id: "p2_terrace", group: "Planta +2", label: "🌅 Mega Terraza P+2",     floor: "all", pos: [25.0, 9.2, 18.5],  target: [16.5, 8.3, 14.8] },
  ]
};
