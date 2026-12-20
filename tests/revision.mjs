import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5199,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:960,height:600}})
const errors=[];p.on('pageerror',err=>errors.push(err.message))
await p.goto('http://127.0.0.1:5199/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})


const report=await p.evaluate(async()=>{
 const s=stage,m=s.models,failed=[],tests=[]
 const verify=(name,value)=>{tests.push(name);if(!value)failed.push(name)}
 const snap=()=>{s.update(1);s.draw();return s.canvas.toDataURL('image/jpeg',.91).split(',')[1]}
 const photos={}
 const place=(name,pos,target,fov=68)=>{
   s.cameraTo({id:name,pos,target,fov})
   photos[name]=snap()
 }
 const {details}=await import('/src/site.js')
 for(const d of details)place('detalle-'+d.id,d.pos,d.target,d.fov)
 const ovens=s.switches.filter(o=>o.label.startsWith('Horno'))
 verify('Dos hornos interactivos',ovens.length===2)
 const display=details.find(v=>v.id==='ovens')
 for(const o of ovens)o.open=true
 place('hornos-abiertos',display.pos,display.target,display.fov)
 verify('Los dos hornos abaten hacia el pasillo',ovens.every(o=>o.node.rotation.x>1.5))
 for(const o of ovens)o.open=false
 verify('8 piezas de espejo',s.specular.length===8)
 for(const [i,spec] of s.specular.entries()){
   const {room,pos,normal}=spec,x=pos.x+15,y=pos.y,z=pos.z+17
   const mirror=s.mirrors[i]
   delete mirror.userData.frame
   const d=room==='bm_gym'?3.4:room==='p0_foyer'?1.66:1.55
   place('espejo-'+room,[x+d*normal.x+normal.z*.26,y,z+d*normal.z+normal.x*.26],[x,y,z])
   verify(room+' refleja',mirror.visible&&mirror.userData.frame===s.camera.id)
 }
 const fabrics=m.animatedShades
 verify('Cada tejido con su ventana',fabrics.every(v=>v.owner&&v.g.parent.name===rooms.find(r=>r.id===v.room)?.floor))
 const all=[...s.apertures]
 for(const d of all){
   const parts=()=>d.nodes.map(n=>n.position.x)
   const start=parts()
   s.setDoor(d,true);s.update(1)
   verify(d.id+' abre',d.amount===1&&parts().some((x,i)=>Math.abs(x-start[i])>.15)&&all.every(a=>a===d||!a.amount))
   s.setDoor(d,false);s.update(1)
   verify(d.id+' cierra',d.amount===0&&parts().every((x,i)=>Math.abs(x-start[i])<.001))
   verify(d.id+' protección',d.t<.15||d.shades.some(i=>fabrics[i].kind==='blind'))
   for(const i of d.shades){
     const sh=fabrics[i],covered=()=>sh.kind==='blind'?sh.slatGroup.visible&&sh.slatGroup.scale.y===1:sh.leftPivot.scale.x===1&&sh.rightPivot.scale.x===1
     s.setDoor(d,true);s.setShade(i,true);s.update(1)
     verify(d.id+' cierra '+i,sh.cur===1&&covered()&&!d.open&&fabrics.every((v,k)=>i===k||!v.cur))
     s.setShade(i,false);s.update(1)
     verify(d.id+' recoge '+i,sh.cur===0&&!covered())
     s.setShade(i,true);s.setDoor(d,true);s.update(1)
     verify(d.id+' libera '+i,!sh.cur&&d.open)
     s.setDoor(d,false);s.update(1)
   }
 }
 const key=s.keys.find(k=>k.id==='p1_gaming')
 verify('Teclado gaming',!!key)
 if(key){
   const [x,y,z]=key.at
   walk.p={x,y:3.85,z:z-1.11};walk.eye=5.48;walk.yaw=Math.PI;walk.pitch=Math.atan2(y-walk.eye,1.11);walk.sync()
   const light=s.roomLight(key.id)
   walk.use();s.update(1)
   verify('Activación E desde gaming',s.roomLight(key.id)!==light)
   walk.use();s.update(1)
   verify('Desactivación E desde gaming',s.roomLight(key.id)===light)
   place('gaming',[x,5.48,z-1.11],[x-.3,y,z])
 }
 const club=doors.find(d=>d.label==='Club privado')
 club.apply(1);club.open=true
 const vertex=club.nodes[0].localToWorld(s.camera.position.clone().set(-1.41,1,0))
 verify('Hoja club hacia distribuidor',vertex.x+15>14.5&&Math.abs(vertex.z+17-19.52)<.02)
 place('club',[16.84,-1.39,18.86],[12.68,-1.72,18.84])
 verify('Cierre junto a puerta',walls.some(w=>w.axis==='x'&&w.floor==='f-1'&&w.p===19.8&&w.a===13.2&&w.b===14.8))
 verify('Aseo único y sin vestíbulo',!walls.some(w=>w.floor==='f-1'&&w.axis==='x'&&w.p===19.8&&w.b>19))
 verify('Ningún cuadro invade un hueco',m.frames.every(a=>!walls.some(w=>{
    const ax=Math.abs(Math.sin(a.rotY))<.5
    return w.floor===a.f&&ax===(w.axis==='x')&&Math.abs(w.p-(ax?a.z:a.x))<.24&&w.ops.some(o=>{
      const u=ax?a.x:a.z
      return u+a.w/2>o.a&&u-a.w/2<o.b&&a.y+a.h/2>o.y0&&a.y-a.h/2<o.y1
    })
 })))
 place('cocina',[10.31,1.97,16.76],[8.65,1.66,19.37])
 place('invitados',[22.55,5.38,15.46],[19,5.29,15.36])
 place('sanitario',[17.64,5.43,14.22],[17.31,4.87,17.1])
 place('patio',[24.48,-1.51,13.43],[27.73,-.84,13.58],79)
 place('escalera',[16.86,3.54,25.06],[15.4,2.25,22.17],74)
 place('terraza',[20.2,8.75,16.34],[22.56,8.45,20.13])
 const w=all.find(w=>w.room==='p1_guest'&&w.face==='Sur')
 if(w){
    for(const mode of ['cerrada','abierta','persiana','cortina']){
      for(const i of w.shades)s.setShade(i,false)
      s.setDoor(w,mode==='abierta')
      if(mode==='persiana'||mode==='cortina')s.setShade(w.shades.find(i=>fabrics[i].kind===(mode==='persiana'?'blind':'curtain')),true)
      place(mode,[22.78,5.52,16.47],[22.32,5.32,19.8])
    }
 }
 return {failed,checks:tests.length,mirrors:s.specular.map(o=>[o.room,o.round]),windows:s.windows.length,blinds:fabrics.filter(v=>v.kind==='blind').length,curtains:fabrics.filter(v=>v.kind==='curtain').length,openings:all.map(o=>[o.room,o.face,o.shades]),frames:m.frames.length,photos}
})
const {photos,...result}=report
for(const [name,img] of Object.entries(photos))await writeFile('tests/qa-'+name+'.jpg',Buffer.from(img,'base64'))
console.log(JSON.stringify({...result,errors}))
await writeFile('tests/revision.json',JSON.stringify({...result,errors},null,2))
assert.deepEqual(errors,[]);assert.deepEqual(report.failed,[])
}finally{await b.close();await server.close()}
