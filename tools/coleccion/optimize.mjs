import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {NodeIO,Logger} from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {metalRough,prune,dedup,weld,draco,getBounds,flatten,join,simplify} from '@gltf-transform/functions'
import {MeshoptSimplifier as M} from 'meshoptimizer'
import sharp from 'sharp'
import codec from 'draco3dgltf'
const base=fs.existsSync('nuevos_modelos_3d/01_sotano_f-1/bm_games/club_pool_table.glb')?'nuevos_modelos_3d':'../Villa-339-fuentes'
const cat=JSON.parse(fs.readFileSync('nuevos_modelos_3d/catalogo_descargas.json','utf8'))
const out='tests/optim/', dest='tests/previews/'
for(const p of [out,dest])fs.mkdirSync(p,{recursive:true})
const args=process.argv.slice(2)
if(!args.length){
 const todo=cat.filter(({id})=>!fs.existsSync(dest+id+'.glb')||!fs.existsSync(out+id+'.json')).map(v=>v.id)
 async function run(){while(todo.length){
 const part=todo.splice(0,7)
 await new Promise(resolve=>spawn(process.execPath,[process.argv[1],...part],{stdio:'inherit'}).on('exit',resolve))
 }}
 await Promise.all(Array.from({length:4},run))
 process.exit(cat.some(c=>!fs.existsSync(out+c.id+'.json'))?1:0)
}
sharp.concurrency(1);sharp.cache(false)
await M.ready
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'draco3d.encoder':await codec.createEncoderModule(),'draco3d.decoder':await codec.createDecoderModule()})
const tri=r=>r.listNodes().reduce((s,n)=>s+(n.getMesh()?.listPrimitives().reduce((a,p)=>a+(p.getIndices()||p.getAttribute('POSITION')).getCount()/3,0)||0),0)
for(const id of args)try{
 const row=cat.find(v=>v.id===id),file=row.rel_path.replace('nuevos_modelos_3d',base)
 const doc=await io.read(file);doc.setLogger(new Logger(Logger.Verbosity.ERROR))
 const r=doc.getRoot(),scene=r.listScenes()[0],before=tri(r)
 // Isolate each product from showroom stages, alternative poses and accessories.
 const slot=cat.indexOf(row),bounds=getBounds(scene)
 for(const [k,n] of r.listNodes().filter(n=>n.getMesh()).entries()){
   const box=getBounds(n)
   const left=(box.min[0]+box.max[0])<(bounds.min[0]+bounds.max[0])
   const filters={0:k<34,15:k!==2,31:!left,51:k<21,58:k>=299,67:k<2,85:k===0,90:k===0,114:k>0,117:k===0,120:!left,131:![2,3,8,9,10].includes(k),150:k===1||k===3,157:k===4||k===1,183:k===1,186:![0,3,4,7].includes(k),197:n.getMesh().listPrimitives().some(p=>p.getMaterial()?.getName()==='ground'),202:k===1}
   if(filters[slot])n.setMesh(null)
 }
 for(const a of r.listAnimations())a.dispose()
 if(r.listExtensionsUsed().some(e=>e.extensionName.includes('SpecularGlossiness')))await doc.transform(metalRough())
 for(const mat of r.listMaterials()) for(const e of mat.listExtensions())if(!/unlit|emissive_strength/i.test(e.extensionName))e.dispose()
 await doc.transform(prune(),dedup())
 const major=/sofa|_bed|_table$|_bed_|_stool|treadmill|cable_machine|_rack|_bike|_piano|drum_kit|_lounger|armchair|_chair|foosball|pinball|_cabinet|_vanity|_curtains|_grill|_fridge|_bathtub|_tree|_chandelier|_mirror|_desk|_wardrobe|_machine|_shelves|_console_table|_toilet|_fireplace|_bench/.test(id)
 const limit=major?65000:22500
 const max=major?1024:/arch_|kallax|book|faucet|kitchen_|helmet|coffee|office|closet|switch|socket/.test(id)?384:512
 let px=0
 for(const t of r.listTextures()){
 const source=t.getImage()
 const map=r.listMaterials().some(m=>[m.getNormalTexture(),m.getMetallicRoughnessTexture(),m.getOcclusionTexture()].includes(t))
 const im=sharp(source,{failOn:'none'}).resize({width:max,height:max,fit:'inside',withoutEnlargement:true})
 const {data,info}=await im.webp(map?{lossless:true,effort:1}:{quality:87,effort:2}).toBuffer({resolveWithObject:true})
 px+=info.width*info.height
 t.setImage(data).setMimeType('image/webp').setURI('')
 }
 if(r.listTextures().length)doc.createExtension(ALL_EXTENSIONS.find(e=>e.EXTENSION_NAME==='EXT_texture_webp')).setRequired(true)
 if(!r.listSkins().length)await doc.transform(flatten(),join({keepNamed:false}),prune())
 if(tri(r)>limit){
 await doc.transform(weld(),simplify({simplifier:M,ratio:limit/tri(r),error:.002}))
 if(tri(r)>limit*1.1)await doc.transform(simplify({simplifier:{ready:M.ready,simplify:(...a)=>M.simplify(...a.slice(0,5),['Permissive'])},ratio:limit/tri(r),error:.012}))
 }
 const box=getBounds(scene)
 await doc.transform(prune(),dedup(),draco({method:'edgebreaker',quantizePosition:15,quantizeNormal:11,quantizeTexcoord:13,encodeSpeed:5}))
 const bin=await io.writeBinary(doc)
 fs.writeFileSync(dest+id+'.glb',bin)
 const meta={id,before,after:Math.round(tri(r)),box,major,max,px,bytes:bin.length,materials:r.listMaterials().length}
 fs.writeFileSync(out+id+'.json',JSON.stringify(meta))
 console.log(id,meta.after,bin.length)
}catch(e){console.error('ERROR',id,e.stack?.slice(0,350))}
