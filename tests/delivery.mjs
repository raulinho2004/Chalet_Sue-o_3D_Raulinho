import {readFile,readdir,stat} from 'node:fs/promises'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
globalThis.window={}
const {rooms,shots,getCam,getRoom,collectionViews}=await import('../src/site.js')
const {specs}=await import('../src/program.js')
const {front}=await import('../src/south.js')
const hash=async path=>createHash('sha256').update(await readFile(path)).digest('hex')
const detail=JSON.parse(await readFile('tests/full-collection.json','utf8'))
const catalog=JSON.parse(await readFile('nuevos_modelos_3d/catalogo_descargas.json','utf8'))
const qa=JSON.parse(await readFile('tests/qa339.json','utf8'))
assert.equal(new Set(catalog.map(o=>o.id)).size,206)
assert.deepEqual(qa.doorsHit,[])
assert.deepEqual(qa.keys,[])
assert.deepEqual(qa.contacts,[])
assert.deepEqual(JSON.parse(await readFile("tests/final-sueltos.json","utf8")),[])
assert.deepEqual(qa.fail,[])
assert.equal(qa.doors,26)
assert.equal(qa.dims.length,detail.pieces)
const walkTest=JSON.parse(await readFile('tests/paseo-mapa.json','utf8'))
assert.equal(walkTest.trips.length,9)
assert(walkTest.trips.every(([x,z,u,v])=>Math.hypot(x-u,z-v)<.025))
assert(walkTest.handles.length===19&&walkTest.handles.every(Boolean))
assert.deepEqual(walkTest.closed,['gate','garage',true])
assert(qa.mounted>=54)
const filesInCollection=await readdir('public/collection')
assert.deepEqual(filesInCollection.filter(f=>f.endsWith('.glb')).sort(),detail.assets.map(o=>o+'.glb').sort())
for(const {id} of catalog){
 assert(detail.assets.includes(id)&&qa.assets.includes(id),id)
 const stats=JSON.parse(await readFile('tests/optim/'+id+'.json','utf8'))
 assert(stats.after<=(stats.major?120000:25000),id+' excede triángulos')
 assert.equal(stats.bytes,(await stat('public/collection/'+id+'.glb')).size,id)
}
assert(new Set(detail.assets).size>=206,'Esperados >=206 GLBs, obtenidos '+new Set(detail.assets).size)
assert(detail.pieces>=600,'Esperadas >=600 piezas, obtenidas '+detail.pieces)
assert.deepEqual(detail.fail,[])
assert.deepEqual(detail.misplaced,[])
assert.equal(new Set(detail.swatches).size,13)
assert.equal(collectionViews.length,18)
async function walkFiles(dir){
 const out=[]
 for(const entry of await readdir(dir,{withFileTypes:true})){
   const p=join(dir,entry.name)
   if(entry.isDirectory())out.push(...await walkFiles(p))
   else out.push(p)
 }
 return out
}
for(const dir of ['collection','looks','draco']){
 const items=await walkFiles(join('public',dir))
 if(dir==='looks')assert.equal(items.length,36)
 for(const fullPath of items){
   const rel=fullPath.slice('public'.length+1)
   assert.equal(await hash(join('public',rel)),await hash(join('dist',rel)),rel)
 }
}
for(const key of detail.assets){
 const glb=await readFile('dist/collection/'+key+'.glb')
 assert.equal(glb.toString('ascii',0,4),'glTF')
 assert.equal(glb.readUInt32LE(4),2)
 assert.equal(glb.readUInt32LE(8),glb.length)
}
for(const view of collectionViews){
 assert(getRoom(view.roomId))
 assert.equal(getCam(view.id).key,view.key)
 for(const kind of ['full','base'])assert((await stat('dist/looks/'+kind+'-'+view.key+'.jpg')).size>8000)
}
console.log(new Set(detail.assets).size+' modelos locales, '+detail.pieces+' piezas, '+new Set(detail.swatches).size+' superficies y 18 pares de imágenes verificados.')
const files=await readdir('dist/renders')
assert.equal(files.length,24)
const frozen=JSON.parse(await readFile('tests/renders-preservados.json','utf8'))
assert.equal(frozen.length,24)
for(const {file,Hash} of frozen)for(const dir of ['public','dist'])assert.equal((await hash(join(dir,'renders',file))).toUpperCase(),Hash,file)
console.log('24 renders de IA intactos en public y dist')
assert.equal(shots.length,24)
assert.equal(new Set(shots.map(s=>s.file)).size,24)
assert.equal(new Set(shots.map(s=>s.id)).size,24)
const paths=new Set()
for(const s of shots){
 assert(getCam(s.camId)&&getRoom(s.roomId))
 assert(files.includes(s.file.split('/').pop()))
 assert(window.VILLA_RENDER_PROMPTS[s.id]&&window.VILLA_IMG2IMG_PROMPTS[s.id])
 paths.add(s.file);paths.add(s.ref)
}
for(const r of rooms){
 assert(getCam(r.camId)&&specs[r.id])
 if(!r.renderId)paths.add('./refs/'+r.id+'.jpg')
 else assert(shots.some(s=>s.id===r.renderId))
}
assert.equal(paths.size,24+39)
for(const file of [...paths,'Dosier-Villa-Sitges.pdf','Cuadro-estancias.csv','LICENCIAS.txt']){
 assert.equal(await hash(join('public',file)),await hash(join('dist',file)))
}
const same=await Promise.all(shots.map(async s=>{
 try{return await hash(join('original',s.file))===await hash(join('public',s.file))}
 catch{return false}
}))
assert.equal(same.filter(Boolean).length,16)
assert.equal(same[0],true)
assert.equal(shots[0].camId,shots[18].camId)
assert.equal(shots[1].camId,shots[19].camId)
for(const o of front)assert(Math.abs(o.a+o.b-2*o.center)<.00001)
assert.equal(front[2].y1,front[3].y1)
assert.equal(front[4].y1,front[5].y1)
assert.equal((await readFile('Cuadro de estancias.csv','utf8')).trim().split('\n').length,35)
for(const file of ['Planos Villa Sitges.pdf','Planos técnicos Villa Sitges.pdf','dist/Dosier-Villa-Sitges.pdf']){
 const src=(await readFile(file)).toString('latin1')
 const count=(src.match(/\/Type\s*\/Page\b/g)||[]).length
 assert.equal(count,file.startsWith('dist')?43:6)
 console.log(file,count,'páginas')
}
const audit=JSON.parse(await readFile('tests/architecture.json','utf8'))
assert.deepEqual(audit.reasons,[])
const revision=JSON.parse(await readFile('tests/revision.json','utf8'))
assert.deepEqual(revision.failed,[])
assert.deepEqual(revision.errors,[])
assert.equal(revision.windows,14)
assert.equal(revision.blinds,20)
assert.equal(revision.curtains,7)
assert.equal(revision.mirrors.length,8)
const routes=JSON.parse(await readFile('tests/routes.json','utf8'))
for(const key of ['log','notes','missing'])assert.deepEqual(routes[key],[])
assert.deepEqual(routes.landings,[.35,3.85,7.1,3.85,.35,-3])
const sound=JSON.parse(await readFile('tests/sound.json','utf8'))
assert.deepEqual(sound.errors,[])
assert(sound.peak>0&&sound.peak<.97&&sound.mute<.0005)
console.log(revision.checks,'comprobaciones,',routes.targets,'puntos de interacción,',sound.sources,'fuentes de ambiente')

for(const channel of ['chrome','msedge']){
 const fps=JSON.parse(await readFile('tests/'+channel+'-metrics.json','utf8'))
 const move=JSON.parse(await readFile('tests/'+channel+'-moving.json','utf8'))
 assert.equal(fps.length,8)
 assert(fps.every(m=>m.width===2560&&m.height===1440&&m.draws>0))
 assert(move.start.z>34&&move.end.z<19.8)
 console.log(channel,Math.min(...fps.map(v=>v.actual)),Math.max(...fps.map(v=>v.actual)),move.actual)
 for(const kind of ['4k','traced']){
  const png=await readFile('tests/'+channel+'-'+kind+'.png')
  assert.equal(png.readUInt32BE(16),3840)
  assert.equal(png.readUInt32BE(20),2160)
  assert(png.length>150000)
 }
}
console.log('24 imágenes, 39 vistas, 34 fichas, 16 originales y cuatro capturas 4K comprobadas.')
