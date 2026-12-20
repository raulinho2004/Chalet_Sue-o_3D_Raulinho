import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5197,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.goto('http://127.0.0.1:5197/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:95000})
const data=await p.evaluate(()=>{
 const log=[],reached=new Set(),visited=new Set(),grid=[],queue=[[124,356,.07]]
 for(const r of rooms){
   walk.go(r.id)
   if(walk.room?.id!==r.id)log.push(['cerrado',r.id,walk.p,walk.room?.id])
 }
 // Subida y regreso sin saltos ni cambios manuales de planta, con el integrador WASD.
 const landings=[]
 walk.p={x:15.59,y:-3,z:20.33}
 walk.eye=-1.37
 walk.keys.add('KeyW')
 function advance(x,z){
   for(let j=0;j<320;j++){
     const dx=x-walk.p.x,dz=z-walk.p.z
     if(Math.hypot(dx,dz)<.029)return true
     walk.yaw=Math.atan2(-dx,-dz);walk.step(1/60)
   }
   log.push(['tramo bloqueado',walk.p,{x,z}]);return false
 }
 outer:for(const up of [true,false]){
   const [start,end]=up?[15.59,18.16]:[18.16,15.59]
   for(const expected of up?[.35,3.85,7.1]:[3.85,.35,-3]){
     for(const [x,z] of [[start,20.33],[start,25.32],[end,25.32],[end,20.33]])if(!advance(x,z))break outer
     landings.push(walk.p.y)
     if(Math.abs(walk.p.y-expected)>.01)log.push(['cota',expected,walk.p.y])
   }
 }
 walk.keys.clear()
 doors.forEach(d=>{d.open=true;d.apply(1)});stage.times=[1,1]
 for(let i=0;i<queue.length;i++){
   const [u,v,h]=queue[i],x=u/10,z=v/10
   const y=walk.height(x,z,h)
   if(!Number.isFinite(y)||Math.abs(y-h)>.39)continue
   const k=u*100000+v*100+Math.round(y*3)
   if(visited.has(k))continue
   visited.add(k)
   if(walk.hit(x,y,z,false))continue
   const level=y<-1.32?0:y<2.1?1:y<5.48?2:3
   grid.push([u,v,level,y]);reached.add(planeAt(x,z,floors[level])?.id)
   queue.push([u-1,v,y],[u+1,v,y],[u,v+1,y],[u,v-1,y])
 }
 for(const r of rooms){
   walk.go(r.id)
   if(walk.room?.id!==r.id)log.push([r.id,walk.p,walk.room?.id])
 }
 for(const r of rooms){
   walk.go(r.id)
   const {x,z,y}=walk.p
   if(!grid.some(([u,v,f,h])=>Math.hypot(u/10-x,v/10-z,h-y)<.48))log.push(['aislado',r.id,x,z])
 }
 const notes=rooms.filter(r=>!reached.has(r.id)).map(r=>r.id)
 let ascii=''
 for(let i=0;i<4;i++){
   const g=Array.from({length:94},()=>Array(76).fill('.'))
   for(const [x,z,f] of grid)if(f===i&&z<372)g[z>>2][x>>2]=' '
   ascii+=g.map(l=>l.join('')).join('\n')+'\n'
 }
 const missing=[]
 for(const o of walk.targets){
   const [x,y,z]=o.at
   const near=grid.some(([u,v,f,h])=>{
     const dx=x-u/10,dy=y-h-1.63,dz=z-v/10
     if(dx**2+dy**2+dz**2>o.r**2||Math.abs(dy)>2.1)return false
     walk.p={x:u/10,y:h,z:v/10};walk.eye=h+1.63
     walk.yaw=Math.atan2(-dx,-dz);walk.pitch=Math.atan2(dy,Math.hypot(dx,dz));walk.sync()
     return walk.aim()===o
   })
   if(!near)missing.push([o.label(),o.at])
 }
 return {log,notes,n:grid.length,missing,ascii,landings,targets:walk.targets.length}
})
const {ascii,...r}=data
console.log(JSON.stringify(r));await (await import('node:fs/promises')).writeFile('tests/routes.json',JSON.stringify(r,null,2));await (await import('node:fs/promises')).writeFile('tests/coverage.txt',ascii)
if(r.notes.length||r.log.length||r.missing.length)process.exitCode=1
}finally{await b.close();await server.close()}
