import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const server=await createServer({server:{watch:null,hmr:false,host:'127.0.0.1',port:5250,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:1100,height:690}})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.on('console',m=>{if(/GL_INVALID|WebGL: INVALID|context lost/i.test(m.text()))errors.push(m.text())})
 await p.goto('http://127.0.0.1:5250/tests/preview.html')
 await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:160000})
 const diag=await p.evaluate(()=>{
   const e=stage
   const d=doors.find(d=>d.p===10&&d.floor==='f0'&&d.a===22.4)
   d.apply(0);e.times=[0,0]
   const closed=[walk.hit(6.14,.025,33.86),walk.hit(6.14,.35,26.55),walk.hit(10,.35,22.95)===d.id]
   d.open=true;d.apply(1)
   const handles=doors.filter(o=>!o.sliding).map(o=>{
     const pair=o.nodes[0].children.filter(m=>m.name==='arch_door_handle')
     return pair.length===2&&pair.every(m=>Math.sign(m.scale.x)===(o.hingeEnd?1:-1)&&m.position.z*m.scale.z>0)
   })
   const travel=(x,z,X,Z,y=.35)=>{
     walk.p={x,y:walk.height(x,z,y),z};walk.eye=walk.p.y+1.63
     walk.yaw=Math.atan2(x-X,z-Z)
     walk.keys.add('KeyW')
     for(let i=0;i<Math.round(Math.hypot(X-x,Z-z)*60/2.12);i++)walk.step(1/60)
     walk.keys.clear()
     const q=walk.p
     const hit=walk.hit(q.x-.04*Math.sin(walk.yaw),q.y,q.z-.04*Math.cos(walk.yaw))
     return [X,Z,+q.x.toFixed(3),+q.z.toFixed(3),hit?.name||hit]
   }
   e.state.gate=e.state.garage=true;e.times=[1,1]
   const trips=[travel(6.14,35,6.14,20.78),travel(6.14,20.78,6.14,35),travel(11.98,22.95,9.33,22.95),travel(9.33,22.95,9.33,20.68),travel(9.33,22.95,11.9,22.95),travel(20.31,18.79,20.31,15.92)]
   trips.push(travel(19.54,17.88,19.54,15.60,7.1),travel(18.5,13.1,18.5,14.8,7.1),
     travel(20.64,11.86,20.64,10.05))
   const seats=[[19,16.5],[20.3,14.68]].map(([x,z])=>walk.hit(x,.35,z)?.name)
   return {trips,closed,seats,handles}
 })
 await writeFile('tests/paseo-mapa.json',JSON.stringify(diag))
 assert.deepEqual(diag.closed,['gate','garage',true])
 assert.deepEqual(diag.seats,['living_sofa_l_berto','living_sofa_l_berto'])
 assert(diag.handles.length&&diag.handles.every(Boolean))
 for(const [x,z,u,v,hit] of diag.trips)assert(Math.hypot(x-u,z-v)<.025,JSON.stringify({x,z,u,v,hit}))
 console.log(diag.trips.length,'tramos a pie y',diag.handles.length,'pares de manillas')
 for(const [id,pos,look] of [
   ['parking',[11.96,1.98,22.94],[9.2,1.62,22.92]],
   ['sofa',[20.31,1.98,16.16],[19.1,1.02,15.46]],
   ['manilla',[13.48,1.56,25.95],[13.25,1.405,26.6]],
   ['manilla2',[13.48,1.56,27.28],[13.25,1.405,26.6]],
   ['rellano',[18.11,8.35,22.1],[18.87,8.45,19.51]],
   ['vestidor',[8.42,8.73,22],[8.65,10.15,22.27]],
   ['spa',[5.77,8.73,15],[5.87,10.15,15.4]],
   ['escalera',[18.11,8.73,21.62],[15.4,8.14,19.5]],
   ['techo',[10.6,8.73,15],[10.75,10.15,15.56]],
   ['piscina',[6.7,1.675,7.21],[15,1.2,6.8]]
 ]){
    const ceiling=['vestidor','spa','techo'].includes(id)
    if(!ceiling&&!process.argv.includes('views'))continue
    const data=await p.evaluate(({id,pos,look,ceiling})=>{
      stage.walking=true
      stage.cameraTo({id,pos,target:look,fov:76})
      stage.update(1,2.2);stage.draw()
      const render=stage.scene.onBeforeRender
      let roof=false
      stage.scene.onBeforeRender=function(...args){
        if(args[2]===stage.camera)roof=stage.groups.roof.visible
        render.apply(this,args)
      }
      try{stage.update(1,2.2);stage.draw()}finally{stage.scene.onBeforeRender=render}
      if(ceiling&&(!stage.interior||!roof))throw Error('Cubierta ausente en '+id)
      return stage.canvas.toDataURL('image/jpeg',.94).split(',')[1]
    },{id,pos,look,ceiling})
    await writeFile('tests/paseo-'+id+'.jpg',Buffer.from(data,'base64'))
 }
 assert.deepEqual(errors,[])
}finally{await b.close();await server.close()}
