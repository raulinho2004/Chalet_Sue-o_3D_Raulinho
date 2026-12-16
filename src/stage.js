import {collect} from './furniture.js'
import {practicals} from './finishes.js'
import {nuance,neutral,motion,liveArt} from './ambient.js'
import {grazers,darkSky} from './radiance.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js'
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js'
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js'
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {Architecture} from './villa-3d.js'
import {surface,environment,batch,bake} from './materials.js'
import {base,getCam,planeAt,floors,doors,rooms,getRoom} from './site.js'
const V=T.Vector3,lerp=T.MathUtils.lerp
export const world=([x,y,z])=>new V(x-15,y,z-17)
const skies={
 day:[.78,.44,2.52,0xfff0d7,26,38,28,.76,1],
 sunset:[.42,.34,2,0xffb875,-27,13,-24,.66,.85],
 blue:[.32,.29,.62,0xacc7ff,-24,14,-30,.065,.88],
 night:[.29,.34,.63,0x93acf5,12,27,19,.78,1.05]
}
const lamps=[
 [9,3.05,15.8,0xfff3dd],[15,3,16,0xffdfae],[21.5,3.1,16,0xffd69a],[12,3.05,23.5],[21,3.15,21.5,0xfff6ee],[4.3,3,13.8],[5.8,3.1,22.7,0xf5f9ff],[15,3,10],[17.7,5.9,22.5],
 [7.6,-.54,14.4,0xbb6eff],[3.72,-.99,17.96,0xffd69a],[9.41,-1.13,18.31,0xffd6a5],[5.3,-.88,12.42,0x68ceff],[10.35,-.73,12.84,0x9beaff],[19.1,-.45,13.7,0xfff9ed],[21,-.57,21.5],[14,-2.36,5.4],[16,-.51,18.3],
 [13,6.32,14.4,0xff8d39],[6.5,6.3,14.4],[6.5,6.3,23,0xeefff3],[12.8,6.4,24.9,0xfff4e3],[17.6,6.4,14.8,0xfff6ed],[22.7,6.36,15.6],[13,6.28,18.65],
 [11.4,9.7,15.8],[5.6,9.65,15.5,0xfff7e9],[7.3,9.75,22.2],[12.7,9.7,22.2],[18,9.6,15.6],[6.1,2.13,27.8],[11.21,3.26,27.63],[13.55,3.26,27.63],[11.15,2.54,34.31],[13.62,2.54,34.31],[20,3.18,10.45],[9,3.18,10.45],[22.7,2.1,25.24],[4.7,2.9,17.4],[17.2,2.8,20.33],[17.2,9.8,20.3]
]
export class Stage extends Architecture{
 constructor(canvas){
  super()
  this.canvas=canvas
  const gl=this.renderer=new T.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})
  gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
  gl.shadowMap.autoUpdate=false;gl.toneMapping=T.ACESFilmicToneMapping
  this.camera=new T.PerspectiveCamera(56,16/9,.045,260)
  this.controls=new OrbitControls(this.camera,canvas)
  this.controls.enableDamping=true;this.controls.minDistance=.32;this.controls.maxDistance=91
  this.controls.maxPolarAngle=Math.PI*.84
  this.state={tvs:{},tones:{},screens:{},screen:"coast",lights:true,lamps:{},power:{music:false,tv:true,fire:true,dj:true,studio:true,games:true,spa:true,pool:true},shade:false,shades:{},gate:true,garage:false,blue:false}
  this.times=[1,0];this.post=true;this.zone='all';this.time='day';this.clip=[100,100]
  this.cameraTo('ext_front')
 }
 async init(){
  this.basic=new URLSearchParams(location.search).has('basic')
  const [furnish]=await Promise.all([collect(this),surface(this),environment('day')])
  batch(this)
  furnish()
  this.screenMaps={coast:Promise.resolve(this.models.X.screenCinema.map)}
  this.light();bake(this);this.softLights=practicals(this);this.grazing=grazers(this);this.midnight=darkSky()
  await this.sky('day',false)
  const {scene,camera,renderer}=this
  const cp=this.fx=new EffectComposer(renderer)
  cp.addPass(new RenderPass(scene,camera))
  const ao=this.ao=new GTAOPass(scene,camera,960,540)
  ao.updateGtaoMaterial({radius:.45,distanceExponent:1.55,thickness:.48,samples:8})
  ao.updatePdMaterial({radius:5,rings:2,samples:8})
  ao.blendIntensity=.98;cp.addPass(ao)
  this.bloom=new UnrealBloomPass(new T.Vector2(960,540),.19,.28,1.1);cp.addPass(this.bloom)
  cp.addPass(new OutputPass())
  this.mirrors=[]
  // No se vuelve a entrar en el render de otro espejo desde una cámara virtual.
  let nested=false
  const guarded=o=>{
    const render=o.onBeforeRender
    o.onBeforeRender=function(gl,s,c,...args){
      if(nested||s.overrideMaterial)return
      const hidden=[...thisKit.mirrors,thisKit.reflection].filter(j=>j!==o&&j.visible)
      nested=true
      for(const j of hidden)j.visible=false
      try{render.call(o,gl,s,c,...args);o.userData.frame=c.id}
      finally{nested=false;for(const j of hidden)j.visible=true}
    }
  }
  const thisKit=this
  this.M.mirror.envMapIntensity=0
  for(const {room,floor,pos,normal,w,h,round} of this.specular){
   const geom=round?new T.CircleGeometry(w/2,80):new T.PlaneGeometry(w,h)
   const mirror=new Reflector(geom,{textureWidth:w>3?1536:1024,textureHeight:1024,clipBias:.0004,color:0xefefef})
   mirror.userData.room=room
   mirror.position.copy(pos);mirror.lookAt(pos.clone().add(normal))
   guarded(mirror);this.groups[floor].add(mirror);this.mirrors.push(mirror)
  }
  const pond=this.reflection=new Reflector(new T.PlaneGeometry(10.9,4.71),{textureWidth:1024,textureHeight:512,clipBias:.001,color:0xb1c3ce})
  pond.position.copy(world([14,-.058,5]));pond.rotation.x=-Math.PI/2
  pond.material.transparent=true;pond.material.depthWrite=false
  pond.material.uniforms.wave={value:this.models.poolWaterTex}
  pond.material.uniforms.drift={value:0}
  pond.material.fragmentShader='uniform sampler2D wave; uniform float drift;\n'+pond.material.fragmentShader
    .replace('texture2DProj( tDiffuse, vUv )','texture2D( tDiffuse, vUv.xy / vUv.w + (texture2D(wave,vUv.xy / vUv.w * 2. + vec2(drift,.7*drift)).rg - .5)*.045 )')
    .replace('#include <tonemapping_fragment>', 'gl_FragColor.a = 0.26;\n#include <tonemapping_fragment>')
  guarded(pond)
  pond.renderOrder=2;this.groups.ext.add(pond)
  this.resize();this.update(1)
  return this
 }
 light(){
  const s=this.scene
  this.hemi=new T.HemisphereLight(0xfff4e3,0xbbb9b6,.52)
  const sun=this.sun=new T.DirectionalLight()
  sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.018;sun.shadow.bias=-.0002
  Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.5,far:113})
  sun.shadow.camera.updateProjectionMatrix()
  s.add(sun,this.hemi)
  this.sources=lamps.map(([x,y,z,color=0xffd4a0])=>{
   const f=y<0?'f-1':y>7?'f2':y>3.76?'f1':'f0'
   const room=planeAt(x,z,f)
   return {pos:world([x,y,z]),room:room?.id||'ext',color,strength:z>34?.69:z>26.7?2.45:room?.area>50?7.3:4.5}
  })
  for(const [x,y,z,strength] of [[7.43,2.447,16.1,1.85],[8.216,2.301,19.075,.94],[7.743,1.012,16.115,.55],[14.85,2.98,16,2.2]]){
    this.sources.push({pos:world([x,y,z]),room:'p0_living',color:0xffb874,strength})
  }
  const present=new Set(this.sources.map(s=>s.room))
  for(const r of rooms){
   if(present.has(r.id))continue
   const x=r.x+r.w/2,z=r.z+r.d/2
   const y=r.id==='bm_tech'?-2.34:r.id==='bm_corr'?-1.1:base(r.floor)+(r.isExt?1.93:2.55)
   this.sources.push({pos:world([x,y,z]),room:r.id,color:0xffe6c6,strength:r.isExt?1.25:2.6})
  }
  this.spots=Array.from({length:6},()=>{const l=new T.PointLight(0xffffff,0,6.8,2);s.add(l);return l})
  for(const l of this.models.poolLights){l.distance=4.8;l.decay=2}
 }
 async sky(mode,animate=true){
  this.time=mode
  const t=await environment(mode)
  if(mode!==this.time)return
  const s=this.scene,st=skies[mode]
  s.environment=t;s.background=mode==='night'?this.midnight:t;s.backgroundBlurriness=0
  s.backgroundRotation.y=s.environmentRotation.y=mode==='sunset'?1.5:0
  this.fade={st,t:animate?0:1,initial:[s.environmentIntensity,this.hemi.intensity,this.sun.intensity,this.sun.color.clone(),...this.sun.position.toArray(),s.backgroundIntensity,this.renderer.toneMappingExposure]}
  this.transition(0);this.invalidate()
 }
 transition(dt){
  if(!this.fade)return
  const {st,initial:i}=this.fade,k=this.fade.t=Math.min(1,this.fade.t+dt*1.35),v=j=>lerp(i[j],st[j],k)
  this.scene.environmentIntensity=v(0);this.hemi.intensity=v(1);this.sun.intensity=v(2)
  this.sun.color.lerpColors(i[3],new T.Color(st[3]),k)
  this.sun.position.set(v(4),v(5),v(6))
  this.scene.backgroundIntensity=v(7);this.renderer.toneMappingExposure=v(8)
  this.invalidate();if(k===1)this.fade=null
 }
 invalidate(){this.renderer.shadowMap.needsUpdate=true}
 resize(w=this.canvas.clientWidth,h=this.canvas.clientHeight){
  if(!w||!h)return
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix()
  this.renderer.setSize(w,h,false);this.fx?.setSize(w,h);this.ao?.setSize(w*.56|0,h*.56|0);this.bloom?.setSize(w*.68|0,h*.68|0)
 }
 cameraTo(cam){
  const c=typeof cam==='string'?getCam(cam):cam
  this.view=c.id;this.floor('all')
  const ct=this.controls
  ct.enableDamping=false;ct.update()
  this.camera.position.copy(world(c.pos));ct.target.copy(world(c.target))
  this.camera.fov=c.fov??56;this.camera.updateProjectionMatrix();ct.update();ct.enableDamping=true
 }
 floor(id){
  this.zone=id
  const order=[...floors,'roof'],k=order.indexOf(id)
  for(const [key,g] of Object.entries(this.groups)){
   g.visible=id==='all'||(key==='ext'?id!=='f-1':key!=='coast'&&order.indexOf(key)<=k)
   for(const o of this.roofCeilingMeshes[key])o.visible=key!==id
  }
  for(const [j,g] of this.stairs.entries())g.visible=id==='all'||j<=k
  this.section(...this.clip)
  this.invalidate()
 }
 section(x,z){
  this.clip=[+x,+z]
  const planes=[]
  if(x<100)planes.push(new T.Plane(new V(-1,0,0),x*.3-15))
  if(z<100)planes.push(new T.Plane(new V(0,0,-1),z*.34-17))
  const high=({'f-1':-.299,f0:3.325,f1:6.42,f2:9.848})[this.zone]??Infinity
  if(Number.isFinite(high))planes.push(new T.Plane(new V(0,-1,0),high))
  for(const a of this.models.mounts){
    const supportX=a.x-Math.sin(a.rotY)*a.depth,supportZ=a.z-Math.cos(a.rotY)*a.depth
    a.g.visible=a.y+a.h/2+.198<high&&supportX<x*.3&&supportZ<z*.34
  }
  this.renderer.clippingPlanes=planes;this.invalidate()
 }
 setDoor(d,open){
   d.open=open
   if(open)for(const i of d.shades||[])this.state.shades[i]=false
   this.invalidate()
 }
 setShade(index,closed){
   const textile=this.models.animatedShades[index]
   const aperture=this.apertures.find(w=>w.id===textile.owner)
   if(closed&&aperture?.open)this.setDoor(aperture,false)
   this.state.shades[index]=closed
   this.invalidate()
 }
 roomLight(id){return this.state.lamps[id]??this.state.lights}
 tint(id,key,level){
   this.state.tones[id]=nuance(key,level)
   this.invalidate()
 }
 async setScreen(key,file,id){
   const s=this.state
   if(id)s.screens[id]=key
   else{s.screen=key;s.screens={}}
   const dynamic=motion.some(([k])=>k===key)
  const map=await(this.screenMaps[key]??=dynamic?liveArt(key):new T.TextureLoader().loadAsync(file))
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  for(const [k,a] of this.channels){
    if(!k.startsWith('screenCinema/')||a.room==='p1_av'||(id&&id!==a.room))continue
    if((s.screens[a.room]??s.screen)!==key)continue
    a.mat.map=a.mat.emissiveMap=map
  }
  this.invalidate()
 }
 update(dt,t=performance.now()/1000){
  this.transition(dt)
  for(const {light,byRoom,data,last} of this.maps)for(const [id,pixels] of byRoom){
    const tone=this.roomLight(id)?this.state.tones[id]||neutral:null
    if(last[id]===tone)continue
    for(const i of pixels)for(let j=0;j<3;j++)light.image.data[i+j]=tone?Math.min(255,data[i+j]*tone.rgb[j]):0
    last[id]=tone;light.needsUpdate=true
  }
  const {state:s,models:m,camera:c}=this,q=Math.min(1,dt*4.5)
  const change=(v,target)=>Math.abs(+target-v)<.004?+target:lerp(v,+target,q)
  for(const d of this.windows)if(d.amount!==+d.open){d.apply(change(d.amount,d.open));this.invalidate()}
  for(const d of doors)if(d.amount!==+d.open){d.apply(change(d.amount,d.open));this.invalidate()}
  for(const o of this.switches)if((o.v??0)!==+(!!o.open)){o.move(o.v=change(o.v||0,!!o.open));this.invalidate()}
  for(const [i,key] of ['gate','garage'].entries())this.times[i]=change(this.times[i],s[key])
  if(this.times.some((v,i)=>v!==+(i?s.garage:s.gate)))this.invalidate()
  m.setGarageState(...this.times)
  for(const [i,sh] of m.animatedShades.entries()){
    const n=change(sh.cur??0,s.shades[i]??s.shade)
    if(n===sh.cur)continue
    sh.cur=n
    if(sh.kind==='curtain')sh.leftPivot.scale.x=sh.rightPivot.scale.x=sh.openScale+n*(1-sh.openScale)
    else sh.applyState(n)
    this.invalidate()
  }
  m.setPoolLedColor(s.blue?'blue':'red');m.poolLedMat.emissiveIntensity=s.power.pool?4.8:0
  if(!s.power.pool)m.poolLedMat.color.setHex(0x1b1c22)
  m.poolLights.forEach(l=>l.intensity=s.power.pool?.83:0)
  m.poolWaterTex.offset.set(t*.023,t*.015)
  this.poolMesh.position.y=-.11+Math.sin(t*1.7)*.006
  for(const [k,a] of this.channels){
    const type=k.split('/')[0]
    const flag=type.startsWith('screen')&&a.room==='bm_games'?'games':type==='screenCinema'&&a.room==='p1_av'?'studio':type==='screenCinema'?'tv':type.startsWith('screen')?'studio':type==='fireGlow'?'fire':type==='pinLight'||type==='ledBlue'&&a.room==='bm_games'?'games':type==='neonPink'||type==='ledPurple'?'dj':null
    const on=flag==='tv'?(s.tvs[a.room]??s.power.tv):flag?s.power[flag]:this.roomLight(a.room)
    const tone=!flag?s.tones[a.room]||neutral:neutral
    if(flag==='tv'&&on)a.mat.map?.userData.update?.(t)
    a.mat.emissive.copy(tone.shade||a.glow)
    a.mat.emissiveIntensity=on?a.power*tone.k*(flag==='dj'?1.2+.65*Math.sin(5*t):flag==='games'?1+.5*Math.sin(8*t):1.6):0
    a.mat.color.copy(tone.shade||a.color).multiplyScalar(on?Math.min(1,tone.k):.018)
  }
  this.fires.forEach((f,i)=>{f.visible=s.power.fire;f.scale.y=1+.38*Math.sin(t*8+i*2.71)+.14*Math.sin(t*17+i)})
  if(s.power.games)for(const [i,ball] of this.pinballs.entries()){
   const u=(t*.82+i*.47)%1
   ball.position.x=.207*Math.sin(10*Math.PI*u)*Math.sin(Math.PI*u)
   ball.position.z=.355-.665*(1-Math.abs(2*u-1))
  }
  if(m.ball&&s.power.dj)m.ball.rotation.y=t*.66
  for(const [i,o] of this.meters.entries()){
    o.visible=s.power.dj;o.scale.y=.35+Math.abs(Math.sin(t*5+i*.62)*Math.cos(i*.84+t*8))*2.2
    o.position.y=1.135+.0365*o.scale.y
  }
  const position=c.position
  for(const {mesh,mat,room} of this.softLights){
   mesh.visible=this.roomLight(room)
   const tone=s.tones[room]||neutral
   mat.opacity=tone.k*(this.time==='day'?.15:.29)
   if(tone.shade)mat.color.copy(tone.shade)
   else mat.color.setHex(0xff9f4b)
  }
  this.grazing.visible=this.zone==='all'&&this.roomLight('ext')
  this.grazing.material.opacity={day:.015,sunset:.19,blue:.36,night:.74}[this.time]*(s.tones.ext?.k??1)
  const front=position.z>21&&Math.abs(position.x)<17
  const list=this.sources
  for(const l of list)l.dist=l.pos.distanceToSquared(position)+(this.roomLight(l.room)?0:230)
  list.sort((a,b)=>a.dist-b.dist)
  const far=position.length()>20
  for(const [i,pt] of this.spots.entries()){
   const l=far?list.filter(x=>['ext','ext_porch','p2_terrace','p1_balcony','p0_living','p1_guest','p1_gaming'].includes(x.room))[i]||list[i]:list[i]
   if(front&&this.time!=='day'){
      const [x,y,z,k,r]=[[12.43,2.58,27.89,10.64,'ext'],[6.15,2.19,29.03,8.2,'ext'],[12.4,5.95,25.54,8.3,'p1_sbath'],[8.69,5.83,28.18,7.85,'ext'],[22.5,5.94,18.55,14.5,'p1_guest'],[12.15,1.52,32.45,9.54,'ext']][i]
      pt.position.copy(world([x,y,z]));pt.color.setHex(0xffc484)
      if(s.tones[r]?.shade)pt.color.copy(s.tones[r].shade)
      pt.intensity=this.roomLight(r)?k*(s.tones[r]?.k??1):0;continue
   }
   pt.position.copy(l.pos);pt.position.y-=.53;pt.color.setHex(l.color)
   if(l.room==='bm_games'&&s.power.dj&&l.pos.z<0)pt.color.setHSL(.672+.134*Math.sin(t*1.25+i),.87,.69)
   if(s.tones[l.room]?.shade)pt.color.copy(s.tones[l.room].shade)
   pt.intensity=this.roomLight(l.room)?l.strength*(s.tones[l.room]?.k??1)*(far?1.8:l.room==='bm_games'&&l.pos.z>0?.68:1)*(this.time==='day'?.71:1.24):0
  }
  const x=position.x+15,z=position.z+17,y=position.y,f=y<0?'f-1':y<3.85?'f0':y<7.1?'f1':'f2'
  this.activeFloor=f
  const room=planeAt(x,z,f)
  this.interior=room&&!room.isExt&&!room.id.includes('stairs')&&this.zone==='all'
  this.mirrors.forEach((o,i)=>{
    const spec=this.specular[i],dist=position.distanceTo(o.position)
    o.visible=Math.abs(y-o.position.y)<2.38&&(room?.id===spec.room||dist<4.2)&&spec.normal.dot(position)>spec.normal.dot(o.position)
  })
  this.reflection.visible=this.zone==='all'&&!this.interior&&y>-.01&&z<16
  this.reflection.material.uniforms.drift.value=t*.018
  if(this.bubbles){this.bubbles.visible=s.power.spa;this.bubbles.position.y=.018*Math.sin(t*8);this.bubbles.scale.y=1+.026*Math.cos(t*11)}
 }
 draw(){
  const culled=[]
  if(this.walking&&this.zone==='all'&&!this.renderer.shadowMap.needsUpdate){
    const z=this.camera.position.z+17
    // Las plantas se ocultan sólo durante el paseo y lejos del hueco de escalera.
    if((z>27.5||z<7.6)&&this.camera.position.y>0)culled.push(this.groups['f-1'])
  }
  for(const g of culled)g.visible=false
  try{
    if(this.post)this.fx.render()
    else this.renderer.render(this.scene,this.camera)
  }finally{for(const g of culled)g.visible=true}
 }
}
