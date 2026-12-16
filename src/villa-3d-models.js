import {displayArt} from './collection.js'
import {wardrobe,chess,figure,instruments} from './joinery.js'
import * as THREE from 'three'
import {panel,tree,car} from './interior.js'
  'use strict';

  function makeScreenTex(kind) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 288;
    const ctx = c.getContext('2d');
    if (kind === 'cinema') {
      const g = ctx.createLinearGradient(0, 0, 512, 288);
      g.addColorStop(0, '#09192f'); g.addColorStop(0.55, '#1d4d7a'); g.addColorStop(0.75, '#f59e0b'); g.addColorStop(1, '#111827');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 288);
      ctx.fillStyle = 'rgba(255,220,160,0.88)';
      ctx.beginPath(); ctx.arc(330, 155, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#070b14';
      ctx.beginPath(); ctx.moveTo(0, 210); ctx.lineTo(130, 165); ctx.lineTo(250, 195); ctx.lineTo(390, 175); ctx.lineTo(512, 200); ctx.lineTo(512, 288); ctx.lineTo(0, 288); ctx.fill();
      ctx.fillStyle = '#020408'; ctx.fillRect(0, 0, 512, 24); ctx.fillRect(0, 264, 512, 24);
    } else if (kind === 'gaming') {
      const g = ctx.createLinearGradient(0, 0, 512, 288);
      g.addColorStop(0, '#042f2e'); g.addColorStop(0.48, '#0d9488'); g.addColorStop(0.78, '#ea580c'); g.addColorStop(1, '#431407');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 288);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(0, i * 26); ctx.lineTo(512, 288 - i * 18); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.font = 'bold 26px sans-serif'; ctx.fillText('LIVE · 4K 120FPS', 36, 56);
    } else if (kind === 'davinci') {
      ctx.fillStyle = '#181a1f'; ctx.fillRect(0, 0, 512, 288);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(16, 16, 310, 155);
      const vg = ctx.createLinearGradient(16, 16, 326, 171);
      vg.addColorStop(0, '#0ea5e9'); vg.addColorStop(1, '#f97316');
      ctx.fillStyle = vg; ctx.fillRect(24, 24, 294, 139);
      ctx.fillStyle = '#111827'; ctx.fillRect(340, 16, 156, 155);
      ;['#ef4444', '#22c55e', '#3b82f6'].forEach((col, i) => {
        ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(375 + i * 44, 92, 26, 0, Math.PI * 2); ctx.stroke();
      });
      ;['#0284c7', '#14b8a6', '#f59e0b', '#6366f1'].forEach((col, r) => {
        ctx.fillStyle = col;
        ctx.fillRect(20 + r * 28, 190 + r * 21, 220 + (r % 2) * 140, 14);
      });
    } else if (kind === 'daw') {
      ctx.fillStyle = '#14171f'; ctx.fillRect(0, 0, 512, 288);
      const cols = ['#38bdf8', '#a855f7', '#f59e0b', '#10b981', '#ec4899'];
      for (let t = 0; t < 5; t++) {
        ctx.fillStyle = '#1e2430'; ctx.fillRect(14, 18 + t * 50, 484, 42);
        ctx.fillStyle = cols[t];
        for (let x = 22; x < 485; x += 6) {
          const amp = 4 + Math.abs(Math.sin(x * 0.08 + t * 1.7)) * 16;
          ctx.fillRect(x, 39 + t * 50 - amp, 3, amp * 2);
        }
      }
    } else if (kind === 'net') {
      c.width = 256; c.height = 256;
      ctx.clearRect(0, 0, 256, 256);
      ctx.strokeStyle = 'rgba(241,245,249,0.78)'; ctx.lineWidth = 2.2;
      for (let i = 0; i <= 256; i += 16) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
      }
    } else if (kind === 'volcanic') {
      c.width = 512; c.height = 512;
      ctx.fillStyle = '#090c11'; ctx.fillRect(0, 0, 512, 512);
      const step = 64;
      for (let y = 0; y < 512; y += step) {
        for (let x = 0; x < 512; x += step) {
          const v = 11 + ((x * 3 + y * 7) % 10);
          ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
          ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
        }
      }
      ctx.strokeStyle = 'rgba(40,48,60,0.45)'; ctx.lineWidth = 2;
      for (let i = 0; i <= 512; i += step) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
      }
    } else if (kind === 'ripple') {
      c.width = 512; c.height = 512;
      ctx.fillStyle = '#070b12'; ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 60; i++) {
        const y = (i / 60) * 512;
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(180,210,240,0.05)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= 512; x += 16) {
          const dy = Math.sin(x * 0.04 + i * 0.8) * 6;
          if (x === 0) ctx.moveTo(x, y + dy); else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    if (kind === 'volcanic' || kind === 'ripple') {
      tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(kind === 'volcanic' ? 6 : 3, kind === 'volcanic' ? 3 : 2);
    }
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeArtTex(style) {
    const c = document.createElement('canvas');
    c.width = 384; c.height = 256;
    const ctx = c.getContext('2d');
    if (style === 'gold_abstract') {
      ctx.fillStyle = '#14171e'; ctx.fillRect(0, 0, 384, 256);
      ctx.fillStyle = '#f3f4f6'; ctx.beginPath(); ctx.arc(125, 130, 82, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#d4a017'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(40, 210); ctx.bezierCurveTo(140, 40, 240, 220, 350, 55); ctx.stroke();
      ctx.fillStyle = '#d4a017'; ctx.fillRect(250, 120, 95, 14);
    } else if (style === 'mono_waves') {
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 384, 256);
      for (let i = 0; i < 11; i++) {
        ctx.strokeStyle = i % 2 === 0 ? '#111827' : '#64748b'; ctx.lineWidth = 6;
        ctx.beginPath();
        for (let x = 0; x <= 384; x += 16) {
          const y = 30 + i * 20 + Math.sin(x * 0.025 + i * 0.5) * 18;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (style === 'teal_orange') {
      const g = ctx.createLinearGradient(0, 0, 384, 256);
      g.addColorStop(0, '#0f766e'); g.addColorStop(0.55, '#111827'); g.addColorStop(1, '#ea580c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 384, 256);
      ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 8; ctx.strokeRect(48, 42, 288, 172);
      ctx.fillStyle = '#14b8a6'; ctx.beginPath(); ctx.arc(192, 128, 48, 0, Math.PI * 2); ctx.fill();
    } else {
      // coastal_geo
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(0, 0, 384, 256);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(28, 28, 160, 200);
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(265, 128, 76, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(265, 128, 34, 0, Math.PI * 2); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  export class Villa3DModels {
    constructor(M, CX, CZ) {
      this.M = M;
      this.CX = CX;
      this.CZ = CZ;
      this.animatedShades = [];this.closets=[];this.reserves=[];
      this.garageRig = { leftLeaf: null, rightLeaf: null, housePanels: [], basePanelYs: [] };
      this.poolLedMat = null;
      this.poolLights = [];
      this.poolWaterTex = null;
      this.initExtraMaterials();
    }

    reserve(id,...pieces){
      for(const piece of pieces)this.reserves.push([id,piece])
    }

    initExtraMaterials() {
      const rippleTex = makeScreenTex('ripple');
      this.poolWaterTex = rippleTex;
      const volcanicTex = makeScreenTex('volcanic');
      this.poolLedMat = new THREE.MeshStandardMaterial({ color: 0xffb3b3, emissive: 0xef4444, emissiveIntensity: 2.6 });

      this.X = {
        screenCinema:  new THREE.MeshStandardMaterial({ map: makeScreenTex('cinema'), emissiveMap: makeScreenTex('cinema'), emissive: 0xffffff, emissiveIntensity: 0.72, roughness: 0.14 }),
        screenGaming:  new THREE.MeshStandardMaterial({ map: makeScreenTex('gaming'), emissiveMap: makeScreenTex('gaming'), emissive: 0xffffff, emissiveIntensity: 0.80, roughness: 0.14 }),
        screenDavinci: new THREE.MeshStandardMaterial({ map: makeScreenTex('davinci'), emissiveMap: makeScreenTex('davinci'), emissive: 0xffffff, emissiveIntensity: 0.72, roughness: 0.16 }),
        screenDaw:     new THREE.MeshStandardMaterial({ map: makeScreenTex('daw'), emissiveMap: makeScreenTex('daw'), emissive: 0xffffff, emissiveIntensity: 0.72, roughness: 0.16 }),
        goalNet:       new THREE.MeshStandardMaterial({ map: makeScreenTex('net'), transparent: true, opacity: 0.65, side: THREE.DoubleSide, roughness: 0.9 }),
        volcanicTile:  new THREE.MeshStandardMaterial({ map: volcanicTex, roughness: 0.42, metalness: 0.12 }),
        darkPoolWater: new THREE.MeshStandardMaterial({ map: rippleTex, color: 0x050912, roughness: 0.15, metalness: 0.18, transparent: true, opacity: 0.56, envMapIntensity: 0.32 }),
        poolLed:       this.poolLedMat,
        artGold:       new THREE.MeshStandardMaterial({ map: makeArtTex('gold_abstract'), roughness: 0.65 }),
        artMono:       new THREE.MeshStandardMaterial({ map: makeArtTex('mono_waves'), roughness: 0.65 }),
        artTeal:       new THREE.MeshStandardMaterial({ map: makeArtTex('teal_orange'), roughness: 0.65 }),
        artGeo:        new THREE.MeshStandardMaterial({ map: makeArtTex('coastal_geo'), roughness: 0.65 }),
        garageSatin:   new THREE.MeshStandardMaterial({ color: 0x2d3440, roughness: 0.34, metalness: 0.52 }),
        rubberTire:    new THREE.MeshStandardMaterial({ color: 0x121418, roughness: 0.92, metalness: 0.05 }),
        alloyRim:      new THREE.MeshStandardMaterial({ color: 0xd0d7e2, roughness: 0.18, metalness: 0.92 }),
        caliperRed:    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.30, metalness: 0.45 }),
        taillightRed:  new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xef4444, emissiveIntensity: 2.2 }),
        lensGlass:     new THREE.MeshPhysicalMaterial({ color: 0x1e3a8a, roughness: 0.04, metalness: 0.25, clearcoat: 1.0 }),
        kevlarYellow:  new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45, metalness: 0.15 }),
        leatherBlack:  new THREE.MeshStandardMaterial({ color: 0x1a1d24, roughness: 0.48, metalness: 0.08 }),
        curtainSheer:  new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.95, transparent: true, opacity: 0.54, side: THREE.DoubleSide }),
        curtainDark:   new THREE.MeshStandardMaterial({ color: 0x2b313c, roughness: 0.92, side: THREE.DoubleSide }),
        blindSlat:     new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.36, metalness: 0.65, side: THREE.DoubleSide }),
        oliveLeaf:     new THREE.MeshStandardMaterial({ color: 0x4b6b46, roughness: 0.88 }),
        oliveTrunk:    new THREE.MeshStandardMaterial({ color: 0x5c4b3c, roughness: 0.92 }),
        clothNavy:     new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.88 }),
        clothBeige:    new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.88 }),
        clothBurgundy: new THREE.MeshStandardMaterial({ color: 0x6b1d2f, roughness: 0.85 }),
        neonPink:      new THREE.MeshStandardMaterial({ color: 0xf9a8d4, emissive: 0xec4899, emissiveIntensity: 2.0 }),
        ledGreen:      new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x22c55e, emissiveIntensity: 1.8 }),
        bottleAmber:   new THREE.MeshPhysicalMaterial({ color: 0xb45309, roughness: 0.12, transparent: true, opacity: 0.85 }),
        bottleGreen:   new THREE.MeshPhysicalMaterial({ color: 0x15803d, roughness: 0.12, transparent: true, opacity: 0.85 }),
        bottleBlue:    new THREE.MeshPhysicalMaterial({ color: 0x0284c7, roughness: 0.12, transparent: true, opacity: 0.85 }),
        waterJug:      new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.12, transparent: true, opacity: 0.62 }),
      };
    }

    place(parent, x, y, z, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(x - this.CX, y, z - this.CZ);
      g.rotation.y = rotY;
      parent.add(g);
      return g;
    }

    mesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, rz);
      m.castShadow = cast;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }

    box(parent, w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true) {
      return this.mesh(parent, panel(w,h,d,mat,this.M), mat, x, y, z, rx, ry, rz, cast);
    }

    cyl(parent, rt, rb, h, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, seg = 18, cast = true) {
      return this.mesh(parent, new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z, rx, ry, rz, cast);
    }

    sph(parent, r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, cast = true) {
      const m = this.mesh(parent, new THREE.SphereGeometry(r, 18, 14), mat, x, y, z, 0, 0, 0, cast);
      m.scale.set(sx, sy, sz);
      return m;
    }

    // ==================== CUADROS ENMARCADOS + FOSEADOS LED + FOCOS TECHO ====================
    flame(parent,x,y,z,h,seed){
      const shape=new THREE.LatheGeometry([[0,0],[.021,.001],[.039,.016],[.034,.049],[.017,h*.63],[.011,h*.82],[0,h]].map(p=>new THREE.Vector2(...p)),9)
      const p=shape.attributes.position
      for(let i=0;i<p.count;i++){
        const f=p.getY(i)/h
        p.setX(i,p.getX(i)*.56)
        p.setZ(i,p.getZ(i)+f*.028*Math.sin(seed+f*5.87))
      }
      shape.computeVertexNormals()
      this.mesh(parent,shape,this.M.fireGlow,x,y,z,0,0,0,false)
    }

    oled(parent,x,y,z,w,rotY,id){
      const h=w*9/16,g=this.place(parent,x,y,z,rotY),M=this.M
      g.userData.mounted=true
      ;(this.mounts??=[]).push({g,x,y,z,w,h,rotY,depth:.005,kind:'oled',id})
      this.box(g,.52,.33,.06,M.blackMetal,0,0,.025)
      for(const i of [-1,1])this.box(g,.033,.52,.032,M.chrome,i*.21,0,.056)
      this.box(g,w+.044,h+.044,.035,M.blackMetal,0,0,.084)
      this.box(g,w+.015,h+.015,.006,this.X.leatherBlack,0,0,.102)
      const display=this.mesh(g,new THREE.PlaneGeometry(w,h),this.X.screenCinema,0,0,.106,0,0,0,false)
      display.userData.room=id
      this.box(g,.108,.004,.006,M.brass,0,-h/2-.012,.1)
      this.box(g,.01,.004,.006,M.ledWarm,w/2-.04,-h/2-.012,.1)
      return g
    }

    buildFramedArt(...args){return displayArt(this,...args)}

    addCeilingCoveAndDownlights(parent, x0, x1, yCeil, z0, z1, ledMat = null, downlights = []) {
      const lm = ledMat || this.M.ledWarm;
      const g = this.place(parent, (x0 + x1) / 2, yCeil - 0.05, (z0 + z1) / 2);
      const w = x1 - x0 - 0.5, d = z1 - z0 - 0.5;
      if (w > 1.2 && d > 1.2) {
        for(const i of [-1,1]){
          this.box(g,w+.064,.052,.065,this.M.stuccoWhite,0,.031,i*d/2)
          this.box(g,.065,.052,d-.064,this.M.stuccoWhite,i*w/2,.031,0)
        }
        this.box(g, w, 0.02, 0.03, lm, 0, 0, -d / 2, 0, 0, 0, false);
        this.box(g, w, 0.02, 0.03, lm, 0, 0, d / 2, 0, 0, 0, false);
        this.box(g, 0.03, 0.02, d, lm, -w / 2, 0, 0, 0, 0, 0, false);
        this.box(g, 0.03, 0.02, d, lm, w / 2, 0, 0, 0, 0, 0, false);
      }
      downlights.forEach(([dx, dz]) => {
        const dg = this.place(parent, dx, yCeil - 0.02, dz);
        this.cyl(dg, 0.075, 0.075, 0.025, this.M.blackMetal, 0, 0, 0, 0, 0, 0, 14, false);
        this.cyl(dg, 0.055, 0.055, 0.018, this.M.ledWarm, 0, -0.008, 0, 0, 0, 0, 14, false);
      });
    }

    // ==================== PORTÓN DOBLE BATIENTE CALLE + PUERTA SECCIONAL GARAJE (ANIMADOS!) ====================
    buildGarageStreetGate(parent) {
      // Portal 7.2m (X=2.5..9.7, Z=33.86): DOBLE HOJA BATIENTE MOTORIZADA (abre 92° hacia dentro, 100% dentro de parcela!)
      const base = this.place(parent, 6.1, 0, 33.86);
      this.box(base, 7.20, 0.03, 0.16, this.M.chrome, 0, 0.015, 0); // Umbral metálico entrada vehículos
      this.cyl(base, 0.06, 0.07, 0.18, this.M.ledOrange, -3.72, 2.58, 0.02, 0, 0, 0, 14, false); // Baliza LED ámbar
      this.box(base, 0.12, 1.35, 0.12, this.M.blackMetal, 3.72, 0.68, 0.38); // Poste teclado acceso
      this.box(base, 0.10, 0.18, 0.04, this.M.ledBlue, 3.72, 1.20, 0.45, 0, 0, 0, false);

      const buildLeaf = (pivotX, dirSign) => {
        const piv = new THREE.Group();
        piv.position.set(pivotX, 0.05, 0);
        base.add(piv);
        const w = 3.52;
        const cx = dirSign * (w / 2);
        // Marco aluminio cepillado + 11 lamas horizontales grafito satinado + brazo hidráulico
        this.box(piv, w, 0.085, 0.08, this.M.chrome, cx, 0.045, 0);
        this.box(piv, w, 0.085, 0.08, this.M.chrome, cx, 2.08, 0);
        this.box(piv, 0.085, 2.12, 0.08, this.M.chrome, dirSign * 0.045, 1.06, 0);
        this.box(piv, 0.085, 2.12, 0.08, this.M.chrome, dirSign * (w - 0.045), 1.06, 0);
        for (let i = 0; i < 11; i++) {
          this.box(piv, w - 0.16, 0.135, 0.055, this.X.garageSatin, cx, 0.20 + i * 0.175, 0);
        }
        return piv;
      };
      this.garageRig.leftLeaf = buildLeaf(-3.55, 1);
      this.garageRig.rightLeaf = buildLeaf(3.55, -1);
      return base;
    }

    buildHouseSectionalDoor(parent, Y) {
      // Pórtico en pizarra negra antracita + dintel con montante traslúcido superior + rampa + 5 paneles seccionales 3D con juntas cromadas y 4 mirillas!
      const g = this.place(parent, 6.15, Y, 26.55);
      // Pórtico exterior de pizarra negra enmarcando la puerta del garaje (da relieve y contraste negro en Fachada Sur!)
      this.box(g, 0.65, 3.16, 0.34, this.M.slateBlack, -3.38, 1.58, 0.06);
      this.box(g, 0.65, 3.16, 0.34, this.M.slateBlack, 3.38, 1.58, 0.06);
      this.box(g, 7.42, 0.22, 0.36, this.M.slateBlack, 0, 3.10, 0.06);
      // Rampa de entrada suave hormigón (0.00m -> +0.35m)
      this.box(g, 6.40, 0.12, 1.60, this.M.paveRoad, 0, -0.22, 0.90, 0.20, 0, 0, false);
      // Jambas interiores negras + viga intermedia (Y+2.52..Y+2.64) + franja horizontal traslúcida superior (Y+2.64..Y+3.02)!
      this.box(g, 0.14, 3.02, 0.32, this.M.blackMetal, -3.05, 1.51, -0.02);
      this.box(g, 0.14, 3.02, 0.32, this.M.blackMetal, 3.05, 1.51, -0.02);
      this.box(g, 6.24, 0.12, 0.32, this.M.blackMetal, 0, 2.58, -0.02);
      this.box(g, 6.06, 0.36, 0.04, this.M.glassFrosted, 0, 2.82, -0.04, 0, 0, 0, false);
      ;[-1.5, 0, 1.5].forEach(mx => this.box(g, 0.045, 0.38, 0.08, this.M.blackMetal, mx, 2.82, -0.04));
      this.box(g, 6.00, 0.03, 0.045, this.M.ledWarm, 0, 2.51, 0.10, 0, 0, 0, false); // LED cálido dintel garaje!

      this.garageRig.housePanels = [];
      this.garageRig.basePanelYs = [];
      const nPanels = 5, pH = 0.48;
      for (let i = 0; i < nPanels; i++) {
        const pg = new THREE.Group();
        const py = 0.24 + i * 0.49;
        pg.position.set(0, py, -0.10);
        g.add(pg);
        this.box(pg, 6.02, pH - 0.025, 0.08, this.X.garageSatin, 0, 0, 0);
        this.box(pg, 6.02, 0.022, 0.09, this.M.chrome, 0, -pH / 2 + 0.01, 0);
        this.box(pg, 6.02, 0.018, 0.09, this.M.blackMetal, 0, pH / 2 - 0.01, 0);
        if (i === nPanels - 1) {
          [-2.1, -0.7, 0.7, 2.1].forEach(wx => {
            this.box(pg, 1.06, 0.24, 0.095, this.M.blackMetal, wx, 0.01, 0);
            this.box(pg, 0.96, 0.17, 0.105, this.M.glassFrosted, wx, 0.01, 0, 0, 0, 0, false);
          });
        }
        this.garageRig.housePanels.push(pg);
        this.garageRig.basePanelYs.push(py);
      }
      return g;
    }

    setGarageState(gateAmt, doorAmt) {
      // gateAmt: apertura portón doble valla [0..1]; doorAmt: apertura puerta seccional casa [0..1]
      if (this.garageRig.leftLeaf) this.garageRig.leftLeaf.rotation.y = gateAmt * 1.54;
      if (this.garageRig.rightLeaf) this.garageRig.rightLeaf.rotation.y = -gateAmt * 1.54;
      this.garageRig.housePanels.forEach((pg, idx) => {
        const baseY = this.garageRig.basePanelYs[idx];
        const lift = doorAmt * 2.30;
        const curY = baseY + lift;
        if (curY <= 2.48) {
          pg.position.y = curY;
          pg.position.z = -0.10;
          pg.rotation.x = 0;
        } else {
          const over = curY - 2.48;
          pg.position.y = 2.52;
          pg.position.z = -0.10 - over;
          pg.rotation.x = Math.PI / 2;
        }
      });
    }

    // ==================== PISCINA VOLCÁNICA NEGRA PROFUNDA + LED ROJO/AZUL ====================
    buildLuxuryPool(parent, scene) {
      const g = this.place(parent, 0, 0, 0);
      const bx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(g, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);
      const VT = this.X.volcanicTile, NM = this.M.neroMarquina, PL = this.poolLedMat;

      // Albardilla perimetral biselada en granito negro
      bx(8.15, -0.02, 2.25, 19.85, 0.09, 2.62, NM);
      bx(8.15, -0.02, 7.38, 19.85, 0.09, 7.75, NM);
      bx(8.15, -0.02, 2.62, 8.52, 0.09, 7.38, NM);
      bx(19.48, -0.02, 2.62, 19.85, 0.09, 7.38, NM);

      // Paredes interiores profundas revestidas en gres volcánico negro (8.5..19.5, 2.6..7.4, Y=-1.90..0.02)
      bx(8.46, -1.90, 2.56, 19.54, 0.02, 2.64, VT, false);
      bx(8.46, -1.90, 7.36, 19.54, 0.02, 7.44, VT, false);
      bx(8.46, -1.90, 2.60, 8.54, 0.02, 7.40, VT, false);
      bx(19.46, -1.90, 2.60, 19.54, 0.02, 7.40, VT, false);
      bx(8.50, -1.95, 2.60, 19.50, -1.80, 7.40, VT, false); // Fondo profundo (-1.85m)

      // 4 Escalones progresivos sumergidos en piedra volcánica negra + borde grafito + tira LED en cada huella!
      const steps = [
        [8.52, 9.75, -0.32],
        [9.75, 10.65, -0.68],
        [10.65, 11.55, -1.06],
        [11.55, 12.45, -1.44],
      ];
      steps.forEach(([x0, x1, yTop]) => {
        bx(x0, -1.85, 2.64, x1, yTop, 7.36, VT, false);
        bx(x0, yTop - 0.015, 2.65, x1, yTop + 0.008, 7.35, this.M.slateBlack, false); // Huella pizarra visible bajo el agua
        bx(x1 - 0.05, yTop - 0.05, 2.66, x1 + 0.02, yTop + 0.015, 7.34, PL, false);   // LED filo peldaño sumergido!
      });

      // Tira LED perimetral continua 360° bajo el agua (ROJA por defecto, conmutable a AZUL!)
      bx(8.55, -0.22, 2.64, 19.45, -0.14, 2.71, PL, false);
      bx(8.55, -0.22, 7.29, 19.45, -0.14, 7.36, PL, false);
      bx(8.55, -0.22, 2.66, 8.62, -0.14, 7.34, PL, false);
      bx(19.38, -0.22, 2.66, 19.45, -0.14, 7.34, PL, false);

      // Lámina de agua negra oscura translúcida con ondas animadas (permite ver profundidad y escalones!)
      const poolMesh = bx(8.53, -0.15, 2.63, 19.47, -0.07, 7.37, this.X.darkPoolWater, false);

      // Escalera cromada inox de salida en extremo profundo + pasamanos
      ;[3.3, 3.8].forEach(lz => {
        this.cyl(g, 0.022, 0.022, 1.85, this.M.chrome, 19.32, -0.65, lz);
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 10, 18, Math.PI), this.M.chrome);
        arc.position.set(19.56, 0.28, lz); g.add(arc);
      });
      ;[-0.45, -0.82, -1.18].forEach(sy => bx(19.26, sy, 3.30, 19.38, sy + 0.03, 3.80, this.M.chrome));

      // Jacuzzi desbordante negro con banco sumergido, espuma hidromasaje y tira LED sincronizada!
      bx(20.5,0,3.8,23.7,.12,6.4,NM)
      for(const x of [20.5,23.46])bx(x,.12,3.8,x+.24,.54,6.4,NM)
      for(const z of [3.8,6.16])bx(20.74,.12,z,23.46,.54,z+.24,NM)
      bx(20.72, 0.12, 4.02, 23.48, 0.18, 6.18, VT, false);
      bx(20.74, 0.42, 4.04, 23.46, 0.53, 6.16, this.X.darkPoolWater, false);
      bx(20.75, 0.36, 4.05, 23.45, 0.42, 4.11, PL, false);
      bx(20.75, 0.36, 6.09, 23.45, 0.42, 6.15, PL, false);
      // Ducha exterior negra sobre tarima de listones de teca + toallero piscina
      bx(24.0, 0.05, 4.5, 25.0, 0.10, 5.7, this.M.woodDark);
      this.cyl(g, 0.035, 0.04, 2.38, this.M.blackMetal, 24.55, 1.22, 5.1);
      bx(24.18, 2.36, 4.94, 24.58, 2.40, 5.26, this.M.blackMetal);
      bx(24.30, 1.15, 5.05, 24.55, 1.22, 5.15, this.M.chrome);

      // 3 Luces subacuáticas reales proyectando brillo ROJO (o AZUL) sobre el fondo volcánico y el agua!
      this.poolLights = [];
      ;[[10.6, 0.25, 5.0, 1.85], [15.8, 0.25, 5.0, 1.95], [22.1, 0.85, 5.1, 1.35]].forEach(([lx, ly, lz, inten]) => {
        const pt = new THREE.PointLight(0xef4444, inten, 12, 1.5);
        pt.position.set(lx - this.CX, ly, lz - this.CZ);
        scene.add(pt);
        this.poolLights.push(pt);
      });
      return poolMesh;
    }

    setPoolLedColor(colorName) {
      const isRed = colorName === 'red';
      this.poolLedMat.color.setHex(isRed ? 0xffb3b3 : 0x7dd3fc);
      this.poolLedMat.emissive.setHex(isRed ? 0xef4444 : 0x0ea5e9);
      this.poolLights.forEach(l => l.color.setHex(isRed ? 0xef4444 : 0x0ea5e9));
    }

    // ==================== 1. CORTINAS PLISADAS Y PERSIANAS MOTORIZADAS ====================
    makeWavyCurtainGeo(w, h, folds = 10) {
      const geo = new THREE.PlaneGeometry(w, h, folds * 4, 4);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const u = (pos.getX(i) / w) + 0.5;
        pos.setZ(i, Math.sin(u * folds * Math.PI * 2) * 0.055);
      }
      geo.computeVertexNormals();
      return geo;
    }

    addPleatedCurtains(parent, x, y0, z, width, height, axis = 'X', closed = false) {
      const g = this.place(parent, x, y0, z, axis === 'Z' ? Math.PI / 2 : 0);
      this.box(g, width + 0.2, 0.05, 0.14, this.M.blackMetal, 0, height - 0.025, 0, 0, 0, 0, false);
      if(height>2.6)for(let i=0,n=Math.ceil(width/1.1);i<=n;i++)this.box(g,.045,.128,.077,this.M.blackMetal,(i/n-.5)*width,height+.062,0)
      const halfW = width / 2;
      const leftPivot = new THREE.Group(); leftPivot.position.set(-halfW, height / 2, 0);
      const rightPivot = new THREE.Group(); rightPivot.position.set(halfW, height / 2, 0);
      g.add(leftPivot, rightPivot);
      const geoL = this.makeWavyCurtainGeo(halfW, height - 0.05, Math.max(5, Math.round(halfW * 3)));
      geoL.translate(halfW / 2, 0, 0);
      const geoR = this.makeWavyCurtainGeo(halfW, height - 0.05, Math.max(5, Math.round(halfW * 3)));
      geoR.translate(-halfW / 2, 0, 0);
      this.mesh(leftPivot, geoL, this.X.curtainDark, 0, 0, 0, 0, 0, 0, false);
      this.mesh(rightPivot, geoR, this.X.curtainDark, 0, 0, 0, 0, 0, 0, false);
      const sheerGeo = this.makeWavyCurtainGeo(width, height - 0.06, Math.max(8, Math.round(width * 2.5)));
      const sheerMesh = this.mesh(g, sheerGeo, this.X.curtainSheer, 0, height / 2, -0.06, 0, 0, 0, false);
      const openScale = 0.088; sheerMesh.visible=false;
      leftPivot.scale.x = closed ? 1.0 : openScale;
      rightPivot.scale.x = closed ? 1.0 : openScale;
      this.animatedShades.push({ g,x,z,y0,axis,width,height,kind: 'curtain', leftPivot, rightPivot, sheerMesh, openScale });
      return g;
    }

    addMotorizedBlinds(parent, x, y0, z, width, height, axis = 'X', defaultClosed = false) {
      const g = this.place(parent, x, y0, z, axis === 'Z' ? Math.PI / 2 : 0);
      this.box(g, width + 0.06, 0.12, 0.12, this.M.blackMetal, 0, height - 0.06, 0);
      this.box(g, 0.04, height, 0.07, this.M.blackMetal, -width / 2, height / 2, 0);
      this.box(g, 0.04, height, 0.07, this.M.blackMetal, width / 2, height / 2, 0);
      const slatGroup = new THREE.Group();
      slatGroup.position.set(0, height - 0.12, 0);
      g.add(slatGroup);
      const nSlats = Math.max(5, Math.round((height - 0.12) / 0.095));
      const step = (height - 0.12) / nSlats;
      const slatGeo = new THREE.BoxGeometry(width - 0.028, step*.99, 0.026);

      for (let i = 0; i < nSlats; i++) {
        const m = new THREE.Mesh(slatGeo, this.X.blindSlat);
        m.position.set(0, -(i + 0.5) * step, 0);
        m.castShadow = true;
        slatGroup.add(m);
        this.box(slatGroup,width-.028,.007,.033,this.M.blackMetal,0,-(i+.98)*step,0)
      }
      const applyState = (v) => {
        slatGroup.visible=v>.001
        slatGroup.scale.y=Math.max(.001,v)
      };
      applyState(defaultClosed ? 1 : 0);
      this.animatedShades.push({ g,x,z,y0,axis,width,height,slatGroup,kind: 'blind', applyState });
      return g;
    }

    setShadesClosed(closedAmt) {
      this.animatedShades.forEach(sh => {
        if (sh.kind === 'curtain') {
          const sx = sh.openScale + (1.0 - sh.openScale) * closedAmt;
          sh.leftPivot.scale.x = sx;
          sh.rightPivot.scale.x = sx;
          if (sh.sheerMesh) sh.sheerMesh.visible = closedAmt < 0.85;
        } else if (sh.kind === 'blind') {
          sh.applyState(closedAmt);
        }
      });
    }

    // ==================== 2. LOS 5 BAÑOS COMPLETOS (VÁTERES, DUCHAS, LAVABOS, TOALLEROS) ====================
    buildWC(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const WH = this.M.porcelainW, BM = this.M.blackMetal;
      this.box(g,.50,1.18,.065,this.M.calacatta,0,.59,-.025)
      this.box(g,.126,.06,.101,BM,.287,.67,-.012)
      // Inodoro suspendido de diseño con tapa abatible, pulsador doble negro mate y portarrollos
      const bowl = this.cyl(g, 0.21, 0.15, 0.34, WH, 0, 0.34, 0.24, 0, 0, 0, 20);
      bowl.scale.set(0.95, 1, 1.32);
      const wcBack = this.box(g, 0.38, 0.30, 0.26, WH, 0, 0.36, 0.12);
      const lid = this.cyl(g, 0.20, 0.20, 0.035, WH, 0, 0.525, 0.24, 0, 0, 0, 20);
      lid.scale.set(0.94, 1, 1.28);
      this.reserve('bespoke_wc_duravit', bowl, wcBack, lid);
      // Placa pulsador empotrada negro mate + botones
      this.box(g, 0.26, 0.16, 0.025, BM, 0, 1.04, 0.01);
      this.box(g, 0.10, 0.08, 0.032, this.M.chrome, -0.05, 1.04, 0.015);
      this.box(g, 0.06, 0.08, 0.032, this.M.chrome, 0.06, 1.04, 0.015);
      // Portarrollos negro mate + rollo papel blanco
      this.box(g, 0.16, 0.02, 0.08, BM, 0.36, 0.68, 0.05);
      this.cyl(g, 0.055, 0.055, 0.11, WH, 0.38, 0.64, 0.09, 0, 0, Math.PI / 2, 14);
      return g;
    }

    buildVanityUnit(parent, x, y, z, w = 1.45, rotY = 0, doubleSink = false) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal, WH = this.M.porcelainW;
      this.box(g,w+.01,2.38,.074,this.M.calacatta,0,1.25,-.035)
      for(const s of [-1,1])this.box(g,.009,2.38,.012,this.M.brass,s*w*.5,1.25,.006)
      // Mueble suspendido negro mate con cajones ranurados + encimera Calacatta
      this.box(g, w, 0.48, 0.56, BM, 0, 0.60, 0.28);
      this.box(g, w - 0.04, 0.015, 0.58, this.M.fabricCharc, 0, 0.60, 0.28);
      this.box(g, w + 0.04, 0.055, 0.60, this.M.calacatta, 0, 0.87, 0.29);
      const offsets = doubleSink ? [-w * 0.26, w * 0.26] : [0];
      offsets.forEach(ox => {
        const profile=[[0,0],[.15,0],[.171,.005],[.192,.02],[.214,.05],[.233,.092],[.239,.126],[.238,.135],[.234,.137],[.229,.136],[.226,.129],[.217,.092],[.195,.055],[.164,.036],[.096,.027],[.032,.023],[0,.023]]
        const basin=this.mesh(g,new THREE.LatheGeometry(profile.map(p=>new THREE.Vector2(...p)),48),WH,ox,.897,.30)
        basin.scale.set(1.22,1,.88)
        this.cyl(g,.032,.031,.01,BM,ox,.924,.3)
        // Grifo empotrado en pared negro mate + maneta
        this.box(g, 0.03, 0.03, 0.22, BM, ox, 1.16, 0.12);
        this.box(g, 0.025, 0.05, 0.025, BM, ox, 1.14, 0.22);
        this.box(g, 0.05, 0.08, 0.04, BM, ox + 0.12, 1.16, 0.03);
      });
      this.cyl(g,.014,.013,.026,BM,w*.4,1.057,.18)
      this.box(g,.054,.009,.009,this.M.brass,w*.40-.017,1.073,.18)
      // Dispensador jabón + vela + toalla doblada + Espejo retroiluminado LED!
      this.cyl(g, 0.035, 0.038, 0.15, this.X.bottleAmber, w * 0.40, 0.97, 0.18);
      this.box(g, 0.22, 0.06, 0.16, WH, -w * 0.38, 0.93, 0.22);
      this.box(g, w - 0.08, 1.12, 0.04, this.M.mirror, 0, 1.76, 0.03);
      this.box(g, w - 0.02, 1.18, 0.02, this.M.ledWhite, 0, 1.76, 0.01, 0, 0, 0, false);
      return g;
    }

    buildTowelWarmer(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal;
      for(const side of [-.24,.24])for(const h of [.76,1.76])this.cyl(g,.018,.018,.155,BM,side,h,.006,Math.PI/2)
      ;[-0.24, 0.24].forEach(vx => this.cyl(g, 0.016, 0.016, 1.25, BM, vx, 1.25, 0.07));
      for (let i = 0; i < 6; i++) {
        this.cyl(g, 0.011, 0.011, 0.48, BM, 0, 0.78 + i * 0.18, 0.07, 0, 0, Math.PI / 2);
      }
      // Toallas mullidas blanca y gris colgadas!
      this.box(g, 0.34, 0.42, 0.055, this.M.porcelainW, -0.04, 1.48, 0.09);
      this.box(g, 0.32, 0.36, 0.055, this.M.fabricLight, 0.04, 0.98, 0.09);
      return g;
    }

    buildShowerFixtures(parent, x, y, z, h, rotY = 0) {
      // Rociador lluvia techo + barra termostática + teléfono ducha + hornacina iluminada con botes spa!
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal;
      this.cyl(g,.081,.081,.038,BM,0,h-.013,.55)
      for(const y of [1.12,1.81])this.cyl(g,.024,.024,.13,BM,0,y,.003,Math.PI/2)
      this.box(g,.12,.038,.045,BM,.047,1.635,.075)
      const hose=new THREE.CatmullRomCurve3([[-.073,1.12,.08],[-.13,.53,.17],[.04,.47,.21],[.147,.82,.16],[.08,1.59,.08]].map(p=>new THREE.Vector3(...p)))
      this.mesh(g,new THREE.TubeGeometry(hose,32,.008,7,false),this.M.chrome)
      for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)this.cyl(g,.006,.006,.007,this.M.chrome,j*.074,h-.056,.55+k*.074)
      this.box(g, 0.42, 0.03, 0.42, BM, 0, h - 0.04, 0.55); // Rociador lluvia techo
      this.cyl(g, 0.014, 0.014, 0.85, BM, 0, 1.45, 0.06);   // Barra deslizable
      this.box(g, 0.26, 0.06, 0.09, BM, 0, 1.12, 0.05);     // Mezclador termostático
      this.cyl(g, 0.018, 0.014, 0.22, BM, 0.08, 1.68, 0.12, 0.45, 0, 0); // Teléfono ducha
      this.box(g,.64,.027,.175,BM,.48,1.193,.104)
      // Hornacina iluminada con 3 botes de gel/champú
      this.box(g, 0.64, 0.34, 0.12, this.M.neroMarquina, 0.48, 1.35, 0.05);
      this.box(g, 0.58, 0.02, 0.02, this.M.ledWarm, 0.48, 1.50, 0.117, 0, 0, 0, false);
      ;[-0.18, 0, 0.18].forEach((bx, i) => {
        this.cyl(g, 0.032, 0.034, 0.17, i === 1 ? this.M.porcelainW : this.X.bottleAmber, 0.48 + bx, 1.29, 0.15);
        this.cyl(g,.017,.017,.029,BM,.48+bx,1.389,.15)
      });
      return g;
    }

    // 5 Baños completos posicionados al milímetro!
    buildP0Bathroom(parent, Y, H) {
      // Aseo + Ducha P0 (19.0..23.2, 19.8..24.4)
      const g = this.place(parent, 0, Y, 0);
      const bx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(g, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);
      bx(21.4, -0.01, 22.0, 23.05, 0.03, 24.25, this.M.calacatta, false); // Plato Calacatta
      bx(22.96, 0, 22.0, 23.06, H, 24.25, this.M.calacatta);
      bx(21.4,0,24.18,23.06,1.85,24.26,this.M.calacatta)
      bx(22.5,1.85,24.18,23.06,2.65,24.26,this.M.calacatta)
      bx(21.4,2.65,24.18,23.06,H,24.26,this.M.calacatta)
      bx(21.35, 0, 22.05, 21.40, 2.38, 24.20, this.M.glassClear, false);  // Mampara fija
      bx(21.34, 2.36, 22.05, 23.02, 2.40, 22.09, this.M.blackMetal);      // Barra estabilizadora
      this.buildShowerFixtures(parent, 22.95, Y, 23.1, H, -Math.PI / 2);
      this.buildVanityUnit(parent, 21.95, Y, 19.95, 1.65, 0, false);      // Lavabo + espejo LED pared Norte
      this.buildWC(parent, 19.15, Y, 22.8, Math.PI / 2);                  // Inodoro pared Oeste
      this.buildTowelWarmer(parent, 19.12, Y, 21.3, Math.PI / 2);         // Toallero calefactado
      this.addCeilingCoveAndDownlights(parent, 19.1, 23.1, Y + H, 19.9, 24.3, this.M.ledWhite, [[20.5, 21.5], [22.2, 23.1]]);
    }

    buildBasementWC(parent, Y, H) {
      const g=this.place(parent,0,Y,0),M=this.M
      this.buildVanityUnit(parent,22.65,Y,19.28,2.38,-Math.PI/2,false)
      this.buildWC(parent,21.04,Y+.018,22.912,Math.PI)
      this.buildTowelWarmer(parent,19.154,Y,20.23,Math.PI/2)
      this.box(g,3.54,2.79,.068,M.slateBlack,20.90,1.42,23.035)
      this.box(g,2.06,2.67,.092,M.calacatta,21.04,1.39,22.975)
      this.box(g,.52,2.69,.55,M.woodDark,19.49,1.36,22.74)
      for(let j=0;j<7;j++)this.box(g,.49,.032,.45,M.woodDark,19.49,.22+.38*j,22.27)
      for(let j=0;j<4;j++)for(let i=0;i<3;i++)this.cyl(g,.062,.062,.32,M.fabricLight,19.35+.14*i,.301+.38*j,22.27,Math.PI/2)
      this.box(g,.54,.33,1.44,M.woodDark,19.46,.192,21.29)
      this.box(g,.56,.11,1.42,M.fabricLight,19.47,.412,21.29)
      this.buildFramedArt(parent,19.1315,Y+1.66,21.39,1.01,.81,Math.PI/2,'mono')
      this.buildPlanterTree(parent,22.13,Y+.02,22.34,.59)
      for(const u of [19.993,22.092])this.box(g,.028,2.61,.043,M.ledWarm,u,1.41,22.918)
      this.addCeilingCoveAndDownlights(parent,19.16,22.64,Y+H,17.16,23.04,M.ledWarm,[[20.7,18.72],[20.9,21.49]])
    }

    buildP1SharedBath(parent, Y, H) {
      // Baño Compartido Estudios P+1 (10.8..14.8, 23.2..26.6)
      const g = this.place(parent, 0, Y, 0);
      const bx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(g, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);
      bx(10.95, -0.01, 24.45, 12.65, 0.03, 26.45, this.M.calacatta, false);
      bx(10.92, 0, 24.45, 11.00, H, 26.45, this.M.calacatta);
      bx(10.95, 0, 26.38, 12.65, 1.32, 26.46, this.M.calacatta); // Respeta ventana simétrica Sur (Y+1.35..Y+2.50)!
      bx(12.62, 0, 24.45, 12.67, 2.38, 26.42, this.M.glassClear, false);
      this.buildShowerFixtures(parent, 11.02, Y, 25.45, H, Math.PI / 2);
      this.buildVanityUnit(parent, 14.65, Y, 24.7, 1.55, -Math.PI / 2, false);
      this.buildWC(parent, 13.7, Y, 26.42, Math.PI);
      this.buildTowelWarmer(parent, 11.4, Y, 23.35, 0);
      this.addCeilingCoveAndDownlights(parent, 10.9, 14.7, Y + H, 23.3, 26.5, this.M.ledWhite, [[11.8, 25.4], [13.8, 24.8]]);
    }

    buildP1GuestBath(parent, Y, H) {
      // Baño En Suite Invitados P+1 (15.8..19.0, 11.4..17.4)
      const g = this.place(parent, 0, Y, 0);
      const bx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(g, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);
      bx(15.95, -0.01, 11.55, 18.85, 0.03, 13.35, this.M.calacatta, false);
      bx(15.95, 0, 11.55, 18.85, H, 11.63, this.M.calacatta);
      bx(15.95, 0, 11.55, 16.03, H, 13.35, this.M.calacatta);
      bx(16.00, 0, 13.35, 17.95, 2.38, 13.40, this.M.glassClear, false);
      this.buildShowerFixtures(parent, 17.4, Y, 11.66, H, 0);
      this.buildVanityUnit(parent, 15.96, Y, 15.1, 2.05, Math.PI / 2, false);
      this.box(g,2.87,1.20,.135,this.M.calacatta,17.4,.603,17.20)
      this.box(g,2.88,.038,.21,this.M.woodDark,17.4,1.214,17.159)
      this.box(g,2.65,.018,.014,this.M.ledWarm,17.4,1.18,17.122)
      this.buildWC(parent,17.40,Y,17.119,Math.PI)
      this.buildFramedArt(parent,17.4,Y+1.95,17.2785,.85,.77,Math.PI,'mono')
      this.buildTowelWarmer(parent, 18.85, Y, 14.1, -Math.PI / 2);
      this.addCeilingCoveAndDownlights(parent, 15.9, 18.9, Y + H, 11.5, 17.3, this.M.ledWhite, [[17.4, 12.5], [17.4, 15.3]]);
    }

    buildSpaBathroom(parent, Y, H) {
      // Mega Baño Spa En Suite P+2 (3.6..7.8, 11.8..19.4)
      const BM = this.M.blackMetal, WH = this.M.porcelainW;
      // 1. Bañera ovalada exenta Solid Surface + bandeja spa de nogal (libro, vela, copa!) + grifo de pie
      const tub = this.place(parent, 4.65, Y, 17.15);
      this.reserve('bk_bathtub_designer', tub);
      const outer = this.cyl(tub, 0.56, 0.46, 0.62, WH, 0, 0.31, 0, 0, 0, 0, 28);
      outer.scale.set(1.0, 1.0, 1.85);
      const inner = this.cyl(tub, 0.46, 0.38, 0.48, WH, 0, 0.34, 0, 0, 0, 0, 24);
      inner.scale.set(1.0, 1.0, 1.78);
      this.box(tub, 1.12, 0.035, 0.24, this.M.woodDark, 0, 0.635, 0.05); // Bandeja baño nogal
      this.cyl(tub, 0.04, 0.04, 0.09, this.M.ledWarm, -0.22, 0.695, 0.05, 0, 0, 0, 12, false); // Vela spa
      this.box(tub, 0.24, 0.03, 0.16, this.M.porcelainW, 0.18, 0.665, 0.05);
      this.cyl(tub, 0.022, 0.028, 0.92, BM, 0.68, 0.46, 0);
      const fSpout = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.016, 10, 18, Math.PI), BM);
      fSpout.position.set(0.54, 0.92, 0); tub.add(fSpout);

      // 2. Gran ducha walk-in Calacatta + rociador techo + hornacina + banco spa
      this.buildShowerFixtures(parent, 3.84, Y, 13.1, H, Math.PI / 2);
      const bench = this.place(parent, 4.2, Y, 12.35);
      this.box(bench, 0.72, 0.45, 0.45, this.M.calacatta, 0, 0.225, 0);

      // 3. Doble lavabo negro mate + espejo XXL LED + Inodoro suspendido + Toallero calefactado
      this.buildVanityUnit(parent, 7.66, Y, 17.2, 2.75, -Math.PI / 2, true);
      this.buildWC(parent, 7.66, Y, 12.9, -Math.PI / 2);
      this.buildTowelWarmer(parent, 6.2, Y, 19.22, Math.PI);
      this.addCeilingCoveAndDownlights(parent, 3.7, 7.7, Y + H, 11.9, 19.3, this.M.ledWhite, [[5.0, 13.1], [5.8, 17.0]]);
    }

    // ==================== 3. LAVANDERÍA, TENDEDERO, ALMACENAJE Y RECIBIDORES ====================
    buildLaundryAndStorage(parent, Y, H) {
      const BM = this.M.blackMetal, WH = this.M.porcelainW, CH = this.M.chrome;
      // Lavandería (2.4..6.6, 12.2..16.0): Lavadora + Secadora ojo de buey + encimera + pila + muebles altos + cesto!
      const lg = this.place(parent, 4.5, Y, 15.52);
      this.box(lg, 2.65, 0.05, 0.68, this.M.calacatta, 0, 0.90, 0);
      this.box(lg,2.65,2.58,.088,this.M.calacatta,0,1.29,.35)
      this.box(lg,2.58,.023,.61,BM,0,.866,0)
      for(let i=1;i<4;i++)this.box(lg,.007,.81,.012,BM,i*.65-1.30,2.15,-.081)
      this.box(lg,.504,.008,.391,CH,.78,.926,-.039)
      this.box(lg,.472,.007,.359,BM,.78,.929,-.039)
      this.box(lg,.026,.027,.19,BM,.78,1.193,.11)
      for(let j=0;j<3;j++){
        this.cyl(lg,.047,.048,.174,j===1?BM:WH,-.97+.13*j,1.01,.14)
        this.cyl(lg,.021,.022,.035,CH,-.97+.13*j,1.11,.14)
      }
      // Lavadora y Secadora frontales
      ;[-0.75, -0.02].forEach(mx => {
        this.box(lg, 0.64, 0.86, 0.62, this.X.garageSatin, mx, 0.43, 0);
        this.cyl(lg, 0.22, 0.22, 0.05, CH, mx, 0.44, -0.31, Math.PI / 2, 0, 0, 20);
        this.cyl(lg, 0.17, 0.17, 0.06, this.M.glassSmoke, mx, 0.44, -0.32, Math.PI / 2, 0, 0, 18, false);
        this.box(lg, 0.18, 0.06, 0.02, this.M.ledBlue, mx + 0.14, 0.78, -0.32, 0, 0, 0, false);
      });
      // Pila + grifo + muebles altos con LED + cesto ropa
      this.box(lg, 0.60, 0.86, 0.62, BM, 0.78, 0.43, 0);
      this.cyl(lg, 0.015, 0.015, 0.28, BM, 0.78, 1.06, 0.20);
      this.box(lg, 2.60, 0.82, 0.40, WH, 0, 2.15, 0.12);
      this.box(lg, 2.50, 0.02, 0.02, this.M.ledWhite, 0, 1.72, 0.12, 0, 0, 0, false);
      this.reserve('bespoke_laundry_hamper', this.cyl(lg, 0.24, 0.20, 0.56, this.X.clothBeige, -1.65, 0.28, -0.2));
      this.reserve('bespoke_towel_stack', this.box(lg, 0.32, 0.14, 0.24, WH, -0.35, 1.00, 0)); // Toallas dobladas

      // Almacenaje / Trastero (2.4..6.6, 16.0..19.8): 2 estanterías industriales llenas de cajas y maletas!
      ;[2.82, 6.18].forEach(sx => {
        const sg = this.place(parent, sx, Y, 17.9);
        [-1.3, 1.3].forEach(sz => this.box(sg, 0.05, 2.35, 0.05, BM, 0, 1.18, sz));
        [0.45, 1.05, 1.65, 2.25].forEach((sy, r) => {
          this.box(sg, 0.54, 0.035, 2.65, BM, 0, sy, 0);
          for (let k = 0; k < 4; k++) {
            const bm = (k + r) % 2 === 0 ? this.M.fabricCharc : this.X.clothBeige;
            this.box(sg, 0.44, 0.34, 0.48, bm, 0, sy + 0.19, -0.92 + k * 0.62);
          }
        });
      });
      // 2 Maletas rígidas de viaje
      this.box(this.place(parent, 3.6, Y, 16.8), 0.30, 0.72, 0.48, this.X.clothNavy, 0, 0.36, 0);
      this.box(this.place(parent, 4.1, Y, 16.8), 0.26, 0.60, 0.42, this.X.caliperRed, 0, 0.30, 0);

      // Tendedero exterior Oeste (0.6..2.4, 12.2..17.2): tendedero con prendas colgadas!
      const td = this.place(parent, 1.45, 0.08, 15.4);
      ;[-0.7, 0.7].forEach(tz => this.cyl(td, 0.015, 0.015, 1.15, CH, 0, 0.58, tz));
      ;[-0.25, 0, 0.25].forEach(tx => this.cyl(td, 0.008, 0.008, 1.42, CH, tx, 1.12, 0, Math.PI / 2));
      ;[this.M.porcelainW, this.X.clothNavy, this.M.fabricLight].forEach((cm, i) => {
        this.box(td, 0.03, 0.52, 0.36, cm, -0.25 + i * 0.25, 0.86, -0.25 + i * 0.24);
      });
      this.addCeilingCoveAndDownlights(parent, 2.5, 6.5, Y + H, 12.3, 15.9, this.M.ledWhite, [[4.5, 14.0]]);
    }

    buildFoyerDetails(parent, Y, H) {
      // Recibidor Principal P0 (10.0..14.8, 19.8..26.6)
      const BM = this.M.blackMetal;
      // Armario gabanero empotrado sin tiradores (X=10.15..10.75, Z=20.4..22.2)
      const cl = this.place(parent, 10.45, Y, 21.3);
      this.box(cl, 0.58, 2.75, 1.85, BM, 0, 1.375, 0);
      this.box(cl, 0.02, 2.65, 0.02, this.M.brass, 0.30, 1.38, 0);
      // Consola Nero Marquina + jarrón + espejo circular LED + banco descalzador tapizado + alfombra + planta!
      const co = this.place(parent, 10.40, Y, 24.6);
      this.box(co, 0.44, 0.07, 1.65, this.M.neroMarquina, 0, 0.78, 0);
      ;[-0.65, 0.65].forEach(lz => this.box(co, 0.38, 0.75, 0.04, BM, 0, 0.38, lz));
      this.reserve('ceramic_vase_03',this.cyl(co, 0.08, 0.12, 0.34, this.M.porcelainW, 0, 0.98, -0.42)); // Jarrón cerámico
      this.cyl(co, 0.58, 0.58, 0.04, this.M.mirror, -0.20, 1.62, 0, 0, 0, Math.PI / 2);
      this.cyl(co, 0.62, 0.62, 0.02, this.M.ledWarm, -0.22, 1.62, 0, 0, 0, Math.PI / 2, 24, false);
      // Banco descalzador con cojín en lado Este recibidor + alfombra runner + olivo
      const bn = this.place(parent, 14.2, Y, 24.4);
      this.reserve('bk_bench_marina', bn);
      this.box(bn, 0.48, 0.38, 1.35, this.M.fabricCharc, 0, 0.26, 0);
      this.box(bn, 0.44, 0.08, 1.30, BM, 0, 0.04, 0);
      this.box(this.place(parent, 12.4, Y + 0.015, 23.2), 1.85, 0.02, 4.4, this.M.fabricCharc, 0, 0, 0, 0, 0, 0, false);
      this.buildPlanterTree(parent, 14.1, Y, 25.8, 0.78);
      this.addCeilingCoveAndDownlights(parent, 10.1, 14.7, Y + H, 20.0, 26.4, this.M.ledWarm, [[12.4, 21.8], [12.4, 24.6]]);
    }

    // ==================== 4. ESTUDIO AUDIOVISUAL (CÁMARA CINE, SOFTBOXES, TRUSS, EDICIÓN, FLIGHT CASES) ====================
    buildCinemaCamera(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      this.reserve('bespoke_cinema_camera', g);
      const BM = this.M.blackMetal, CH = this.M.chrome;
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
        const legG = new THREE.Group(); legG.rotation.y = a; g.add(legG);
        this.cyl(legG, 0.014, 0.011, 1.28, BM, 0.24, 0.60, -0.025, 0, 0, 0.34, 10);
        this.cyl(legG, 0.014, 0.011, 1.28, BM, 0.24, 0.60, 0.025, 0, 0, 0.34, 10);
        this.cyl(legG, 0.028, 0.028, 0.04, this.X.rubberTire, 0.45, 0.02, 0, 0, 0, 0, 10);
        this.cyl(legG, 0.009, 0.009, 0.28, BM, 0.16, 0.36, 0, 0, 0, Math.PI / 2, 8);
      }
      this.cyl(g, 0.08, 0.095, 0.09, BM, 0, 1.20, 0, 0, 0, 0, 16);
      this.box(g, 0.14, 0.11, 0.16, BM, 0, 1.29, 0);
      this.cyl(g, 0.012, 0.012, 0.42, BM, 0.09, 1.25, -0.22, 1.22, 0, 0, 10);
      this.cyl(g, 0.018, 0.018, 0.12, this.X.rubberTire, 0.09, 1.18, -0.40, 1.22, 0, 0, 10);
      this.box(g, 0.17, 0.19, 0.30, BM, 0, 1.44, 0.01);
      this.box(g, 0.14, 0.15, 0.07, this.X.leatherBlack, 0, 1.44, -0.17);
      this.box(g, 0.025, 0.012, 0.012, this.X.taillightRed, 0.05, 1.49, -0.21, 0, 0, 0, false);
      this.box(g, 0.04, 0.03, 0.24, BM, 0, 1.60, 0.02);
      this.box(g, 0.035, 0.07, 0.035, BM, 0, 1.56, -0.08);
      this.box(g, 0.035, 0.07, 0.035, BM, 0, 1.56, 0.12);
      this.box(g, 0.18, 0.11, 0.018, BM, -0.17, 1.52, -0.02, 0, 0.45, 0);
      this.box(g, 0.16, 0.095, 0.008, this.X.screenCinema, -0.17, 1.52, -0.03, 0, 0.45, 0, false);
      this.cyl(g, 0.068, 0.072, 0.20, BM, 0, 1.44, 0.25, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.074, 0.074, 0.028, CH, 0, 1.44, 0.22, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.075, 0.075, 0.022, this.X.caliperRed, 0, 1.44, 0.28, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.058, 0.058, 0.015, this.X.lensGlass, 0, 1.44, 0.35, Math.PI / 2, 0, 0, 22);
      const mb = this.cyl(g, 0.15, 0.085, 0.12, BM, 0, 1.44, 0.40, Math.PI / 2, Math.PI / 4, 0, 4);
      mb.scale.set(1.25, 1.0, 0.85);
      this.box(g, 0.25, 0.012, 0.13, BM, 0, 1.57, 0.47, -0.35, 0, 0);
      return g;
    }

    buildSoftbox(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      this.reserve('bespoke_studio_softbox', g);
      const BM = this.M.blackMetal, CH = this.M.chrome;
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3;
        const lg = new THREE.Group(); lg.rotation.y = a; g.add(lg);
        this.cyl(lg, 0.012, 0.012, 0.56, CH, 0.24, 0.14 + i * 0.025, 0, 0, 0, 1.18, 8);
        this.cyl(lg, 0.018, 0.018, 0.03, this.X.rubberTire, 0.48, 0.015, 0, 0, 0, 0, 8);
      }
      this.cyl(g, 0.020, 0.022, 1.05, CH, 0, 0.62, 0, 0, 0, 0, 12);
      this.cyl(g, 0.014, 0.014, 0.78, BM, 0, 1.48, 0, 0, 0, 0, 12);
      this.cyl(g, 0.030, 0.030, 0.06, BM, 0, 1.12, 0, 0, 0, 0, 12);
      const head = new THREE.Group();
      head.position.set(0, 1.88, 0.04);
      head.rotation.x = 0.22;
      g.add(head);
      this.box(head, 0.26, 0.03, 0.03, BM, 0, -0.08, 0);
      this.box(head, 0.025, 0.18, 0.03, BM, -0.12, 0.0, 0);
      this.box(head, 0.025, 0.18, 0.03, BM, 0.12, 0.0, 0);
      this.cyl(head, 0.09, 0.09, 0.24, BM, 0, 0.06, -0.14, Math.PI / 2, 0, 0, 16);
      const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.46, 0.40, 4), this.X.leatherBlack);
      hood.rotation.set(Math.PI / 2, Math.PI / 4, 0);
      hood.scale.set(1.22, 1.0, 0.82);
      hood.position.set(0, 0.06, 0.18);
      hood.castShadow = true;
      head.add(hood);
      this.box(head, 0.76, 0.54, 0.03, BM, 0, 0.06, 0.38);
      this.box(head, 0.70, 0.48, 0.015, this.M.ledWhite, 0, 0.06, 0.395, 0, 0, 0, false);
      return g;
    }

    buildOverheadTruss(parent, x0, x1, y, z0, z1) {
      const g = this.place(parent, (x0 + x1) / 2, y, (z0 + z1) / 2, 0);
      const w = x1 - x0, d = z1 - z0, BM = this.M.blackMetal;
      for(const i of [-1,1])for(const j of [-1,1])this.cyl(g,.014,.014,.24,BM,i*w/2,.12,j*d/2);
      ;[-d / 2, -d*.35, 0, d*.35, d / 2].forEach(rz => this.cyl(g, 0.025, 0.025, w, BM, 0, 0, rz, 0, 0, Math.PI / 2, 10, false));
      ;[-w / 2, 0, w / 2].forEach(rx => this.cyl(g, 0.025, 0.025, d, BM, rx, 0, 0, Math.PI / 2, 0, 0, 10, false));
      ;[[-w * 0.32, -d * 0.35], [-w * 0.32, d * 0.35], [w * 0.15, -d * 0.35], [w * 0.15, d * 0.35]].forEach(([fx, fz]) => {
        this.cyl(g,.021,.021,.139,BM,fx,-.062,fz)
        const fg = new THREE.Group(); fg.position.set(fx, -0.18, fz); fg.rotation.set(0.45, -Math.PI / 2, 0); g.add(fg);
        this.cyl(fg, 0.015, 0.015, 0.18, BM, 0, 0.10, 0, 0, 0, 0, 8, false);
        this.cyl(fg, 0.09, 0.10, 0.22, BM, 0, 0, 0, Math.PI / 2, 0, 0, 14, false);
        this.cyl(fg, 0.075, 0.075, 0.02, this.M.ledWarm, 0, 0, 0.115, Math.PI / 2, 0, 0, 14, false);
      });
      return g;
    }

    buildDirectorChair(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal, CV = this.X.leatherBlack;
      ;[-0.25, 0.25].forEach(sx => {
        this.box(g, 0.032, 0.68, 0.032, BM, sx, 0.30, 0, 0.52, 0, 0);
        this.box(g, 0.032, 0.68, 0.032, BM, sx, 0.30, 0, -0.52, 0, 0);
        this.box(g, 0.04, 0.03, 0.44, BM, sx, 0.64, 0);
        this.box(g, 0.03, 0.42, 0.03, BM, sx, 0.72, -0.20);
      });
      this.box(g, 0.50, 0.03, 0.42, CV, 0, 0.48, 0);
      this.box(g, 0.50, 0.24, 0.028, CV, 0, 0.80, -0.20);
      return g;
    }

    buildFlightCases(parent, x, y, z) {
      // Maletas rígidas Pelican negras de equipo audiovisual con cierres metálicos
      const g = this.place(parent, x, y, z);
      this.box(g, 0.68, 0.32, 0.44, this.X.leatherBlack, 0, 0.16, 0);
      this.box(g, 0.54, 0.24, 0.36, this.M.fabricCharc, 0.04, 0.44, 0, 0, 0.18, 0);
      ;[-0.20, 0.20].forEach(cx => this.box(g, 0.06, 0.08, 0.04, this.M.chrome, cx, 0.24, 0.23));
      return g;
    }

    buildOfficeChair(parent, x, y, z, rotY = 0, accentMat = null) {
      const g = this.place(parent, x, y, z, rotY);
      this.reserve(accentMat ? 'bespoke_gaming_chair' : 'bk_chair_office', g);
      const BM = this.M.blackMetal, L = this.X.leatherBlack;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        this.box(g, 0.04, 0.03, 0.30, BM, Math.sin(a) * 0.14, 0.07, Math.cos(a) * 0.14, 0, a, 0);
        this.cyl(g, 0.028, 0.028, 0.03, this.X.rubberTire, Math.sin(a) * 0.27, 0.03, Math.cos(a) * 0.27, 0, 0, Math.PI / 2, 10);
      }
      this.cyl(g, 0.032, 0.038, 0.36, this.M.chrome, 0, 0.26, 0, 0, 0, 0, 12);
      this.box(g, 0.52, 0.09, 0.50, L, 0, 0.47, 0);
      this.box(g, 0.48, 0.66, 0.08, L, 0, 0.82, -0.23, -0.10, 0, 0);
      if (accentMat) {
        this.box(g, 0.06, 0.60, 0.09, accentMat, -0.25, 0.82, -0.21, -0.10, 0, 0);
        this.box(g, 0.06, 0.60, 0.09, accentMat, 0.25, 0.82, -0.21, -0.10, 0, 0);
        this.box(g, 0.28, 0.12, 0.07, accentMat, 0, 1.12, -0.24);
      }
      ;[-0.29, 0.29].forEach(ax => {
        this.box(g,.07,.032,.04,BM,ax*.91,.48,-.02)
        this.box(g, 0.035, 0.22, 0.04, BM, ax, 0.57, -0.02);
        this.box(g, 0.06, 0.035, 0.28, L, ax, 0.68, 0.02);
      });
      return g;
    }

    buildEditingDesk(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal, CH = this.M.chrome;
      this.box(g, 2.40, 0.05, 0.88, BM, 0, 0.74, 0);
      ;[-1.12, 1.12].forEach(lx => {
        this.box(g, 0.05, 0.72, 0.05, BM, lx, 0.36, -0.38);
        this.box(g, 0.05, 0.72, 0.05, BM, lx, 0.36, 0.38);
        this.box(g, 0.05, 0.04, 0.80, BM, lx, 0.04, 0);
      });
      ;[-0.44, 0.44].forEach((mx, i) => {
        const ang = i === 0 ? 0.14 : -0.14;
        this.box(g, 0.82, 0.48, 0.025, BM, mx, 1.12, -0.24, 0, ang, 0);
        this.box(g, 0.78, 0.44, 0.01, this.X.screenDavinci, mx, 1.12, -0.225, 0, ang, 0, false);
        this.cyl(g, 0.02, 0.02, 0.35, BM, mx, 0.92, -0.28);
      });
      this.box(g, 0.22, 0.11, 0.22, CH, 0, 0.82, -0.20);
      this.reserve('bk_keyboard_mouse',
        this.box(g, 0.44, 0.016, 0.15, BM, -0.04, 0.775, 0.12),
        this.box(g, 0.07, 0.025, 0.11, BM, 0.32, 0.778, 0.13));
      // Claqueta cine solo en estudio audiovisual (evita solaparse con el portátil del escritorio de invitados)
      if (x < 15) {
        this.box(g, 0.24, 0.19, 0.02, BM, -0.75, 0.86, 0.12, 0, 0.35, 0);
        this.box(g, 0.24, 0.04, 0.025, this.M.porcelainW, -0.75, 0.97, 0.12, 0, 0.35, 0.12);
      }
      ;[-1.02, 1.02].forEach(sx => {
        this.box(g, 0.20, 0.32, 0.22, BM, sx, 0.93, -0.18, 0, sx < 0 ? 0.22 : -0.22, 0);
        this.cyl(g, 0.06, 0.06, 0.02, this.X.kevlarYellow, sx, 0.88, -0.06, Math.PI / 2, 0, 0, 14);
      });
      this.buildOfficeChair(g, this.CX, 0, this.CZ + 0.72, Math.PI);
      return g;
    }

    buildGearCabinet(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal;
      // Carcasa hueca con trasera oscura para que se vean las baldas iluminadas, ópticas y dron tras el vidrio.
      this.box(g, 1.50, 2.15, 0.04, BM, 0, 1.075, -0.22);
      this.box(g, 1.42, 2.04, 0.02, this.M.wallDarkAv, 0, 1.075, -0.19);
      this.box(g, 0.05, 2.15, 0.48, BM, -0.725, 1.075, 0);
      this.box(g, 0.05, 2.15, 0.48, BM, 0.725, 1.075, 0);
      this.box(g, 1.50, 0.06, 0.48, BM, 0, 0.03, 0);
      this.box(g, 1.50, 0.06, 0.48, BM, 0, 2.12, 0);
      ;[0.48, 0.98, 1.48, 1.96].forEach(sy => {
        this.box(g, 1.38, 0.025, 0.40, BM, 0, sy, 0.04);
        this.box(g, 1.34, 0.014, 0.02, this.M.ledWarm, 0, sy - 0.02, 0.20, 0, 0, 0, false);
      });
      ;[-0.45, -0.15, 0.18, 0.48].forEach((lx, i) => {
        const lh = 0.18 + i * 0.03;
        this.cyl(g, 0.05 + i * 0.006, 0.055 + i * 0.006, lh, BM, lx, 0.992 + lh / 2, 0.06);
        this.cyl(g, 0.052 + i * 0.006, 0.052 + i * 0.006, 0.018, this.X.caliperRed, lx, 0.992 + lh * 0.72, 0.06);
      });
      this.box(g, 0.26, 0.09, 0.18, this.M.fabricCharc, 0, 1.56, 0.06);
      ;[[-0.20, -0.10], [0.20, -0.10], [-0.20, 0.12], [0.20, 0.12]].forEach(([dx, dz]) => {
        this.cyl(g, 0.09, 0.09, 0.01, BM, dx, 1.61, 0.06 + dz, 0, 0, 0, 12);
      });
      this.box(g, 1.42, 2.05, 0.018, this.M.glassClear, 0, 1.075, 0.245, 0, 0, 0, false);
      return g;
    }

    // ==================== 5. ESTUDIO DE MÚSICA ====================
    buildDrumKit(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      this.reserve('bk_edrums', g);
      const BM = this.M.blackMetal, CH = this.M.chrome, BR = this.M.brass, WH = this.M.porcelainW;
      instruments(this,g)
      this.cyl(g, 0.34, 0.34, 0.46, BM, 0, 0.36, 0, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.35, 0.35, 0.03, CH, 0, 0.36, 0.23, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.32, 0.32, 0.015, WH, 0, 0.36, 0.24, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.15, 0.15, 0.22, BM, -0.18, 0.80, 0.02, 0.35, 0, 0.18, 16);
      this.cyl(g, 0.17, 0.17, 0.24, BM, 0.19, 0.78, 0.02, 0.35, 0, -0.18, 16);
      this.cyl(g, 0.22, 0.22, 0.42, BM, 0.56, 0.48, -0.24, 0, 0, 0, 18);
      this.cyl(g, 0.21, 0.21, 0.015, WH, 0.56, 0.695, -0.24, 0, 0, 0, 18);
      this.cyl(g, 0.18, 0.18, 0.15, CH, -0.42, 0.66, -0.32, 0.10, 0, 0, 18);
      this.cyl(g, 0.17, 0.17, 0.015, WH, -0.42, 0.74, -0.32, 0.10, 0, 0, 18);
      this.cyl(g, 0.015, 0.015, 0.62, CH, -0.42, 0.31, -0.32);
      ;[[-0.66, 0.96, -0.24, 0.18, 0], [-0.46, 1.24, 0.22, 0.23, 0.22], [0.58, 1.18, 0.14, 0.27, -0.18]].forEach(([cx, cy, cz, cr, tilt]) => {
        this.cyl(g, 0.012, 0.015, cy, CH, cx, cy / 2, cz, 0, 0, 0, 10);
        this.cyl(g, 0.02, cr, 0.028, BR, cx, cy + 0.01, cz, 0.14, 0, tilt, 22);
      });
      this.cyl(g, 0.022, 0.022, 0.48, CH, 0, 0.24, -0.66);
      this.cyl(g, 0.18, 0.18, 0.09, this.X.leatherBlack, 0, 0.50, -0.66);
      return g;
    }

    buildStudioMicStand(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal, CH = this.M.chrome;
      this.cyl(g, 0.15, 0.17, 0.03, BM, 0, 0.015, 0);
      this.cyl(g, 0.012, 0.014, 1.32, BM, 0, 0.68, 0, 0, 0, 0, 10);
      this.cyl(g, 0.009, 0.009, 0.54, BM, 0, 1.42, 0.16, 1.15, 0, 0, 8);
      this.cyl(g, 0.032, 0.028, 0.18, CH, 0, 1.45, 0.38, 0, 0, 0, 14);
      this.cyl(g, 0.034, 0.034, 0.06, this.M.brass, 0, 1.54, 0.38, 0, 0, 0, 14);
      this.cyl(g, 0.075, 0.075, 0.008, this.X.leatherBlack, 0, 1.52, 0.48, Math.PI / 2, 0, 0, 18);
      return g;
    }

    buildElectricGuitar(parent, x, y, z, rotY = 0, bodyMat = null) {
      const g = this.place(parent, x, y, z, rotY);
      const mat = bodyMat || this.M.porcelainW;
      const shape = new THREE.Shape();
      shape.moveTo(0, -0.26);
      shape.bezierCurveTo(0.22, -0.26, 0.24, -0.05, 0.14, 0.04);
      shape.bezierCurveTo(0.21, 0.14, 0.16, 0.26, 0.06, 0.20);
      shape.lineTo(0.03, 0.16);
      shape.lineTo(-0.03, 0.16);
      shape.bezierCurveTo(-0.08, 0.28, -0.20, 0.26, -0.17, 0.06);
      shape.bezierCurveTo(-0.24, -0.06, -0.22, -0.26, 0, -0.26);
      const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2 });
      this.mesh(g, bodyGeo, mat, 0, 0, 0);
      this.box(g, 0.14, 0.22, 0.01, this.M.blackMetal, 0.03, -0.02, 0.052);
      this.box(g, 0.055, 0.56, 0.026, this.M.woodDark, 0, 0.44, 0.025);
      this.box(g, 0.085, 0.15, 0.025, mat, 0.015, 0.78, 0.025, 0, 0, -0.12);
      return g;
    }

    buildGoldRecord(parent, x, y, z, rotY = 0, gold = true) {
      // Disco de Oro / Platino enmarcado en pared del Estudio de Música!
      const g = this.place(parent, x, y, z, rotY);
      g.userData.mounted=true
      ;(this.mounts??=[]).push({g,x,y,z,w:.52,h:.64,rotY,depth:.02,kind:'record'})
      for(let i=0;i<8;i++)this.mesh(g,new THREE.TorusGeometry(.065+i*.012,.00088,4,52),gold?this.M.chrome:this.M.brass,0,.07,.035)
      this.box(g, 0.52, 0.64, 0.04, this.M.blackMetal, 0, 0, 0);
      this.box(g, 0.44, 0.56, 0.045, this.X.leatherBlack, 0, 0, 0.005);
      this.cyl(g, 0.16, 0.16, 0.02, gold ? this.M.brass : this.M.chrome, 0, 0.07, 0.025, Math.PI / 2, 0, 0, 22);
      this.cyl(g, 0.045, 0.045, 0.024, this.X.caliperRed, 0, 0.07, 0.027, Math.PI / 2, 0, 0, 14);
      this.box(g, 0.18, 0.07, 0.02, gold ? this.M.brass : this.M.chrome, 0, -0.18, 0.028);
      return g;
    }

    buildGuitarAmp(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      this.box(g, 0.72, 0.56, 0.32, this.X.leatherBlack, 0, 0.28, 0);
      this.box(g, 0.64, 0.36, 0.02, this.M.fabricCharc, 0, 0.24, 0.155);
      this.box(g, 0.64, 0.09, 0.02, this.M.brass, 0, 0.49, 0.155);
      ;[-0.22, -0.12, -0.02, 0.08, 0.18].forEach(kx => this.cyl(g, 0.018, 0.018, 0.02, this.M.blackMetal, kx, 0.49, 0.17, Math.PI / 2));
      return g;
    }

    buildMusicDesk(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal;
      this.box(g, 2.35, 0.05, 0.90, this.M.woodDark, 0, 0.74, 0);
      ;[-1.08, 1.08].forEach(lx => this.box(g, 0.05, 0.72, 0.76, BM, lx, 0.36, 0));
      this.box(g, 1.05, 0.42, 0.025, BM, 0, 1.15, -0.26);
      this.box(g, 1.00, 0.38, 0.01, this.X.screenDaw, 0, 1.15, -0.245, 0, 0, 0, false);
      this.cyl(g, 0.025, 0.03, 0.35, BM, 0, 0.92, -0.28);
      ;[-0.86, 0.86].forEach(sx => {
        this.box(g, 0.24, 0.36, 0.26, BM, sx, 0.95, -0.20, 0, sx < 0 ? 0.26 : -0.26, 0);
        this.cyl(g, 0.075, 0.075, 0.02, this.X.kevlarYellow, sx, 0.90, -0.06, Math.PI / 2, 0, 0, 14);
        this.cyl(g, 0.032, 0.032, 0.02, this.M.chrome, sx, 1.04, -0.06, Math.PI / 2, 0, 0, 12);
      });
      const synthG = new THREE.Group(); g.add(synthG);
      this.reserve('bespoke_midi_synth', synthG);
      this.box(synthG, 1.24, 0.07, 0.32, BM, 0, 0.80, 0.14);
      this.box(synthG, 1.08, 0.025, 0.16, this.M.porcelainW, 0, 0.84, 0.21);
      for (let i = 0; i < 24; i++) {
        if (i % 7 === 2 || i % 7 === 6) continue;
        this.box(synthG, 0.022, 0.025, 0.095, BM, -0.50 + i * 0.044, 0.858, 0.18);
      }
      this.buildOfficeChair(g, this.CX, 0, this.CZ + 0.72, Math.PI);
      return g;
    }

    // ==================== 6. SALA GAMING «TEAL & ORANGE» ====================
    buildKallaxTealOrangeWall(parent, x, y, z0, z1, height = 2.42) {
      const len = z1 - z0;
      const g = this.place(parent, x, y, (z0 + z1) / 2, 0);
      const depth = 0.42, thick = 0.045, cols = 5, rows = 4;
      const cellW = (len - thick) / cols, cellH = (height - thick) / rows;
      this.box(g, 0.02, height + 0.06, len + 0.06, this.M.ledOrange, 0.22, height / 2, 0, 0, 0, 0, false);
      for (let r = 0; r <= rows; r++) this.box(g, depth, thick, len, this.M.kallaxTeal, 0, r * cellH + thick / 2, 0);
      for (let c = 0; c <= cols; c++) this.box(g, depth, height, thick, this.M.kallaxTeal, 0, height / 2, -len / 2 + c * cellW + thick / 2);
      const itemMats = [this.M.porcelainW, this.M.blackMetal, this.X.caliperRed, this.M.brass, this.X.bottleBlue, this.M.ledOrange, this.M.chrome];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cz = -len / 2 + (c + 0.5) * cellW, cy = r * cellH + thick, idx = r * cols + c;
          const mat = itemMats[idx % itemMats.length];
          if (idx % 4 === 0) {
            this.box(g, 0.18, 0.34, 0.09, this.M.porcelainW, -0.02, cy + 0.17, cz - 0.12);
            this.box(g, 0.16, 0.32, 0.05, this.M.blackMetal, -0.02, cy + 0.17, cz - 0.12);
            figure(this,g,cz+.14,cy,idx,mat)
          } else if (idx % 4 === 1) {
            for (let b = 0; b < 4; b++) this.box(g, 0.22, 0.26, 0.04, itemMats[(idx + b) % itemMats.length], 0, cy + 0.13, cz - 0.18 + b * 0.055);
            this.sph(g, 0.09, this.M.brass, -0.02, cy + 0.089, cz + 0.16);
          } else if (idx % 4 === 2) {
            figure(this,g,cz-.052,cy,idx,mat)
            this.cyl(g, .04, .056, .135, this.M.brass, 0, cy + .067, cz + .22);
          } else {
            this.cyl(g, 0.08, 0.06, 0.14, this.M.blackMetal, 0, cy + 0.07, cz - 0.12);
            this.sph(g, 0.11, this.X.oliveLeaf, 0, cy + 0.20, cz - 0.12);
            this.box(g, 0.18, 0.24, 0.18, this.X.screenGaming, -0.02, cy + 0.12, cz + 0.14, 0, 0, 0, false);
          }
        }
      }
      return g;
    }

    buildGamingSetup(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const BM = this.M.blackMetal;
      this.box(g, 3.40, 0.055, 0.90, BM, 0, 0.74, 0);
      this.box(g, 3.36, 0.025, 0.02, this.M.ledOrange, 0, 0.74, -0.46, 0, 0, 0, false);
      ;[-1.56, 1.56].forEach(lx => this.box(g, 0.06, 0.72, 0.76, BM, lx, 0.36, 0));
      const monCfg = [[-0.84, -0.14, 0.38], [0, -0.28, 0], [0.84, -0.14, -0.38]];
      monCfg.forEach(([mx, mz, ry]) => {
        const mount=new THREE.Group()
        mount.position.set(mx,1.12,mz);mount.rotation.y=ry;g.add(mount)
        for(const [w,h,thick,mat,z] of [[.82,.44,.024,BM,0],[.795,.415,.004,this.X.screenGaming,.015]]){
          const geo=new THREE.BoxGeometry(w,h,thick,28,1,1)
          const p=geo.attributes.position
          for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+p.getX(i)**2*.36)
          geo.computeVertexNormals()
          this.mesh(mount,geo,mat,0,0,z)
        }
        this.cyl(g, 0.02, 0.02, 0.35, BM, mx, 0.92, mz - 0.04);
      });
      // 2 Focos Elgato Key Light + cámara streaming + brazo micro
      ;[-1.12, 1.12].forEach(kx => {
        this.cyl(g, 0.012, 0.014, 0.92, BM, kx, 1.20, -0.34);
        this.box(g, 0.32, 0.22, 0.03, BM, kx, 1.66, -0.32, 0.22, kx < 0 ? 0.25 : -0.25, 0);
        this.box(g, 0.28, 0.18, 0.015, this.M.ledWarm, kx, 1.66, -0.30, 0.22, kx < 0 ? 0.25 : -0.25, 0, false);
      });
      this.box(g,.06,.062,.032,BM,0,1.352,-.28)
      this.box(g, 0.11, 0.075, 0.07, BM, 0, 1.40, -0.26);
      this.cyl(g, 0.028, 0.028, 0.045, this.X.lensGlass, 0, 1.40, -0.21, Math.PI / 2);
      this.reserve('bespoke_broadcast_mic',
        this.cyl(g,.018,.018,.143,BM,-.24,1.16,.205,0,0,.4),
        this.cyl(g, 0.012, 0.012, 0.65, BM, -0.45, 0.96, 0.05, 0.55, 0, -0.55),
        this.cyl(g, 0.028, 0.028, 0.14, BM, -0.22, 1.06, 0.22, 0.4, 0, 0));
      this.box(g, 0.28, 0.54, 0.52, BM, 1.32, 1.04, -0.05);
      this.box(g, 0.015, 0.48, 0.46, this.M.glassSmoke, 1.175, 1.04, -0.05, 0, 0, 0, false);
      ;[0.88, 1.04, 1.20].forEach((fy, i) => {
        this.cyl(g, 0.06, 0.06, 0.015, i % 2 === 0 ? this.M.ledOrange : this.M.ledBlue, 1.20, fy, 0.16, Math.PI / 2, 0, 0, 14, false);
      });
      this.box(g, 1.05, 0.008, 0.42, this.X.leatherBlack, 0, 0.772, 0.15);
      this.reserve('bk_keyboard_mouse',
        this.box(g, 0.42, 0.018, 0.15, BM, -0.06, 0.785, 0.16),
        this.box(g, 0.40, 0.008, 0.02, this.M.ledOrange, -0.06, 0.794, 0.23, 0, 0, 0, false));
      this.buildOfficeChair(g, this.CX, 0, this.CZ + 0.78, Math.PI, this.M.kallaxTeal);
      const hexGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.02, 6);
      ;[[-0.45, 1.72], [-0.22, 1.86], [0.02, 1.72], [0.25, 1.86], [0.48, 1.72]].forEach(([hx, hy], i) => {
        this.mesh(g, hexGeo, i % 2 === 0 ? this.M.ledOrange : this.M.ledBlue, hx, hy, -0.44, Math.PI / 2, 0, 0, false);
      });
      return g;
    }

    // ==================== 7. SUPERDEPORTIVOS + WALLBOX + TALLER ====================
    buildSupercar(parent, x, y, z, rotY = 0, bodyMat = null) {
      const g = this.place(parent, x, y, z, rotY);
      this.reserve(bodyMat === this.M.carWhite ? 'bk_ferrari_12cilindri' : 'bk_bugatti_chiron', g);
      const BM = this.M.blackMetal, body = bodyMat || this.M.carRed;
      car(this,g,body);return g;
    }

    buildWallboxEV(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      this.box(g, 0.34, 0.46, 0.14, this.M.porcelainW, 0, 1.35, 0);
      this.box(g, 0.26, 0.32, 0.02, this.M.blackMetal, 0, 1.36, 0.07);
      this.box(g, 0.18, 0.025, 0.025, this.M.ledBlue, 0, 1.42, 0.08, 0, 0, 0, false);
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 10, 22), this.X.rubberTire);
      coil.position.set(0, 0.96, 0.04); g.add(coil);
      return g;
    }

    buildToolBench(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      const chest = new THREE.Group(); g.add(chest);
      this.reserve('bespoke_garage_cabinet', chest);
      this.box(chest, 1.85, 0.88, 0.62, this.X.caliperRed, 0, 0.48, 0);
      this.box(chest, 1.90, 0.05, 0.66, this.M.woodDark, 0, 0.94, 0);
      ;[0.24, 0.42, 0.60, 0.78].forEach(dy => this.box(chest, 1.70, 0.02, 0.03, this.M.chrome, 0, dy, 0.32));
      this.box(g, 1.85, 0.72, 0.03, this.M.blackMetal, 0, 1.50, -0.30);
      return g;
    }

    // ==================== 8. PLANTA 0: COCINA, COMEDOR VESTIDO, SALÓN CINE 5.1 + HORNACINAS ====================
    buildBarStool(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      if(parent.name==='f0')this.reserve('bk_stool_tauari',g);
      else if(parent.name==='f-1')this.reserve('bk_stool_bar',g);
      const BM = this.M.blackMetal;
      ;[[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(([lx, lz]) => this.cyl(g, 0.014, 0.012, 0.68, BM, lx, 0.34, lz, 0, 0, 0, 8));
      this.box(g, 0.34, 0.02, 0.02, this.M.chrome, 0, 0.24, 0.17);
      this.cyl(g, 0.21, 0.20, 0.07, this.X.leatherBlack, 0, 0.69, 0, 0, 0, 0, 16);
      this.box(g, 0.38, 0.24, 0.05, this.X.leatherBlack, 0, 0.84, -0.17, -0.14, 0, 0);
      return g;
    }

    buildDiningChair(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      if(parent.name==='f0'||parent.name==='ext')this.reserve('bk_chair_teo',g)
      else if(parent.name==='f1')this.reserve('bk_chair_ch29',g)
      const BM = this.M.blackMetal, F = this.M.fabricCharc;
      ;[[-0.20, -0.20], [0.20, -0.20], [-0.20, 0.20], [0.20, 0.20]].forEach(([lx, lz]) => this.cyl(g, 0.016, 0.012, 0.45, BM, lx, 0.225, lz, 0, 0, 0, 8));
      this.box(g, 0.46, 0.07, 0.46, F, 0, 0.47, 0);
      this.box(g, 0.46, 0.40, 0.06, F, 0, 0.69, -0.20, -0.12, 0, 0);
      return g;
    }

    buildKitchenAndDining(parent, Y) {
      const BM = this.M.blackMetal, NM = this.M.neroMarquina, CH = this.M.chrome;
      const k = this.place(parent, 0, Y, 0);
      const bx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(k, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);

      bx(6.75, 0.08, 14.0, 7.55, 0.92, 17.74, BM);
      bx(6.75,.08,18.58,7.56,2.85,19.55,BM);
      bx(6.75, 0.92, 14.0, 7.60, 0.98, 17.74, NM);
      bx(6.75, 1.65, 14.0, 7.22, 2.85, 15.10, BM);
      bx(6.75,1.65,16.73,7.22,2.85,17.74,BM);
      bx(6.78, 1.63, 14.05, 7.20, 1.65, 17.74, this.M.ledWarm, false);
      bx(7.55, 0.08, 18.75, 8.79, 0.92, 19.55, BM);
      bx(7.55, 0.92, 18.70, 8.79, 0.98, 19.60, NM);
      // Hornos integrados inox + Fregadero + grifo cuello cisne + cafetera + frutero con manzanas/limones!
      bx(6.95, 0.97, 15.6, 7.45, 0.99, 16.4, this.X.leatherBlack);
      this.cyl(k, 0.014, 0.016, 0.34, this.M.brass, 6.895, 1.15, 15.765);
      const spout = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.013, 10, 30, Math.PI), this.M.brass);
      spout.position.set(7.023,1.32,15.765); k.add(spout)
      this.cyl(k,.017,.017,.064,this.M.brass,7.151,1.289,15.765)
      this.cyl(k,.03,.03,.026,this.M.brass,6.895,.993,15.765)
      this.cyl(k,.013,.013,.078,this.M.brass,6.895,1.15,15.729,Math.PI/2)
      this.cyl(k,.009,.009,.082,this.M.brass,6.895,1.186,15.692)
      this.reserve('bespoke_espresso_machine',
        bx(7.71, .98,18.88,8.094,1.32,19.38,BM),
        bx(7.766,1.176,18.849,8.05,1.261,18.896,CH));
      this.reserve('bespoke_marble_fruit_bowl',
        this.cyl(k,.18,.11,.08,this.M.porcelainW,8.48,1.02,19.12),
        this.sph(k,.045,this.X.caliperRed,8.42,1.08,19.10),
        this.sph(k,.045,this.X.kevlarYellow,8.54,1.08,19.15))
      // Columna de frío integrada en el retorno, dentro de la pared del garaje.
      bx(8.79,.021,18.71,9.966,2.86,19.66,BM)
      for(const u of [8.796,9.916])bx(u,.028,18.657,u+.046,2.86,19.668,this.M.woodDark)
      for(const [a,b] of [[8.843,9.366],[9.386,9.915]]){
        bx(a,.09,18.645,b,2.151,18.717,this.M.industrial)
        bx(a,2.18,18.65,b,2.84,18.714,this.M.woodDark)
        const x=b>9.6?a+.054:b-.054
        bx(x, .745,18.585,x+.019,1.748,18.614,CH)
        for(const y of [.758,1.716])bx(x,y,18.608,x+.019,y+.034,18.686,CH)
      }
      bx(8.94,1.063,18.633,9.245,1.473,18.65,BM)
      bx(8.99,1.359,18.622,9.19,1.395,18.635,this.X.screenDavinci)
      bx(8.93,1.054,18.57,9.25,1.074,18.649,CH)
      for(let i=0;i<12;i++)bx(8.86+i*.084,.024,18.699,8.899+i*.084,.078,18.711,CH)
      for(const x of [7.6,8.191])bx(x,1.67,19.086,x+.58,2.848,19.62,this.M.woodDark)
      bx(7.62,1.642,19.12,8.73,1.662,19.154,this.M.ledWarm)
      // Isla cascada Nero Marquina + inducción con aros LED rojos + campana + copas vino + 4 taburetes
      bx(10.45, 0.0, 14.3, 11.72, 0.96, 17.7, NM);
      bx(10.72, 0.96, 15.45, 11.42, 0.985, 16.55, BM);
      ;[[10.92, 15.75], [11.24, 15.75], [10.92, 16.25], [11.24, 16.25]].forEach(([ix, iz]) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.008, 6, 18), this.X.taillightRed);
        ring.rotation.x = Math.PI / 2; ring.position.set(ix, 0.99, iz); k.add(ring);
      });
      bx(10.62, 2.38, 14.95, 11.56, 2.58, 17.05, BM);
      bx(10.68, 2.36, 15.05, 11.50, 2.38, 16.95, this.M.ledWhite, false);
      bx(10.95, 2.58, 15.85, 11.25, 3.20, 16.15, BM);
      ;[14.7, 15.55, 16.45, 17.3].forEach(sz => this.buildBarStool(parent, 12.12, Y, sz, -Math.PI / 2));

      // Comedor 8-10p completamente vestido (manteles, platos, copas, centro mesa velas + lámpara lineal)
      const dt = this.place(parent, 14.85, Y, 16.0);
      this.box(dt, 2.10, 0.07, 4.00, this.M.slateBlack, 0, 0.76, 0);
      ;[-1.15, 1.15].forEach(pz => {
        this.box(dt, 0.10, 0.88, 0.14, BM, 0, 0.37, pz, 0, 0, 0.52);
        this.box(dt, 0.10, 0.88, 0.14, BM, 0, 0.37, pz, 0, 0, -0.52);
      });
      this.cyl(dt, 0.24, 0.16, 0.12, this.M.porcelainW, 0, 0.85, 0);
      ;[-0.55, 0.55].forEach(cz => this.cyl(dt, 0.04, 0.04, 0.14, this.M.ledWarm, 0, 0.86, cz, 0, 0, 0, 12, false));
      for (let i = 0; i < 4; i++) {
        const cz = -1.5 + i * 1.0;
        [-0.72, 0.72].forEach(px => {
          this.box(dt, 0.42, 0.006, 0.30, this.X.leatherBlack, px, 0.80, cz);
          this.cyl(dt, 0.13, 0.11, 0.015, this.M.porcelainW, px, 0.81, cz);
            });
        this.buildDiningChair(parent, 13.45, Y, 14.5 + i * 1.0, Math.PI / 2);
        this.buildDiningChair(parent, 16.25, Y, 14.5 + i * 1.0, -Math.PI / 2);
      }
      this.box(dt, 0.09, 0.06, 2.65, BM, 0, 2.22, 0);
      this.box(dt, 0.06, 0.02, 2.55, this.M.ledWarm, 0, 2.18, 0, 0, 0, 0, false);
      ;[-1.05, 1.05].forEach(cz => this.cyl(dt, 0.006, 0.006, 0.98, BM, 0, 2.71, cz, 0, 0, 0, 6, false));
    }

    buildCinemaLounge(parent, Y) {
      const BM = this.M.blackMetal, FL = this.M.fabricLight, FC = this.M.fabricCharc;
      const g = this.place(parent, 0, Y, 0);
      const bx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(g, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);

      bx(17.9, 0.01, 13.5, 22.9, 0.032, 18.5, FC, false);
      const sofaGrp = new THREE.Group(); g.add(sofaGrp);
      this.reserve('bespoke_minotti_sofa_l', sofaGrp);
      const sbx = (x0, y0, z0, x1, y1, z1, mat, cast = true) =>
        this.box(sofaGrp, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, 0, 0, 0, cast);
      sbx(18.15, 0.06, 13.9, 19.45, 0.26, 18.3, BM);
      sbx(19.45, 0.06, 13.9, 21.45, 0.26, 15.2, BM);
      for (let i = 0; i < 4; i++) {
        const cz = 14.0 + i * 1.06;
        sbx(18.22, 0.26, cz, 19.44, 0.45, cz + 1.00, FL);
        this.box(sofaGrp, 0.24, 0.46, 0.98, FL, 18.34, 0.65, cz + 0.50, 0, 0, -0.14);
        this.box(sofaGrp, 0.14, 0.32, 0.34, i % 2 === 0 ? FC : this.M.kallaxTeal, 18.52, 0.62, cz + 0.50, 0, 0.18, -0.22);
      }
      sbx(19.46, 0.26, 14.0, 21.42, 0.45, 15.16, FL);
      sbx(20.6, 0.45, 14.1, 21.35, 0.51, 15.12, FC); // Manta doblada en chaise-longue
      this.box(sofaGrp, 1.92, 0.44, 0.24, FL, 20.44, 0.65, 14.12, 0.14, 0, 0);
      sbx(18.18, 0.26, 18.22, 19.44, 0.64, 18.42, FL);

      this.cyl(g, 0.58, 0.58, 0.05, this.M.neroMarquina, 21.2, 0.38, 16.5, 0, 0, 0, 28);
      this.cyl(g, 0.22, 0.26, 0.35, BM, 21.2, 0.18, 16.5, 0, 0, 0, 18);
      this.cyl(g, 0.42, 0.42, 0.03, this.M.glassSmoke, 21.75, 0.46, 15.75, 0, 0, 0, 24, false);
      this.cyl(g, 0.03, 0.18, 0.44, BM, 21.75, 0.22, 15.75, 0, 0, 0, 14);
      bx(20.95, 0.405, 16.35, 21.35, 0.46, 16.65, this.M.porcelainW);
      this.cyl(g, 0.045, 0.045, 0.10, this.M.ledWarm, 21.45, 0.46, 16.65, 0, 0, 0, 12, false);

      // Lámpara Arco + Cuadro gran formato en pared Sur salón + Hornacina iluminada + Planta
      const arcGrp = new THREE.Group(); g.add(arcGrp);
      this.reserve('bk_lamp_tubular', arcGrp);
      this.cyl(arcGrp, 0.24, 0.24, 0.12, this.M.neroMarquina, 18.1, 0.06, 18.75);
      this.cyl(arcGrp, 0.02, 0.02, 2.05, this.M.chrome, 18.1, 1.12, 18.75);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.016, 10, 24, Math.PI * 0.65), this.M.chrome);
      arc.position.set(19.05, 2.15, 18.75); arc.rotation.z = 0.55; arcGrp.add(arc);
      this.sph(arcGrp, 0.16, this.M.ledWarm, 19.65, 2.28, 18.75, 1, 0.72, 1, false);
      this.buildFramedArt(parent, 21.231, Y + 1.72, 19.6585, 1.18, 1.09, Math.PI, 'gold');
      this.buildPlanterTree(parent, 23.6, Y, 12.9, 0.85);

      const buildSpeaker = (sx, sz, facingWest) => {
        this.box(g, 0.28, 1.32, 0.30, BM, sx, 0.66, sz);
        const fx = facingWest ? sx - 0.145 : sx + 0.145;
        [0.42, 0.68, 0.94].forEach((hy, i) => this.cyl(g, i === 2 ? 0.055 : 0.085, i === 2 ? 0.055 : 0.085, 0.02, this.M.chrome, fx, hy, sz, 0, 0, Math.PI / 2, 16));
      };
      buildSpeaker(17.75, 14.0, false);
      buildSpeaker(17.75, 18.1, false);
      buildSpeaker(23.95, 13.15, true);
      buildSpeaker(23.95, 18.85, true);
      // Subwoofer + canal central 5.1 + OLED 98" + Chimenea panorámica con cristal y llamas
      this.reserve('bk_sonos_sub', bx(23.85, 0.0, 12.45, 24.30, 0.45, 12.90, BM));
      this.oled(parent,24.38,Y+1.81,16,2.60,-Math.PI/2,'p0_living')
      const sbarG = new THREE.Group(); g.add(sbarG);
      this.reserve('bk_sonos_arc', sbarG);
      this.box(sbarG, 0.27, 0.10, 1.20, BM, 24.245, 0.95, 16.0);
      for(let j=0;j<20;j++)this.box(sbarG,0.008,0.071,0.01,this.X.leatherBlack,24.108,0.948,15.445+j*.058);
      bx(23.92, 0.34, 14.25, 24.38, 0.70, 17.75, this.M.neroMarquina);
      bx(23.96, 0.70, 15.05, 24.18, 0.76, 16.95, BM);
      for(let j=0;j<34;j++){
        const z=15.12+.053*j
        this.flame(g,24.054+.013*Math.sin(16*j),.757,z,.095+.062*Math.sin(.63*j)**2+.035*Math.cos(4*j),j)
        for(let i=0;i<2;i++)this.sph(g,.034,this.X.rubberTire,24.01+.095*i,.764,z,1.19,.47,1.23)
      }
      bx(23.93, 0.70, 15.00, 23.95, 0.92, 17.00, this.M.glassClear, false);
      // Iluminación techo foseado + 8 focos empotrados en el eje de 18m!
      this.addCeilingCoveAndDownlights(parent, 6.8, 24.4, Y + 3.20, 12.4, 19.6, this.M.ledWarm, [
        [9.0, 15.8], [12.0, 15.8], [14.8, 14.0], [14.8, 18.0], [19.5, 14.5], [19.5, 17.5], [22.8, 15.8]
      ]);
    }

    // ==================== 9. SÓTANO -1: CLUB VIP (BILLAR, PING-PONG, FUTBOLÍN, PINBALL, AJEDREZ 3D, DIANA, DJ, BAR) + GYM ====================
    buildBasementClub(parent, Y, H) {
      const BM = this.M.blackMetal, CH = this.M.chrome, NM = this.M.neroMarquina;
      // Billar 9 pies + triángulo bolas + tacos + lámpara 3 tulipas
      const pt = this.place(parent, 6.85, Y, 12.3);
      this.box(pt, 2.86, 0.18, 1.62, BM, 0, 0.78, 0);
      this.box(pt, 2.58, 0.04, 1.34, this.M.feltPool, 0, 0.875, 0);
      ;[[-1.12, -0.58], [1.12, -0.58], [-1.12, 0.58], [1.12, 0.58]].forEach(([lx, lz]) => this.cyl(pt, 0.075, 0.05, 0.70, BM, lx, 0.35, lz));
      ;[[-1.29, -0.67], [0, -0.69], [1.29, -0.67], [-1.29, 0.67], [0, 0.69], [1.29, 0.67]].forEach(([px, pz]) => this.cyl(pt, 0.055, 0.055, 0.05, this.X.rubberTire, px, 0.88, pz));
      const ballCols = [this.X.caliperRed, this.X.kevlarYellow, this.X.bottleBlue, this.M.ledOrange, this.M.ledPurple, this.M.blackMetal];
      let bIdx = 0;
      for (let row = 0; row < 5; row++) {
        for (let k = 0; k <= row; k++) this.sph(pt, 0.032, ballCols[(bIdx++) % ballCols.length], 0.42 + row * 0.062, 0.925, (k - row / 2) * 0.068);
      }
      this.sph(pt, 0.032, this.M.porcelainW, -0.78, 0.925, 0.04);
      this.cyl(pt, 0.008, 0.016, 1.45, this.M.woodDark, -0.25, 0.91, 0.72, 0, 0.08, Math.PI / 2);
      this.cyl(pt, 0.015, 0.015, 1.75, BM, 0, 2.24, 0, 0, 0, Math.PI / 2, 10, false);
      ;[-0.65, 0, 0.65].forEach(sx => {
        this.cyl(pt, 0.06, 0.18, 0.16, BM, sx, 2.16, 0, 0, 0, 0, 16, false);
        this.sph(pt, 0.06, this.M.ledWarm, sx, 2.10, 0, 1, 1, 1, false);
      });

      // Ping-Pong negro + líneas + red
      const pp = this.place(parent, 10.55, Y, 12.25);
      this.box(pp, 2.74, 0.05, 1.52, BM, 0, 0.76, 0);
      this.box(pp, 2.70, 0.008, 0.025, this.M.porcelainW, 0, 0.788, 0);
      this.box(pp, 2.70, 0.008, 0.025, this.M.porcelainW, 0, 0.788, 0.74);
      this.box(pp, 2.70, 0.008, 0.025, this.M.porcelainW, 0, 0.788, -0.74);
      this.box(pp, 0.012, 0.16, 1.62, this.X.goalNet, 0, 0.86, 0, 0, 0, 0, false);
      ;[-0.95, 0.95].forEach(lx => {
        this.box(pp, 0.06, 0.76, 0.06, BM, lx, 0.38, -0.58, 0, 0, lx < 0 ? 0.18 : -0.18);
        this.box(pp, 0.06, 0.76, 0.06, BM, lx, 0.38, 0.58, 0, 0, lx < 0 ? 0.18 : -0.18);
      });

      // Futbolín profesional
      const fb = this.place(parent, 7.1, Y, 15.0);
      this.box(fb, 1.52, 0.24, 0.82, BM, 0, 0.78, 0);
      this.box(fb, 1.38, 0.04, 0.70, this.M.feltPool, 0, 0.84, 0);
      ;[[-0.64, -0.34], [0.64, -0.34], [-0.64, 0.34], [0.64, 0.34]].forEach(([lx, lz]) => this.box(fb, 0.07, 0.68, 0.07, CH, lx, 0.34, lz));
      for (let r = 0; r < 6; r++) {
        const rx = -0.50 + r * 0.20;
        this.cyl(fb, 0.009, 0.009, 1.15, CH, rx, 0.88, 0, Math.PI / 2, 0, 0, 8);
        [-0.18, 0, 0.18].forEach(pz => this.box(fb, 0.035, 0.10, 0.035, r % 2 === 0 ? this.X.caliperRed : this.M.porcelainW, rx, 0.86, pz));
      }

      // 2 Pinballs inclinados
      ;[[9.85, this.M.pinLight], [11.05, this.M.ledBlue]].forEach(([px, glow]) => {
        const pb = this.place(parent, px, Y, 15.0);
        [[-0.28, -0.56], [0.28, -0.56], [-0.28, 0.56], [0.28, 0.56]].forEach(([lx, lz]) => this.cyl(pb, 0.018, 0.014, 0.72, CH, lx, 0.36, lz));
        this.box(pb, 0.66, 0.32, 1.30, BM, 0, 0.86, 0, 0.08, 0, 0);
        this.box(pb, 0.58, 0.02, 1.20, glow, 0, 1.03, 0, 0.08, 0, 0, false);
        this.box(pb, 0.72, 0.74, 0.24, BM, 0, 1.44, -0.54);
        this.box(pb, 0.64, 0.64, 0.02, glow, 0, 1.44, -0.41, 0, 0, 0, false);
      });

      // Mesa de Ajedrez 3D mármol y latón con piezas + 2 sillones club + Diana de Dardos en pared!
      const ch = this.place(parent, 12.2, Y, 15.0);
      this.box(ch, 0.82, 0.06, 0.82, NM, 0, 0.74, 0);
      this.cyl(ch, 0.09, 0.16, 0.72, this.M.brass, 0, 0.36, 0);
      chess(this,ch)
      // Diana profesional en mueble madera oscura pared Norte
      const db = this.place(parent, 12.3, Y + 1.68, 10.76);
      this.reserve('ph_dartboard', db);
      this.box(db, 0.72, 0.72, 0.08, this.M.woodDark, 0, 0, 0);
      this.cyl(db, 0.26, 0.26, 0.05, BM, 0, 0, 0.05, Math.PI / 2, 0, 0, 22);
      this.cyl(db, 0.17, 0.17, 0.055, this.X.caliperRed, 0, 0, 0.052, Math.PI / 2, 0, 0, 20);
      this.cyl(db, 0.09, 0.09, 0.06, this.M.feltPool, 0, 0, 0.054, Math.PI / 2, 0, 0, 18);
      this.cyl(db, 0.03, 0.03, 0.065, this.X.caliperRed, 0, 0, 0.056, Math.PI / 2, 0, 0, 12);
      this.buildFramedArt(parent, 8.6, Y + 1.65, 10.7415, 1.5, 0.95, 0, 'teal');

      // Cabina DJ + Bola Disco + Barra Nero Marquina + botellero + nevera cristal + neón VIP!
      const dj = this.place(parent, 3.55, Y, 13.2, Math.PI / 2);
      this.box(dj, 2.65, 1.04, 0.92, BM, 0, 0.52, 0);
      this.box(dj, 2.55, 0.06, 0.04, this.M.ledPurple, 0, 0.82, 0.47, 0, 0, 0, false);
      const djDeckG = new THREE.Group(); dj.add(djDeckG);
      this.reserve('bespoke_dj_deck', djDeckG);
      ;[-0.62, 0.62].forEach(tx => {
        this.box(djDeckG, 0.44, 0.06, 0.38, this.X.leatherBlack, tx, 1.07, 0);
        this.cyl(djDeckG, 0.15, 0.15, 0.025, CH, tx, 1.11, 0, 0, 0, 0, 20);
      });
      this.box(djDeckG, 0.46, 0.07, 0.40, BM, 0, 1.08, 0);
      this.box(djDeckG, 0.38, 0.015, 0.28, this.M.ledBlue, 0, 1.12, 0, 0, 0, 0, false);
      const facet=this.M.mirror.clone()
      facet.flatShading=true;facet.roughness=.08
      this.ball=this.mesh(dj,new THREE.IcosahedronGeometry(.28,4),facet,0,2.30,.95)
      this.cyl(dj, 0.012, 0.012, 0.55, CH, 0, 2.58, 0.95);
      const bar = this.place(parent, 0, Y, 0);
      this.box(bar, 2.9, 1.05, 0.78, BM, 4.35, 0.525, 16.58);
      this.box(bar, 3.0, 0.07, 0.86, NM, 4.35, 1.085, 16.58);
      this.box(bar, 0.78, 1.05, 2.05, BM, 5.40, 0.525, 17.98);
      this.box(bar, 0.86, 0.07, 2.12, NM, 5.40, 1.085, 17.98);
      this.cyl(bar, 0.03, 0.04, 0.32, CH, 4.35, 1.24, 16.58); // Tirador cerveza cromado
      for(let j=0;j<20;j++)this.box(bar,.069,.874,.044,this.M.woodDark,2.983+j*.144,.56,16.181)
      for(let j=0;j<14;j++)this.box(bar,.044,.874,.069,this.M.woodDark,5.796,.56,17.028+j*.144)
      this.box(bar,2.86,.016,.03,this.M.ledWarm,4.35,.979,16.159)
      this.box(bar,.03,.016,2.016,this.M.ledWarm,5.818,.979,17.978)
      this.cyl(bar,.026,.026,2.73,this.M.brass,4.34,.265,16.02,0,0,Math.PI/2)
      for(const x of [3.18,4.35,5.55])this.cyl(bar,.019,.019,.168,this.M.brass,x,.265,16.098,Math.PI/2)
      ;[1.25, 1.68, 2.10].forEach((sy, r) => {
        this.box(bar, 0.32, 0.03, 2.2, BM, 2.72, sy, 18.0);
        this.box(bar, 0.02, 0.02, 2.1, this.M.ledWarm, 2.58, sy - 0.03, 18.0, 0, 0, 0, false);
        const bmats = [this.X.bottleAmber, this.X.bottleGreen, this.X.bottleBlue, this.M.porcelainW];
        for (let b=0;b<8;b++){
          const z=17.08+.259*b,mat=bmats[(b+r)%4],h=.186+.025*Math.cos(b+r)
          this.cyl(bar,.047,.048,h,mat,2.722,sy+.015+h/2,z)
          this.cyl(bar,.019,.047,.043,mat,2.722,sy+h+.036,z)
          this.cyl(bar,.017,.019,.096,mat,2.722,sy+h+.103,z)
          this.cyl(bar,.019,.019,.025,this.M.brass,2.722,sy+h+.154,z)
          this.cyl(bar,.049,.049,.082,b%3?this.M.porcelainW:BM,2.722,sy+.106,z)
        }
      });
      this.box(bar, 0.04, 0.035, 1.35, this.X.neonPink, 2.58, 2.42, 18.0, 0, 0, 0, false);
      ;[3.5, 4.35, 5.2].forEach(bx => this.buildBarStool(parent, bx, Y, 15.88, Math.PI));
      this.buildBarStool(parent, 6.18, Y, 17.9, -Math.PI / 2);

      // Sofá modular de cinco plazas. Pasillo de acceso libre al este.
      const sl=this.place(parent,0,Y,0),M=this.M
      this.box(sl,4.92,.025,3.03,M.fabricDark,9.24,.024,18.016)
      const clubSofaG = new THREE.Group(); sl.add(clubSofaG);
      this.reserve('bk_sofa_vip_led', clubSofaG);
      for(let j=0;j<5;j++){
        const x=7.49+.904*j
        this.box(clubSofaG,.903,.223,1.07,this.X.leatherBlack,x,.177,18.957)
        this.box(clubSofaG,.892,.194,.83,M.fabricCharc,x,.38,18.815)
        this.box(clubSofaG,.892,.613,.244,M.fabricCharc,x,.592,19.345,-.116)
        if(j!==2)this.mesh(clubSofaG,panel(.429,.418,.191,M.fabricLight,M),j%2?this.X.clothBurgundy:this.X.clothBeige,x+.08,.651,19.087,-.28,.19,.09*j)
      }
      this.box(clubSofaG,.85,.185,1.12,M.fabricCharc,7.503,.377,17.84)
      this.box(clubSofaG,.87,.237,1.125,this.X.leatherBlack,7.503,.171,17.84)
      for(const x of [6.97,11.65])this.box(clubSofaG,.18,.54,1.12,this.X.leatherBlack,x,.351,18.955)
      const clubTblG = new THREE.Group(); sl.add(clubTblG);
      this.reserve('bk_table_glass_modern', clubTblG);
      for(const [x,z,r,h] of [[9.02,17.325,.58,.40],[9.97,17.15,.388,.485]]){
        this.cyl(clubTblG,r*.71,r*.77,h-.036,M.woodDark,x,(h-.036)/2,z)
        this.cyl(clubTblG,r,r,.04,NM,x,h-.02,z)
        this.cyl(clubTblG,r*.985,r*.989,.007,M.brass,x,h-.037,z)
        this.cyl(clubTblG,.064,.067,.124,M.glassSmoke,x+.113,h+.062,z)
        this.cyl(clubTblG,.056,.055,.077,this.X.bottleAmber,x+.113,h+.041,z)
      }
      for(let j=0;j<32;j++)this.box(sl,.093,2.45,.039,M.woodDark,7.102+j*.144,1.417,19.638)
      this.buildFramedArt(parent,9.349,Y+1.73,19.597,2.16,.94,Math.PI,'teal')
      this.box(sl,4.53,.022,.04,M.ledWarm,9.331,.945,19.60)
      this.addCeilingCoveAndDownlights(parent, 2.6, 13.0, Y + H, 10.8, 19.6, this.M.ledPurple, [[5.5, 12.5], [10.5, 12.5], [5.5, 17.5], [10.5, 17.5]]);
    }

    buildGymEquipment(parent, Y, H) {
      const BM = this.M.blackMetal, CH = this.M.chrome, L = this.X.leatherBlack;
      const tm = this.place(parent, 21.4, Y, 11.65, -Math.PI / 2);
      this.reserve('bespoke_gym_treadmill', tm);
      this.box(tm, 0.88, 0.18, 1.95, BM, 0, 0.11, 0);
      this.box(tm, 0.62, 0.02, 1.52, this.X.rubberTire, 0, 0.21, 0.12);
      ;[-0.38, 0.38].forEach(hx => this.box(tm, 0.06, 1.15, 0.09, BM, hx, 0.72, -0.78, -0.18, 0, 0));
      this.box(tm, 0.84, 0.34, 0.10, BM, 0, 1.30, -0.90, -0.52, 0, 0);
      this.box(tm, 0.48, 0.24, 0.02, this.X.screenGaming, 0, 1.32, -0.84, -0.52, 0, 0, false);

      const sb = this.place(parent, 21.2, Y, 13.75, -Math.PI / 2);
      this.reserve('bespoke_gym_bike', sb);
      this.box(sb, 0.56, 0.06, 1.18, BM, 0, 0.06, 0);
      this.cyl(sb, 0.24, 0.24, 0.07, CH, 0, 0.48, -0.34, 0, 0, Math.PI / 2, 20);
      this.cyl(sb, 0.03, 0.03, 0.75, BM, 0, 0.62, 0.28, -0.22, 0, 0);
      this.box(sb, 0.16, 0.07, 0.26, L, 0, 0.98, 0.35);
      this.cyl(sb, 0.03, 0.03, 0.78, BM, 0, 0.72, -0.30, 0.20, 0, 0);
      this.box(sb, 0.44, 0.04, 0.22, L, 0, 1.08, -0.24);

      const bp = this.place(parent, 17.5, Y, 12.6, 0);
      this.box(bp, 0.38, 0.10, 1.35, L, 0, 0.46, 0.12);
      this.box(bp, 0.08, 0.42, 1.10, BM, 0, 0.21, 0.12);
      ;[-0.58, 0.58].forEach(ux => this.box(bp, 0.07, 1.35, 0.07, BM, ux, 0.68, -0.45));
      this.cyl(bp, 0.018, 0.018, 2.20, CH, 0, 1.15, -0.45, 0, 0, Math.PI / 2, 12);
      ;[-0.86, -0.78, 0.78, 0.86].forEach((dx, i) => this.cyl(bp, 0.22 - (i % 2) * 0.03, 0.22 - (i % 2) * 0.03, 0.045, i % 2 === 0 ? this.X.caliperRed : this.X.rubberTire, dx, 1.15, -0.45, 0, 0, Math.PI / 2, 20));

      const cc = this.place(parent, 14.35, Y, 13.5, Math.PI / 2);
      ;[-1.05, 1.05].forEach(cx => {
        this.box(cc, 0.10, 2.28, 0.10, BM, cx, 1.14, 0);
        this.box(cc, 0.40, 1.15, 0.24, this.M.fabricCharc, cx, 0.75, -0.18);
      });
      this.box(cc, 2.20, 0.10, 0.12, BM, 0, 2.24, 0);
      this.cyl(cc, 0.02, 0.02, 1.2, CH, 0, 2.15, 0.12, 0, 0, Math.PI / 2);

      const dr = this.place(parent, 18.8, Y, 10.65);
      this.reserve('bespoke_gym_dumbbells', dr);
      this.box(dr, 2.40, 0.82, 0.45, BM, 0, 0.41, 0);
      for (let i = 0; i < 6; i++) {
        const dx = -0.95 + i * 0.38;
        this.cyl(dr, 0.075, 0.075, 0.28, this.X.rubberTire, dx, 0.86, 0, Math.PI / 2);
        this.cyl(dr, 0.02, 0.02, 0.32, CH, dx, 0.86, 0, Math.PI / 2);
      }
      // Saco boxeo + Dispensador agua fría con garrafa azul + esterillas yoga + TV deportiva + vigas LED 4000K!
      const bag = this.place(parent, 15.2, Y, 15.6);
      this.cyl(bag,.075,.075,.035,BM,0,H-.015,0)
      this.cyl(bag, 0.012, 0.012, 0.85, CH, 0, 2.40, 0);
      this.cyl(bag, 0.20, 0.20, 1.25, L, 0, 1.45, 0, 0, 0, 0, 18);
      const wd = this.place(parent, 22.5, Y, 16.2);
      this.box(wd, 0.42, 0.96, 0.42, BM, 0, 0.48, 0);
      this.cyl(wd, 0.15, 0.15, 0.48, this.X.waterJug, 0, 1.20, 0, 0, 0, 0, 16, false);
      this.box(this.place(parent, 19.6, Y + 0.02, 15.3), 1.85, 0.025, 0.72, this.M.kallaxTeal, 0, 0, 0, 0, 0, 0, false); // Esterilla
      this.oled(parent,18.2,Y+1.65,16.89,2.24,Math.PI,'bm_gym')
      this.addCeilingCoveAndDownlights(parent, 13.4, 23.2, Y + H, 10.2, 16.8, this.M.ledWhite, [[15.5, 13.5], [18.5, 13.5], [21.5, 13.5]]);
    }

    // ==================== 10. MEGA SUITE P+2 (DORMITORIO, VESTIDOR 100% CONTINUO, MEGA TERRAZA) ====================
    buildMasterBedroom(parent, Y, H) {
      const BM = this.M.blackMetal, FC = this.M.fabricCharc, WH = this.M.porcelainW;
      const g = this.place(parent, 11.25, Y, 19.22);
      this.box(g, 4.00, 2.36, 0.09, FC, 0, 1.18, -0.04);
      for (let rx = -1.90; rx <= 1.90; rx += 0.18) this.box(g, 0.11, 2.30, 0.045, this.M.fabricDark, rx, 1.18, -0.10);
      this.box(g, 4.06, 0.04, 0.04, this.M.ledWarm, 0, 2.38, -0.02, 0, 0, 0, false);
      // Alfombra gran formato + Cama Super-King 200×200 + edredón + manta + 4 almohadas
      this.box(g, 3.6, 0.02, 3.2, this.M.fabricLight, 0, 0.01, -1.5, 0, 0, 0, false);
      const bedGrp = new THREE.Group(); g.add(bedGrp);
      this.reserve('bespoke_master_bed', bedGrp);
      this.box(bedGrp, 2.22, 0.34, 2.28, FC, 0, 0.17, -1.24);
      this.box(bedGrp, 2.04, 0.24, 2.08, WH, 0, 0.44, -1.22);
      this.box(bedGrp, 2.12, 0.12, 0.72, this.M.fabricDark, 0, 0.54, -1.96);
      ;[-0.52, 0.52].forEach(px => {
        this.box(bedGrp, 0.76, 0.22, 0.42, WH, px, 0.64, -0.44, 0.22, 0, 0);
        this.box(bedGrp, 0.54, 0.18, 0.28, FC, px, 0.62, -0.66, 0.32, 0, 0);
      });
      ;[-1.58, 1.58].forEach(nx => {
        this.box(g, 0.62, 0.22, 0.46, BM, nx, 0.45, -0.34);
        this.cyl(g, 0.008, 0.008, 1.85, BM, nx, 2.08, -0.36, 0, 0, 0, 8, false);
        this.sph(g, 0.11, this.M.ledWarm, nx, 1.15, -0.36, 1, 1, 1, false);
      });
      this.oled(parent,11.25,Y+1.66,11.94,2.38,0,'p2_master')
      const tv=this.place(parent,11.25,Y,11.965)
      this.box(tv, 2.85, 0.30, 0.42, this.M.neroMarquina, 0, 0.56, 0.18);
      this.reserve('bk_sonos_arc', this.box(tv, 1.25, 0.08, 0.12, BM, 0, 0.75, 0.15)); // Barra sonido
      const rc = this.place(parent, 13.7, Y, 14.0, -0.75);
      this.reserve('bk_armchair_calin', rc);
      this.cyl(rc,.23,.23,.097,BM,0,.044,0)
      this.cyl(rc, 0.36, 0.32, 0.32, this.M.fabricLight, 0, 0.24, 0);
      this.box(rc, 0.72, 0.52, 0.18, this.M.fabricLight, 0, 0.56, -0.28, -0.18, 0, 0);
      this.cyl(rc, 0.24, 0.24, 0.30, this.M.fabricLight, 0, 0.16, 0.68);
      this.buildFramedArt(parent, 7.9315, Y + 1.70, 17.5, 1.25, 1.05, Math.PI / 2, 'mono');
      this.buildPlanterTree(parent, 14.1, Y, 12.6, 0.80);
      this.addCeilingCoveAndDownlights(parent, 8.0, 14.8, Y + H, 12.0, 19.2, this.M.ledWarm, [[9.8, 14.2], [12.8, 14.2], [9.8, 17.6], [12.8, 17.6]]);
    }

    buildUDressingRoom(parent, Y, H) {
      // Armarios continuos 100% EN AMBOS LADOS (la nueva ventanita alta Sur Y+1.80..Y+2.65 NO quita ni un cm de armario!)
      const BM = this.M.blackMetal, clothMats = [this.M.porcelainW, this.X.clothNavy, this.M.fabricCharc, this.X.clothBeige, this.X.clothBurgundy];
      const buildWardrobeModule = (x0, x1, zBack, facingSouth, maxH = 2.75) => {
        const w = x1 - x0;
        const g = this.place(parent, (x0 + x1) / 2, Y, zBack + (facingSouth ? 0.32 : -0.32));
        this.box(g,w,maxH,.035,this.M.wallDarkAv,0,maxH/2,facingSouth?-.3:.3)
        for(let i=0,n=Math.ceil(w/1.1);i<=n;i++)this.box(g,.022,maxH,.61,BM,-w/2+i*w/n,maxH/2,0)
        for(let i=0;i<Math.floor(w/.21);i++)this.reserve('kh_sneaker', this.sph(g,.08,i%3?this.X.leatherBlack:this.X.clothBeige,-w/2+.13+i*.21,.515,0,.79,1,1.9))
        const dir = facingSouth ? 1 : -1;
        wardrobe(this,g,w,maxH,clothMats);
        [0.42, 0.80, maxH - 0.30].forEach(sy => {
          this.box(g, w - 0.08, 0.03, 0.56, BM, 0, sy, 0);
          this.box(g, w - 0.12, 0.015, 0.02, this.M.ledWarm, 0, sy - 0.02, dir * 0.22, 0, 0, 0, false);
        });
        const pane=this.box(g,w-.04,maxH-.08,.025,this.M.glassSmoke,0,maxH/2,dir*.32,0,0,0,false)
        this.closets.push({pane,x:(x0+x1)/2,z:zBack+dir*.64,dir,w})
      };
      // Norte: armarios completos respetando puerta X=8.0..9.1
      buildWardrobeModule(4.3, 7.8, 19.52, true, 2.75);
      buildWardrobeModule(9.3, 10.95, 19.52, true, 2.75);
      // Sur: 100% armarios continuos (altos 2.75m a ambos lados + 1.70m bajo ventana simétrica 4.65..7.65 = gran almacenaje y simetría!)
      buildWardrobeModule(4.21, 4.60, 24.85, false, 2.75);
      buildWardrobeModule(4.60, 7.70, 24.85, false, 1.70);
      buildWardrobeModule(7.70, 10.95, 24.85, false, 2.75);

      const isl = this.place(parent, 7.3, Y, 22.2);
      this.box(isl, 2.60, 0.88, 1.18, this.M.calacatta, 0, 0.44, 0);
      this.box(isl, 2.42, 0.06, 1.00, this.X.leatherBlack, 0, 0.90, 0);
      for (let i = 0; i < 6; i++) {
        this.reserve('bk_watch_rolex',
          this.cyl(isl, 0.045, 0.045, 0.035, this.M.brass, -0.88 + i * 0.35, 0.95, -0.20, 0, 0, 0, 12),
          this.cyl(isl, 0.045, 0.045, 0.035, this.M.chrome, -0.88 + i * 0.35, 0.95, 0.20, 0, 0, 0, 12));
      }
      this.box(isl, 2.58, 0.14, 1.16, this.M.glassClear, 0, 0.98, 0, 0, 0, 0, false);
      // Puff terciopelo junto a isla + Gran espejo suelo-techo frontal
      this.reserve('bk_pouf_boucle', this.cyl(this.place(parent, 5.1, Y, 22.2), 0.32, 0.30, 0.44, this.M.fabricCharc, 0, 0.22, 0));
      const mir = this.place(parent, 3.80, Y, 22.2);
      this.box(mir, 0.05, 2.82, 2.90, this.M.mirror, 0, 1.41, 0);
      this.box(mir, 0.08, 2.86, 0.10, BM, 0.02, 1.43, -1.48);
      this.box(mir, 0.08, 2.86, 0.10, BM, 0.02, 1.43, 1.48);
      this.box(mir, 0.03, 2.78, 0.04, this.M.ledWarm, 0.04, 1.41, -1.42, 0, 0, 0, false);
      this.box(mir, 0.03, 2.78, 0.04, this.M.ledWarm, 0.04, 1.41, 1.42, 0, 0, 0, false);
      this.addCeilingCoveAndDownlights(parent, 3.8, 11.0, Y + H, 19.6, 24.8, this.M.ledWarm, [[5.6, 22.2], [7.3, 22.2], [9.4, 22.2]]);
    }

    // ==================== 11. EXTERIORES DE LUJO ====================
    buildSunLounger(parent, x, y, z, rotY = 0) {
      const g = this.place(parent, x, y, z, rotY);
      this.reserve('bespoke_kettal_lounger', g);
      const BM = this.M.blackMetal, FL = this.M.fabricLight;
      this.box(g, 2.08, 0.06, 0.78, BM, 0, 0.26, 0);
      ;[[-0.86, -0.34], [0.86, -0.34], [-0.86, 0.34], [0.86, 0.34]].forEach(([lx, lz]) => this.box(g, 0.05, 0.24, 0.05, BM, lx, 0.12, lz));
      this.box(g, 1.38, 0.09, 0.72, FL, 0.30, 0.33, 0);
      this.box(g, 0.72, 0.09, 0.72, FL, -0.66, 0.50, 0, 0, 0, -0.48);
      this.box(g, 0.22, 0.10, 0.52, this.M.fabricCharc, -0.84, 0.64, 0, 0, 0, -0.48);
      return g;
    }

    buildPlanterTree(parent, x, y, z, scale = 1.0) {
      const g = this.place(parent, x, y, z);
      g.scale.setScalar(scale);
      this.box(g,.77,.013,.77,this.X.oliveTrunk,0,.622,0)
      for(const d of [-.4,.4]){
        this.box(g,.82,.026,.02,this.M.blackMetal,0,.627,d)
        this.box(g,.02,.026,.78,this.M.blackMetal,d,.627,0)
      }
      this.box(g, 0.82, 0.62, 0.82, this.M.slateBlack, 0, 0.31, 0);
      this.cyl(g, 0.06, 0.10, 0.85, this.X.oliveTrunk, 0, 0.95, 0, 0.08, 0, 0.05, 10);
      tree(this,g);return g;
    }

    buildFootballGoal(parent, x, y, z) {
      const g = this.place(parent, x, y, z);
      const W = this.M.porcelainW;
      this.cyl(g, 0.045, 0.045, 1.85, W, 0, 0.925, -1.50);
      this.cyl(g, 0.045, 0.045, 1.85, W, 0, 0.925, 1.50);
      this.cyl(g, 0.045, 0.045, 3.04, W, 0, 1.85, 0, Math.PI / 2);
      ;[-1.50, 1.50].forEach(sz => {
        this.cyl(g, 0.032, 0.032, 1.15, W, 0.56, 0.04, sz, 0, 0, Math.PI / 2);
        this.cyl(g, 0.032, 0.032, 2.05, W, 0.58, 0.94, sz, 0, 0, 0.52);
      });
      this.cyl(g, 0.032, 0.032, 3.04, W, 1.12, 0.04, 0, Math.PI / 2);
      this.box(g, 0.02, 1.85, 3.00, this.X.goalNet, 1.05, 0.92, 0, 0, 0, 0.25, false);
      this.box(g, 1.05, 1.85, 0.02, this.X.goalNet, 0.55, 0.92, -1.50, 0, 0, 0, false);
      this.box(g, 1.05, 1.85, 0.02, this.X.goalNet, 0.55, 0.92, 1.50, 0, 0, 0, false);
      const ball=this.sph(g,.139,W,-2.4,.118,.35)
      const points=new THREE.DodecahedronGeometry(.14).attributes.position
      for(let j=0;j<points.count;j+=9){
        const normal=new THREE.Vector3()
        for(let i=0;i<9;i++)normal.add(new THREE.Vector3().fromBufferAttribute(points,j+i))
        normal.normalize()
        const hex=this.mesh(ball,new THREE.CircleGeometry(.032,5),this.M.blackMetal,...normal.clone().multiplyScalar(.139).toArray())
        hex.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal)
      }
      return g;
    }

    buildFirePitAndTerraceLounge(parent, Y) {
      const FL = this.M.fabricLight, FC = this.M.fabricCharc, NM = this.M.neroMarquina;
      const s = this.place(parent, 18.4, Y, 15.6);
      this.box(s, 3.4, 0.02, 4.6, FC, -0.6, 0.01, 0, 0, 0, 0, false); // Alfombra exterior
      const tSofa = new THREE.Group(); s.add(tSofa);
      this.reserve('bespoke_terrace_sofa_l', tSofa);
      this.box(tSofa, 1.15, 0.38, 4.20, FL, 0.45, 0.22, 0);
      this.box(tSofa, 0.24, 0.42, 4.20, FL, 0.94, 0.60, 0);
      this.box(tSofa, 1.85, 0.38, 1.05, FL, -0.55, 0.22, -1.58);
      this.box(tSofa, 1.85, 0.42, 0.24, FL, -0.55, 0.60, -2.02);
      ;[-1.4, -0.4, 0.6, 1.4].forEach(pz => this.box(tSofa, 0.16, 0.32, 0.36, FC, 0.72, 0.58, pz, 0, 0.15, -0.20));
      const fp = this.place(parent, 16.55, Y, 15.8);
      this.box(fp, 1.02, 0.48, 1.68, NM, 0, 0.24, 0);
      this.box(fp, 0.48, 0.05, 1.05, this.M.blackMetal, 0, 0.49, 0);
      for(let i=0;i<22;i++){
        this.flame(fp,.078*Math.cos(14*i),.509,-.45+i*.042,.125+.117*Math.cos(7*i)**2,i)
        this.sph(fp,.058,this.X.rubberTire,.149*Math.sin(11*i),.52,-.45+i*.042,1.31,.44,1)
      }
      this.box(fp, 0.58, 0.18, 1.15, this.M.glassClear, 0, 0.58, 0, 0, 0, 0, false);
      // Farolillos cálidos + 3 Tumbonas ergonómicas + mesitas auxiliares + olivos
      ;[[15.5, 13.0], [15.5, 18.2]].forEach(([lx, lz]) => {
        const ln = this.place(parent, lx, Y, lz);
        for(const y of [.023,.437])this.box(ln,.26,.046,.26,this.M.blackMetal,0,y,0)
        for(const i of [-.117,.117])for(const j of [-.117,.117])this.box(ln,.015,.39,.015,this.M.blackMetal,i,.23,j)
        this.box(ln,.231,.375,.231,this.M.glassClear,0,.23,0)
        this.cyl(ln,.088,.09,.062,this.M.brass,0,.073,0)
        this.mesh(ln,new THREE.TorusGeometry(.045,.006,6,24),this.M.brass,0,.482,0)
        this.cyl(ln, 0.07, 0.07, 0.22, this.M.ledWarm, 0, 0.20, 0, 0, 0, 0, 12, false);
      });
      ;[12.6, 14.5, 16.4].forEach(tz => this.buildSunLounger(parent, 23.4, Y, tz, 0));
      this.buildPlanterTree(parent, 25.4, Y, 12.4, 0.85);
      this.buildPlanterTree(parent, 25.4, Y, 18.7, 0.85);
    }

    buildBBQKitchenAndPorch(parent, Y) {
      const BM = this.M.blackMetal, NM = this.M.neroMarquina, CH = this.M.chrome;
      const g = this.place(parent, 9.6, Y, 11.05);
      this.box(g, 3.60, 0.90, 0.90, NM, 0, 0.45, 0);
      this.reserve('bespoke_bbq_grill',
        this.box(g, 1.15, 0.22, 0.64, BM, -0.20, 1.01, 0),
        this.box(g, 1.00, 0.06, 0.50, this.M.fireGlow, -0.20, 1.13, 0, 0, 0, 0, false),
        this.box(g, 1.15, 0.38, 0.06, CH, -0.20, 1.28, -0.28, -0.35, 0, 0));
      this.cyl(g, 0.015, 0.015, 0.32, BM, 1.15, 1.06, -0.15);
      this.box(g, 0.72, 0.74, 0.04, this.M.glassSmoke, 1.15, 0.42, 0.46, 0, 0, 0, false);
      const t = this.place(parent, 14.6, Y, 10.1);
      this.box(t, 3.10, 0.07, 1.38, this.M.slateBlack, 0, 0.74, 0);
      ;[[-1.35, -0.55], [1.35, -0.55], [-1.35, 0.55], [1.35, 0.55]].forEach(([lx, lz]) => this.box(t, 0.07, 0.72, 0.07, BM, lx, 0.36, lz));
      ;[-0.95, 0, 0.95].forEach(cx => {
        this.buildDiningChair(parent, 14.6 + cx, Y, 9.15, 0);
        this.buildDiningChair(parent, 14.6 + cx, Y, 11.05, Math.PI);
      });
      const cs = this.place(parent, 20.0, Y, 10.35);
      this.reserve('bk_sofa_cotton', cs);
      this.box(cs, 3.4, 0.38, 1.00, this.M.fabricLight, 0, 0.22, -0.55);
      this.box(cs, 3.4, 0.40, 0.24, this.M.fabricLight, 0, 0.58, -0.96);
      this.box(cs, 1.0, 0.38, 1.25, this.M.fabricLight, 1.2, 0.22, 0.55);
      this.box(cs, 1.3, 0.34, 0.75, NM, -0.2, 0.17, 0.50);
    }

    // ==================== 12. EXTRAS DE HIPERDETALLE v4 (APLIQUES, HORNACINAS, VINILOS, CLUB, GYM, PISCINA) ====================
    buildWallSconce(parent, x, y, z, rotY = 0) {
      // Aplique exterior arquitectónico cilindro negro con doble lente cálida arriba/abajo!
      const g = this.place(parent, x, y, z, rotY);
      this.box(g,.072,.118,.10,this.M.blackMetal,0,0,-.013)
      this.cyl(g, 0.048, 0.048, 0.28, this.M.blackMetal, 0, 0, 0.055, 0, 0, 0, 14, false);
      this.cyl(g, 0.044, 0.044, 0.025, this.M.ledWarm, 0, 0.145, 0.055, 0, 0, 0, 12, false);
      this.cyl(g, 0.044, 0.044, 0.025, this.M.ledWarm, 0, -0.145, 0.055, 0, 0, 0, 12, false);
      return g;
    }

    buildLivingNiches(parent, x, y, z) {
      // Librería / hornacinas iluminadas de diseño en pared Sur Salón con esculturas, libros y planta
      const g = this.place(parent, x, y, z);
      const M=this.M
      this.box(g,2.25,2.53,.031,M.slateBlack,0,1.265,.113)
      for(const side of [-1,1])this.box(g,.036,2.53,.36,M.woodDark,side*1.107,1.265,-.052)
      for(const [j,l] of [.074,.525,1.018,1.508,2.004,2.502].entries()){
        this.box(g,2.194,.036,.34,M.woodDark,0,l,-.063)
        if(j)this.box(g,2.156,.009,.016,M.ledWarm,0,l-.021,-.207)
        if(j===5)continue
        const side=j%2?1:-1
        for(let i=0;i<8;i++){
          const h=.214+.094*Math.abs(Math.sin(j*23+i*2.7))
          this.box(g,.052,h,.186,[M.fabricLight,M.fabricDark,M.woodDark,M.industrial][(j+i)%4],side*(.981-i*.059),l+.018+h/2,-.091)
          this.box(g,.034,.007,.006,M.brass,side*(.981-i*.059),l+.066,-.185)
        }
        if(j===2||j===4){
          this.box(g,.242,.051,.172,M.blackMetal,-side*.54,l+.043,-.092)
          this.mesh(g,new THREE.TorusGeometry(.124,.024,12,48),j===2?M.brass:M.porcelainW,-side*.54,l+.214,-.089,.046,.33)
        }else{
          for(let k=0;k<2;k++){
           this.cyl(g,.033,.077,.23-.05*k,k?M.blackMetal:M.porcelainW,-side*(.52+.198*k),l+.133-.025*k,-.079)
           this.cyl(g,.042,.043,.018,M.brass,-side*(.52+.198*k),l+.245-.05*k,-.079)
          }
        }
        this.box(g,.325,.043,.218,M.industrial,0,l+.039,-.089)
        this.box(g,.293,.038,.216,M.fabricLight,-.026,l+.079,-.083,0,.135)
      }
      return g;
    }

    buildVinylConsole(parent, x, y, z, rotY = 0) {
      // Consola tocadiscos vinilos + LP girando + caja de discos de colores (Estudio Música!)
      const g = this.place(parent, x, y, z, rotY);
      this.box(g, 1.15, 0.72, 0.44, this.M.woodDark, 0, 0.36, 0);
      this.box(g, 0.46, 0.07, 0.36, this.M.blackMetal, -0.22, 0.755, 0);
      this.cyl(g, 0.15, 0.15, 0.015, this.X.rubberTire, -0.26, 0.80, 0, 0, 0, 0, 20);
      this.cyl(g, 0.05, 0.05, 0.02, this.X.caliperRed, -0.26, 0.805, 0, 0, 0, 0, 14);
      // Caja de vinilos de colores al lado
      this.box(g, 0.36, 0.28, 0.34, this.M.blackMetal, 0.32, 0.86, 0);
      const lpCols = [this.X.caliperRed, this.M.kallaxTeal, this.M.porcelainW, this.M.brass, this.X.bottleBlue];
      for (let i = 0; i < 6; i++) this.box(g, 0.02, 0.30, 0.30, lpCols[i % lpCols.length], 0.18 + i * 0.05, 0.88, 0);
      return g;
    }

    buildMiniFridge(parent, x, y, z, rotY = 0) {
      // Mininevera gaming negra con puerta cristal iluminada en azul/naranja y bebidas!
      const g = this.place(parent, x, y, z, rotY);
      this.box(g, 0.54, 0.84, 0.52, this.M.blackMetal, 0, 0.42, 0);
      this.box(g, 0.44, 0.70, 0.02, this.M.glassSmoke, 0, 0.44, 0.265, 0, 0, 0, false);
      ;[0.24, 0.52].forEach(sy => {
        this.box(g, 0.42, 0.02, 0.36, this.M.ledBlue, 0, sy, 0.04, 0, 0, 0, false);
        [-0.12, 0, 0.12].forEach((cx, i) => this.cyl(g, 0.032, 0.032, 0.14, i % 2 === 0 ? this.X.caliperRed : this.X.bottleBlue, cx, sy + 0.08, 0.12));
      });
      return g;
    }

    buildBoomMic(parent, x, y, z, rotY = 0) {
      // Micrófono de pértiga (boom pole) en pie alto apuntando al set croma!
      const g = this.place(parent, x, y, z, rotY);
      this.cyl(g, 0.015, 0.018, 2.05, this.M.chrome, 0, 1.02, 0);
      this.cyl(g, 0.010, 0.010, 1.65, this.M.blackMetal, 0, 2.15, 0.55, 1.32, 0, 0);
      this.cyl(g, 0.048, 0.048, 0.26, this.M.fabricCharc, 0, 2.34, 1.32, 1.32, 0, 0); // Blimp antiviento
      return g;
    }

    buildClubExtras(parent, Y) {
      // 2 Sillones cuero club junto a mesa ajedrez + Taquera pared + Nevera bebidas iluminada + coctelera!
      ;[[12.2, 14.0, 0], [12.2, 16.0, Math.PI]].forEach(([cx, cz, ry]) => {
        const c = this.place(parent, cx, Y, cz, ry);
        this.reserve('bk_armchair_soave', c);
        this.box(c, 0.68, 0.38, 0.64, this.X.leatherBlack, 0, 0.24, 0);
        this.box(c, 0.68, 0.44, 0.16, this.X.leatherBlack, 0, 0.58, -0.26);
        [-0.30, 0.30].forEach(ax => this.box(c, 0.10, 0.28, 0.58, this.X.leatherBlack, ax, 0.48, 0));
      });
      // Taquera pared Norte con 4 tacos
      const qr = this.place(parent, 5.2, Y + 1.25, 10.75);
      this.box(qr, 0.72, 1.45, 0.06, this.M.woodDark, 0, 0, 0);
      ;[-0.22, -0.07, 0.08, 0.23].forEach(qx => this.cyl(qr, 0.010, 0.016, 1.35, this.X.clothBeige, qx, 0, 0.05));
      // Coctelera + cubitera + nevera cristal bajo barra
      const bt = this.place(parent, 5.38, Y + 1.12, 17.55);
      this.cyl(bt, 0.042, 0.032, 0.22, this.M.chrome, 0, 0.11, 0);
      this.cyl(bt, 0.09, 0.08, 0.18, this.M.chrome, 0, 0.09, 0.36);
      this.buildMiniFridge(parent, 3.35, Y, 17.6, Math.PI / 2);
    }

    buildGymExtras(parent, Y, H) {
      // Kettlebells + Balones medicinales + cesta toallas + 3 vigas acústicas negras con tubos LED 4000K en techo!
      const kg = this.place(parent, 19.6, Y, 14.4);
      ;[-0.30, 0, 0.30].forEach((kx, i) => {
        this.sph(kg, 0.09 + i * 0.018, this.X.rubberTire, kx, 0.10 + i * 0.018, 0);
        const h = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 14, Math.PI), this.M.blackMetal);
        h.position.set(kx, 0.18 + i * 0.03, 0); kg.add(h);
      });
      // Cesta toallas blancas enrolladas junto a dispensador agua
      const tb = this.place(parent, 21.8, Y, 16.25);
      this.cyl(tb, 0.22, 0.18, 0.44, this.M.blackMetal, 0, 0.22, 0);
      ;[-0.07, 0.07].forEach(tx => this.cyl(tb, 0.06, 0.06, 0.28, this.M.porcelainW, tx, 0.46, 0));
      // 3 Vigas negras de techo con LED lineal técnico 4000K
      ;[15.4, 18.4, 21.4].forEach(bx => {
        const bg = this.place(parent, bx, Y + H - 0.10, 13.5);
        this.box(bg, 0.16, 0.16, 6.4, this.M.blackMetal, 0, 0, 0, 0, 0, 0, false);
        this.box(bg, 0.05, 0.02, 6.1, this.M.ledWhite, 0, -0.085, 0, 0, 0, 0, false);
      });
    }

    buildBedroomExtras(parent, Y) {
      // Banco tapizado pie de cama + lámpara arco sillón lectura + jarrones en consola TV
      const bn = this.place(parent, 11.25, Y, 16.15);
      this.reserve('bk_pouf_boucle', bn);
      this.box(bn, 1.65, 0.14, 0.46, this.M.fabricCharc, 0, 0.38, 0);
      ;[-0.72, 0.72].forEach(lx => this.box(bn, 0.04, 0.34, 0.40, this.M.blackMetal, lx, 0.17, 0));
      const dec = this.place(parent, 10.2, Y + 0.72, 12.2);
      this.cyl(dec, 0.06, 0.09, 0.28, this.M.porcelainW, 0, 0.14, 0);
      this.box(dec, 0.28, 0.06, 0.20, this.M.fabricCharc, 2.05, 0.03, 0);
    }

    buildPoolsideExtras(parent) {
      // Mesitas auxiliares con bebidas entre tumbonas + toallero piscina + placa número calle + losas paso Oeste!
      ;[4.15, 5.85].forEach(tz => {
        const st = this.place(parent, 4.3, 0.05, tz);
        this.reserve('bk_table_imperial_black', st);
        this.cyl(st, 0.22, 0.18, 0.42, this.M.slateBlack, 0, 0.21, 0);
        this.cyl(st, 0.035, 0.028, 0.13, this.X.bottleBlue, 0.04, 0.48, 0.03, 0, 0, 0, 10, false);
      });
      // Toallero exterior junto a ducha piscina
      const tr = this.place(parent, 25.1, 0.05, 6.1);
      ;[-0.25, 0.25].forEach(tx => this.cyl(tr, 0.018, 0.018, 1.15, this.M.blackMetal, tx, 0.58, 0));
      this.cyl(tr, 0.014, 0.014, 0.54, this.M.blackMetal, 0, 1.12, 0, 0, 0, Math.PI / 2);
      this.box(tr, 0.36, 0.46, 0.06, this.M.porcelainW, 0, 0.90, 0.02);
      // Placa retroiluminada número villa junto a puerta peatonal Sur
      const np = this.place(parent, 14.15, 1.55, 34.06);
      this.box(np, 0.52, 0.26, 0.03, this.M.blackMetal, 0, 0, 0);
      this.box(np, 0.56, 0.30, 0.015, this.M.ledWarm, 0, 0, -0.015, 0, 0, 0, false);
      // Losas flotantes de paso lateral Oeste hacia piscina
      for (let z = 18.0; z <= 25.5; z += 1.25) {
        this.box(this.place(parent, 1.3, 0.03, z), 0.95, 0.05, 0.65, this.M.extTile, 0, 0, 0, 0, 0, 0, false);
      }
    }
  }
