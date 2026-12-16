/**
 * Carga los 135 GLBs reales con Three.js GLTFLoader + DRACOLoader en Chrome,
 * reporta dimensiones exactas [X, Y, Z], triángulos, fallos y genera una hoja
 * de orientación (+Z hacia cámara) para todos los modelos clave.
 */
import { createServer } from 'vite';
import { chromium } from 'playwright';
import { readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const files = readdirSync(path.join(ROOT, 'public', 'collection'))
  .filter(f => f.endsWith('.glb'))
  .map(f => f.slice(0, -4))
  .sort();

const HERO_IDS = [
  'bk_sofa_wade', 'bk_sofa_modular', 'bk_sofa_vip_led', 'bk_sofa_cotton', 'bk_sofa_leather_cream',
  'bk_armchair_calin', 'bk_armchair_soave_arms', 'bk_armchair_soave', 'bk_chair_teo', 'bk_chair_360',
  'bk_chair_ch29', 'bk_chair_office', 'bk_pouf_boucle', 'bk_stool_tauari', 'bk_stool_bar', 'bk_bench_marina',
  'bk_table_noguchi', 'bk_table_flatiron', 'bk_table_round_walnut', 'bk_table_toco', 'bk_table_glass_modern',
  'bk_table_outdoor_modern', 'bk_table_imperial_black', 'bk_nightstand_darren', 'bk_console_lugo',
  'bk_bathtub_designer', 'bk_bathrobe', 'bk_ferrari_daytona', 'bk_ferrari_12cilindri', 'bk_sonos_arc',
  'bk_sonos_sub', 'bk_speaker_canton', 'bk_edrums', 'bk_guitar_classic', 'bk_keyboard_mouse', 'bk_laptop',
  'bk_arcade_cabinet', 'bk_gaming_art', 'bk_alarm_clock', 'bk_mirror_organic', 'bk_wall_clock_marble',
  'bk_lamp_tubular', 'bk_lamp_geometric', 'bk_lamp_corner_rgb', 'bk_lamp_corner_warm', 'bk_chandelier_sputnik',
  'bk_sconce_modern', 'bk_watch_rolex', 'bk_watch_tissot', 'kh_watch_chrono', 'kh_sunglasses', 'kh_sneaker',
  'bespoke_minotti_sofa_l', 'bespoke_master_bed', 'bespoke_guest_bed', 'bespoke_kettal_lounger',
  'bespoke_terrace_sofa_l', 'bespoke_gaming_chair', 'bespoke_cinema_camera', 'bespoke_studio_softbox',
  'bespoke_ps5_console', 'bespoke_espresso_machine', 'bespoke_marble_fruit_bowl', 'bespoke_laundry_hamper',
  'bespoke_garage_cabinet', 'bespoke_gym_treadmill', 'bespoke_gym_bike', 'bespoke_gym_dumbbells',
  'bespoke_dj_deck', 'bespoke_midi_synth', 'bespoke_broadcast_mic', 'bespoke_wc_duravit',
  'bespoke_towel_stack', 'bespoke_bbq_grill', 'bespoke_olive_tree', 'bespoke_folded_wardrobe'
];

// Write tiny temporary harness HTML in tests/
writeFileSync(path.join(ROOT, 'tests', 'glb_probe.html'), `<!doctype html><html><body style="margin:0;background:#1a1c22">
<canvas id="c" width="240" height="180"></canvas>
<script type="module">
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const canvas = document.getElementById('c');
const renderer = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(240, 180, false);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
const scene = new T.Scene();
scene.background = new T.Color(0x232730);
scene.add(new T.AmbientLight(0xffffff, 1.35));
const dl = new T.DirectionalLight(0xfff5e4, 2.2);
dl.position.set(2.5, 4.5, 4.0);
scene.add(dl);
const dl2 = new T.DirectionalLight(0xc7d9ff, 0.85);
dl2.position.set(-3, 2, -2);
scene.add(dl2);
// Red arrow along +X, Blue arrow along +Z (pointing straight toward front camera!)
const cam = new T.PerspectiveCamera(36, 240 / 180, 0.01, 200);

const draco = new DRACOLoader();
draco.setDecoderPath('/draco/');
const loader = new GLTFLoader();
loader.setDRACOLoader(draco);

window.probeGLB = async (id, snap) => {
  try {
    const gltf = await loader.loadAsync('/collection/' + id + '.glb');
    const root = gltf.scene;
    root.updateMatrixWorld(true);
    const box = new T.Box3().setFromObject(root, true);
    const sz = box.getSize(new T.Vector3());
    const c = box.getCenter(new T.Vector3());
    let tris = 0;
    const mats = new Set();
    root.traverse(o => {
      if (!o.isMesh) return;
      const g = o.geometry;
      tris += g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
      if (o.material?.name) mats.add(o.material.name);
    });
    let img = null;
    if (snap) {
      root.position.set(-c.x, -box.min.y, -c.z);
      scene.add(root);
      const maxD = Math.max(sz.x, sz.y, sz.z, 0.05);
      // Camera at slightly right-elevated +Z looking at center -> +Z faces camera!
      cam.position.set(maxD * 0.55, sz.y * 0.65 + maxD * 0.55, maxD * 1.75);
      cam.lookAt(0, sz.y * 0.45, 0);
      renderer.render(scene, cam);
      img = canvas.toDataURL('image/jpeg', 0.82);
      scene.remove(root);
    }
    root.traverse(o => {
      if (o.isMesh) {
        o.geometry?.dispose();
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const mt of ms) mt?.dispose?.();
      }
    });
    return {
      id, ok: true,
      size: [Number(sz.x.toFixed(3)), Number(sz.y.toFixed(3)), Number(sz.z.toFixed(3))],
      tris: Math.round(tris),
      mats: [...mats].slice(0, 6),
      img
    };
  } catch (err) {
    return { id, ok: false, err: String(err) };
  }
};
window.probeReady = true;
</script></body></html>`);

const server = await createServer({ server: { watch: null, host: '127.0.0.1', port: 5268, strictPort: true } });
await server.listen();
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-gpu'] });

try {
  const page = await browser.newPage({ viewport: { width: 320, height: 240 } });
  await page.goto('http://127.0.0.1:5268/tests/glb_probe.html');
  await page.waitForFunction(() => window.probeReady === true, null, { timeout: 20000 });

  const results = [];
  const heroSet = new Set(HERO_IDS);
  const snaps = [];

  for (const id of files) {
    const r = await page.evaluate(({ id, snap }) => window.probeGLB(id, snap), { id, snap: heroSet.has(id) });
    if (r.img) {
      snaps.push({ id, size: r.size, img: r.img });
      delete r.img;
    }
    results.push(r);
  }

  writeFileSync(path.join(ROOT, 'tests', 'glb_probe_results.json'), JSON.stringify(results, null, 2));
  const ok = results.filter(r => r.ok);
  const bad = results.filter(r => !r.ok);
  console.log(`GLB Probe complete: ${ok.length}/${results.length} OK, ${bad.length} FAILED`);
  if (bad.length) console.log('FAILED:', bad);

  // Build 2 visual orientation sheets from +Z front-right camera
  const SCRATCH = 'C:\\Users\\Usuario\\.gemini\\antigravity\\brain\\c17997b4-b9df-4d7c-ad82-6500fece5547\\scratch';
  const per = 40;
  for (let i = 0; i < snaps.length; i += per) {
    const chunk = snaps.slice(i, i + per);
    const pno = i / per + 1;
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:8px;background:#111;color:#eee;font:10px/1.2 system-ui,sans-serif}
.g{display:grid;grid-template-columns:repeat(8,1fr);gap:5px}
.c{background:#1b1e25;border:1px solid #333;border-radius:3px;overflow:hidden}
img{width:100%;height:112px;object-fit:contain;display:block;background:#232730}
.t{padding:3px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
b{color:#7dd3fc}
</style></head><body><div class="g">${chunk.map(s =>
      `<div class="c"><img src="${s.img}"><div class="t"><b>${s.id}</b><br>${s.size.join('×')}m</div></div>`
    ).join('')}</div></body></html>`;
    const p2 = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await p2.setContent(html, { waitUntil: 'load' });
    await p2.screenshot({ path: path.join(SCRATCH, `glb_orient_${pno}.jpg`), type: 'jpeg', quality: 88, fullPage: true });
    await p2.close();
  }
  console.log(`Saved orientation sheets for ${snaps.length} hero GLBs.`);
} finally {
  await browser.close();
  await server.close();
}
