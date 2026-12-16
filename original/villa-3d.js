/* ============================================================================
 * Villa Sitges Voladizo — Motor Arquitectónico 3D Hiperdetallado v3 (Three.js)
 * - Fachada Sur definitiva: portón corredero motorizado + puerta seccional doble
 *   de garaje animados, puerta principal maciza sin cristales, escalera con
 *   laterales negros finos + gran vidrio oscuro opaco (sin listones madera),
 *   ventanitas compactas en Audiovisual y sobre armarios del Mega Vestidor
 * - Piscina volcánica negra profunda con escalones sumergidos, agua oscura con
 *   ondas animadas y LED subacuático ROJO / AZUL conmutable en vivo
 * - Los 5 baños 100% equipados, Lavandería/Trastero, iluminación brillante y
 *   cuadros/decoración hiperdetallada en todas las estancias
 * ============================================================================ */
(function () {
  'use strict';

  const CX = 15.0, CZ = 17.0;

  function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 8;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function buildPBRMaterials() {
    const parquetTex = makeCanvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#9aa0a6'; ctx.fillRect(0, 0, w, h);
      const rows = 8, rh = h / rows;
      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * 140 + (r % 3) * 60;
        const tone = 148 + ((r * 17) % 16) - 8;
        ctx.fillStyle = `rgb(${tone},${tone + 2},${tone + 5})`;
        ctx.fillRect(0, r * rh, w, rh);
        for (let i = 0; i < 20; i++) {
          const y = r * rh + ((i * 29 + r * 11) % Math.floor(rh));
          ctx.strokeStyle = `rgba(55,62,70,${0.05 + (i % 4) * 0.02})`;
          ctx.lineWidth = 1 + (i % 2) * 0.8;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y + ((i % 3) - 1) * 2); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(35,40,48,0.28)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, r * rh); ctx.lineTo(w, r * rh); ctx.stroke();
        const jx = offset % w;
        ctx.beginPath(); ctx.moveTo(jx, r * rh); ctx.lineTo(jx, (r + 1) * rh); ctx.stroke();
      }
    }, 6, 6);

    const calacattaTex = makeCanvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#f4f6f8'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 20; i++) {
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(26,32,40,0.36)' : 'rgba(105,115,128,0.20)';
        ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.1;
        ctx.beginPath();
        let x = ((i * 73) % w), y = 0; ctx.moveTo(x, y);
        for (let s = 1; s <= 10; s++) {
          x += Math.sin(i * 1.9 + s * 0.8) * 34 + 10; y = (h / 10) * s; ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }, 2, 2);

    const neroTex = makeCanvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#13161c'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 18; i++) {
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(241,245,249,0.54)' : 'rgba(148,163,184,0.22)';
        ctx.lineWidth = i % 4 === 0 ? 1.8 : 0.9;
        ctx.beginPath();
        let x = ((i * 89) % w), y = 0; ctx.moveTo(x, y);
        for (let s = 1; s <= 10; s++) {
          x += Math.cos(i * 2.1 + s * 0.9) * 36 + 8; y = (h / 10) * s; ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }, 2, 2);

    const slateTex = makeCanvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#242931'; ctx.fillRect(0, 0, w, h);
      const cols = 2, rows = 4, cw = w / cols, rh = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v = 34 + ((r * 7 + c * 11) % 10);
          ctx.fillStyle = `rgb(${v},${v + 4},${v + 10})`;
          ctx.fillRect(c * cw + 2, r * rh + 2, cw - 4, rh - 4);
        }
      }
      ctx.strokeStyle = 'rgba(10,12,16,0.68)'; ctx.lineWidth = 2;
      for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * rh); ctx.lineTo(w, r * rh); ctx.stroke(); }
      for (let c = 0; c <= cols; c++) { ctx.beginPath(); ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, h); ctx.stroke(); }
    }, 4, 4);

    const woodSlatTex = makeCanvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#19120e'; ctx.fillRect(0, 0, w, h);
      const slats = 16, sw = w / slats;
      for (let i = 0; i < slats; i++) {
        const d = ((i * 13) % 14) - 7;
        ctx.fillStyle = `rgb(${96 + d},${63 + d},${42 + Math.round(d * 0.6)})`;
        ctx.fillRect(i * sw + 2, 0, sw - 4, h);
      }
    }, 4, 4);

    const gymTex = makeCanvasTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#1b1e24'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 1400; i++) {
        ctx.fillStyle = i % 5 === 0 ? 'rgba(203,213,225,0.22)' : 'rgba(100,116,139,0.16)';
        ctx.fillRect((i * 53) % w, (i * 97) % h, 2, 2);
      }
    }, 8, 8);

    const grassTex = makeCanvasTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#2d6a36'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(66,138,72,0.35)' : 'rgba(26,74,34,0.35)';
        ctx.fillRect((i * 47) % w, (i * 83) % h, 2, 3);
      }
    }, 12, 12);

    const extTileTex = makeCanvasTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#d9dfe6'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(100,116,139,0.24)'; ctx.lineWidth = 2;
      for (let i = 0; i <= 4; i++) {
        ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(w, i * 128); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, h); ctx.stroke();
      }
    }, 5, 5);

    return {
      stuccoWhite:     new THREE.MeshStandardMaterial({ color: 0xf4f6f9, roughness: 0.78, metalness: 0.02 }),
      wallWhite:       new THREE.MeshStandardMaterial({ color: 0xf1f3f6, roughness: 0.76, metalness: 0.02 }),
      wallDarkAv:      new THREE.MeshStandardMaterial({ color: 0x262a31, roughness: 0.90, metalness: 0.02 }),
      wallGaming:      new THREE.MeshStandardMaterial({ color: 0x434a55, roughness: 0.84, metalness: 0.02 }),
      wallGym:         new THREE.MeshStandardMaterial({ color: 0x363c46, roughness: 0.82, metalness: 0.02 }),
      slateBlack:      new THREE.MeshStandardMaterial({ map: slateTex, roughness: 0.56, metalness: 0.12 }),
      woodDark:        new THREE.MeshStandardMaterial({ map: woodSlatTex, roughness: 0.62, metalness: 0.04 }),
      parquetGray:     new THREE.MeshStandardMaterial({ map: parquetTex, roughness: 0.36, metalness: 0.08 }),
      calacatta:       new THREE.MeshStandardMaterial({ map: calacattaTex, roughness: 0.14, metalness: 0.08 }),
      neroMarquina:    new THREE.MeshStandardMaterial({ map: neroTex, roughness: 0.12, metalness: 0.12 }),
      garageEpoxy:     new THREE.MeshStandardMaterial({ color: 0x6f7782, roughness: 0.20, metalness: 0.18 }),
      gymRubber:       new THREE.MeshStandardMaterial({ map: gymTex, roughness: 0.88, metalness: 0.02 }),
      extTile:         new THREE.MeshStandardMaterial({ map: extTileTex, roughness: 0.54, metalness: 0.04 }),
      paveRoad:        new THREE.MeshStandardMaterial({ color: 0x9aa3ae, roughness: 0.72, metalness: 0.04 }),
      grass:           new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.92, metalness: 0.0 }),
      hedge:           new THREE.MeshStandardMaterial({ color: 0x1d5227, roughness: 0.90, metalness: 0.0 }),
      blackMetal:      new THREE.MeshStandardMaterial({ color: 0x151920, roughness: 0.30, metalness: 0.78 }),
      chrome:          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.94 }),
      brass:           new THREE.MeshStandardMaterial({ color: 0xd9a826, roughness: 0.22, metalness: 0.88 }),
      porcelainW:      new THREE.MeshStandardMaterial({ color: 0xfbfcfd, roughness: 0.18, metalness: 0.06 }),
      fabricLight:     new THREE.MeshStandardMaterial({ color: 0xcbd3dc, roughness: 0.92 }),
      fabricCharc:     new THREE.MeshStandardMaterial({ color: 0x3a404a, roughness: 0.90 }),
      fabricDark:      new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.88 }),
      chromaGreen:     new THREE.MeshStandardMaterial({ color: 0x4ade2a, roughness: 0.88 }),
      kallaxTeal:      new THREE.MeshStandardMaterial({ color: 0x0f8a8a, roughness: 0.46, metalness: 0.05 }),
      feltPool:        new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.92 }),
      glassClear:      new THREE.MeshPhysicalMaterial({ color: 0x9cc7e3, roughness: 0.05, metalness: 0.10, transparent: true, opacity: 0.26, clearcoat: 1.0, side: THREE.DoubleSide }),
      glassSmoke:      new THREE.MeshPhysicalMaterial({ color: 0x243040, roughness: 0.06, metalness: 0.16, transparent: true, opacity: 0.44, clearcoat: 1.0, side: THREE.DoubleSide }),
      glassFrosted:    new THREE.MeshPhysicalMaterial({ color: 0xdde7f0, roughness: 0.52, metalness: 0.06, transparent: true, opacity: 0.78, side: THREE.DoubleSide }),
      glassDarkOpaque: new THREE.MeshPhysicalMaterial({ color: 0x0d131d, roughness: 0.06, metalness: 0.34, transparent: true, opacity: 0.92, clearcoat: 1.0, side: THREE.DoubleSide }),
      mirror:          new THREE.MeshStandardMaterial({ color: 0xe6f2fa, roughness: 0.04, metalness: 0.96 }),
      poolWater:       new THREE.MeshPhysicalMaterial({ color: 0x050912, roughness: 0.14, metalness: 0.16, transparent: true, opacity: 0.56 }),
      solar:           new THREE.MeshStandardMaterial({ color: 0x10203a, roughness: 0.18, metalness: 0.74 }),
      ledWarm:         new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffc864, emissiveIntensity: 1.65 }),
      ledBlue:         new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0ea5e9, emissiveIntensity: 1.90 }),
      ledOrange:       new THREE.MeshStandardMaterial({ color: 0xffedd5, emissive: 0xf97316, emissiveIntensity: 2.00 }),
      ledPurple:       new THREE.MeshStandardMaterial({ color: 0xf3e8ff, emissive: 0xa855f7, emissiveIntensity: 1.75 }),
      ledWhite:        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf8fafc, emissiveIntensity: 1.35 }),
      fireGlow:        new THREE.MeshStandardMaterial({ color: 0xfdba74, emissive: 0xf97316, emissiveIntensity: 2.40 }),
      screenOLED:      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, emissive: 0x2563eb, emissiveIntensity: 0.85, roughness: 0.15 }),
      carRed:          new THREE.MeshPhysicalMaterial({ color: 0xb91c1c, roughness: 0.14, metalness: 0.62, clearcoat: 1.0, clearcoatRoughness: 0.08 }),
      carWhite:        new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.16, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.08 }),
    };
  }

  function buildEnvMap(renderer, mode) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    if (mode === 'day') {
      g.addColorStop(0.0, '#4f9be8'); g.addColorStop(0.45, '#b8dcf8');
      g.addColorStop(0.50, '#eef5fa'); g.addColorStop(0.55, '#8a949e'); g.addColorStop(1.0, '#48505a');
    } else if (mode === 'sunset') {
      g.addColorStop(0.0, '#102042'); g.addColorStop(0.36, '#335385');
      g.addColorStop(0.48, '#e89056'); g.addColorStop(0.52, '#3d3345'); g.addColorStop(1.0, '#151c28');
    } else {
      g.addColorStop(0.0, '#050914'); g.addColorStop(0.48, '#13203b');
      g.addColorStop(0.54, '#0c1324'); g.addColorStop(1.0, '#070b14');
    }
    ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 256);
    if (mode !== 'night') {
      const sx = mode === 'day' ? 350 : 120, sy = mode === 'day' ? 68 : 114;
      const rg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 48);
      rg.addColorStop(0, mode === 'day' ? 'rgba(255,253,240,1)' : 'rgba(255,195,120,0.95)');
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rg; ctx.fillRect(sx - 50, sy - 50, 100, 100);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.encoding = THREE.sRGBEncoding;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(tex);
    tex.dispose(); pmrem.dispose();
    return envRT.texture;
  }

  class Villa3DEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(56, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.12, 220);
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.16;
      this.renderer.outputEncoding = THREE.sRGBEncoding;

      this.controls = new THREE.OrbitControls(this.camera, canvas);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.07;
      this.controls.maxPolarAngle = Math.PI * 0.495;
      this.controls.minDistance = 0.7;
      this.controls.maxDistance = 85;

      this.M = buildPBRMaterials();
      this.models = new window.Villa3DModels(this.M, CX, CZ);
      this.envCache = {};

      this.groups = {
        ext: new THREE.Group(),
        'f-1': new THREE.Group(),
        f0: new THREE.Group(),
        f1: new THREE.Group(),
        f2: new THREE.Group(),
        roof: new THREE.Group(),
      };
      Object.values(this.groups).forEach(g => this.scene.add(g));
      this.roofCeilingMeshes = { 'f-1': [], f0: [], f1: [], f2: [] };

      this.animCam = null;
      this.keys = {};
      this.currentFloor = 'all';
      this.insideMode = false;
      this.timeMode = 'sunset';
      this.shadesTarget = 0;
      this.shadesCurrent = 0;
      // Estado Garaje 3 modos: 'door' (valla abierta + puerta casa cerrada y 100% visible!), 'open' (todo abierto viendo los 2 coches), 'closed' (todo cerrado)
      this.garageGateTarget = 0.92;
      this.garageGateCurrent = 0.92;
      this.garageDoorTarget = 0.0;
      this.garageDoorCurrent = 0.0;
      this.poolLedMode = 'red';
      this.clipPlaneX = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 999);
      this.clipPlaneZ = new THREE.Plane(new THREE.Vector3(0, 0, -1), 999);
      this.renderer.localClippingEnabled = true;

      this.setupLights();
      this.buildArchitecture();
      this.models.setGarageState(this.garageGateCurrent, this.garageDoorCurrent);
      this.models.setPoolLedColor(this.poolLedMode);
      this.setTimeOfDay('sunset');
      this.goToCamera('ext_front', true);
      this.bindInputs();
      this.resize();
      this.loop();
    }

    setupLights() {
      this.hemi = new THREE.HemisphereLight(0xdbeafe, 0x3b485c, 0.85);
      this.scene.add(this.hemi);

      this.sun = new THREE.DirectionalLight(0xfff5e4, 1.38);
      this.sun.position.set(28, 36, 22);
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(2048, 2048);
      this.sun.shadow.camera.near = 2;
      this.sun.shadow.camera.far = 110;
      const d = 32;
      this.sun.shadow.camera.left = -d; this.sun.shadow.camera.right = d;
      this.sun.shadow.camera.top = d; this.sun.shadow.camera.bottom = -d;
      this.sun.shadow.bias = -0.0004;
      this.scene.add(this.sun);

      // Iluminación interior generosa y bien balanceada en CADA habitación (incluyendo todos los baños, lavandería y garaje!)
      const addPt = (x, y, z, col, int, dist) => {
        const l = new THREE.PointLight(col, int, dist, 1.4);
        l.position.set(x - CX, y, z - CZ);
        this.scene.add(l);
        return l;
      };
      this.interiorLights = [
        addPt(10.8, 3.2, 16.0, 0xfff8eb, 1.15, 16),  // Cocina e Isla
        addPt(15.5, 3.2, 16.0, 0xffe4b5, 1.15, 16),  // Comedor
        addPt(22.2, 2.8, 16.0, 0xffd28a, 1.05, 12),  // Salón Cine + Chimenea
        addPt(12.4, 3.1, 23.4, 0xffe8c2, 0.95, 12),  // Recibidor P0
        addPt(21.1, 3.1, 22.0, 0xf8fafc, 1.05, 10),  // Aseo + Ducha P0
        addPt(4.5,  3.1, 14.0, 0xf8fafc, 0.90, 9),   // Lavandería
        addPt(6.2,  3.0, 23.0, 0xf8fafc, 1.25, 13),  // Garaje Superdeportivos
        addPt(15.0, 3.0, 10.2, 0xffd599, 0.95, 14),  // Porche BBQ
        addPt(17.5, 5.2, 23.0, 0xffe0a3, 1.00, 15),  // Escalera 4 Pisos LED vertical
        addPt(7.5,  -0.4, 14.5, 0xd8b4fe, 1.25, 15), // Club VIP Sótano
        addPt(5.2,  -0.4, 17.5, 0xffd599, 0.95, 11), // Barra Bar Sótano
        addPt(18.5, -0.4, 13.5, 0xf8fafc, 1.20, 13), // Gimnasio + Patio Inglés
        addPt(20.9, -0.4, 21.5, 0xf8fafc, 0.90, 9),  // Aseo Sótano
        addPt(13.0, 6.4, 14.4, 0xfb923c, 1.25, 11),  // Gaming Teal & Orange!
        addPt(6.5,  6.4, 14.5, 0xffe4b5, 1.10, 12),  // Estudio Música
        addPt(6.5,  6.4, 23.0, 0xf1f5f9, 1.15, 12),  // Estudio Audiovisual
        addPt(12.8, 6.4, 24.8, 0xf8fafc, 1.05, 9),   // Baño Estudios P+1
        addPt(17.4, 6.4, 14.4, 0xf8fafc, 1.05, 9),   // Baño Invitados P+1
        addPt(22.5, 6.4, 15.5, 0xfff2dc, 1.15, 12),  // Habitación Invitados
        addPt(11.4, 9.7, 15.6, 0xffe4b5, 1.20, 12),  // Mega Dormitorio P+2
        addPt(5.7,  9.7, 15.6, 0xf8fafc, 1.25, 11),  // Mega Baño Spa P+2
        addPt(7.4,  9.7, 22.2, 0xffe2a8, 1.20, 11),  // Mega Vestidor U P+2
        addPt(13.0, 9.7, 22.2, 0xffe8c2, 0.95, 9),   // Recibidor Privado P+2
        addPt(18.0, 9.6, 15.6, 0xffc87a, 0.95, 13),  // Mega Terraza Cubierta
        // Iluminación arquitectónica exterior Fachada Sur (portal garaje, visera entrada y escalera en Hora Azul/Noche!)
        addPt(6.1,  2.4, 35.0, 0xffe0a8, 1.35, 14),  // Portal exterior Portón Garaje Calle
        addPt(6.1,  2.5, 28.0, 0xffe8c2, 1.30, 13),  // Puerta Seccional Garaje + Calzada
        addPt(12.4, 2.8, 27.6, 0xffd594, 1.30, 12),  // Visera entrada y puerta pivotante
        addPt(17.0, 6.2, 28.6, 0xc7d2fe, 0.75, 14),  // Baño suave vidrio oscuro opaco escalera
      ];
    }

    box(grp, x0, y0, z0, x1, y1, z1, mat, opts = {}) {
      const w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), d = Math.abs(z1 - z0);
      if (w < 0.001 || h < 0.001 || d < 0.001) return null;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set((x0 + x1) / 2 - CX, (y0 + y1) / 2, (z0 + z1) / 2 - CZ);
      m.castShadow = opts.cast !== false;
      m.receiveShadow = opts.recv !== false;
      grp.add(m);
      if (opts.ceilingOf) this.roofCeilingMeshes[opts.ceilingOf].push(m);
      return m;
    }

    cyl(grp, rt, rb, h, x, y, z, mat, rx = 0, rz = 0) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 18), mat);
      m.position.set(x - CX, y, z - CZ);
      m.rotation.set(rx, 0, rz);
      m.castShadow = true; m.receiveShadow = true;
      grp.add(m);
      return m;
    }

    addWindowFrameX(grp, x0, x1, y0, y1, z, depthOut, mat = null) {
      const fm = mat || this.M.stuccoWhite, t = 0.14;
      const za = depthOut > 0 ? z : z + depthOut, zb = depthOut > 0 ? z + depthOut : z;
      this.box(grp, x0 - t, y1, za, x1 + t, y1 + t, zb, fm);
      this.box(grp, x0 - t, y0 - t, za, x1 + t, y0, zb, fm);
      this.box(grp, x0 - t, y0, za, x0, y1, zb, fm);
      this.box(grp, x1, y0, za, x1 + t, y1, zb, fm);
    }

    addWindowFrameZ(grp, z0, z1, y0, y1, x, depthOut, mat = null) {
      const fm = mat || this.M.stuccoWhite, t = 0.14;
      const xa = depthOut > 0 ? x : x + depthOut, xb = depthOut > 0 ? x + depthOut : x;
      this.box(grp, xa, y1, z0 - t, xb, y1 + t, z1 + t, fm);
      this.box(grp, xa, y0 - t, z0 - t, xb, y0, z1 + t, fm);
      this.box(grp, xa, y0, z0 - t, xb, y1, z0, fm);
      this.box(grp, xa, y0, z1, xb, y1, z1 + t, fm);
    }

    wallX(grp, x0, x1, y0, y1, z, thick, mat, openings = []) {
      const z0 = z - thick / 2, z1 = z + thick / 2;
      if (!openings.length) return this.box(grp, x0, y0, z0, x1, y1, z1, mat);
      const sorted = [...openings].sort((a, b) => a.a - b.a);
      let cur = x0;
      for (const op of sorted) {
        if (op.a > cur + 0.02) this.box(grp, cur, y0, z0, op.a, y1, z1, mat);
        if (op.y0 > y0 + 0.02) this.box(grp, op.a, y0, z0, op.b, op.y0, z1, mat);
        if (op.y1 < y1 - 0.02) this.box(grp, op.a, op.y1, z0, op.b, y1, z1, mat);
        if (op.glass) {
          const gMat = op.glass === 'smoke' ? this.M.glassSmoke : (op.glass === 'frosted' ? this.M.glassFrosted : (op.glass === 'opaque' ? this.M.glassDarkOpaque : this.M.glassClear));
          this.box(grp, op.a, op.y0, z - 0.025, op.b, op.y1, z + 0.025, gMat, { cast: false });
          this.box(grp, op.a, op.y0, z - 0.055, op.a + 0.055, op.y1, z + 0.055, this.M.blackMetal);
          this.box(grp, op.b - 0.055, op.y0, z - 0.055, op.b, op.y1, z + 0.055, this.M.blackMetal);
          this.box(grp, op.a, op.y0, z - 0.055, op.b, op.y0 + 0.05, z + 0.055, this.M.blackMetal);
          this.box(grp, op.a, op.y1 - 0.05, z - 0.055, op.b, op.y1, z + 0.055, this.M.blackMetal);
          const span = op.b - op.a;
          if (span > 2.8) {
            const divs = Math.round(span / 2.2);
            for (let k = 1; k < divs; k++) {
              const mx = op.a + (span * k) / divs;
              this.box(grp, mx - 0.025, op.y0, z - 0.045, mx + 0.025, op.y1, z + 0.045, this.M.blackMetal);
            }
          }
        }
        cur = op.b;
      }
      if (cur < x1 - 0.02) this.box(grp, cur, y0, z0, x1, y1, z1, mat);
    }

    wallZ(grp, z0, z1, y0, y1, x, thick, mat, openings = []) {
      const x0 = x - thick / 2, x1 = x + thick / 2;
      if (!openings.length) return this.box(grp, x0, y0, z0, x1, y1, z1, mat);
      const sorted = [...openings].sort((a, b) => a.a - b.a);
      let cur = z0;
      for (const op of sorted) {
        if (op.a > cur + 0.02) this.box(grp, x0, y0, cur, x1, y1, op.a, mat);
        if (op.y0 > y0 + 0.02) this.box(grp, x0, y0, op.a, x1, op.y0, op.b, mat);
        if (op.y1 < y1 - 0.02) this.box(grp, x0, op.y1, op.a, x1, y1, op.b, mat);
        if (op.glass) {
          const gMat = op.glass === 'smoke' ? this.M.glassSmoke : (op.glass === 'frosted' ? this.M.glassFrosted : (op.glass === 'opaque' ? this.M.glassDarkOpaque : this.M.glassClear));
          this.box(grp, x - 0.025, op.y0, op.a, x + 0.025, op.y1, op.b, gMat, { cast: false });
          this.box(grp, x - 0.055, op.y0, op.a, x + 0.055, op.y1, op.a + 0.055, this.M.blackMetal);
          this.box(grp, x - 0.055, op.y0, op.b - 0.055, x + 0.055, op.y1, op.b, this.M.blackMetal);
          this.box(grp, x - 0.055, op.y0, op.a, x + 0.055, op.y0 + 0.05, op.b, this.M.blackMetal);
          this.box(grp, x - 0.055, op.y1 - 0.05, op.a, x + 0.055, op.y1, op.b, this.M.blackMetal);
          const span = op.b - op.a;
          if (span > 2.8) {
            const divs = Math.round(span / 2.2);
            for (let k = 1; k < divs; k++) {
              const mz = op.a + (span * k) / divs;
              this.box(grp, x - 0.045, op.y0, mz - 0.025, x + 0.045, op.y1, mz + 0.025, this.M.blackMetal);
            }
          }
        }
        cur = op.b;
      }
      if (cur < z1 - 0.02) this.box(grp, x0, y0, cur, x1, y1, z1, mat);
    }

    addWoodSlatCeiling(grp, x0, x1, y, z0, z1, alongX = false, ceilingOf = null) {
      const opts = ceilingOf ? { ceilingOf } : {};
      this.box(grp, x0, y + 0.06, z0, x1, y + 0.14, z1, this.M.blackMetal, opts);
      if (alongX) {
        for (let z = z0 + 0.10; z <= z1 - 0.10; z += 0.22) this.box(grp, x0 + 0.04, y, z - 0.06, x1 - 0.04, y + 0.065, z + 0.06, this.M.woodDark, opts);
      } else {
        for (let x = x0 + 0.10; x <= x1 - 0.10; x += 0.22) this.box(grp, x - 0.06, y, z0 + 0.04, x + 0.06, y + 0.065, z1 - 0.04, this.M.woodDark, opts);
      }
    }

    buildArchitecture() {
      this.buildExterior();
      this.buildBasement();
      this.buildGroundFloor();
      this.buildFloor1();
      this.buildFloor2();
      this.buildStairwell();
      this.buildRoofSolar();
    }

    buildExterior() {
      const g = this.groups.ext, M = this.M;
      this.box(g, -18, -0.35, -14, 48, -0.02, 50, M.paveRoad, { cast: false });
      this.box(g, 0, -0.04, 0, 30, 0.0, 2.6, M.grass, { cast: false });
      this.box(g, 0, -0.04, 2.6, 8.5, 0.0, 12.2, M.grass, { cast: false });
      this.box(g, 19.5, -0.04, 2.6, 30, 0.0, 11.2, M.grass, { cast: false });
      this.box(g, 25.8, -0.04, 11.2, 30, 0.0, 34.0, M.grass, { cast: false });
      this.box(g, 24.6, -0.04, 15.8, 25.8, 0.0, 26.6, M.grass, { cast: false });
      this.box(g, 23.2, -0.04, 19.8, 24.6, 0.0, 26.6, M.grass, { cast: false });
      this.box(g, 19.0, -0.04, 24.4, 23.2, 0.0, 26.6, M.grass, { cast: false });
      this.box(g, 0, -0.04, 12.2, 2.4, 0.0, 34.0, M.grass, { cast: false });
      this.box(g, 15.0, -0.04, 26.6, 25.8, 0.0, 34.0, M.grass, { cast: false });
      this.box(g, 2.4, -0.04, 26.6, 15.0, 0.0, 34.0, M.grass, { cast: false });
      // Barandilla vidrio seguridad boca patio inglés
      this.box(g, 25.78, 0.0, 11.2, 25.84, 1.05, 15.8, M.glassSmoke, { cast: false });
      this.box(g, 24.6, 0.0, 11.18, 25.84, 1.05, 11.24, M.glassSmoke, { cast: false });
      this.box(g, 24.6, 0.0, 15.76, 25.84, 1.05, 15.82, M.glassSmoke, { cast: false });

      // Calzada recta Garaje Izq con guías LED suelo + Camino peatonal con balizas + Olivos + Portería
      this.box(g, 2.5, 0.0, 26.6, 9.7, 0.03, 35.5, M.paveRoad, { cast: false });
      this.box(g, 2.75, 0.03, 27.0, 2.83, 0.045, 33.6, M.ledWarm, { cast: false });
      this.box(g, 9.37, 0.03, 27.0, 9.45, 0.045, 33.6, M.ledWarm, { cast: false });
      this.box(g, 11.2, 0.0, 26.6, 13.6, 0.04, 34.8, M.extTile, { cast: false });
      for (let z = 27.6; z <= 33.2; z += 1.8) {
        [10.95, 13.85].forEach(bx => {
          this.box(g, bx - 0.07, 0, z - 0.07, bx + 0.07, 0.65, z + 0.07, M.blackMetal);
          this.box(g, bx - 0.08, 0.50, z - 0.08, bx + 0.08, 0.59, z + 0.08, M.ledWarm, { cast: false });
        });
      }
      this.models.buildFootballGoal(g, 25.2, 0.02, 30.5);
      this.models.buildPlanterTree(g, 10.35, 0.0, 27.8, 0.95);
      this.models.buildPlanterTree(g, 14.45, 0.0, 27.8, 0.95);
      this.models.buildPlanterTree(g, 1.5, 0.0, 1.6, 1.15);
      this.models.buildPlanterTree(g, 28.0, 0.0, 2.2, 1.15);

      // Muro perimetral 100% Pizarra Negra + remate blanco + PORTÓN CORREDERO REAL ANIMADO EN VALLA SUR!
      const fenceSeg = (x0, z0, x1, z1, hedge = true) => {
        this.box(g, x0, 0, z0, x1, 2.15, z1, M.slateBlack);
        this.box(g, x0 - 0.03, 2.15, z0 - 0.03, x1 + 0.03, 2.27, z1 + 0.03, M.stuccoWhite);
        if (hedge) this.box(g, x0 + 0.02, 2.27, z0 + 0.02, x1 - 0.02, 2.75, z1 - 0.02, M.hedge);
      };
      fenceSeg(0, 0, 30, 0.30, true);
      fenceSeg(0, 0.3, 0.30, 33.7, true);
      fenceSeg(29.7, 0.3, 30, 33.7, true);
      fenceSeg(0, 33.7, 2.4, 34.0, false);
      fenceSeg(9.8, 33.7, 11.2, 34.0, false);
      fenceSeg(13.6, 33.7, 30.0, 34.0, false);
      [0.2, 2.4, 9.8, 11.2, 13.6, 21.5, 29.8].forEach(px => this.box(g, px - 0.24, 0, 33.60, px + 0.24, 2.52, 34.12, M.stuccoWhite));
      this.box(g, 2.4, 2.26, 33.62, 9.8, 2.52, 34.10, M.stuccoWhite); // Dintel blanco portón garaje
      [4.0, 6.1, 8.2].forEach(lx => this.cyl(g, 0.08, 0.08, 0.02, lx, 2.25, 33.86, M.ledWarm)); // Focos portal garaje
      this.box(g, 11.2, 2.26, 33.62, 13.6, 2.52, 34.10, M.stuccoWhite);
      // Portón corredero real de lamas horizontales en valla + Puerta peatonal con lamas y tirador inox!
      this.models.buildGarageStreetGate(g);
      this.box(g, 11.42, 0.03, 33.82, 13.38, 2.24, 33.90, this.models.X.garageSatin);
      this.box(g, 11.38, 0.03, 33.80, 11.44, 2.24, 33.92, M.chrome);
      this.box(g, 13.36, 0.03, 33.80, 13.42, 2.24, 33.92, M.chrome);
      this.cyl(g, 0.018, 0.018, 1.10, 13.10, 1.15, 33.96, M.chrome);
      this.box(g, 11.15, 1.32, 34.12, 11.30, 1.48, 34.17, M.chrome);

      // Solárium Oeste + PISCINA VOLCÁNICA NEGRA PROFUNDA CON ESCALONES Y LED ROJO/AZUL!
      this.box(g, 1.4, 0.0, 2.0, 8.5, 0.05, 8.6, M.extTile, { cast: false });
      this.box(g, 8.5, 0.0, 7.4, 24.5, 0.05, 8.6, M.extTile, { cast: false });
      this.box(g, 19.5, 0.0, 2.6, 25.0, 0.05, 7.4, M.extTile, { cast: false });
      this.poolMesh = this.models.buildLuxuryPool(g, this.scene);
      [3.3, 5.0, 6.7].forEach(tz => this.models.buildSunLounger(g, 4.3, 0.05, tz, 0));
      this.cyl(g, 0.045, 0.055, 2.55, 6.8, 1.30, 5.0, M.blackMetal);
      this.cyl(g, 0.12, 1.55, 0.34, 6.8, 2.58, 5.0, M.fabricDark);

      // PORCHE BBQ CUBIERTO (+0.35m) con listones 3D + 2 peldaños flotantes LED
      this.box(g, 6.8, 0.0, 8.2, 23.2, 0.35, 12.2, M.extTile);
      this.box(g, 7.0, 0.0, 7.65, 23.0, 0.17, 8.2, M.extTile);
      this.box(g, 7.1, 0.14, 7.63, 22.9, 0.17, 7.66, M.ledWarm, { cast: false });
      this.box(g, 7.1, 0.31, 8.18, 22.9, 0.34, 8.21, M.ledWarm, { cast: false });
      [7.1, 15.0, 22.8].forEach(px => this.box(g, px - 0.28, 0.35, 8.25, px + 0.28, 3.55, 8.80, M.slateBlack));
      this.addWoodSlatCeiling(g, 6.8, 23.2, 3.54, 8.2, 12.2, false);
      this.box(g, 6.5, 3.54, 7.9, 23.5, 3.88, 8.22, M.stuccoWhite);
      [9.5, 13.0, 16.8, 20.5].forEach(lx => this.cyl(g, 0.09, 0.09, 0.02, lx, 3.53, 10.2, M.ledWarm));
      this.models.buildBBQKitchenAndPorch(g, 0.35);
      this.models.buildPoolsideExtras(g);
      // Apliques arquitectónicos exteriores arriba/abajo en fachadas Sur y Norte!
      [[2.4, 1.85, 34.14, 0], [9.8, 1.85, 34.14, 0], [11.2, 1.85, 34.14, 0], [13.6, 1.85, 34.14, 0],
       [2.78, 2.0, 26.82, 0], [9.52, 2.0, 26.82, 0], [23.22, 2.0, 24.62, 0],
       [7.1, 2.1, 8.20, Math.PI], [15.0, 2.1, 8.20, Math.PI], [22.8, 2.1, 8.20, Math.PI]].forEach(([sx, sy, sz, ry]) => {
        this.models.buildWallSconce(g, sx, sy, sz, ry);
      });

      // Tendedero cubierto lateral Oeste
      this.box(g, 0.6, 0.0, 12.2, 2.4, 0.08, 17.2, M.extTile);
      this.addWoodSlatCeiling(g, 0.6, 2.4, 2.86, 12.2, 17.2, true);
      this.cyl(g, 0.055, 0.055, 2.85, 0.72, 1.42, 12.35, M.blackMetal);
      this.cyl(g, 0.055, 0.055, 2.85, 0.72, 1.42, 17.05, M.blackMetal);
    }

    buildBasement() {
      const g = this.groups['f-1'], M = this.M;
      const Y = -3.00, H = 2.85;
      this.box(g, 2.4, Y - 0.25, 10.6, 13.2, Y, 19.8, M.parquetGray);
      this.box(g, 13.2, Y - 0.25, 17.0, 22.8, Y, 26.4, M.parquetGray);
      this.box(g, 13.2, Y - 0.25, 10.0, 23.4, Y, 17.0, M.gymRubber);
      this.box(g, 10.0, Y - 0.25, 3.2, 18.0, Y, 10.0, M.garageEpoxy);
      // Patio inglés acristalado + olivo
      this.box(g, 23.4, Y - 0.25, 11.2, 25.8, Y, 15.8, M.extTile);
      this.wallZ(g, 11.2, 15.8, Y, 0.05, 25.8, 0.22, M.stuccoWhite);
      this.wallX(g, 23.4, 25.8, Y, 0.05, 11.2, 0.22, M.stuccoWhite);
      this.wallX(g, 23.4, 25.8, Y, 0.05, 15.8, 0.22, M.stuccoWhite);
      this.models.buildPlanterTree(g, 24.6, Y, 13.5, 0.85);

      // Muros Sótano
      this.wallX(g, 2.4, 13.2, Y, Y + H, 10.6, 0.24, M.wallWhite);
      this.wallX(g, 2.4, 13.2, Y, Y + H, 19.8, 0.24, M.wallWhite);
      this.wallZ(g, 10.6, 19.8, Y, Y + H, 2.4, 0.26, M.slateBlack);
      this.wallZ(g, 10.6, 19.8, Y, Y + H, 13.2, 0.22, M.wallWhite, [{ a: 17.4, b: 19.0, y0: Y, y1: Y + 2.2 }]);
      this.wallX(g, 13.2, 23.4, Y, Y + H, 10.0, 0.24, M.wallGym, [{ a: 14.0, b: 15.2, y0: Y, y1: Y + 2.15 }]);
      this.wallX(g, 13.2, 23.4, Y, Y + H, 17.0, 0.22, M.wallGym, [{ a: 15.0, b: 16.4, y0: Y, y1: Y + 2.2 }]);
      this.wallZ(g, 10.0, 17.0, Y, Y + H, 23.4, 0.24, M.wallGym, [{ a: 11.3, b: 15.7, y0: Y, y1: Y + 2.6, glass: 'clear' }]);
      this.box(g, 15.5, Y + 0.1, 10.15, 23.1, Y + H - 0.15, 10.22, M.mirror);
      this.wallZ(g, 17.0, 19.8, Y, Y + H, 19.0, 0.22, M.wallWhite);
      this.wallX(g, 19.0, 22.8, Y, Y + H, 19.8, 0.22, M.wallWhite, [{ a: 19.3, b: 20.2, y0: Y, y1: Y + 2.2 }]);
      this.wallZ(g, 19.8, 23.2, Y, Y + H, 22.8, 0.24, M.wallWhite);
      this.wallX(g, 19.0, 22.8, Y, Y + H, 23.2, 0.24, M.wallWhite);
      this.wallZ(g, 19.8, 26.4, Y, Y + H, 14.8, 0.24, M.wallWhite);
      this.wallX(g, 14.8, 19.0, Y, Y + H, 26.4, 0.24, M.wallWhite);
      this.wallZ(g, 7.2, 10.0, Y, Y + 2.3, 13.6, 0.22, M.wallGym);
      this.wallZ(g, 7.2, 10.0, Y, Y + 2.3, 15.6, 0.22, M.wallGym);
      this.wallX(g, 10.0, 18.0, Y, Y + 2.2, 3.2, 0.24, M.wallGym);
      this.wallZ(g, 3.2, 7.2, Y, Y + 2.2, 10.0, 0.24, M.wallGym);
      this.wallZ(g, 3.2, 7.2, Y, Y + 2.2, 18.0, 0.24, M.wallGym);
      [11.4, 14.0, 16.6].forEach(px => {
        this.cyl(g, 0.48, 0.48, 1.35, px, Y + 0.68, 5.2, M.blackMetal);
        this.cyl(g, 0.08, 0.08, 0.60, px, Y + 1.50, 5.2, M.chrome);
      });

      this.models.buildBasementClub(g, Y, H);
      this.models.buildClubExtras(g, Y);
      this.models.buildGymEquipment(g, Y, H);
      this.models.buildGymExtras(g, Y, H);
      this.models.buildBasementWC(g, Y, H); // Baño -1 100% equipado!
    }

    buildGroundFloor() {
      const g = this.groups.f0, M = this.M;
      const Y = 0.35, H = 3.20;
      this.box(g, 2.4, 0.0, 12.2, 24.6, Y, 19.8, M.stuccoWhite);
      this.box(g, 2.4, 0.0, 19.8, 14.8, Y, 26.6, M.stuccoWhite);
      this.box(g, 14.8, 0.0, 19.8, 19.0, Y, 21.1, M.stuccoWhite);
      this.box(g, 19.0, 0.0, 19.8, 23.2, Y, 24.4, M.stuccoWhite);

      this.box(g, 2.5, Y - 0.02, 12.3, 24.5, Y + 0.01, 19.7, M.parquetGray, { cast: false });
      this.box(g, 10.0, Y - 0.02, 19.8, 14.8, Y + 0.01, 26.5, M.parquetGray, { cast: false });
      this.box(g, 19.0, Y - 0.02, 19.8, 23.1, Y + 0.01, 24.3, M.parquetGray, { cast: false });
      this.box(g, 2.5, Y - 0.02, 19.9, 9.9, Y + 0.01, 26.5, M.garageEpoxy, { cast: false });

      // Fachada Norte Salón: MEGA VENTANAL CORREDERO + CORTINAS PLISADAS BLACKOUT!
      this.wallX(g, 2.4, 24.6, Y, Y + H, 12.2, 0.28, M.stuccoWhite, [{ a: 7.2, b: 24.0, y0: Y, y1: Y + H - 0.15, glass: 'clear' }]);
      this.models.addPleatedCurtains(g, 15.6, Y, 12.48, 16.6, H - 0.12, 'X', false);
      this.box(g, 6.5, Y, 12.0, 7.2, Y + H, 12.4, M.slateBlack);
      this.box(g, 24.0, Y, 12.0, 24.8, Y + H, 12.4, M.slateBlack);

      // Fachada Este Salón Cine 5.1 (100% sólida)
      this.box(g, 24.55, Y, 12.2, 24.82, Y + H, 19.8, M.stuccoWhite);
      this.box(g, 24.75, Y, 14.6, 24.88, Y + H, 17.4, M.woodDark);
      this.box(g, 24.38, Y, 12.3, 24.56, Y + H, 19.7, M.slateBlack);
      this.box(g, 24.05, Y, 13.6, 24.40, Y + H, 14.2, M.slateBlack);
      this.box(g, 24.05, Y, 17.8, 24.40, Y + H, 18.4, M.slateBlack);
      this.box(g, 24.34, Y + 0.2, 14.22, 24.38, Y + H - 0.2, 14.28, M.ledWarm, { cast: false });
      this.box(g, 24.34, Y + 0.2, 17.72, 24.38, Y + H - 0.2, 17.78, M.ledWarm, { cast: false });

      // Fachada Oeste P0 (X=2.4): Puerta Tendedero + Ventana Lavandería + Trastero + Franja Garaje
      this.wallZ(g, 12.2, 26.6, Y, Y + H, 2.4, 0.28, M.stuccoWhite, [
        { a: 13.2, b: 14.2, y0: Y, y1: Y + 2.25, glass: 'clear' },
        { a: 14.6, b: 15.7, y0: Y + 1.10, y1: Y + 2.30, glass: 'clear' },
        { a: 16.8, b: 19.0, y0: Y + 2.15, y1: Y + 2.75, glass: 'frosted' },
        { a: 20.8, b: 25.4, y0: Y + 2.15, y1: Y + 2.85, glass: 'smoke' },
      ]);
      this.addWindowFrameZ(g, 14.6, 15.7, Y + 1.10, Y + 2.30, 2.26, -0.22, M.slateBlack);
      this.addWindowFrameZ(g, 20.8, 25.4, Y + 2.15, Y + 2.85, 2.26, -0.24, M.slateBlack);
      this.box(g, 2.20, Y, 12.1, 2.55, Y + H, 12.8, M.slateBlack);
      this.box(g, 2.20, Y, 19.4, 2.55, Y + H, 20.2, M.slateBlack);
      this.box(g, 2.20, Y, 25.9, 2.55, Y + H, 26.7, M.slateBlack);

      // FACHADA SUR P0 DEFINITIVA:
      // 1) UN SOLO HUECO LIMPIO (3.1..9.2, Y..Y+3.02) SIN MURO TAPANDO LA PUERTA DEL GARAJE!
      this.wallX(g, 2.4, 10.0, Y, Y + H, 26.6, 0.28, M.stuccoWhite, [
        { a: 3.1, b: 9.2, y0: Y, y1: Y + 3.02 },
      ]);
      this.models.buildHouseSectionalDoor(g, Y);
      // 2) PUERTA PRINCIPAL RECIBIDOR MACIZA EN MADERA OSCURA SIN CRISTALES + pilar pizarra negra izq/der!
      this.wallX(g, 10.0, 14.8, Y, Y + H, 26.6, 0.28, M.woodDark, [{ a: 11.55, b: 13.25, y0: Y, y1: Y + 2.68 }]);
      this.box(g, 9.85, Y, 26.45, 10.22, Y + H, 26.82, M.slateBlack); // Pilar negro separador Garaje/Entrada
      this.box(g, 11.58, Y, 26.52, 13.22, Y + 2.66, 26.64, M.blackMetal);
      this.cyl(g, 0.020, 0.020, 1.55, 12.96, Y + 1.30, 26.70, M.chrome);
      this.box(g, 11.48, Y + 0.1, 26.68, 11.53, Y + 2.65, 26.72, M.ledWarm, { cast: false });
      this.box(g, 13.27, Y + 0.1, 26.68, 13.32, Y + 2.65, 26.72, M.ledWarm, { cast: false });
      this.box(g, 10.2, Y + 2.98, 26.6, 14.6, Y + 3.24, 28.2, M.stuccoWhite);
      this.addWoodSlatCeiling(g, 10.3, 14.5, Y + 2.86, 26.65, 28.1, false);
      // 3) Volumen Aseo + Ducha Derecha revestido en PIZARRA NEGRA ANTRACITA (más contraste negro equilibrado!)
      this.wallX(g, 19.0, 23.2, Y, Y + H, 24.4, 0.28, M.slateBlack, [{ a: 20.1, b: 22.5, y0: Y + 1.85, y1: Y + 2.65, glass: 'frosted' }]);
      this.addWindowFrameX(g, 20.1, 22.5, Y + 1.85, Y + 2.65, 24.54, 0.22, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 21.3, Y + 1.85, 24.62, 2.4, 0.80, 'X', false);
      this.wallZ(g, 19.8, 24.4, Y, Y + H, 23.2, 0.28, M.slateBlack);
      this.box(g, 23.0, Y, 23.8, 23.38, Y + H, 24.55, M.slateBlack);
      this.wallX(g, 19.0, 24.6, Y, Y + H, 19.8, 0.24, M.wallWhite, [{ a: 19.3, b: 20.3, y0: Y, y1: Y + 2.2 }]);

      // Tabiques interiores P0
      this.wallZ(g, 12.2, 19.8, Y, Y + H, 6.6, 0.20, M.wallWhite, [{ a: 12.8, b: 13.8, y0: Y, y1: Y + 2.2 }]);
      this.wallX(g, 2.4, 6.6, Y, Y + H, 16.0, 0.18, M.wallWhite);
      this.wallX(g, 2.4, 10.0, Y, Y + H, 19.8, 0.24, M.wallWhite, [{ a: 5.4, b: 6.35, y0: Y, y1: Y + 2.2 }]);
      this.wallZ(g, 19.8, 26.6, Y, Y + H, 10.0, 0.24, M.wallWhite, [{ a: 22.4, b: 23.4, y0: Y, y1: Y + 2.2 }]);

      // Todo el mobiliario hiperdetallado de Planta 0 (Baño completo, Lavandería/Trastero, Recibidor, Cocina, Salón, 2 Superdeportivos!)
      this.models.buildP0Bathroom(g, Y, H);
      this.models.buildLaundryAndStorage(g, Y, H);
      this.models.buildFoyerDetails(g, Y, H);
      this.models.buildKitchenAndDining(g, Y);
      this.models.buildCinemaLounge(g, Y);
      this.models.buildLivingNiches(g, 23.1, Y, 19.55); // Hornacinas iluminadas Salón Sur!
      this.models.buildSupercar(g, 4.5, Y, 23.2, 0, M.carRed);
      this.models.buildSupercar(g, 7.8, Y, 23.2, 0, M.carWhite);
      this.models.buildWallboxEV(g, 4.5, Y, 20.02, 0);
      this.models.buildWallboxEV(g, 7.8, Y, 20.02, 0);
      this.models.buildToolBench(g, 2.85, Y, 23.2, Math.PI / 2);
      // Tiras LED lineales techo Garaje 4000K!
      [4.5, 7.8].forEach(gx => this.box(g, gx - 0.08, Y + H - 0.04, 20.8, gx + 0.08, Y + H - 0.01, 25.6, M.ledWhite, { cast: false }));

      // Forjado P0 -> P1 respetando hueco escalera (14.8..19.0, 21.1..26.4)
      this.box(g, 2.0, Y + H, 11.6, 26.6, Y + H + 0.30, 20.2, M.stuccoWhite, { ceilingOf: 'f0' });
      this.box(g, 2.0, Y + H, 19.8, 14.8, Y + H + 0.30, 27.0, M.stuccoWhite, { ceilingOf: 'f0' });
      this.box(g, 14.8, Y + H, 19.8, 19.4, Y + H + 0.30, 21.1, M.stuccoWhite, { ceilingOf: 'f0' });
      this.box(g, 19.0, Y + H, 19.8, 23.6, Y + H + 0.30, 24.8, M.stuccoWhite, { ceilingOf: 'f0' });
    }

    buildFloor1() {
      const g = this.groups.f1, M = this.M;
      const Y = 3.85, H = 2.90;
      this.box(g, 2.5, Y - 0.02, 11.5, 26.1, Y + 0.01, 19.7, M.parquetGray, { cast: false });
      this.box(g, 2.5, Y - 0.02, 19.7, 14.8, Y + 0.01, 26.5, M.parquetGray, { cast: false });
      this.box(g, 6.5, Y - 0.18, 8.6, 26.2, Y, 11.4, M.extTile);
      this.box(g, 6.5, Y, 8.6, 26.2, Y + 1.05, 8.65, M.glassSmoke, { cast: false });
      this.box(g, 6.5, Y, 8.6, 6.55, Y + 1.05, 11.4, M.glassSmoke, { cast: false });
      this.box(g, 26.15, Y, 8.6, 26.2, Y + 1.05, 11.4, M.glassSmoke, { cast: false });
      // Mobiliario Balcón Norte: set bistró frente a Gaming + 2 sillones frente a Invitados + olivos!
      this.cyl(g, 0.42, 0.42, 0.04, 12.6, Y + 0.72, 10.0, M.neroMarquina);
      this.cyl(g, 0.04, 0.18, 0.70, 12.6, Y + 0.36, 10.0, M.blackMetal);
      this.models.buildDiningChair(g, 11.8, Y, 10.0, Math.PI / 2);
      this.models.buildDiningChair(g, 13.4, Y, 10.0, -Math.PI / 2);
      this.models.buildPlanterTree(g, 7.2, Y, 9.4, 0.78);
      this.models.buildPlanterTree(g, 25.4, Y, 9.4, 0.78);

      // Fachada Norte P+1
      this.wallX(g, 2.4, 26.2, Y, Y + H, 11.4, 0.28, M.stuccoWhite, [
        { a: 10.6, b: 14.8, y0: Y, y1: Y + H - 0.15, glass: 'clear' },
        { a: 20.0, b: 25.0, y0: Y, y1: Y + H - 0.15, glass: 'clear' },
      ]);
      this.models.addPleatedCurtains(g, 12.7, Y, 11.66, 4.1, H - 0.12, 'X', false);
      this.models.addPleatedCurtains(g, 22.5, Y, 11.66, 4.9, H - 0.12, 'X', false);
      this.box(g, 2.3, Y, 11.2, 4.2, Y + H, 11.55, M.slateBlack);
      this.box(g, 4.2, Y, 11.22, 7.6, Y + H, 11.55, M.woodDark);
      this.box(g, 15.8, Y, 11.22, 19.0, Y + H, 11.55, M.woodDark);
      this.box(g, 25.2, Y, 11.2, 26.35, Y + H, 11.55, M.slateBlack);

      // Fachada Oeste P+1: Ventana panorámica acústica Música + relieve lamas nogal Audiovisual
      this.wallZ(g, 11.4, 26.6, Y, Y + H, 2.4, 0.28, M.stuccoWhite, [{ a: 15.0, b: 18.4, y0: Y + 0.95, y1: Y + 2.45, glass: 'clear' }]);
      this.addWindowFrameZ(g, 15.0, 18.4, Y + 0.95, Y + 2.45, 2.26, -0.34, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 2.15, Y + 0.95, 16.7, 3.4, 1.50, 'Z', false);
      this.models.addPleatedCurtains(g, 2.66, Y, 16.7, 3.4, H - 0.12, 'Z', false);
      this.box(g, 2.14, Y + 0.30, 20.6, 2.32, Y + H - 0.20, 25.8, M.slateBlack);
      for (let wz = 20.9; wz <= 25.5; wz += 0.36) this.box(g, 2.02, Y + 0.38, wz - 0.05, 2.16, Y + H - 0.28, wz + 0.05, M.woodDark);

      this.wallZ(g, 11.4, 19.8, Y, Y + H, 26.2, 0.28, M.stuccoWhite);
      this.box(g, 26.18, Y, 14.0, 26.38, Y + H, 17.0, M.woodDark);

      // FACHADA SUR P+1 100% SIMÉTRICA + BANDA HORIZONTAL PIZARRA NEGRA ANTRACITA!
      // Eje Izq (centro X=6.15m sobre Garaje): Audiovisual mediana equilibrada (4.65..7.65, Y+1.35..Y+2.50 = 3.0x1.15m)
      // Eje Centro (centro X=12.40m sobre Puerta): Baño Estudios simétrica (11.15..13.65, Y+1.35..Y+2.50 = 2.5x1.15m)
      this.wallX(g, 2.4, 14.8, Y, Y + H, 26.6, 0.28, M.stuccoWhite, [
        { a: 4.65, b: 7.65, y0: Y + 1.35, y1: Y + 2.50, glass: 'opaque' },    // Audiovisual (3.0×1.15m, eje X=6.15!)
        { a: 11.15, b: 13.65, y0: Y + 1.35, y1: Y + 2.50, glass: 'frosted' }, // Baño P+1 (2.5×1.15m, eje X=12.40!)
      ]);
      // Banda arquitectónica horizontal continua en PIZARRA NEGRA ANTRACITA unificando ambas ventanas + pilares negros!
      this.box(g, 2.38, Y, 26.56, 3.25, Y + H, 26.82, M.slateBlack);          // Pilar esquina SO negro
      this.box(g, 3.25, Y + 1.28, 26.66, 4.65, Y + 2.58, 26.82, M.slateBlack);
      this.box(g, 7.65, Y + 1.28, 26.66, 11.15, Y + 2.58, 26.82, M.slateBlack); // Franja negra central unificadora!
      this.box(g, 13.65, Y + 1.28, 26.66, 14.72, Y + 2.58, 26.82, M.slateBlack);
      this.addWindowFrameX(g, 4.65, 7.65, Y + 1.35, Y + 2.50, 26.74, 0.34, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 6.15, Y + 1.35, 26.84, 3.0, 1.15, 'X', true);
      this.addWindowFrameX(g, 11.15, 13.65, Y + 1.35, Y + 2.50, 26.74, 0.34, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 12.40, Y + 1.35, 26.84, 2.5, 1.15, 'X', false);

      // Ala Derecha Invitados Sur (19.0..26.2, Z=19.8) con pilar negro derecho y banda negra lateral!
      this.wallX(g, 19.0, 26.2, Y, Y + H, 19.8, 0.28, M.stuccoWhite, [{ a: 20.4, b: 24.2, y0: Y + 1.05, y1: Y + 2.50, glass: 'clear' }]);
      this.box(g, 25.3, Y, 19.70, 26.32, Y + H, 20.02, M.slateBlack); // Pilar esquina SE negro
      this.addWindowFrameX(g, 20.4, 24.2, Y + 1.05, Y + 2.50, 19.94, 0.36, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 22.3, Y + 1.05, 20.06, 3.8, 1.45, 'X', false);
      this.models.addPleatedCurtains(g, 22.3, Y, 19.56, 3.8, H - 0.12, 'X', false);

      // Tabiques interiores P+1
      this.wallZ(g, 11.4, 17.4, Y, Y + H, 10.0, 0.20, M.wallWhite);
      this.wallZ(g, 11.4, 17.4, Y, Y + H, 15.8, 0.20, M.wallGaming);
      this.wallZ(g, 11.4, 19.8, Y, Y + H, 19.0, 0.22, M.wallWhite, [
        { a: 14.8, b: 15.8, y0: Y, y1: Y + 2.2 },
        { a: 18.0, b: 19.2, y0: Y, y1: Y + 2.2 },
      ]);
      this.wallZ(g, 17.4, 19.8, Y, Y + H, 8.4, 0.20, M.wallWhite, [{ a: 18.0, b: 19.1, y0: Y, y1: Y + 2.2 }]);
      this.wallX(g, 8.4, 19.0, Y, Y + H, 17.4, 0.20, M.wallWhite, [{ a: 12.2, b: 13.3, y0: Y, y1: Y + 2.2 }]);
      this.wallX(g, 2.4, 10.8, Y, Y + H, 19.8, 0.24, M.wallWhite, [{ a: 8.8, b: 9.9, y0: Y, y1: Y + 2.2 }]);
      this.wallZ(g, 19.8, 26.6, Y, Y + H, 10.8, 0.22, M.wallWhite);
      this.wallX(g, 10.8, 14.8, Y, Y + H, 23.2, 0.20, M.wallWhite, [{ a: 12.2, b: 13.2, y0: Y, y1: Y + 2.2 }]);

      // 1. ESTUDIO AUDIOVISUAL
      this.wallX(g, 2.55, 10.65, Y, Y + H - 0.05, 19.98, 0.07, M.wallDarkAv, [{ a: 8.8, b: 9.9, y0: Y, y1: Y + 2.2 }]);
      this.wallX(g, 2.55, 10.65, Y, Y + H - 0.05, 26.43, 0.07, M.wallDarkAv, [{ a: 4.65, b: 7.65, y0: Y + 1.35, y1: Y + 2.50 }]);
      this.box(g, 10.60, Y, 19.95, 10.68, Y + H - 0.05, 26.45, M.wallDarkAv);
      this.box(g, 2.55, Y + H - 0.08, 19.95, 10.65, Y + H, 26.45, M.wallDarkAv, { ceilingOf: 'f1' });
      this.box(g, 2.56, Y + 0.35, 20.3, 2.66, Y + H - 0.15, 26.1, M.chromaGreen);
      this.box(g, 2.60, Y + 0.01, 20.3, 3.85, Y + 0.04, 26.1, M.chromaGreen);
      this.cyl(g, 0.35, 0.35, 5.8, 2.95, Y + 0.35, 23.2, M.chromaGreen, Math.PI / 2, 0);
      this.models.buildCinemaCamera(g, 5.4, Y, 23.1, -Math.PI / 2);
      this.models.buildSoftbox(g, 4.7, Y, 21.3, -Math.PI / 2 + 0.48);
      this.models.buildSoftbox(g, 4.7, Y, 24.9, -Math.PI / 2 - 0.48);
      this.models.buildBoomMic(g, 5.2, Y, 21.8, -Math.PI / 2 + 0.35);
      this.models.buildOverheadTruss(g, 3.2, 7.6, Y + H - 0.24, 21.0, 25.4);
      this.models.buildDirectorChair(g, 6.4, Y, 23.8, -Math.PI / 2 + 0.25);
      this.models.buildEditingDesk(g, 9.85, Y, 22.8, -Math.PI / 2);
      this.models.buildGearCabinet(g, 6.2, Y, 20.32, 0);
      this.models.buildFlightCases(g, 7.6, Y, 20.6);
      this.box(g, 5.0, Y, 25.35, 7.6, Y + 0.42, 26.25, M.fabricCharc);
      this.box(g, 5.0, Y + 0.42, 26.05, 7.6, Y + 0.84, 26.30, M.fabricCharc);
      this.box(g, 5.6, Y + 0.34, 24.55, 7.0, Y + 0.40, 25.10, M.neroMarquina);

      // 2. ESTUDIO DE MÚSICA + CABINA + DISCOS DE ORO/PLATINO + TOCADISCOS + ZONA JAM!
      this.box(g, 2.6, Y, 11.55, 9.8, Y + H, 11.62, M.woodDark);
      this.box(g, 5.6, Y, 11.55, 5.66, Y + 2.65, 14.3, M.glassClear, { cast: false });
      this.box(g, 2.6, Y, 14.3, 5.66, Y + 2.65, 14.36, M.glassClear, { cast: false });
      this.models.buildDrumKit(g, 4.2, Y, 12.85, Math.PI / 4);
      this.models.buildStudioMicStand(g, 3.3, Y, 13.7, Math.PI / 4);
      this.models.buildMusicDesk(g, 7.9, Y, 12.45, 0);
      this.models.buildElectricGuitar(g, 9.84, Y + 1.55, 14.6, -Math.PI / 2, M.porcelainW);
      this.models.buildElectricGuitar(g, 9.84, Y + 1.55, 15.5, -Math.PI / 2, M.carRed);
      this.models.buildGuitarAmp(g, 9.48, Y, 15.05, -Math.PI / 2);
      this.models.buildVinylConsole(g, 9.52, Y, 16.4, -Math.PI / 2); // Tocadiscos + caja vinilos!
      // 3 Discos de Oro/Platino enmarcados en pared Sur de Música + alfombra + sofá jam + mesita!
      this.models.buildGoldRecord(g, 4.6, Y + 1.72, 19.62, Math.PI, true);
      this.models.buildGoldRecord(g, 5.5, Y + 1.72, 19.62, Math.PI, false);
      this.models.buildGoldRecord(g, 6.4, Y + 1.72, 19.62, Math.PI, true);
      this.box(g, 3.6, Y + 0.01, 16.5, 7.4, Y + 0.03, 19.4, M.fabricCharc, { cast: false });
      this.box(g, 4.0, Y, 18.3, 7.2, Y + 0.42, 19.35, M.fabricCharc);
      this.box(g, 4.0, Y + 0.42, 19.1, 7.2, Y + 0.85, 19.40, M.fabricCharc);
      this.box(g, 4.8, Y + 0.34, 17.0, 6.3, Y + 0.40, 17.7, M.neroMarquina);
      this.models.addCeilingCoveAndDownlights(g, 2.6, 9.8, Y + H, 11.7, 17.2, M.ledWarm, [[7.6, 13.8], [5.5, 17.8]]);

      // 3. SALA GAMING «TEAL & ORANGE» + FOSEADO NARANJA + POUF + ALFOMBRA!
      this.box(g, 10.12, Y, 11.55, 10.18, Y + H - 0.05, 17.25, M.wallGaming);
      this.wallX(g, 10.15, 15.65, Y, Y + H - 0.05, 17.25, 0.06, M.wallGaming, [{ a: 12.2, b: 13.3, y0: Y, y1: Y + 2.2 }]);
      this.box(g, 15.62, Y, 11.55, 15.68, Y + H - 0.05, 17.25, M.wallGaming);
      this.models.buildGamingSetup(g, 10.75, Y, 14.4, Math.PI / 2);
      this.models.buildMiniFridge(g, 10.60, Y, 16.65, Math.PI / 2); // Mininevera gaming iluminada!
      this.models.buildKallaxTealOrangeWall(g, 15.32, Y, 12.0, 16.6, 2.42);
      this.box(g, 11.8, Y + 0.01, 12.6, 14.4, Y + 0.03, 16.0, M.fabricDark, { cast: false });
      this.models.addCeilingCoveAndDownlights(g, 10.2, 15.6, Y + H, 11.6, 17.2, M.ledOrange, [[12.9, 13.5], [12.9, 15.8]]);

      // 4. HABITACIÓN INVITADOS + 2 BAÑOS P+1 100% EQUIPADOS!
      this.box(g, 19.2, Y + 0.01, 12.4, 23.0, Y + 0.03, 15.8, M.fabricLight, { cast: false });
      this.box(g, 19.3, Y, 12.8, 21.7, Y + 0.44, 15.2, M.fabricCharc);
      this.box(g, 19.35, Y + 0.44, 12.9, 21.65, Y + 0.64, 15.1, M.porcelainW);
      this.box(g, 20.85, Y + 0.60, 12.95, 21.62, Y + 0.68, 15.05, M.fabricDark);
      this.box(g, 19.2, Y, 12.6, 19.38, Y + 1.38, 15.4, M.fabricCharc);
      [12.3, 15.7].forEach(nz => {
        this.box(g, 19.25, Y + 0.34, nz - 0.25, 19.75, Y + 0.54, nz + 0.25, M.blackMetal);
        this.cyl(g, 0.08, 0.10, 0.22, 19.48, Y + 0.66, nz, M.ledWarm);
      });
      this.box(g, 25.85, Y + 1.05, 13.0, 25.98, Y + 2.05, 15.0, this.models.X.screenCinema, { cast: false });
      this.box(g, 25.25, Y, 15.6, 26.0, Y + 2.78, 19.4, M.wallWhite);
      [16.55, 17.50, 18.45].forEach(az => this.box(g, 25.23, Y + 0.05, az, 25.26, Y + 2.72, az + 0.02, M.fabricCharc));
      this.models.buildEditingDesk(g, 22.3, Y, 18.95, Math.PI);
      this.models.buildFramedArt(g, 19.20, Y + 1.75, 16.8, 1.15, 0.85, Math.PI / 2, 'geo');
      this.models.addCeilingCoveAndDownlights(g, 19.2, 26.0, Y + H, 11.6, 19.6, M.ledWarm, [[22.0, 14.0], [22.5, 17.6]]);

      // LOS 2 BAÑOS DE PLANTA +1 COMPLETAMENTE EQUIPADOS!
      this.models.buildP1SharedBath(g, Y, H);
      this.models.buildP1GuestBath(g, Y, H);

      // Forjado techo P+1 -> P+2 respetando hueco escalera (14.8..19.0, 21.1..26.4)
      this.box(g, 2.0, Y + H, 10.9, 26.6, Y + H + 0.35, 20.2, M.stuccoWhite, { ceilingOf: 'f1' });
      this.box(g, 2.0, Y + H, 19.8, 14.8, Y + H + 0.35, 27.0, M.stuccoWhite, { ceilingOf: 'f1' });
      this.box(g, 14.8, Y + H, 19.8, 19.4, Y + H + 0.35, 21.1, M.stuccoWhite, { ceilingOf: 'f1' });
    }

    buildFloor2() {
      const g = this.groups.f2, M = this.M;
      const Y = 7.10, H = 3.00;
      this.box(g, 3.6, Y - 0.02, 11.8, 15.0, Y + 0.01, 25.0, M.parquetGray, { cast: false });
      this.box(g, 3.7, Y - 0.01, 11.9, 6.2, Y + 0.03, 14.4, M.calacatta, { cast: false });
      this.box(g, 15.0, Y - 0.16, 11.8, 26.2, Y, 19.4, M.extTile);
      this.box(g, 15.0, Y, 11.8, 26.2, Y + 1.05, 11.85, M.glassSmoke, { cast: false });
      this.box(g, 26.15, Y, 11.8, 26.2, Y + 1.05, 19.4, M.glassSmoke, { cast: false });
      this.box(g, 19.0, Y, 19.35, 26.2, Y + 1.05, 19.4, M.glassSmoke, { cast: false });

      // Norte P+2: Sólida tras OLED + Ventanita alta ducha Spa (4.4..6.4)
      this.wallX(g, 3.6, 15.0, Y, Y + H, 11.8, 0.28, M.stuccoWhite, [{ a: 4.4, b: 6.4, y0: Y + 2.22, y1: Y + 2.76, glass: 'clear' }]);
      this.box(g, 3.5, Y, 11.62, 4.3, Y + H, 11.95, M.slateBlack);
      this.box(g, 4.3, Y, 11.65, 7.6, Y + 2.20, 11.78, M.woodDark);

      // Oeste P+2: Ventana vertical Spa junto a Bañera con lamas privacidad + 2 rasgaduras Vestidor
      this.wallZ(g, 11.8, 25.0, Y, Y + H, 3.6, 0.28, M.stuccoWhite, [
        { a: 16.0, b: 18.4, y0: Y + 1.05, y1: Y + 2.58, glass: 'clear' },
        { a: 19.8, b: 20.4, y0: Y + 0.40, y1: Y + 2.65, glass: 'frosted' },
        { a: 24.0, b: 24.6, y0: Y + 0.40, y1: Y + 2.65, glass: 'frosted' },
      ]);
      this.addWindowFrameZ(g, 16.0, 18.4, Y + 1.05, Y + 2.58, 3.46, -0.30, M.slateBlack);
      this.models.addMotorizedBlinds(g, 3.35, Y + 1.05, 17.2, 2.4, 1.53, 'Z', false);

      // FACHADA SUR P+2 100% SIMÉTRICA + BANDA HORIZONTAL PIZARRA NEGRA ANTRACITA!
      // Eje Izq (centro X=6.15m sobre Audiovisual y Garaje): Ventana equilibrada Mega Vestidor (4.65..7.65, Y+1.80..Y+2.65 = 3.0×0.85m sobre armarios!)
      // Eje Centro (centro X=12.40m sobre Baño P+1 y Puerta): Ventana alineada Recibidor P+2 (11.15..13.65, Y+0.90..Y+2.65 = 2.5×1.75m)
      this.wallX(g, 3.6, 14.8, Y, Y + H, 25.0, 0.28, M.stuccoWhite, [
        { a: 4.65, b: 7.65, y0: Y + 1.80, y1: Y + 2.65, glass: 'frosted' },  // Vestidor alineado eje X=6.15!
        { a: 11.15, b: 13.65, y0: Y + 0.90, y1: Y + 2.65, glass: 'clear' },  // Recibidor P+2 alineado eje X=12.40!
      ]);
      // Banda horizontal negra en pizarra antracita + pilar esquina SO negro unificando la simetría de P+2!
      this.box(g, 3.55, Y, 24.96, 4.35, Y + H, 25.24, M.slateBlack);
      this.box(g, 7.65, Y + 1.74, 25.06, 11.15, Y + 2.72, 25.22, M.slateBlack);
      this.box(g, 13.65, Y + 1.74, 25.06, 14.72, Y + 2.72, 25.22, M.slateBlack);
      this.addWindowFrameX(g, 4.65, 7.65, Y + 1.80, Y + 2.65, 25.14, 0.32, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 6.15, Y + 1.80, 25.24, 3.0, 0.85, 'X', false);
      this.addWindowFrameX(g, 11.15, 13.65, Y + 0.90, Y + 2.65, 25.14, 0.32, M.stuccoWhite);
      this.models.addMotorizedBlinds(g, 12.40, Y + 0.90, 25.24, 2.5, 1.75, 'X', false);
      this.models.addPleatedCurtains(g, 12.40, Y, 24.75, 2.5, H - 0.12, 'X', false);

      // Este Mega Dormitorio: Único Mega Ventanal Corredero + Cortinas blackout plisadas
      this.wallZ(g, 11.8, 19.4, Y, Y + H, 15.0, 0.24, M.slateBlack, [{ a: 12.2, b: 19.0, y0: Y, y1: Y + H - 0.15, glass: 'clear' }]);
      this.models.addPleatedCurtains(g, 14.74, Y, 15.6, 6.7, H - 0.12, 'Z', false);

      // Tabiques interiores Mega Suite (puertas 100% despejadas)
      this.wallZ(g, 11.8, 19.4, Y, Y + H, 7.8, 0.22, M.wallWhite, [{ a: 14.8, b: 15.9, y0: Y, y1: Y + 2.2 }]);
      this.wallX(g, 3.6, 15.0, Y, Y + H, 19.4, 0.22, M.wallWhite, [
        { a: 8.0, b: 9.1, y0: Y, y1: Y + 2.2 },
        { a: 13.45, b: 14.55, y0: Y, y1: Y + 2.2 },
      ]);
      this.wallZ(g, 19.4, 25.0, Y, Y + H, 11.2, 0.22, M.wallWhite);

      // Columnas salientes negras pared TV + Revestimiento Calacatta Spa
      this.box(g, 9.3, Y, 11.95, 9.75, Y + H, 12.22, M.slateBlack);
      this.box(g, 12.75, Y, 11.95, 13.2, Y + H, 12.22, M.slateBlack);
      this.box(g, 3.74, Y, 11.95, 3.82, Y + H, 15.90, M.calacatta);
      this.box(g, 3.82, Y, 11.95, 7.65, Y + 2.20, 12.02, M.calacatta);
      this.box(g, 3.8, Y, 14.4, 6.2, Y + 2.45, 14.45, M.glassClear, { cast: false });

      // Decoración Recibidor Privado P+2 (consola + espejo + cuadro + olivo!)
      this.box(g, 11.35, Y + 0.72, 21.4, 11.78, Y + 0.80, 22.8, M.neroMarquina);
      this.models.buildFramedArt(g, 11.36, Y + 1.65, 22.1, 1.15, 0.90, Math.PI / 2, 'gold');
      this.models.buildPlanterTree(g, 14.2, Y, 24.1, 0.75);

      // Techo listones 3D mitad cubierta Mega Terraza
      [12.1, 19.1].forEach(pz => this.box(g, 20.1, Y, pz - 0.22, 20.55, Y + H, pz + 0.22, M.slateBlack));
      this.addWoodSlatCeiling(g, 15.0, 20.6, Y + H - 0.02, 11.6, 19.6, false, 'f2');

      this.models.buildMasterBedroom(g, Y, H);
      this.models.buildBedroomExtras(g, Y);
      this.models.buildSpaBathroom(g, Y, H);
      this.models.buildUDressingRoom(g, Y, H);
      this.models.buildFirePitAndTerraceLounge(g, Y);
    }

    buildStairwell() {
      // ESCALERA EN U 4 PLANTAS (SIN ACUARIO):
      // Fachada Sur definitiva: laterales negros MÁS FINOS (15.05..15.70 y 18.20..18.85),
      // CERO madera, y gran ventanal vertical central en VIDRIO OSCURO OPACO (15.70..18.20)!
      const g = this.groups.ext, M = this.M;
      this.box(g, 14.7, 0.35, 26.35, 15.05, 10.45, 26.95, M.stuccoWhite);
      this.box(g, 18.85, 0.35, 26.35, 19.20, 10.45, 26.95, M.stuccoWhite);
      this.box(g, 15.05, 0.35, 26.36, 15.70, 10.10, 26.62, M.slateBlack); // Lateral negro fino izq (0.65m)
      this.box(g, 18.20, 0.35, 26.36, 18.85, 10.10, 26.62, M.slateBlack); // Lateral negro fino der (0.65m)
      // Ventanal vertical largo en vidrio oscuro altamente opaco + marcos negros minimalistas (SIN listones madera!)
      this.box(g, 15.70, 0.35, 26.44, 18.20, 10.10, 26.52, M.glassDarkOpaque, { cast: false });
      this.box(g, 15.70, 0.35, 26.40, 15.76, 10.10, 26.58, M.blackMetal);
      this.box(g, 18.14, 0.35, 26.40, 18.20, 10.10, 26.58, M.blackMetal);
      [3.65, 6.95].forEach(my => this.box(g, 15.70, my, 26.40, 18.20, my + 0.08, 26.58, M.blackMetal));
      this.wallZ(g, 19.8, 26.5, 3.85, 10.45, 19.15, 0.26, M.stuccoWhite);

      // PARED CONTINUA 4 ALTURAS PIZARRA NEGRA + LÍNEA LED VERTICAL + GALERÍA DE 3 CUADROS ENMARCADOS!
      this.box(g, 18.85, -3.0, 19.9, 19.05, 10.10, 26.35, M.slateBlack);
      this.box(g, 18.81, -2.8, 23.05, 18.86, 9.95, 23.16, M.ledWarm, { cast: false });
      this.models.buildFramedArt(g, 18.80, 2.50, 25.0, 1.55, 1.15, -Math.PI / 2, 'gold');
      this.models.buildFramedArt(g, 18.80, 5.85, 25.0, 1.55, 1.15, -Math.PI / 2, 'teal');
      this.models.buildFramedArt(g, 18.80, 9.05, 25.0, 1.55, 1.15, -Math.PI / 2, 'mono');

      const flights = [[-3.00, 0.35], [0.35, 3.85], [3.85, 7.10]];
      flights.forEach(([yA, yB]) => {
        const midY = (yA + yB) / 2, nSteps = 8;
        for (let i = 0; i < nSteps; i++) {
          const sy = yA + ((i + 1) / nSteps) * (midY - yA);
          const sz = 21.2 + i * 0.40;
          this.box(g, 14.9, sy - 0.10, sz, 16.3, sy, sz + 0.34, M.porcelainW);
          this.box(g, 14.95, sy - 0.12, sz + 0.02, 16.25, sy - 0.10, sz + 0.06, M.ledWarm, { cast: false });
        }
        this.box(g, 14.9, midY - 0.16, 24.4, 18.82, midY, 26.2, M.porcelainW);
        for (let i = 0; i < nSteps; i++) {
          const sy = midY + ((i + 1) / nSteps) * (yB - midY);
          const sz = 24.0 - i * 0.40;
          this.box(g, 17.5, sy - 0.10, sz, 18.82, sy, sz + 0.34, M.porcelainW);
          this.box(g, 17.55, sy - 0.12, sz + 0.28, 18.78, sy - 0.10, sz + 0.32, M.ledWarm, { cast: false });
        }
        this.box(g, 16.30, yA + 0.2, 21.2, 16.35, yB + 0.9, 24.4, M.glassSmoke, { cast: false });
        this.box(g, 17.45, yA + 0.2, 21.2, 17.50, yB + 0.9, 24.4, M.glassSmoke, { cast: false });
      });
    }

    buildRoofSolar() {
      const g = this.groups.roof, M = this.M;
      const Y = 10.10;
      this.box(g, 3.1, Y, 11.2, 20.8, Y + 0.38, 19.9, M.stuccoWhite);
      this.box(g, 3.1, Y, 19.4, 19.4, Y + 0.38, 25.5, M.stuccoWhite);
      this.box(g, 14.6, Y, 19.4, 19.4, Y + 0.38, 27.0, M.stuccoWhite);
      this.box(g, 3.2, Y + 0.38, 11.3, 20.7, Y + 0.68, 11.55, M.stuccoWhite);
      this.box(g, 3.2, Y + 0.38, 11.3, 3.45, Y + 0.68, 25.4, M.stuccoWhite);
      this.box(g, 22.35, Y + 0.08, 11.4, 22.60, Y + 0.38, 19.7, M.stuccoWhite);
      this.box(g, 20.8, Y + 0.08, 11.4, 22.60, Y + 0.38, 11.65, M.stuccoWhite);
      this.box(g, 20.8, Y + 0.08, 19.45, 22.60, Y + 0.38, 19.7, M.stuccoWhite);
      for (let z = 12.1; z <= 19.0; z += 0.72) this.box(g, 20.8, Y + 0.18, z, 22.35, Y + 0.32, z + 0.14, M.stuccoWhite);
      [13.0, 16.2].forEach(sz => {
        for (let sx = 5.0; sx <= 16.5; sx += 1.9) this.box(g, sx, Y + 0.42, sz, sx + 1.65, Y + 0.54, sz + 2.0, M.solar);
      });
    }

    setTimeOfDay(mode) {
      this.timeMode = mode;
      if (!this.envCache[mode]) this.envCache[mode] = buildEnvMap(this.renderer, mode);
      this.scene.environment = this.envCache[mode];
      if (mode === 'day') {
        this.scene.background = new THREE.Color(0xc8e3f8);
        this.scene.fog = new THREE.Fog(0xc8e3f8, 55, 160);
        this.sun.color.setHex(0xfff9ed); this.sun.intensity = 1.55; this.sun.position.set(26, 42, 26);
        this.hemi.color.setHex(0xe0f2fe); this.hemi.groundColor.setHex(0x64748b); this.hemi.intensity = 0.88;
        this.renderer.toneMappingExposure = 1.08;
      } else if (mode === 'sunset') {
        this.scene.background = new THREE.Color(0x1b2b48);
        this.scene.fog = new THREE.Fog(0x1b2b48, 50, 150);
        this.sun.color.setHex(0xffa96b); this.sun.intensity = 1.05; this.sun.position.set(-34, 14, -22);
        this.hemi.color.setHex(0x5a79b3); this.hemi.groundColor.setHex(0x1e293b); this.hemi.intensity = 0.74;
        this.renderer.toneMappingExposure = 1.18;
      } else {
        this.scene.background = new THREE.Color(0x090f1c);
        this.scene.fog = new THREE.Fog(0x090f1c, 45, 135);
        this.sun.color.setHex(0x64748b); this.sun.intensity = 0.25; this.sun.position.set(10, 30, 10);
        this.hemi.color.setHex(0x23334d); this.hemi.groundColor.setHex(0x0f172a); this.hemi.intensity = 0.50;
        this.renderer.toneMappingExposure = 1.28;
      }
    }

    setShadesClosed(closed) { this.shadesTarget = closed ? 1 : 0; }
    setGarageMode(mode) {
      // 'door': valla abierta + puerta casa cerrada y visible | 'open': todo abierto viendo los coches | 'closed': todo cerrado
      if (mode === 'open') { this.garageGateTarget = 1.0; this.garageDoorTarget = 1.0; }
      else if (mode === 'closed') { this.garageGateTarget = 0.0; this.garageDoorTarget = 0.0; }
      else { this.garageGateTarget = 0.92; this.garageDoorTarget = 0.0; }
    }
    setPoolLedColor(colorName) { this.poolLedMode = colorName; this.models.setPoolLedColor(colorName); }

    setFloor(floorId, insideMode = false) {
      this.currentFloor = floorId;
      this.insideMode = insideMode;
      const order = ['f-1', 'f0', 'f1', 'f2', 'roof'];
      const idx = order.indexOf(floorId);
      if (floorId === 'all') {
        Object.values(this.groups).forEach(g => g.visible = true);
        Object.values(this.roofCeilingMeshes).forEach(arr => arr.forEach(m => m.visible = true));
        return;
      }
      this.groups.ext.visible = insideMode ? true : (floorId === 'f0' || floorId === 'all' || floorId === 'f2' || floorId === 'roof');
      order.forEach((fid, i) => {
        this.groups[fid].visible = insideMode ? (i <= idx || fid === 'roof') : (i <= idx);
      });
      Object.entries(this.roofCeilingMeshes).forEach(([fid, arr]) => {
        arr.forEach(m => m.visible = insideMode ? true : (fid !== floorId));
      });
    }

    goToCamera(camId, instant = false) {
      const cam = window.VILLA_REAL_DATA.cameras.find(c => c.id === camId);
      if (!cam) return;
      const isInterior = !camId.startsWith('ext_') && camId !== 'p2_terrace';
      this.setFloor(cam.floor === 'all' ? 'all' : cam.floor, isInterior);
      const endPos = new THREE.Vector3(cam.pos[0] - CX, cam.pos[1], cam.pos[2] - CZ);
      const endTgt = new THREE.Vector3(cam.target[0] - CX, cam.target[1], cam.target[2] - CZ);
      if (instant) {
        this.camera.position.copy(endPos);
        this.controls.target.copy(endTgt);
        this.controls.update();
        this.animCam = null;
        return;
      }
      this.animCam = { startPos: this.camera.position.clone(), startTgt: this.controls.target.clone(), endPos, endTgt, t: 0, dur: 0.72 };
    }

    setClip(axis, pct) {
      if (axis === 'x') this.clipPlaneX.constant = pct >= 99 ? 999 : ((pct / 100) * 30 - CX);
      if (axis === 'z') this.clipPlaneZ.constant = pct >= 99 ? 999 : ((pct / 100) * 34 - CZ);
      const active = this.clipPlaneX.constant < 900 || this.clipPlaneZ.constant < 900;
      const planes = active ? [this.clipPlaneX, this.clipPlaneZ] : [];
      [...Object.values(this.M), ...Object.values(this.models.X)].forEach(mat => {
        if (mat && mat.clippingPlanes !== undefined) mat.clippingPlanes = planes;
      });
    }

    captureCameraSnapshot(camId, timeMode = null, width = 1280, height = 720) {
      const prevPos = this.camera.position.clone();
      const prevTgt = this.controls.target.clone();
      const prevFloor = this.currentFloor;
      const prevInside = !!this.insideMode;
      const prevTime = this.timeMode;
      const prevPR = this.renderer.getPixelRatio();
      const prevClipX = this.clipPlaneX.constant;
      const prevClipZ = this.clipPlaneZ.constant;
      const hadClip = prevClipX < 900 || prevClipZ < 900;

      if (hadClip) {
        this.clipPlaneX.constant = 999;
        this.clipPlaneZ.constant = 999;
        [...Object.values(this.M), ...Object.values(this.models.X)].forEach(mat => {
          if (mat && mat.clippingPlanes !== undefined) mat.clippingPlanes = [];
        });
      }
      if (timeMode) this.setTimeOfDay(timeMode);
      this.models.setShadesClosed(this.shadesTarget);
      this.models.setGarageState(this.garageGateTarget, this.garageDoorTarget);
      this.goToCamera(camId, true);
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.render(this.scene, this.camera);
      const dataUrl = this.canvas.toDataURL('image/jpeg', 0.94);

      this.renderer.setPixelRatio(prevPR);
      if (hadClip) {
        this.clipPlaneX.constant = prevClipX;
        this.clipPlaneZ.constant = prevClipZ;
        const planes = [this.clipPlaneX, this.clipPlaneZ];
        [...Object.values(this.M), ...Object.values(this.models.X)].forEach(mat => {
          if (mat && mat.clippingPlanes !== undefined) mat.clippingPlanes = planes;
        });
      }
      this.setTimeOfDay(prevTime);
      this.setFloor(prevFloor, prevInside);
      this.camera.position.copy(prevPos);
      this.controls.target.copy(prevTgt);
      this.controls.update();
      if (this.canvas.parentElement && this.canvas.parentElement.clientWidth > 0) this.resize();
      return dataUrl;
    }

    bindInputs() {
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('keydown', (e) => { this.keys[e.code] = true; });
      window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    }

    resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const w = Math.max(320, parent.clientWidth);
      const h = Math.max(240, parent.clientHeight);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    loop() {
      requestAnimationFrame(() => this.loop());
      if (this.animCam) {
        this.animCam.t += 0.016 / this.animCam.dur;
        const k = Math.min(1, this.animCam.t);
        const ease = 1 - Math.pow(1 - k, 3);
        this.camera.position.lerpVectors(this.animCam.startPos, this.animCam.endPos, ease);
        this.controls.target.lerpVectors(this.animCam.startTgt, this.animCam.endTgt, ease);
        if (k >= 1) this.animCam = null;
      } else {
        const spd = 0.14;
        const fwd = new THREE.Vector3();
        this.camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
        const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
        const delta = new THREE.Vector3();
        if (this.keys.KeyW || this.keys.ArrowUp) delta.addScaledVector(fwd, spd);
        if (this.keys.KeyS || this.keys.ArrowDown) delta.addScaledVector(fwd, -spd);
        if (this.keys.KeyD || this.keys.ArrowRight) delta.addScaledVector(right, spd);
        if (this.keys.KeyA || this.keys.ArrowLeft) delta.addScaledVector(right, -spd);
        if (delta.lengthSq() > 0) {
          this.camera.position.add(delta);
          this.controls.target.add(delta);
        }
      }
      if (Math.abs(this.shadesCurrent - this.shadesTarget) > 0.002) {
        this.shadesCurrent += (this.shadesTarget - this.shadesCurrent) * 0.09;
        this.models.setShadesClosed(this.shadesCurrent);
      }
      if (Math.abs(this.garageGateCurrent - this.garageGateTarget) > 0.002 || Math.abs(this.garageDoorCurrent - this.garageDoorTarget) > 0.002) {
        this.garageGateCurrent += (this.garageGateTarget - this.garageGateCurrent) * 0.08;
        this.garageDoorCurrent += (this.garageDoorTarget - this.garageDoorCurrent) * 0.08;
        this.models.setGarageState(this.garageGateCurrent, this.garageDoorCurrent);
      }
      if (this.models.poolWaterTex) {
        this.models.poolWaterTex.offset.x = (performance.now() * 0.00004) % 1;
        this.models.poolWaterTex.offset.y = (performance.now() * 0.000025) % 1;
      }
      if (this.poolMesh) {
        this.poolMesh.position.y = -0.11 + Math.sin(performance.now() * 0.002) * 0.010;
      }
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    }
  }

  window.Villa3DEngine = Villa3DEngine;
})();
