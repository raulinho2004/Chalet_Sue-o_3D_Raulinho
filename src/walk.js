import {Ambience} from './sound.js'
import {Euler,Vector3,MathUtils} from 'three'
import {walls,doors,base,floors,planeAt,rooms,getRoom,getCam,elevations,court,flight,ramp} from './site.js'
const clamp=MathUtils.clamp
export const devices={music:'Audio de la casa',tv:'Televisores',fire:'Chimeneas',studio:'Estudios y ordenadores',games:'Recreativas',dj:'Música y DJ',spa:'Hidromasaje',pool:'Luz de piscina'}
export const scenes=['Bienvenida','Cine','Fiesta','Trabajo / Directo','Spa','Noche','Todo apagado']
const seats=[
 [19.02,.35,16.5,1.3,-Math.PI/2,'Sofá del salón'],[20.3,.35,14.68,1.1,-Math.PI/2,'Chaise longue'],...[7.49,8.394,9.298,10.202,11.106].map(x=>[x,-3,18.82,1.19,0,'Sofá del club']),[25.18,-3,15.25,1.2,0,'Banco del patio'],
 [5.4,3.85,18.67,1.18,0,'Sofá de música'],[13.65,7.1,14.187,1.20,Math.PI-.86,'Butaca de lectura'],[18.84,7.1,17.13,1.1,0,'Sofá de terraza'],
 [19.36,.35,10.97,1.16,0,'Sofá del porche'],[22.09,.04,5.08,1.02,Math.PI,'Jacuzzi'],[11.61,3.85,14.40,1.23,Math.PI/2,'Silla gaming'],
 ...[3.3,5,6.7].map(z=>[4.34,.05,z,.95,-Math.PI/2,'Tumbona']),
 ...[12.6,14.5,16.4].map(z=>[23.34,7.1,z,.95,-Math.PI/2,'Tumbona']),
 ...[14.5,15.5,16.5,17.5].flatMap(z=>[[13.45,.35,z,1.23,-Math.PI/2,'Silla'],[16.25,.35,z,1.23,Math.PI/2,'Silla']])
]
const items=[
 ['tv',18.2,-3,16.6],['tv',24,.35,16],['tv',11.25,7.1,12.25],['tv',25.7,3.85,14],
 ['fire',23.8,-.25,16],['fire',16.5,6.64,15.8],['games',9.85,-3,15.22],['games',11.05,-3,15.22],
 ['dj',3.98,-3,13.2],['studio',10.7,3.85,14.4],['studio',7.9,3.85,12.4],['studio',5.4,3.85,23.1],['pool',19.43,-.6,3.65],['spa',23.6,-.4,4.84]
]
export function preset(e,i){
 const s=e.state
 e.sky(['sunset','blue','night','day','blue','night','night'][i])
 s.lamps={};s.tvs={};s.tones={};s.lights=i!==6;s.shade=i===5;s.shades={};s.blue=i===4
 Object.assign(s.power,{music:[1,2,4].includes(i),fire:[1,4,5].includes(i),tv:i===1,dj:i===2,studio:i===3,games:i===2,spa:i===4,pool:i!==6})
 if(i===1){s.lamps.p0_living=false;e.models.animatedShades.forEach((v,j)=>{if(v.width>12)s.shades[j]=true})}
 if(i===2||i===5){s.lights=false;for(const k of i===2?['bm_games','bm_dist','ext','ext_porch']:['ext','ext_porch','p0_foyer','p2_foyer','p2_dressing','p2_terrace'])s.lamps[k]=true}
 if(i===3)e.models.animatedShades.forEach((v,j)=>{if(v.z>26.5&&v.x<8)s.shades[j]=true})
 for(const d of e.apertures)if(d.shades.some(j=>s.shades[j]??s.shade))e.setDoor(d,false)
 if(i===0){s.gate=true;s.garage=false}
 e.invalidate()
}
export class Walk {
 constructor(e){
  this.e=e;this.keys=new Set();this.audio=new Ambience()
  this.pitch=0;this.yaw=0;this.hint=null
  this.grid=new Map()
  for(const a of e.solids){
    if(a.hi-a.lo<.08&&a.x2-a.x1>2&&a.z2-a.z1>2)continue
    for(let i=Math.floor(a.x1-.26);i<=a.x2+.26;i++)for(let j=Math.floor(a.z1-.26);j<=a.z2+.26;j++){
      const key=i*100+j
      if(!this.grid.has(key))this.grid.set(key,[])
      this.grid.get(key).push(a)
    }
  }
  this.targets=[]
  const add=(at,label,action,r=2.15,door=false)=>this.targets.push({at,label,action,r,door})
  for(const d of doors){
    const act=()=>e.setDoor(d,!d.open)
    for(let i=0;i<d.n;i++) {
      const along=d.a+(i+.5)*(d.b-d.a)/d.n
      add(d.axis==='x'?[along,d.center[1],d.p]:[d.p,d.center[1],along],()=> (d.open?'Cerrar · ':'Abrir · ')+d.label,act,2.65,true)
    }
  }
  const newSeats=[
    ...[14.7,15.55,16.45,17.3].map(z=>[12.12,.35,z,1.411,Math.PI/2,'Taburete de cocina']),
    ...[3.5,4.35,5.2].map(x=>[x,-3,15.82,1.435,Math.PI,'Bar del club']),
    [6.22,-3,17.9,1.435,Math.PI/2,'Bar del club'],
    [19.72,3.85,9.62,1.186,-.42,'Sillón oeste del balcón'],
    [21.98,3.85,9.62,1.186,.42,'Sillón este del balcón'],
    ...e.catalog?.assets.includes('bk_armchair_calin')?[[23.588,3.85,12.473,1.19,Math.PI-.84,'Butaca de invitados']]:[],
    ...e.catalog?.assets.includes('bk_armchair_soave')?[[12.20,-3,14.0,1.18,Math.PI,'Sillón club ajedrez']]:[],
    ...e.catalog?.assets.includes('bk_armchair_soave_arms')?[[22.90,7.1,18.65,1.15,0,'Sofá sur terraza']]:[]
  ]
  for(const [x,y,z,h,angle,label] of [...seats,...newSeats])add([x,y+.6,z],()=>label==='Jacuzzi'?'Entrar en el jacuzzi':'Sentarse · '+label,()=>{
    this.seated={...this.p,yaw:this.yaw,pitch:this.pitch}
    if(label==='Jacuzzi')e.state.power.spa=true
    this.p={x,y,z};this.yaw=angle;this.pitch=-.1;this.eye=y+h;this.sync()
  },label==='Jacuzzi'?3.3:2.1)
  for(const o of e.keys)add(o.at,()=> (e.roomLight(o.id)?'Apagar luz · ':'Encender luz · ')+o.name,()=>e.state.lamps[o.id]=!e.roomLight(o.id),1.45)
  for(const o of e.switches)add(o.at,()=> (o.open?'Cerrar · ':'Abrir · ')+o.label,()=>o.open=!o.open)
  for(const [key,x,y,z] of items.filter(([key])=>key==='tv')){
    const id=planeAt(x,z,y<0?'f-1':y>6?'f2':y>3?'f1':'f0').id
    const tv=()=>e.state.tvs[id]??e.state.power.tv
    add([x,y+1.4,z],()=> (tv()?'Apagar':'Encender')+' · TV de '+getRoom(id).short,()=>e.state.tvs[id]=!tv(),5.8)
  }
  for(const [key,x,y,z] of [...items.filter(([key])=>key!=='tv'),['music',23.86,.35,14.4],['music',23.86,.35,17.6]])add([x,y+1.22,z],()=> (e.state.power[key]?'Apagar · ':'Encender · ')+devices[key],()=>e.state.power[key]=!e.state.power[key],key==='tv'?5.8:2.35)
  for(const d of e.windows){
    const u=d.a+(d.b-d.a)*.65,y=d.y0+Math.min((d.y1-d.y0)/2,.55)
    add(d.axis==='x'?[u,y,d.p]:[d.p,y,u],()=> (d.open?'Cerrar':'Abrir')+' ventana · '+d.face,()=>e.setDoor(d,!d.open),3.48)
  }
  for(const [i,s] of e.models.animatedShades.entries()){
    const blind=s.kind==='blind',offset=blind?0:-s.width*.40
    const at=[s.x+(s.axis==='X'?offset:0),blind?s.y0+s.height-.17:s.y0+1.6,s.z+(s.axis==='Z'?offset:0)]
    const closed=()=>e.state.shades[i]??e.state.shade
    add(at,()=>blind?(closed()?'Subir':'Bajar')+' persiana':(closed()?'Recoger':'Extender')+' cortina',()=>e.setShade(i,!closed()),3.65)
  }
  for(const [id,z,label] of [['gate',33.8,'Portón de calle'],['garage',26.6,'Puerta seccional']])for(const x of [3.7,6.1,8.52])add([x,1.4,z],()=>label,()=>e.state[id]=!e.state[id],3.25,true)
 }
 go(id){
   this.seated=null;this.keys.clear()
   const kitchen=id==='p0_kitchen'
   let r=getRoom(kitchen?'p0_living':id),[x,z]=kitchen?[8.76,16]:r?.start||[12.4,35.8],y=r?base(r.floor):0
   if(id==='bm_tech')y=-4.35
   const c=r&&getCam(kitchen?'p0_kitchen':r.camId)
   const f=r?.floor||'f0'
   let p=null
   for(let j=0;j<36&&!p;j++)for(let k=0;k<=j*7;k++){
     const a=k*2*Math.PI/(j*7||1),X=x+j*.124*Math.cos(a),Z=z+j*.124*Math.sin(a)
     const Y=this.height(X,Z,y)
     if(!Number.isFinite(Y)||this.hit(X,Y,Z))continue
     if(r&&planeAt(X,Z,f)!==r)continue
     p={x:X,y:Y,z:Z};break
   }
   this.p=p||{x:12.4,y:.07,z:35.8};this.eye=this.p.y+1.63
   this.yaw=c?Math.atan2(this.p.x-c.target[0],this.p.z-c.target[2]):0
   if(!r)this.yaw=0
   if(id==='ext_pool')this.yaw=-1.98
   this.pitch=-.04;this.sync()
 }
 get floor(){return this.p.y<-1.32?'f-1':this.p.y<2.10?'f0':this.p.y<5.48?'f1':'f2'}
 get room(){return planeAt(this.p.x,this.p.z,this.floor)}
 height(x,z,y){
   if(x<.2||x>29.8||z<.2||z>38.4)return NaN
   if(x>14.79&&x<19.03&&z>=flight.start&&z<flight.finish+.21&&!(y<-.01&&x<14.9)){
    if(x<flight.west+.13||x>flight.east-.14||z>flight.finish-.22||z<flight.turn+.205&&x>flight.left-.17&&x<flight.right+.21)return NaN
    const t=clamp((z-flight.start)/(flight.turn-flight.start),0,1)/2,k=(x<16.9?t:1-t)
    for(let i=0;i<3;i++){const h=MathUtils.lerp(elevations[i],elevations[i+1],k);if(Math.abs(h-y)<.37)return h}
    return NaN
   }
   if(y<-1.3){
    if(x>13.65&&x<15.55&&z>=7.2&&z<10)return -4.35+1.35*(z-7.2)/2.8
    if(z<7.2&&x>10&&x<18&&z>3.2)return -4.35
    if(x>18.9&&x<22.79&&z>17.09&&z<20.1)return -3
    return planeAt(x,z,'f-1')?-3:NaN
   }
   if(y>2){
    const f=y>5.48?'f2':'f1'
    if(f==='f2'&&z>=19.3&&z<21.12&&x>=14.7&&x<=19)return 7.1
    return planeAt(x,z,f)?base(f):NaN
   }
   if(x>court.edge&&x<court.end&&z>court.z&&z<court.south)return NaN
   if(x>8.5&&x<19.5&&z>2.6&&z<7.4)return x<9.75?-.32:x<10.65?-.68:x<11.55?-1.06:-1.24
   if(Math.abs(x-ramp.x)<ramp.width/2&&z>=ramp.top&&z<=ramp.toe)
     return MathUtils.lerp(ramp.high,ramp.low,(z-ramp.top)/(ramp.toe-ramp.top))
   if(x>11&&x<13.8&&z>26.55&&z<27.6)return .04+.31*(27.6-z)/1.05
   if(x>2.4&&x<24.65&&z>=12.18&&z<19.8||x>2.4&&x<19&&z>=19.8&&z<=26.6||x>=19&&x<23.2&&z>=19.8&&z<24.4)return .35
   if(x>.6&&x<2.4&&z>12.2&&z<17.2)return x>1.91?.22:.08
   if(x>6.8&&x<23.2&&z>=7.6&&z<12.2)return z<8.2?.17:.35
   return z>=34?.07:.025
 }
 hit(x,y,z,open=false){
   const pool=x>8.23&&x<19.77&&z>2.3&&z<7.69&&y>-1.31
   const r=.205
   if(y>-.5&&y<1&&x>2.44&&x<9.76){
    if(!open&&z>30&&z<34.24){
      const theta=this.e.times[0]*1.54
      const u=Math.min(x-2.72,9.48-x),v=33.86-z
      const t=clamp(u*Math.cos(theta)+v*Math.sin(theta),0,3.365)
      if(Math.hypot(u-t*Math.cos(theta),v-t*Math.sin(theta))<.25)return 'gate'
    }
    if(!open&&this.e.times[1]<.84&&Math.abs(z-26.55)<.29)return 'garage'
   }
   if(!open)for(const d of doors){
    if(y+1.65<d.y0||y+.22>d.y1)continue
    const a=d.axis==='x'?x:z,b=d.axis==='x'?z:x
    if(Math.abs(b-d.p)<.26&&a>d.a-r&&a<d.b+r&&(d.amount<.89||d.n>1&&a<d.a+(d.b-d.a)/d.n+r))return d.id
    if(!d.sliding&&d.amount>0){
      const theta=d.nodes[0].rotation.y*(d.axis==='x'?-1:1)
      const u=d.hingeEnd?d.b-a:a-d.a,v=(b-d.p)*(d.hingeEnd?-1:1),t=clamp(u*Math.cos(theta)+v*Math.sin(theta),0,d.b-d.a)
      if(Math.hypot(u-t*Math.cos(theta),v-t*Math.sin(theta))<.229)return d.id
    }
    if(d.sliding&&d.amount>0&&Math.abs(b-d.p)<.37&&a>d.a-r&&a<d.b+r){
      const shutter=this.e.models.animatedShades.findIndex(s=>Math.abs(s.y0-d.y0)<.5&&Math.abs(s.x-d.center[0])<.52&&Math.abs(s.z-d.center[2])<.52)
      if(shutter>=0&&this.e.models.animatedShades[shutter].cur>.44)return d.id
    }
   }
   for(const w of this.e.windows){
     if(y+1.69<=w.y0||y+.21>=w.y1)continue
     const a=w.axis==='x'?x:z,b=w.axis==='x'?z:x
     if(Math.abs(b-w.p)<.26&&a>w.a-r&&a<w.b+r)return w.id
   }
   const near=this.grid.get(Math.floor(x)*100+Math.floor(z))||[]
   for(const a of near){
    if(a.lo>=y+1.69||a.hi<=y+.21||x<a.x1-r||x>a.x2+r||z<a.z1-r||z>a.z2+r)continue
    if(pool&&['volcanicTile','slateBlack','neroMarquina','extTile','paveRoad','grass','chrome'].includes(a.name))continue
    if(x>13.67&&x<15.53&&z<=10&&z>=7.16&&a.name==='industrial')continue
    if(y<.36&&y>-.01&&a.hi<.38&&a.lo>=-.02)continue
    if(a.name==='glassSmoke'&&a.lo>y+1.59)continue
    if(Math.hypot(x-clamp(x,a.x1,a.x2),z-clamp(z,a.z1,a.z2))<r)return a
   }
 }
 step(dt){
   const e=this.e,p=this.p,keys=this.keys
   if(!this.seated){
    let u=+keys.has('KeyW')-keys.has('KeyS'),v=+keys.has('KeyD')-keys.has('KeyA')
    let dist=Math.min(dt,.07)*(keys.has('ShiftLeft')||keys.has('ShiftRight')?4.1:2.12)
    if(u||v){
      const before={...p}
      let n=Math.ceil(dist/.055)||1,l=dist/Math.hypot(u,v)/n
      const dx=l*(v*Math.cos(this.yaw)-u*Math.sin(this.yaw)),dz=-l*(u*Math.cos(this.yaw)+v*Math.sin(this.yaw))
      for(let j=0;j<n;j++)for(const [x,z] of [[p.x+dx,p.z],[null,p.z+dz]]){
       const X=x??p.x,y=this.height(X,z,p.y)
       const pool=X>8&&X<20&&z>2&&z<8&&p.y>-1.3
       if(!Number.isFinite(y)||Math.abs(y-p.y)>.39&&!pool||this.hit(X,y,z))continue
       Object.assign(p,{x:X,y,z})
      }
      this.audio.stride(Math.hypot(p.x-before.x,p.z-before.z),p,this.room?.id,keys.has('ShiftLeft')||keys.has('ShiftRight'))
    }
    this.eye=MathUtils.lerp(this.eye,p.y+1.63,1-Math.exp(-dt*15))
   }
   this.sync()
   this.target=this.aim()
   this.audio.tick(this.e,p,this.yaw)
 }
 look(dx,dy){this.yaw-=dx*.002;this.pitch=clamp(this.pitch-dy*.002,-1.48,1.48)}
 sync(){
   const c=this.e.camera
   c.position.set(this.p.x-15,this.eye,this.p.z-17)
   c.rotation.set(this.pitch,this.yaw,0,'YXZ')
 }
 blocked(x,y,z){
   const p=this.p
   for(const w of walls){
     if(w.floor!==this.floor)continue
     const X=w.axis==='x'
     const start=X?p.z:p.x
     const t=(w.p-start)/((X?z:x)-start)
     if(!(t>.01&&t<.96))continue
     const u=X?p.x+(x-p.x)*t:p.z+(z-p.z)*t
     if(u<w.a||u>w.b)continue
     const hitY=this.eye+(y-this.eye)*t
     if(!w.ops.some(o=>o.a<u&&o.b>u&&o.y0<hitY&&o.y1>hitY))return true
   }
   return false
 }
 aim(){
   if(this.seated)return {label:()=> 'Levantarse',action:()=>{
     const {x,y,z,yaw,pitch}=this.seated;this.p={x,y,z};this.yaw=yaw;this.pitch=pitch;this.seated=null;this.eye=y+1.63;this.sync()
   }}
   const p=this.p,dir=this.e.camera.getWorldDirection(new Vector3())
   let best=Infinity,found
   for(const o of this.targets){
    const [x,y,z]=o.at,v=new Vector3(x-p.x,y-this.eye,z-p.z),length=v.length()
    if(length>o.r||Math.abs(y-this.eye)>2.1)continue
    const cos=v.normalize().dot(dir)
    if(cos<(o.door?.28:.65))continue
    const score=length*(1.026-cos)+(o.door&&cos>.97?-.005:0)
    if(score<best&&!this.blocked(x,y,z)){best=score;found=o}
   }
   return found
 }
 use(){
   const a=this.aim()
   if(a){const sat=!!this.seated;a.action();if(sat!==!!this.seated)this.audio.play(this.seated?.x===22.09?'agua1':'seat',.3);this.e.invalidate()}
 }
}
