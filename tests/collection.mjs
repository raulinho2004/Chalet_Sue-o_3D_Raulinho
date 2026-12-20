import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5262,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
globalThis.window={}
const {collectionViews}=await import('../src/site.js')
const shots=collectionViews.map(c=>[c.key,c.label,c.roomId,c.pos,c.target,c.fov])
const key=process.argv[2]||'full'
try{
const p=await b.newPage({viewport:{width:1140,height:742}})
const errors=[]
p.on('pageerror',m=>{console.error(m);errors.push(String(m))})
p.on('console',m=>{if(['warning','error'].includes(m.type())&&!m.text().includes('X4122'))console.log(m.text().slice(0,200))})
p.on('response',m=>{if(m.status()>=400||!m.url().startsWith('http://127.0.0.1')&&!m.url().startsWith('blob:')&&!m.url().startsWith('data:'))errors.push(m.url())})
await p.goto('http://127.0.0.1:5262/tests/preview.html'+(key==='base'?'?basic':''))
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:95000})
const info=await p.evaluate(()=>{
 const e=stage,c=e.catalog
 return {time:Math.round(performance.now()),pieces:c.placed.length,assets:c.assets,swatches:e.swatches,fail:c.failures,misplaced:c.placed.filter(o=>Math.abs(o.bounds.min.y-o.y)>.001)}
})
console.log(JSON.stringify(info))
if(key!=='base'){
 assert.ok(info.assets.length>=100,'Esperados >=100 GLBs, obtenidos '+info.assets.length)
 assert.equal(info.swatches.length,13)
 assert.deepEqual(info.fail,[])
 assert.deepEqual(info.misplaced,[])
}
if(key==='base'||key==='full')await (await import('node:fs/promises')).mkdir('public/looks',{recursive:true})
for(const [id,,room,pos,target,fov] of shots){
 if(process.argv[3]&&!process.argv.slice(3).includes(id))continue
 const data=await p.evaluate(({id,room,pos,target,fov})=>{
    if(!rooms.find(o=>o.id===room))console.warn(room+' no existe')
    stage.cameraTo({id,pos,target,fov})
    stage.update(1,2.01);stage.draw()
    return stage.canvas.toDataURL('image/jpeg',.942).split(',')[1]
 },{id,room,pos,target,fov})
 await writeFile((key==='base'||key==='full'?'public/looks/':'tests/')+key+'-'+id+'.jpg',Buffer.from(data,'base64'))
}
assert.deepEqual(errors,[])
await writeFile('tests/'+key+'-collection.json',JSON.stringify(info))
}finally{await b.close();await server.close()}
