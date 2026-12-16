import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{watch:null,host:'127.0.0.1',port:5197,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:2560,height:1440}})
p.on('pageerror',console.error);p.on('console',m=>{if(['log','error'].includes(m.type()))console.log(m.text().slice(0,500))})
await p.goto('http://127.0.0.1:5197/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:35000})

await p.evaluate(async()=>{
 const e=stage,g=e.renderer
 g.info.autoReset=false
 const frame=()=>new Promise(requestAnimationFrame)
 e.camera.fov=65;e.camera.updateProjectionMatrix()
 for(const [name,mode] of [['fx',()=>{}],['noAO',()=>e.ao.enabled=false],['direct',()=>e.post=false],['only ext',()=>{e.post=true;e.ao.enabled=true;for(const k of ['f-1','f0','f1','f2','roof'])e.groups[k].visible=false}]]){
  walk.go('ext_front');mode()
  let t,i=0
  for(let j=0;j<350;j++){
    const now=await frame();g.info.reset()
    walk.yaw=.004*j;walk.step(.016);e.update(.016);e.draw()
    if(j===15)t=now
    if(j===89||j>15&&now-t>1150){console.log(name,Math.round((j-15)*1000/(now-t)),JSON.stringify(g.info.render));break}
  }
 }
 if(!e)return;for(const [k,v] of []){
  const a={};v.traverse(o=>{if(o.isMesh){let m=o.material.name;a[m]??=[0,0];a[m][0]++;a[m][1]+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3}})
  console.log(k,JSON.stringify(Object.entries(a).sort((a,b)=>b[1][1]-a[1][1]).slice(0,6)),JSON.stringify(Object.entries(a).sort((a,b)=>b[1][0]-a[1][0]).slice(0,6)))
 }
})
}finally{await b.close();await server.close()}
