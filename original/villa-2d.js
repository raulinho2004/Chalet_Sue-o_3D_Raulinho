/* ============================================================================
 * Villa Sitges Voladizo — Planos Arquitectónicos 2D Vectoriales (SVG en Metros)
 * Estilo estudio de arquitectura / promotora de obra nueva (Idealista Obra Nueva)
 * ============================================================================ */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs = {}, parent = null) {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      n.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(n);
    return n;
  }

  function addText(parent, x, y, text, opts = {}) {
    const t = el('text', {
      x, y,
      fill: opts.fill || '#e2e8f0',
      'font-size': opts.size || 11,
      'font-weight': opts.weight || '600',
      'font-family': 'Inter, system-ui, sans-serif',
      'text-anchor': opts.anchor || 'middle',
      'dominant-baseline': 'middle',
      'pointer-events': 'none',
    }, parent);
    t.textContent = text;
    return t;
  }

  // Dibuja mobiliario arquitectónico esquemático a escala real (en metros) para cada planta
  function drawFloorFurniture(g, floorId, S, ox, oz) {
    const px = (x) => ox + x * S;
    const pz = (z) => oz + z * S;
    const rect = (x, z, w, d, fill, stroke = '#94a3b8', rx = 2) =>
      el('rect', { x: px(x), y: pz(z), width: w * S, height: d * S, fill, stroke, 'stroke-width': 1, rx }, g);
    const circ = (x, z, r, fill, stroke = '#94a3b8') =>
      el('circle', { cx: px(x), cy: pz(z), r: r * S, fill, stroke, 'stroke-width': 1 }, g);
    const line = (x1, z1, x2, z2, stroke = '#cbd5e1', w = 1.2, dash = '') => {
      const attrs = { x1: px(x1), y1: pz(z1), x2: px(x2), y2: pz(z2), stroke, 'stroke-width': w };
      if (dash) attrs['stroke-dasharray'] = dash;
      return el('line', attrs, g);
    };

    // Escalera en U idéntica en las 4 plantas (X=14.8..19.0, Z=19.8..26.4)
    const drawStairs = () => {
      // Pared negra continua lado Este X=19.0 + línea LED
      line(18.95, 19.9, 18.95, 26.3, '#0f172a', 4);
      line(18.88, 20.1, 18.88, 26.1, '#fbbf24', 1.5);
      // Tramo Oeste (peldaños) y Tramo Este (peldaños) + ojo abierto (SIN acuario!)
      for (let i = 0; i < 8; i++) {
        const z = 21.4 + i * 0.42;
        line(14.9, z, 16.3, z, '#cbd5e1', 1);
        line(17.5, z, 18.85, z, '#cbd5e1', 1);
      }
      // Ojo abierto central
      rect(16.35, 21.4, 1.1, 3.0, 'rgba(15,23,42,0.55)', '#64748b', 1);
      // Flecha sentido subida
      line(15.6, 21.6, 15.6, 25.4, '#38bdf8', 1.2);
      line(15.6, 25.4, 18.2, 25.4, '#38bdf8', 1.2);
      line(18.2, 25.4, 18.2, 21.6, '#38bdf8', 1.2);
    };
    drawStairs();

    if (floorId === 'f0') {
      // Piscina negra con playa escalonada + LED azul + Jacuzzi
      rect(8.5, 2.6, 11.0, 4.8, '#0b2538', '#38bdf8', 3);
      for (let i = 0; i < 4; i++) line(9.2 + i * 0.55, 2.7, 9.2 + i * 0.55, 7.3, '#1e5b80', 1);
      rect(20.5, 3.8, 3.2, 2.6, '#0d314a', '#38bdf8', 3);
      // Tumbonas solárium Oeste
      [3.3, 4.9, 6.5].forEach(z => rect(3.2, z, 2.1, 0.85, '#475569', '#94a3b8', 2));
      circ(6.4, 5.0, 1.2, 'rgba(148,163,184,0.18)', '#94a3b8');
      // Porche BBQ: cocina exterior izq + mesa 8p centro + sofá chill-out der
      rect(8.0, 10.7, 3.4, 0.9, '#1e293b', '#94a3b8', 1);
      rect(13.2, 9.5, 3.0, 1.4, '#64748b', '#cbd5e1', 2);
      rect(18.2, 9.3, 3.6, 2.2, '#475569', '#cbd5e1', 2);
      // 2 peldaños flotantes zócalo +35cm
      line(7.0, 8.2, 23.0, 8.2, '#fbbf24', 1.5, '4,3');
      line(7.0, 7.8, 23.0, 7.8, '#94a3b8', 1);
      // Portería zona deportiva delantera derecha
      rect(24.8, 29.0, 1.4, 3.0, 'rgba(248,250,252,0.15)', '#f8fafc', 1);
      // Calzada + camino balizas
      rect(2.5, 26.8, 7.2, 6.8, 'rgba(148,163,184,0.12)', '#475569', 1);
      rect(11.3, 26.8, 2.4, 6.8, 'rgba(226,232,240,0.14)', '#64748b', 1);
      // Garaje: 2 superdeportivos
      rect(3.3, 21.0, 2.2, 4.6, '#7f1d1d', '#ef4444', 5);
      rect(6.8, 21.0, 2.2, 4.6, '#475569', '#f8fafc', 5);
      // Cocina en L + Nevera + Isla Nero Marquina
      rect(6.8, 13.8, 0.9, 5.7, '#111827', '#cbd5e1', 1);
      rect(6.8, 18.6, 3.1, 0.9, '#111827', '#cbd5e1', 1);
      rect(10.0, 18.6, 1.1, 0.9, '#334155', '#e2e8f0', 1);
      rect(10.5, 14.3, 1.3, 3.4, '#0f172a', '#e2e8f0', 2);
      // Mesa Comedor 8-10p
      rect(13.8, 14.1, 2.2, 3.8, '#334155', '#cbd5e1', 2);
      // Mega Sofá L + Mesa centro + Pared Cine Este 98" OLED + Chimenea
      rect(18.0, 14.0, 3.2, 4.2, '#475569', '#e2e8f0', 3);
      rect(21.4, 15.1, 1.1, 2.0, '#1e293b', '#94a3b8', 2);
      line(24.45, 12.6, 24.45, 19.4, '#0f172a', 4);
      rect(24.1, 14.4, 0.35, 3.2, '#1d4ed8', '#38bdf8', 1);
      // Mega ventanal corredero Norte Salón + ventanas fachada Oeste (Lavandería/Trastero/Garaje) y Sur (Garaje/Aseo; puerta entrada limpia sin cristales laterales)
      line(7.2, 12.2, 24.0, 12.2, '#38bdf8', 3.5);
      line(2.4, 14.6, 2.4, 15.7, '#38bdf8', 2.6); // Ventana Lavandería Oeste
      line(2.4, 16.8, 2.4, 19.0, '#7dd3fc', 2.2); // Franja alta Trastero Oeste
      line(2.4, 20.8, 2.4, 25.4, '#7dd3fc', 2.5); // Franja horizontal Garaje Oeste
      line(3.1, 26.6, 9.2, 26.6, '#f59e0b', 3.2); // Puerta seccional doble Garaje
      line(2.5, 33.9, 9.7, 33.9, '#f59e0b', 3.4); // Portón corredero valla Garaje
      line(19.8, 24.4, 22.4, 24.4, '#7dd3fc', 2.2); // Ventanita alta Aseo P0
      // Lavandería (lavadora/secadora) + Almacenaje + Aseo Ducha
      rect(3.2, 14.8, 1.8, 0.8, '#cbd5e1', '#64748b', 1);
      rect(2.6, 16.4, 0.7, 2.8, '#64748b', '#94a3b8', 1);
      rect(5.7, 16.4, 0.7, 2.8, '#64748b', '#94a3b8', 1);
      rect(21.4, 22.2, 1.6, 2.1, '#e2e8f0', '#94a3b8', 1);
    }

    if (floorId === 'f-1') {
      // Sala Juegos: Billar 9p, Ping-Pong, Futbolín, 2 Pinballs, DJ + Bar L + Sofá
      rect(5.4, 11.4, 2.8, 1.6, '#14532d', '#4ade80', 2);
      rect(9.0, 11.4, 2.8, 1.6, '#1e3a8a', '#60a5fa', 2);
      rect(6.2, 14.4, 1.8, 1.1, '#166534', '#86efac', 2);
      rect(9.4, 14.3, 0.8, 1.4, '#831843', '#f472b6', 1);
      rect(10.5, 14.3, 0.8, 1.4, '#4c1d95', '#a78bfa', 1);
      rect(2.8, 12.0, 1.4, 2.8, '#3b0764', '#c084fc', 2);
      rect(2.8, 16.2, 3.2, 2.8, '#1e293b', '#cbd5e1', 2);
      rect(8.6, 17.5, 3.6, 1.8, '#334155', '#94a3b8', 2);
      // Gimnasio: Cardio + Press + Poleas + Rack + Espejo + Patio Inglés acristalado
      rect(20.6, 11.0, 1.6, 0.9, '#334155', '#94a3b8', 1);
      rect(20.6, 13.0, 1.3, 0.8, '#334155', '#94a3b8', 1);
      rect(16.8, 11.4, 1.8, 1.6, '#1e293b', '#94a3b8', 1);
      rect(15.6, 10.2, 2.8, 0.6, '#475569', '#cbd5e1', 1);
      rect(13.6, 12.6, 1.4, 2.2, '#1e293b', '#94a3b8', 1);
      line(23.4, 11.2, 23.4, 15.8, '#38bdf8', 3); // Corredera patio inglés!
      // Contorno punteado de la piscina encima de Depuradora (prueba visual de realismo hidráulico!)
      rect(8.5, 2.6, 11.0, 4.8, 'none', '#38bdf8', 2);
      g.lastChild.setAttribute('stroke-dasharray', '5,4');
      addText(g, px(14.0), pz(2.1), 'Contorno Piscina Negra encima (Planta 0)', { size: 9, fill: '#38bdf8' });
      [11.2, 13.8, 16.4].forEach(x => rect(x, 4.2, 1.4, 2.0, '#0284c7', '#7dd3fc', 2));
    }

    if (floorId === 'f1') {
      // Balcón Norte barandilla vidrio
      line(6.5, 8.6, 26.2, 8.6, '#38bdf8', 2.5);
      // Audiovisual: Ciclorama verde croma pared Oeste + Cámara + Softboxes + Escritorio Mac + Sofá
      line(2.55, 20.1, 2.55, 26.3, '#4ade80', 5);
      circ(5.0, 23.2, 0.45, '#1e293b', '#f59e0b');
      circ(4.2, 21.4, 0.35, '#fef08a', '#f59e0b');
      circ(4.2, 25.0, 0.35, '#fef08a', '#f59e0b');
      rect(9.0, 21.6, 1.3, 3.0, '#334155', '#cbd5e1', 2);
      rect(6.2, 25.1, 2.8, 1.1, '#475569', '#94a3b8', 2);
      // Música: Cabina acristalada NO (batería+micro) + Mesa producción + Sofá zona jam Sur ampliada
      rect(2.6, 11.6, 3.2, 2.8, 'rgba(56,189,248,0.12)', '#38bdf8', 2);
      circ(4.5, 13.0, 0.75, '#7f1d1d', '#f87171');
      rect(6.8, 11.8, 2.4, 1.0, '#334155', '#cbd5e1', 2);
      rect(3.6, 18.2, 3.2, 1.2, '#475569', '#cbd5e1', 2);
      // Gaming Teal & Orange: Escritorio 3 monitores Oeste + PARED KALLAX TEAL/ORANGE Este!
      rect(10.3, 12.4, 1.2, 3.6, '#0f172a', '#38bdf8', 2);
      rect(14.9, 12.2, 0.7, 4.0, '#0d9488', '#fb923c', 1); // Kallax Teal + borde LED Orange!
      // Invitados Ampliada: Cama + TV + Armario empotrado Este Sur (3.8m) + Escritorio bajo VENTANA PANORÁMICA SUR!
      rect(19.6, 12.6, 2.4, 2.4, '#475569', '#e2e8f0', 2);
      rect(25.7, 12.8, 0.3, 2.0, '#1d4ed8', '#38bdf8', 1);
      rect(25.2, 15.6, 0.8, 3.8, '#64748b', '#e2e8f0', 1); // Armario empotrado Este (deja libre pared Sur!)
      rect(20.6, 18.6, 3.0, 0.9, '#334155', '#94a3b8', 2); // Escritorio mirando a ventana Sur
      // Ventanales correderos Balcón Norte + Nuevas ventanas Sur (Audiovisual, Baño, Invitados) y Oeste (Música)
      line(10.8, 11.4, 14.8, 11.4, '#38bdf8', 3);
      line(20.2, 11.4, 25.0, 11.4, '#38bdf8', 3);
      line(4.65, 26.6, 7.65, 26.6, '#38bdf8', 3.0);  // Ventana simétrica Audiovisual Sur (eje X=6.15m, persiana blackout)
      line(11.15, 26.6, 13.65, 26.6, '#7dd3fc', 2.8); // Ventana simétrica Baño Estudios Sur (eje X=12.40m)
      line(20.4, 19.8, 24.2, 19.8, '#38bdf8', 3.2); // Ventana panorámica Invitados Sur (con persiana)
      line(2.4, 15.0, 2.4, 18.4, '#38bdf8', 3.0);   // Ventana acústica Música Oeste (zona jam)
    }

    if (floorId === 'f2') {
      // Mega Baño Spa: ducha Calacatta + ventanita alta Norte + bañera exenta + ventana lamas Oeste + doble lavabo
      rect(3.8, 12.0, 2.4, 2.4, '#e2e8f0', '#94a3b8', 2);
      line(4.4, 11.8, 6.4, 11.8, '#38bdf8', 3.5); // Ventanita alta privacidad ducha!
      line(3.6, 16.0, 3.6, 18.4, '#38bdf8', 3.0); // Ventana spa con lamas privacidad junto a bañera!
      rect(3.9, 16.0, 1.4, 2.6, '#f8fafc', '#94a3b8', 8);
      rect(6.7, 15.8, 0.9, 2.8, '#1e293b', '#cbd5e1', 1);
      // Mega Dormitorio: Super-King centrada contra pared Sur sólida (9.25..13.25) entre puertas Vestidor (8.0..9.1) y Recibidor (13.45..14.55) + OLED 85" pared Norte SÓLIDA!
      rect(10.25, 16.85, 2.0, 2.2, '#334155', '#f8fafc', 3);
      line(9.25, 19.25, 13.25, 19.25, '#fbbf24', 2); // Cabecero LED 4.0m sin tapar puertas
      line(7.8, 11.8, 15.0, 11.8, '#0f172a', 3.5); // Pared Norte 100% SÓLIDA!
      rect(10.0, 11.95, 2.5, 0.28, '#1d4ed8', '#38bdf8', 1); // OLED 85"
      line(15.0, 12.4, 15.0, 18.8, '#38bdf8', 3.5); // Único Mega Ventanal Corredero Este!
      // Mega Vestidor en U: armarios completos en pared Sur + ventana horizontal alineada encima (4.65..7.65, eje X=6.15m!) + Recibidor P+2 (11.15..13.65, eje X=12.40m!)
      rect(4.4, 19.55, 3.4, 0.7, '#1e293b', '#fbbf24', 1);
      rect(9.3, 19.55, 1.65, 0.7, '#1e293b', '#fbbf24', 1);
      rect(4.4, 24.15, 6.55, 0.7, '#1e293b', '#fbbf24', 1);
      line(4.65, 25.0, 7.65, 25.0, '#7dd3fc', 2.8);  // Ventana horizontal simétrica Vestidor Sur (alineada con Audiovisual y Garaje!)
      line(11.15, 25.0, 13.65, 25.0, '#38bdf8', 3.2); // Ventana alineada Recibidor P+2 Sur (alineada con Baño P+1 y Puerta Principal!)
      rect(6.0, 21.6, 2.6, 1.2, '#e2e8f0', '#cbd5e1', 2);
      line(3.75, 20.6, 3.75, 23.8, '#7dd3fc', 3); // Gran espejo suelo-techo
      // Mega Terraza Este Continua (0 cristal en medio): mitad cubierta + pérgola + solárium
      line(20.4, 11.8, 20.4, 19.4, '#fbbf24', 1.2, '6,4'); // Límite voladizo techo (SIN muro!)
      rect(16.6, 13.4, 2.8, 4.4, '#475569', '#e2e8f0', 3); // Sofá chill-out
      rect(15.6, 14.8, 0.9, 1.6, '#7c2d12', '#fb923c', 2); // Fire-pit
      [12.8, 15.2, 17.6].forEach(z => rect(22.4, z, 2.2, 0.9, '#64748b', '#cbd5e1', 2)); // Tumbonas
      // Barandilla perimetral
      line(15.0, 11.8, 26.2, 11.8, '#38bdf8', 2.5);
      line(26.2, 11.8, 26.2, 19.4, '#38bdf8', 2.5);
      line(19.0, 19.4, 26.2, 19.4, '#38bdf8', 2.5);
    }
  }

  function renderFloorSVG(container, floorId, onSelectRoom, opts = {}) {
    const D = window.VILLA_REAL_DATA;
    const compact = !!opts.compact;
    const S = compact ? 13 : 20; // px por metro real
    const padL = 36, padT = 32, padR = 24, padB = 34;
    const W = D.meta.plotW * S + padL + padR;
    const H = D.meta.plotD * S + padT + padB;

    const svg = el('svg', {
      viewBox: `0 0 ${W} ${H}`,
      class: 'plan-svg',
      style: 'width:100%;height:auto;display:block;border-radius:12px;background:#0b111c;'
    });

    // Cuadrícula métrica sutil cada 2m
    const gGrid = el('g', { opacity: '0.22' }, svg);
    for (let x = 0; x <= D.meta.plotW; x += 2) {
      el('line', { x1: padL + x * S, y1: padT, x2: padL + x * S, y2: padT + D.meta.plotD * S, stroke: '#334155', 'stroke-width': 0.7 }, gGrid);
    }
    for (let z = 0; z <= D.meta.plotD; z += 2) {
      el('line', { x1: padL, y1: padT + z * S, x2: padL + D.meta.plotW * S, y2: padT + z * S, stroke: '#334155', 'stroke-width': 0.7 }, gGrid);
    }

    // Perímetro parcela 30 × 34 m
    el('rect', {
      x: padL, y: padT, width: D.meta.plotW * S, height: D.meta.plotD * S,
      fill: floorId === 'f0' ? 'rgba(22,60,36,0.35)' : 'rgba(15,23,42,0.45)',
      stroke: '#64748b', 'stroke-width': 2.2, 'stroke-dasharray': floorId === 'f0' ? '' : '6,4'
    }, svg);

    // Cotas exteriores reales (30,0 m y 34,0 m) + orientación N/S
    addText(svg, padL + (D.meta.plotW * S) / 2, 16, 'NORTE · JARDÍN TRASERO Y PISCINA (30,0 m)', { size: compact ? 9 : 11, fill: '#94a3b8' });
    addText(svg, padL + (D.meta.plotW * S) / 2, H - 14, 'SUR · CALLE RESIDENCIAL SITGES / CASTELLDEFELS (Portón Garaje Izq. · Peatonal Centro)', { size: compact ? 8.5 : 10.5, fill: '#94a3b8' });
    const sideLabel = el('text', {
      x: 15, y: padT + (D.meta.plotD * S) / 2, fill: '#64748b', 'font-size': compact ? 9 : 11,
      'font-family': 'Inter, sans-serif', 'text-anchor': 'middle',
      transform: `rotate(-90, 15, ${padT + (D.meta.plotD * S) / 2})`
    }, svg);
    sideLabel.textContent = 'FONDO PARCELA · 34,0 m (1.020 m²)';

    // Estancias de la planta
    const gRooms = el('g', {}, svg);
    const floorRooms = D.rooms.filter(r => r.floor === floorId);

    floorRooms.forEach(r => {
      const grp = el('g', { class: 'room-hit', style: 'cursor:pointer;' }, gRooms);
      const drawPoly = (rect) => el('rect', {
        x: padL + rect.x * S, y: padT + rect.z * S,
        width: rect.w * S, height: rect.d * S,
        fill: r.color, stroke: r.isExt ? '#64748b' : '#cbd5e1',
        'stroke-width': r.isExt ? 1.4 : 2.2,
        'fill-opacity': r.isExt ? 0.55 : 0.82
      }, grp);

      drawPoly(r);
      if (r.extraRect) {
        drawPoly(r.extraRect);
        // Ocultar línea interior de unión entre ambos rectángulos
        el('line', {
          x1: padL + Math.max(r.x, r.extraRect.x) * S + 1.5,
          y1: padT + r.extraRect.z * S,
          x2: padL + Math.min(r.x + r.w, r.extraRect.x + r.extraRect.w) * S - 1.5,
          y2: padT + r.extraRect.z * S,
          stroke: r.color, 'stroke-width': 3.5
        }, grp);
      }

      grp.addEventListener('click', () => { if (onSelectRoom) onSelectRoom(r); });
      grp.addEventListener('mouseenter', () => grp.setAttribute('opacity', '0.92'));
      grp.addEventListener('mouseleave', () => grp.setAttribute('opacity', '1'));
    });

    // Mobiliario arquitectónico en planta
    const gFurn = el('g', { 'pointer-events': 'none', opacity: '0.9' }, svg);
    drawFloorFurniture(gFurn, floorId, S, padL, padT);

    // Etiquetas + m² útiles reales de cada habitación
    const gLabels = el('g', { 'pointer-events': 'none' }, svg);
    floorRooms.forEach(r => {
      const cx = padL + (r.x + r.w / 2) * S;
      const cz = padT + (r.z + r.d / 2) * S;
      addText(gLabels, cx, cz - (compact ? 4 : 7), r.short, { size: compact ? 8.5 : 11.5, fill: '#f8fafc', weight: '700' });
      addText(gLabels, cx, cz + (compact ? 6 : 8), `${r.area} m² (${r.w.toFixed(1)}×${r.d.toFixed(1)}m)`, { size: compact ? 7 : 9.5, fill: '#94a3b8', weight: '500' });
    });

    container.innerHTML = '';
    container.appendChild(svg);
  }

  window.VILLA_2D = { renderFloorSVG };
})();
