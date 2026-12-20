import {walls,doors,rooms,square,court,flight} from './site.js'
import {axes} from './south.js'
import {goal} from './collection-layout.js'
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
      for (let i = 0; i < flight.treads; i++) {
        const z = flight.start+i*(flight.turn-flight.start)/flight.treads;
        line(14.9, z, 16.3, z, '#a29987', 1);
        line(17.5, z, 18.85, z, '#a29987', 1);
      }
      // Ojo abierto central
      rect(flight.left,flight.start,flight.right-flight.left,flight.turn-flight.start, 'rgba(15,23,42,0.55)', '#64748b', 1);
      // Flecha sentido subida
      line(18.2,21.6,17.95,21.96,'#6c7370',1.1)
      line(18.2,21.6,18.45,21.96,'#6c7370',1.1)
      line(15.6, 21.6, 15.6, 25.4, '#38bdf8', 1.2);
      line(15.6, 25.4, 18.2, 25.4, '#38bdf8', 1.2);
      line(18.2, 25.4, 18.2, 21.6, '#38bdf8', 1.2);
    };
    drawStairs();
    const paper='#fffdf8',ink='#726c61',linen='#e9e1d6',glass='#b1c6c7'
    const seat=(x,z)=>{rect(x-.256,z-.245,.512,.49,linen,ink,4);rect(x-.2,z-.18,.40,.36,paper,ink,3)}
    const basin=(x,z,rot=0)=>{
      rect(x-(rot?.3:.54),z-(rot?.54:.3),rot?.6:1.08,rot?1.08:.6,paper)
      circ(x,z,.205,paper);circ(x,z,.032,ink)
    }
    const wc=(x,z,rot=0)=>{
     rect(x-(rot?.316:.213),z-(rot?.213:.316),rot?.632:.426,rot?.426:.632,paper,ink,5)
     circ(x,z,.138,linen,ink)
    }
    const shower=(x,z,w,d)=>{
     rect(x,z,w,d,glass,ink,1)
     line(x,z,x+w,z+d,paper,.85);line(x,z+d,x+w,z,paper,.85)
     circ(x+w/2,z+d/2,.117,paper,ink)
    }
    const couch=(x,z,w,d,horizontal=true)=>{
     rect(x,z,w,d,ink,ink,4)
     for(let i=0;i<3;i++)rect(x+.075+(horizontal?i*w/3:0),z+.075+(horizontal?0:i*d/3),(horizontal?w/3:w)-.15,(horizontal?d:d/3)-.15,linen,ink,3)
    }
    const pot=(x,z,r)=>{
     circ(x,z,r,'#90a480',ink);circ(x,z,r*.3,'#c7d4be',ink)
     for(let i=0;i<9;i++)line(x,z,x+Math.sin(i*.6981)*r,z+Math.cos(i*.6981)*r,'#e0e6d4',.9)
    }

    if (floorId === 'f0') {
      // Piscina negra con playa escalonada + LED azul + Jacuzzi
      rect(8.5, 2.6, 11.0, 4.8, '#0b2538', '#38bdf8', 3);
      for (let i = 0; i < 4; i++) line(9.75 + i * 0.90, 2.7, 9.75 + i * 0.90, 7.3, '#1e5b80', 1);
      rect(20.5, 3.8, 3.2, 2.6, '#0d314a', '#38bdf8', 3);
      // Tumbonas solárium Oeste
      [3.3, 4.9, 6.5].forEach(z => rect(3.2, z, 2.1, 0.85, '#475569', '#94a3b8', 2));
      circ(6.4, 5.0, 1.2, 'rgba(148,163,184,0.18)', '#94a3b8');
      // Porche BBQ: cocina exterior izq + mesa 8p centro + sofá chill-out der
      rect(7.8, 9.65, 3.6, .9, '#1e293b', '#94a3b8', 1);
      rect(8.6,9.82,.65,.56,glass,ink,2)
      rect(24.69,4.285,1.05,1.16,linen,ink,2)
      rect(13.2, 9.5, 3.0, 1.4, '#64748b', '#cbd5e1', 2);
      rect(18.2, 9.3, 3.6, 2.2, '#475569', '#cbd5e1', 2);
      // 2 peldaños flotantes zócalo +35cm
      line(7.0, 8.2, 23.0, 8.2, '#fbbf24', 1.5, '4,3');
      line(7.0, 7.8, 23.0, 7.8, '#94a3b8', 1);
      // Portería zona deportiva delantera derecha
      rect(goal.x-goal.d/2,goal.z-goal.w/2,goal.d,goal.w,'rgba(248,250,252,0.15)','#f8fafc',1)
      // Calzada + camino balizas
      rect(2.5, 26.8, 7.2, 6.8, 'rgba(148,163,184,0.12)', '#475569', 1);
      rect(11.3, 26.8, 2.4, 6.8, 'rgba(226,232,240,0.14)', '#64748b', 1);
      // Garaje: 2 superdeportivos
      rect(3.3, 21.0, 2.2, 4.6, '#7f1d1d', '#ef4444', 5);
      rect(6.8, 21.0, 2.2, 4.6, '#475569', '#f8fafc', 5);
      // Cocina en L + Nevera + Isla Nero Marquina
      rect(6.8, 13.8, 0.9, 5.7, '#111827', '#cbd5e1', 1);
      rect(6.8, 18.6, 1.99, 1.06, '#111827', '#cbd5e1', 1);
      rect(8.79, 18.65, 1.176, 1.01, '#334155', '#e2e8f0', 1);
      rect(10.5, 14.3, 1.3, 3.4, '#0f172a', '#e2e8f0', 2);
      // Mesa Comedor 8-10p
      rect(13.8, 14.1, 2.2, 3.8, '#334155', '#cbd5e1', 2);
      // Mega Sofá L + Mesa centro + Pared Cine Este 98" OLED + Chimenea
      couch(18.39,14.01,1.18,4.14,false)
      rect(19.57,14.01,1.34,1.49,linen)
      for(const z of [14.5,15.5,16.5,17.5])for(const x of [13.45,16.25])seat(x,z)
      for(const z of [14.7,15.55,16.45,17.3])circ(12.12,z,.244,linen)
      for(const x of [13.55,14.3,15.05,15.8])for(const z of [9.18,11.23])seat(x,z)
      for(const x of [3.3,6.8]){
       rect(x+.17,21.82,1.86,2.52,'#434849',ink,6)
       rect(x+.32,22.26,1.56,1.35,glass,ink,4)
       for(const y of [21.81,24.3])for(const dx of [-.04,2.09])rect(x+dx,y,.15,.61,ink)
       line(x+.22,24.94,x+1.98,24.94,paper,1.4)
      }
      for(const z of [3.3,4.9,6.5])rect(3.28,z+.08,.51,.69,linen)
      for(const [x,z,r] of [[1.5,1.6,.89],[28,2.2,.92],[10.35,27.8,.72],[14.45,27.8,.72]])pot(x,z,r)
      for(const x of [10.95,13.85])for(let z=27.6;z<33.2;z+=1.8)circ(x,z,.125,ink)
      rect(20.74,4.04,2.72,2.12,'#27536a',paper)
      for(let i=0;i<15;i++)circ(21+.48*(i%5),4.4+.66*Math.floor(i/5),.05,'#b1c6c7')
      wc(19.48,22.8,true);basin(21.95,20.23)
      rect(21.235,16.075,1.09,1.09,ink);circ(21.98,15.46,.39,glass)
      for(const z of [14.5,15.5,16.5,17.5])for(const x of [14.22,15.54])circ(x,z,.183,paper)
      for(const x of [10.81,11.38])for(const z of [15.76,16.24])circ(x,z,.178,ink)
      for(let j=0;j<12;j++)line(11.45,27.94+j*.48,13.37,27.94+j*.48,paper)
      couch(18.24,9.43,3.54,.9);couch(20.80,10.33,.98,1.14,false)
      circ(19.51,10.98,.43,paper);pot(22.33,9.36,.41)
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
      shower(21.4,22.05,1.65,2.13)
      for(const x of [3.64,4.52])circ(x,15.2,.296,glass)
      for(let z=16.78;z<19.22;z+=.42)for(const x of [2.6,5.7])line(x,z,x+.69,z,ink,.86)
    }

    if (floorId === 'f-1') {
      // Sala Juegos: Billar 9p, Ping-Pong, Futbolín, 2 Pinballs, DJ + Bar L + Sofá
      rect(5.4, 11.4, 2.8, 1.6, '#14532d', '#4ade80', 2);
      rect(9.0, 11.4, 2.8, 1.6, '#1e3a8a', '#60a5fa', 2);
      rect(6.2, 14.4, 1.8, 1.1, '#166534', '#86efac', 2);
      rect(9.4, 14.3, 0.8, 1.4, '#831843', '#f472b6', 1);
      rect(10.5, 14.3, 0.8, 1.4, '#4c1d95', '#a78bfa', 1);
      rect(3.59,12.28,.78,1.84,'#3b0764','#c084fc',2)
      for(const z of [12.065,14.335])rect(3.78,z-.205,.4,.41,ink)
      rect(6.10,18.89,.8,.70,ink)
      rect(2.85,16.15,3,.86,'#1e293b','#cbd5e1',2)
      rect(4.97,17.01,.86,2.035,'#1e293b','#cbd5e1',2)
      rect(6.99,16.91,4.76,2.52,'#e9e1d6')
      couch(7.03,18.43,4.53,1.11)
      rect(7.04,17.32,.93,1.35,linen,ink,3)
      circ(9.21,17.56,.55,ink);circ(10.21,17.45,.32,ink)
      rect(5.5,11.5,2.6,1.4,'#789588')
      for(const x of [5.53,6.8,8.07])for(const z of [11.53,12.87])circ(x,z,.09,ink)
      rect(11.79,14.59,.82,.82,paper);seat(12.2,14.04);seat(12.2,16)
      for(let t=0;t<3;t++){line(11.99+t*.205,14.59,11.99+t*.205,15.41,ink,.5);line(11.79,14.8+t*.205,12.61,14.8+t*.205,ink,.5)}
      for(const z of [12.75,13.65])circ(3.98,z,.22,ink)
      for(const x of [3.5,4.35,5.2])circ(x,15.82,.245,linen)
      circ(6.22,17.9,.245,linen)
      line(10.4,11.4,10.4,13.04,paper,2)
      line(9,12.2,11.8,12.2,paper,.75)
      for(let i=0;i<6;i++)line(6.42+.27*i,14.24,6.42+.27*i,15.66,ink,1.2)
      for(let i=0;i<8;i++)line(13.7,7.36+.35*i,15.5,7.36+.35*i,ink,1.3)
      wc(21.04,22.58);rect(22.12,18.09,.54,2.38,ink);basin(22.36,19.28,true)
      rect(19.2,20.57,.54,1.44,linen);rect(19.21,22.08,.56,.93,ink);pot(22.08,22.32,.36)
      rect(27.5,11.67,1.18,3.66,'#c7d4be');pot(28.02,13.47,.56)
      rect(23.97,14.89,2.26,.68,linen);line(court.edge,court.z,court.edge,court.south,ink,1)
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
      addText(g, px(14.0), pz(2.1), 'Proyección del vaso de la piscina', { size: 11, fill: '#3c7384' });
      [11.4,14,16.6].forEach(x=>{circ(x,5.2,.48,ink);circ(x,5.2,.21,paper);line(x,4.81,x,3.5,ink,1)})
      for(let j=0;j<5;j++)rect(10.175+j*1.52,3.37,.85,.42,ink)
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
      rect(5,25.35,2.6,.95,linen)
      // Música: Cabina acristalada NO (batería+micro) + Mesa producción + Sofá zona jam Sur ampliada
      rect(2.6, 11.6, 3.2, 2.8, 'rgba(56,189,248,0.12)', '#38bdf8', 2);
      for(const [x,z,r] of [[4.2,12.85,.32],[4.49,12.64,.21],[4.4,13.35,.24],[3.86,13,.18],[3.54,12.8,.22],[4.68,13.12,.22]])circ(x,z,r,linen)
      circ(12.6,10,.39,ink);seat(11.8,10);seat(13.4,10)
      pot(7.2,9.4,.51);pot(25.4,9.4,.51)
      rect(4.8,17,1.5,.7,ink);rect(9.14,15.8,.57,1.16,ink)
      rect(5.6,24.55,1.4,.55,ink)
      rect(6.8, 11.8, 2.4, 1.0, '#334155', '#cbd5e1', 2);
      rect(3.6, 18.2, 3.2, 1.2, '#475569', '#cbd5e1', 2);
      // Gaming Teal & Orange: Escritorio 3 monitores Oeste + PARED KALLAX TEAL/ORANGE Este!
      rect(10.3, 12.4, 1.2, 3.6, '#0f172a', '#38bdf8', 2);
      rect(14.9, 12.2, 0.7, 4.0, '#0d9488', '#fb923c', 1); // Kallax Teal + borde LED Orange!
      // Dormitorio de invitados con dos piezas independientes en el frente este.
      rect(19.6, 12.6, 2.4, 2.4, '#475569', '#e2e8f0', 2);
      rect(25.7, 12.8, 0.3, 2.0, '#1d4ed8', '#38bdf8', 1);
      rect(25.35,15.75,.585,1.66,linen,ink,1)
      rect(25.38,17.51,.67,2.03,'#64748b','#e2e8f0',1)
      for(let j=1;j<=3;j++)line(25.4,17.535+.495*j,26,17.535+.495*j,paper,.9)
      rect(21.102,18.56,2.416,.78,'#334155','#94a3b8',2)
      rect(19.31,12.88,2.93,2.29,paper)
      rect(20.1,12.91,2.13,2.23,linen)
      for(const z of [12.3,15.39])rect(19.265,z-.265,.47,.53,paper)
      for(let j=0;j<5;j++)line(14.98,12.97+j*.73,15.55,12.97+j*.73,ink,.9)
      for(const z of [13.05,13.92])rect(19.45,z,.45,.78,linen,ink,3)
      for(const z of [12.94,14.16,15.38])rect(10.48,z-.55,.16,1.1,glass)
      for(const [x,z] of [[11.86,14.2],[8,13.2],[22.08,18.19],[8.65,23.1]])seat(x,z)
      couch(3.6,18.2,3.2,1.2);couch(5,25.35,2.6,.95)
      shower(10.95,24.45,1.7,2);shower(15.95,11.55,2.9,1.8)
      basin(14.35,24.7,true);basin(16.26,15.1,true)
      wc(17.4,16.82);wc(13.7,26.12)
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
      circ(13.77,14.04,.46,linen);circ(13.52,13.3,.25,ink)
      rect(10.43,15.92,1.65,.46,ink)
      for(const x of [10.34,11.3])rect(x,18.38,.86,.55,paper,ink,3)
      rect(10.3,16.89,1.9,1.4,linen)
      for(const x of [9.73,12.76])rect(x-.31,18.46,.62,.62,paper)
      for(let x=4.4;x<10.8;x+=.6)line(x,24.19,x,24.83,ink)
      couch(17.23,13.4,2.17,4.4,false)
      for(const z of [12.8,15.2,17.6])rect(22.5,z+.1,.44,.7,linen)
      shower(3.81,12.01,2.39,2.38);wc(7.33,12.9,true)
      for(const z of [16.48,17.91])basin(7.34,z,true)
      el('ellipse',{cx:px(4.62),cy:pz(17.15),rx:.52*S,ry:1.03*S,fill:paper,stroke:ink},g)
      // Barandilla perimetral
      line(15.0, 11.8, 26.2, 11.8, '#38bdf8', 2.5);
      line(26.2, 11.8, 26.2, 19.4, '#38bdf8', 2.5);
      line(19.0, 19.4, 26.2, 19.4, '#38bdf8', 2.5);
    }
  }


