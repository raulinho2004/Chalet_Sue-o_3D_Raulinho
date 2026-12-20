import {createServer} from 'vite'
import {chromium} from 'playwright'
import fs from 'node:fs'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5217,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:1024,height:690}})
 let abort
 const early=new Promise((_,reject)=>{abort=reject})
 const errors=[]
 p.on('pageerror',e=>{abort(e);errors.push(e.message);console.log(String(e.stack).slice(0,420))})
 p.on('console',m=>{if(/error|no disponible/i.test(m.text()))console.log(m.text().slice(0,125))})
 await p.goto('http://127.0.0.1:5217/tests/preview.html')
 await Promise.race([early,p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:95000})])
 const report=await p.evaluate(async()=>{
 const {MeshBVH}=await import('/node_modules/three-mesh-bvh/src/index.js')
 stage.scene.updateMatrixWorld(true)
 const meshes=i=>{
   const out=[]
   stage.propGroups[i].g.traverse(o=>{if(o.isMesh)out.push(o)})
   return out
 }
 function contact(i,j){
   const parts=meshes(j)
   for(const a of meshes(i)){
     const tree=new MeshBVH(a.geometry,{indirect:true})
     const inv=a.matrixWorld.clone().invert()
     for(const b of parts)if(tree.intersectsGeometry(b.geometry,inv.clone().multiply(b.matrixWorld)))return true
   }
   return false
 }
 const c=stage.catalog,v=c.placed
 let overlaps=[],contacts=[],keys=[],doorsHit=[]
 const bb=o=>{const {min:a,max:b}=o.bounds;return [a.x+15,b.x+15,a.y,b.y,a.z+17,b.z+17]}
 const boxes=v.map(bb)
 const dims=v.map((o,i)=>[o.id,o.floor,...boxes[i].map(x=>+x.toFixed(3))])
 const inter=(a,b)=>[0,2,4].map(k=>Math.min(a[k+1],b[k+1])-Math.max(a[k],b[k]))
 for(let i=0;i<v.length;i++){
 const a=boxes[i],id=v[i].id
 for(let j=0;j<i;j++){
 const ov=inter(a,boxes[j])
 if(ov.every(n=>n>.014)){
  overlaps.push([i,j,id,v[j].id,...ov.map(x=>+x.toFixed(2))])
  if(contact(i,j))contacts.push([i,j,id,v[j].id])
 }
 }
 if(id.startsWith('arch_')&&id!=='arch_recessed_spotlight'&&id!=='arch_smoke_detector'){
  for(let j=0;j<i;j++)if(inter(a,boxes[j]).every(n=>n>=-.031))keys.push([dims[i],dims[j]])
 }
 }
 for(const [k,d] of doors.entries()){

 for(let t=0;t<=10;t++){
 d.apply(t/10)
 for(const o of d.nodes){o.updateWorldMatrix(true,false)
 for(let i=0;i<v.length;i++){
 if(v[i].floor!==d.floor||v[i].y>=d.y1||boxes[i][3]<d.y0+.04)continue
 for(let q=.06;q<(d.b-d.a)/d.nodes.length;q+=.04){
 const p=o.position.clone().set(d.hingeEnd?-q:q,0,0).applyMatrix4(o.matrixWorld)
 const a=boxes[i]
 if(p.x+15>a[0]-.02&&p.x+15<a[1]+.02&&p.z+17>a[4]-.02&&p.z+17<a[5]+.02){doorsHit.push([k,i,v[i].id]);break}
 }
 }
 }
 }
 d.apply(0)
 }
 return {dims,overlaps,keys,contacts,doorsHit:[...new Set(doorsHit.map(o=>o.join(' ')))],mounted:c.mounted.length,fail:c.failures,assets:c.assets,keysCount:stage.keys.length,doors:doors.length}
 })
 fs.writeFileSync('tests/qa339.json',JSON.stringify(report))
 console.log(report.assets.length,report.dims.length,report.mounted,report.keysCount,report.fail,report.doorsHit,report.overlaps.length,report.contacts)
 if(process.argv[2]==='views'){
  for(const id of await p.evaluate(()=>rooms.map(r=>r.id))){
    let data=await p.evaluate(id=>shoot(id),id)
    fs.writeFileSync('tests/room-'+id+'.jpg',Buffer.from(data,'base64'))
  }
 }
 if(errors.length||report.fail.length||report.keys.length||report.doorsHit.length||report.contacts.length)process.exitCode=1
}finally{await b.close();await server.close()}