const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2})
export const labels={'f-1':'Sótano',f0:'Planta baja',f1:'Planta +1',f2:'Planta +2',roof:'Cubierta',plot:'Parcela',grid:'Conjunto'}
export function plan(id='f0',tech=false,selected,mini=false){
 const roof=id==='roof',plot=id==='plot', f=plot?'f0':id
 const pad=40,S=24,sz=800,H=896
 const svg=el('svg',{viewBox:'0 0 800 896',xmlns:SVG_NS,'aria-label':labels[id],role:'img'})
 const line=(x,y,r,s,col='#4e4f48',w=1)=>el('line',{x1:x,y1:y,x2:r,y2:s,stroke:col,'stroke-width':w,'pointer-events':'none'},svg)
 const rect=(g,x,z,w,d,fill,stroke='none',sw=1)=>el('rect',{x:pad+S*x,y:pad+S*z,width:w*S,height:d*S,fill,stroke,'stroke-width':sw},g)
 const text=(x,y,t,size=13,color='#393d3b',weight='500')=>addText(svg,x,y,t,{size,fill:color,weight})
 const ink=tech?'#1e2d38':'#4c493f',bg=tech?'#fff':'#faf9f4'
 el('rect',{x:0,y:0,width:sz,height:H,fill:bg},svg)
 rect(svg,0,0,30,34,tech?bg:f==='f0'?'#dce4d0':'#f3f1e9',ink,1.3)
 if(tech){for(let i=1;i<34;i++){line(40,40+24*i,760,40+24*i,'#edf1ef');if(i<30)line(40+24*i,40,40+24*i,856,'#edf1ef')}}
 text(400,20,labels[id].toUpperCase()+'     /     30,00 m',14,ink,'700')
 text(400,877,'SUR     ·     CALLE     /     VILLA SITGES VOLADIZO',12)
 text(22,450,'34,00 m',14).setAttribute('transform','rotate(-90 22 450)')
 text(778,62,'N',15,ink,'700');el('path',{d:'M778 74 l-8 26 8 -6 8 6Z',fill:ink},svg)
 const scaleBar=()=>{
 if(!mini){
   for(let i=0;i<5;i++)el('rect',{x:543+i*S,y:819,width:S,height:4,fill:i%2?bg:ink,stroke:ink},svg)
   text(543,812,'0',10);text(663,812,'5 m',10)
 }
 }
 if(roof){
   rect(svg,3.1,11.2,17.7,8.7,'#ede7d7',ink,4);rect(svg,3.1,19.9,16.3,5.6,'#ede7d7',ink,4);rect(svg,14.6,25.5,4.8,1.5,'#ede7d7',ink,4)
   for(let z=12.1;z<=19;z+=.72)rect(svg,20.8,z,1.55,.14,ink)
   for(let z of [13,16.2])for(let x=5;x<=16.5;x+=1.9)rect(svg,x,z,1.65,2,'#445764',ink)
   text(297,550,'14 módulos solares',17);text(297,577,'Cota +10,45 m')
   scaleBar();return svg
 }
 const list=rooms.filter(r=>r.floor===f)
 for(const room of list){
  if(plot&&!room.isExt)continue
  const g=el('g',{'data-room':room.id,class:'hit '+(selected===room.id?'chosen':''),tabindex:'0','aria-label':room.name},svg)
  for(const a of (room.id==='ext_pool'?[{x:8.5,z:2.6,w:11,d:4.8},{x:20.5,z:3.8,w:3.2,d:2.6}]:[room,room.extraRect].filter(Boolean))){
    const fill=tech?'#fff':room.isExt?(room.id==='ext_front'?'#becdab':'#e0dbca'):/bath|wc|gym/.test(room.id)?'#d5d9d7':room.id==='p0_garage'?'#cccac7':'#eadfcf'
    rect(g,a.x,a.z,a.w,a.d,fill,ink,room.isExt?1:2.6)
  }
 }
 if(tech){
   for(const [x,z] of [[14.9,21.2],[17.5,21.2]])for(let i=0;i<=10;i++)line(pad+x*S,pad+(z+i*.32)*S,pad+(x+1.34)*S,pad+(z+i*.32)*S,ink,.82)
   if(f==='f0'){rect(svg,8.5,2.6,11,4.8,'none',ink,2);rect(svg,20.5,3.8,3.2,2.6,'none',ink,2)}
 }
 if(!tech||mini){
  const group=el('g',{'pointer-events':'none',opacity:.94},svg)
  drawFloorFurniture(group,f,S,pad,pad)
  for(const n of group.querySelectorAll('rect,circle')){
    const fill=n.getAttribute('fill')
    if(!['#0b2538','#0d314a','#7f1d1d','none','#fffdf8','#726c61','#e9e1d6','#b1c6c7','#90a480','#c7d4be','#27536a','#789588','#434849'].includes(fill)&&!fill?.startsWith('rgba'))n.setAttribute('fill',['#111827','#0f172a','#1e293b'].includes(fill)?'#57554c':'#c3b39d')
    n.setAttribute('stroke','#736d63')
  }
 }
 for(const wall of walls.filter(w=>w.floor===f&&w.t>.13)){
   const h=wall.axis==='x',p=pad+S*wall.p
   const seg=(a,b,color,width)=>h?line(pad+a*S,p,pad+b*S,p,color,width):line(p,pad+a*S,p,pad+b*S,color,width)
   seg(wall.a,wall.b,ink,wall.t*S)
   for(const o of wall.ops){
    seg(o.a,o.b,bg,wall.t*S+2)
    const door=doors.find(d=>d.floor===f&&d.axis===wall.axis&&d.p===wall.p&&d.a===o.a)
    if(o.glass){
     seg(o.a,o.b,'#427d8c',2.1)
     const count=door?.n??(o.b-o.a>3.9?3:2)
     for(let i=0;i<=count;i++){
       const v=pad+S*(o.a+(o.b-o.a)*i/count)
       if(h)line(v,p-3,v,p+3,ink,1.25)
       else line(p-3,v,p+3,v,ink,1.25)
     }
     if(door){
       const lo=pad+S*o.a,hi=pad+S*o.b
       if(h)line(lo,p+2.7,hi,p+2.7,'#6b8790',1)
       else line(p+2.7,lo,p+2.7,hi,'#6b8790',1)
     }
    }
    else if(door&&!door.sliding){
     const x=pad+(h?o.a:wall.p)*S,y=pad+(h?wall.p:o.a)*S,d=(o.b-o.a)*S
     el('path',{d:'M0 0 V'+d+' A'+d+' '+d+' 0 0 0 '+d+' 0',stroke:'#927754','stroke-width':1.4,fill:'none',transform:door.hingeEnd?'translate('+x+' '+(y+d)+') scale(1 -1)':'translate('+x+' '+y+') '+(h?(wall.p===26.6||door.reverse?'scale(1 -1)':''):wall.p===8.4||door.reverse?'rotate(90) scale(1 -1)':'rotate(90)')},svg)
    }
   }
 }
 if(f==='f0'){
   const fence=(a,b)=>line(pad+a*S,853,pad+b*S,853,ink,5)
   fence(0,2.5);fence(9.7,11.44);fence(13.36,30)
   line(100,853,273,853,'#578491',2)
   for(const [x,sign] of [[2.55,1],[9.65,-1],[11.44,1]]){
    const len=(x>10?1.92:3.52)*S
    el('path',{d:'M0 0 V-'+len+' A'+len+' '+len+' 0 0 1 '+len+' 0',stroke:'#927754','stroke-width':1.4,fill:'none',transform:'translate('+(pad+x*S)+' 853) scale('+sign+' 1)'},svg)
   }
   line(pad+3.1*S,pad+26.6*S,pad+9.2*S,pad+26.6*S,'#72929c',3)
   if(tech)text(pad+22.1*S,pad+5.25*S,'3,2 × 2,6',11)
 }
 if(!mini&&plot){
   const outline='M2.4 12.2 H24.6 V19.8 H23.2 V24.4 H19 V26.4 H14.8 V26.6 H2.4 Z'
   el('path',{d:outline,transform:'translate(40 40) scale(24)',fill:tech?bg:'#eae5d8',stroke:ink,'stroke-width':.12,'pointer-events':'none'},svg)
   text(352,458,'VILLA SITGES',20,ink,'700')
   text(352,486,'Huella de planta baja   /   +0,35 m',13)
   text(352,519,'Acceso desde el sur',12)
   for(const [x,z,t] of [[1.21,21.7,'2,40'],[27.27,17,'5,40'],[8.34,30.29,'7,40']]){
     const v=pad+x*S,p=pad+z*S
     if(x===8.34){line(v,679,v,856,ink);text(v-18,p,t,12)}
     else{line(x<2?40:630,p,x<2?97:760,p,ink);text(v,p-10,t,12)}
   }
   for(const [x,z] of [[.15,10.5],[.15,12],[.15,26.8],[29,5],[29,8],[29,13],[29,22],[29,26.8]])rect(svg,x,z,.88,1.2,'#a6b69b')
 }
 if(!mini&&tech&&['f0','f1','f2'].includes(f)&&!plot){
   for(const [i,x] of axes.entries()){
     const u=pad+x*S
     line(u,622,u,720,'#966f43',1.1).setAttribute('stroke-dasharray','4 3')
     text(u,733,'AB'[i]+' · '+x.toFixed(2).replace('.',',')+' m',11,'#805d34','700')
   }
 }
 if(!mini)for(const r of list){
   if(plot&&!r.isExt)continue
   const x=pad+(r.id==='ext_pool'?14:r.x+r.w/2)*S,y=pad+(r.z+r.d/2)*S+(r.id==='p0_living'?69:r.id==='ext_porch'?-34:r.id.endsWith('stairs')?-56:r.id==='bm_games'?23:r.id==='p2_dressing'?15:r.id==='p1_guest'?22:r.id==='p2_master'?-19:r.id==='ext_front'?-12:0)
   const narrow=r.w<3.6,k=narrow?10:12,short=({'p0_living':'Salón · Comedor · Cocina','p1_music':'Música','p1_gaming':'Gaming','p1_gbath':'Baño privado','p1_sbath':'Baño','p1_av':'Audiovisual','ext_dry':'Tendido','bm_corr':'Paso','bm_patio':'Patio','p2_foyer':'Recibidor','p2_dressing':'Vestidor','p2_bath':'Baño spa','p2_master':'Dormitorio','p2_terrace':'Terraza este','p0_stairs':'Escalera','bm_stairs':'Escalera','p1_stairs':'Escalera','p2_stairs':'Escalera','p0_foyer':'Recibidor','p0_bath':'Baño','bm_tech':'Depuradora','p0_garage':'Garaje','bm_wc':'Aseo','p1_guest':'Invitados','bm_games':'Club privado','ext_front':'Jardín sur'})[r.id]||r.short
   const w=Math.min(r.w*S-2,Math.max(42,short.length*k*.56+12,tech?76:52))
   el('rect',{x:x-w/2,y:y-16,width:w,height:32,rx:2,fill:bg,'fill-opacity':.91,'pointer-events':'none'},svg)
   text(x,y-6,short,Math.min(k,(w-5)/short.length*1.72),ink,'700')
   text(x,y+7,tech&&!r.extraRect?fmt(r.id==='ext_pool'?11:r.w)+' × '+fmt(r.d):fmt(r.id==='ext_pool'?61.12:square(r))+' m²',Math.min(11,w/5.3),ink)
 }
 scaleBar()
 if(plot)text(373,tech?233:65,'Parcela   1.020 m²',16,ink,'700')
 if(tech)for(const axis of ['x','z']){
  const coords=[...new Set(list.flatMap(r=>[r[axis],+(r[axis]+(axis==='x'?r.w:r.d)).toFixed(2)]))].sort((a,b)=>a-b)
  let a=coords[0]
  for(const b of coords.slice(1)){
    if(b-a<1.38)continue
    const l=pad+a*S,r=pad+b*S
    if(axis==='x'){line(l,77,r,77);line(l-3,80,l+3,74);line(r-3,80,r+3,74);text((l+r)/2,66,fmt(b-a),11)}
    else{line(741,l,741,r);line(738,l-3,744,l+3);line(738,r-3,744,r+3);text(724,(l+r)/2,fmt(b-a),10)}
    a=b
  }
 }
 return svg
}
