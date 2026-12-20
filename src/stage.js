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
import {base,getCam,planeAt,floors,doors,walls,rooms,getRoom} from './site.js'
const V=T.Vector3,lerp=T.MathUtils.lerp
export const world=([x,y,z])=>new V(x-15,y,z-17)

// Perfiles gráficos escalables desde PCs modestos (Rendimiento) hasta NVIDIA RTX 3090 (Ultra / Cinemático / Fotografía)
export const PROFILES={
 performance:{label:'Rendimiento',desc:'PCs modestos · Máxima fluidez',pixelRatio:1,msaa:0,post:false,aoScale:0,aoSamples:0,bloom:false,shadow:1024,spots:4,mirrors:false,poolReflect:false,propDist:7,midDist:16,propShadows:false},
 high:{label:'Alto',desc:'Equilibrio calidad y velocidad',pixelRatio:1.15,msaa:2,post:true,aoScale:.45,aoSamples:6,bloom:true,shadow:2048,spots:6,mirrors:true,poolReflect:true,propDist:11,midDist:28,propShadows:false},
 ultra:{label:'Ultra',desc:'RTX 3090 · >60 FPS en 1440p',pixelRatio:1.35,msaa:2,post:true,aoScale:.56,aoSamples:8,bloom:true,shadow:4096,spots:8,mirrors:true,poolReflect:true,propDist:13.5,midDist:36,propShadows:false},
 cinematic:{label:'Cinemático',desc:'Máxima calidad interactiva',pixelRatio:1.75,msaa:2,post:true,aoScale:.78,aoSamples:14,bloom:true,shadow:4096,spots:8,mirrors:true,poolReflect:true,propDist:24,midDist:65,propShadows:true},
 photo:{label:'Fotografía',desc:'Trazado de rayos 4K progresivo',pixelRatio:1.5,msaa:2,post:true,aoScale:.85,aoSamples:12,bloom:true,shadow:4096,spots:8,mirrors:true,poolReflect:true,propDist:140,midDist:140,propShadows:true}
}

function detectProfile(gl){
 try{
   const q=new URLSearchParams(location.search).get('profile')
   if(q&&PROFILES[q])return q
   const saved=localStorage.getItem('villa_profile')
   if(saved&&PROFILES[saved]&&saved!=='photo')return saved
 }catch{}
 try{
   const ctx=gl.getContext()
   const dbg=ctx.getExtension('WEBGL_debug_renderer_info')
   const gpu=dbg?String(ctx.getParameter(dbg.UNMASKED_RENDERER_WEBGL)||''):''
   if(/RTX\s*(30[789]0|40[6789]0|50[789]0)|RX\s*(6[89]00|7[89]00|9070)|Apple M[234]\s*(Pro|Max|Ultra)/i.test(gpu))return 'ultra'
   if(/SwiftShader|llvmpipe|Intel.*(HD|UHD|Iris\s*Plus)|Mali|Adreno|Mesa|Software/i.test(gpu))return 'performance'
 }catch{}
 return 'high'
}

// Mapa PMREM cálido para el sótano sin ventanas: evita que el cielo diurno se refleje en el mármol de la barra VIP.
function buildInteriorEnv(renderer){
 const pmrem=new T.PMREMGenerator(renderer)
 const s=new T.Scene()
 s.background=new T.Color(0x0b0c10)
 const add=(col,pos,size)=>{
   const m=new T.Mesh(new T.BoxGeometry(...size),new T.MeshBasicMaterial({color:col}))
   m.position.set(...pos);s.add(m)
 }
 add(0x201d1a,[0,-4,0],[18,.2,18])
 add(0x14151a,[0,4,0],[18,.2,18])
 add(0xffd6a0,[0,3.2,0],[6,.12,6])
 add(0x9b6bff,[-6,1.2,-2],[.2,2.4,5])
 add(0x38bdf8,[6,1.2,-3],[.2,2.2,4])
 add(0xffb874,[0,1.4,6],[5,.25,.2])
 const rt=pmrem.fromScene(s,.032)
 pmrem.dispose()
 return rt.texture
}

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

// Comprueba los cerramientos interpuestos entre el ojo y la pieza.
// Los huecos acristalados y los de paso siempre se consideran abiertos.
function throughWall(x,y,z,tx,ty,tz){
 // Forjados opacos. Se deja margen en vuelos y huecos para no ocultar la escalera.
 for(const h of [3.76,7.02,10.32]){
   if((y-h)*(ty-h)>=0)continue
   const k=(h-y)/(ty-y),u=x+(tx-x)*k,v=z+(tz-z)*k
   if(u>14.2&&u<19.5&&v>19.1)continue
   if(u>3.9&&u<(h>9?14.7:24.3)&&v>12.45&&v<(u>19?19.45:25.1))return true
 }
 for(const w of walls){
   const along=w.axis==='x',d=along?tz-z:tx-x
   if(Math.abs(d)<.001)continue
   const t=(w.p-(along?z:x))/d
   if(t<.003||t>.989)continue
   const u=along?x+(tx-x)*t:z+(tz-z)*t
   const h=y+(ty-y)*t
   if(u<w.a||u>w.b||h<w.y||h>w.top)continue
   if(w.ops.some(o=>u>o.a-.09&&u<o.b+.09&&h>=o.y0-.08&&h<=o.y1+.08))continue
   return true
 }
 return false
}
function blocked(x,y,z,p){
 const {min:a,max:b}=p.bounds
 const tx=p.pos.x+15,tz=p.pos.z+17,ty=(a.y+b.y)*.5
 if(!throughWall(x,y,z,tx,ty,tz))return false
 for(const X of [a.x+15,b.x+15])for(const Z of [a.z+17,b.z+17]){
   if(!throughWall(x,y,z,X,b.y,Z)||!throughWall(x,y,z,X,a.y,Z))return false
 }
 return true
}

export class Stage extends Architecture{
 constructor(canvas){
  super()
  this.canvas=canvas
  const gl=this.renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})
  gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
  gl.shadowMap.autoUpdate=false;gl.toneMapping=T.ACESFilmicToneMapping
  this.camera=new T.PerspectiveCamera(56,16/9,.045,260)
  this.controls=new OrbitControls(this.camera,canvas)
  this.controls.enableDamping=true;this.controls.minDistance=.32;this.controls.maxDistance=91
  this.controls.maxPolarAngle=Math.PI*.84
  this.state={tvs:{},tones:{},screens:{},screen:"coast",lights:true,lamps:{},power:{music:false,tv:true,fire:true,dj:true,studio:true,games:true,spa:true,pool:true},shade:false,shades:{},gate:true,garage:false,blue:false}
  this.times=[1,0];this.profile=detectProfile(gl);this.post=PROFILES[this.profile].post
  this.zone='all';this.time='day';this.clip=[100,100]
  this.cameraTo('ext_front')
 }
 async init(){
  this.basic=new URLSearchParams(location.search).has('basic')
  const [furnish]=await Promise.all([collect(this),surface(this),environment('day')])
  batch(this)
  furnish()
  this.screenMaps={coast:Promise.resolve(this.models.X.screenCinema.map)}
  this.light();bake(this);this.softLights=practicals(this);this.grazing=grazers(this);this.midnight=darkSky()
  // Asigna el entorno cálido subterráneo a todos los materiales del sótano (Club VIP, barra, gimnasio)
  this.interiorEnv=buildInteriorEnv(this.renderer)
  this.bindBasementEnv()
  await this.sky('day',false)
  this.buildComposer()
  this.mirrors=[]
  let nested=false
  const guarded=o=>{
    const render=o.onBeforeRender
    let mirrorView=null
    o.onBeforeRender=function(gl,s,c,...args){
      if(nested||s.overrideMaterial)return
      // El agua proyecta el último reflejo desde su propia matriz. Las ondas se
      // animan a cada fotograma aunque la cámara apenas haya cambiado de sitio.
      if(o===thisKit.reflection&&thisKit.walking&&thisKit.profile!=='photo'){
        const now=performance.now(),cache=thisKit.pondView
        if(cache&&now-cache.at<100&&cache.p.distanceToSquared(c.position)<.0225&&
           cache.q.angleTo(c.quaternion)<.075&&!gl.shadowMap.needsUpdate)return
        thisKit.pondView={at:now,p:c.position.clone(),q:c.quaternion.clone()}
      }else if(o===thisKit.reflection)thisKit.pondView=null
      // Reutilizar la proyección del espejo durante giros pequeños. Se renueva
      // al moverse, abrir una hoja o cambiar de luz, y en cada fotografía.
      if(o!==thisKit.reflection&&thisKit.walking&&thisKit.profile!=='photo'){
        const now=performance.now()
        if(mirrorView&&now-mirrorView.at<48&&!gl.shadowMap.needsUpdate&&
           mirrorView.p.distanceToSquared(c.position)<.0049&&mirrorView.q.angleTo(c.quaternion)<.035)return
        mirrorView={at:now,p:c.position.clone(),q:c.quaternion.clone()}
      }else mirrorView=null
      const hidden=[...thisKit.mirrors,thisKit.reflection].filter(j=>j!==o&&j.visible)
      // Desde el agua, el forjado oculta el sótano y el detalle interior diminuto.
      if(o===thisKit.reflection&&thisKit.walking&&thisKit.profile!=='photo'){
        for(const p of thisKit.propGroups||[])if(p.g.visible&&(p.floor==='f-1'||p.tier==='prop'&&p.floor!=='ext'))hidden.push(p.g)
      }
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
  this.setProfile(this.profile,false)
  this.resize();this.update(1)
  return this
 }
 bindBasementEnv(){
  const env=this.interiorEnv,seen=new Map()
  this.groups['f-1'].traverse(o=>{
    if(!o.isMesh||!o.material)return
    const list=Array.isArray(o.material)?o.material:[o.material]
    const next=list.map(m=>{
      if(!m||m===this.M.mirror||!(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial))return m
      if(!seen.has(m)){
        const c=m.clone()
        c.onBeforeCompile=m.onBeforeCompile
        c.customProgramCacheKey=m.customProgramCacheKey
        c.envMap=env
        c.envMapIntensity=Math.min(c.envMapIntensity??1,.65)
        seen.set(m,c)
      }
      return seen.get(m)
    })
    o.material=Array.isArray(o.material)?next:next[0]
  })
 }
 buildComposer(){
  const {scene,camera,renderer}=this
  const prof=PROFILES[this.profile]||PROFILES.ultra
  if(this.fx){
    try{this.fx.renderTarget1?.dispose();this.fx.renderTarget2?.dispose()}catch{}
  }
  const w=Math.max(1,this.canvas.clientWidth||1280),h=Math.max(1,this.canvas.clientHeight||720)
  const rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:prof.msaa})
  if(prof.aoScale)rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
  const cp=this.fx=new EffectComposer(renderer,rt)
  cp.addPass(new RenderPass(scene,camera))
  const ao=this.ao=new GTAOPass(scene,camera,Math.max(256,w*(prof.aoScale||.5)|0),Math.max(144,h*(prof.aoScale||.5)|0))
  ao.updateGtaoMaterial({radius:.44,distanceExponent:1.55,thickness:.46,samples:Math.max(4,prof.aoSamples||8)})
  ao.updatePdMaterial({radius:4,rings:2,samples:Math.max(4,prof.aoSamples||8)})
  ao.blendIntensity=.94
  ao.enabled=prof.aoScale>0
  // Reutiliza la profundidad resuelta del RenderPass para evitar el segundo dibujo de toda la escena.
  if(ao.enabled){
    const render=ao.render.bind(ao)
    ao.render=(renderer,out,input,...args)=>{
      if(ao.depthTexture!==input.depthTexture)ao.setGBuffer(input.depthTexture)
      render(renderer,out,input,...args)
    }
  }
  cp.addPass(ao)
  this.bloom=new UnrealBloomPass(new T.Vector2(w*.68|0,h*.68|0),.17,.28,1.12)
  this.bloom.enabled=!!prof.bloom
  cp.addPass(this.bloom)
  cp.addPass(new OutputPass())
 }
 setProfile(name,savePref=true){
  if(!PROFILES[name])return
  this.profile=name
  const prof=PROFILES[name]
  this.post=prof.post
  if(savePref&&name!=='photo')try{localStorage.setItem('villa_profile',name)}catch{}
  const pr=Math.min(window.devicePixelRatio||1,prof.pixelRatio)
  this.renderer.setPixelRatio(pr)
  if(this.sun){
    if(this.sun.shadow.mapSize.x!==prof.shadow){
      this.sun.shadow.mapSize.set(prof.shadow,prof.shadow)
      this.sun.shadow.map?.dispose();this.sun.shadow.map=null
    }
  }
  if(this.fx)this.buildComposer()
  if(this.propGroups){
    for(const p of this.propGroups){
      if(p.tier==='prop')p.g.traverse(o=>{if(o.isMesh)o.castShadow=!!prof.propShadows})
    }
  }
  this.resize()
  this.invalidate()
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
  this.spots=Array.from({length:8},()=>{const l=new T.PointLight(0xffffff,0,6.8,2);s.add(l);return l})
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
  const prof=PROFILES[this.profile]||PROFILES.ultra
  const pr=this.renderer.getPixelRatio()
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix()
  this.renderer.setSize(w,h,false)
  if(this.fx){
    this.fx.setPixelRatio(pr);this.fx.setSize(w,h)
    // Conservar resolución y MSAA en la escena. Solo el halo y el sombreado
    // difuso admiten una trama más ligera durante el paseo.
    const moving=this.walking&&['ultra','high'].includes(this.profile)
    const aoScale=moving?prof.aoScale*.8:prof.aoScale,bloomScale=moving?.45:.68
    if(this.ao&&prof.aoScale>0)this.ao.setSize(Math.max(256,w*aoScale|0),Math.max(144,h*aoScale|0))
    if(this.bloom)this.bloom.setSize(Math.max(256,w*bloomScale|0),Math.max(144,h*bloomScale|0))
  }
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
  const prof=PROFILES[this.profile]||PROFILES.ultra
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
  if(s.power.games)for(const [i,ball] of (this.pinballs||[]).entries()){
   const u=(t*.82+i*.47)%1
   ball.position.x=.207*Math.sin(10*Math.PI*u)*Math.sin(Math.PI*u)
   ball.position.z=.355-.665*(1-Math.abs(2*u-1))
  }
  if(m.ball&&s.power.dj)m.ball.rotation.y=t*.66
  for(const [i,o] of (this.meters||[]).entries()){
    o.visible=s.power.dj;o.scale.y=.35+Math.abs(Math.sin(t*5+i*.62)*Math.cos(i*.84+t*8))*2.2
    o.position.y=1.207+.0365*o.scale.y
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
  const maxSpots=prof.spots
  const frontLights=[[12.43,2.58,27.89,10.64,'ext'],[6.15,2.19,29.03,8.2,'ext'],[12.4,5.95,25.54,8.3,'p1_sbath'],[8.69,5.83,28.18,7.85,'ext'],[22.5,5.94,18.55,14.5,'p1_guest'],[12.15,1.52,32.45,9.54,'ext']]
  for(const [i,pt] of this.spots.entries()){
   if(i>=maxSpots){pt.intensity=0;continue}
   const l=far?list.filter(x=>['ext','ext_porch','p2_terrace','p1_balcony','p0_living','p1_guest','p1_gaming'].includes(x.room))[i]||list[i]:list[i]
   if(front&&this.time!=='day'&&i<frontLights.length){
      const [x,y,z,k,r]=frontLights[i]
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
    o.visible=prof.mirrors&&Math.abs(y-o.position.y)<2.38&&(room?.id===spec.room||dist<4.2)&&spec.normal.dot(position)>spec.normal.dot(o.position)
  })
  this.reflection.visible=prof.poolReflect&&this.zone==='all'&&!this.interior&&y>-.01&&z<16
  this.reflection.material.uniforms.drift.value=t*.018
  if(this.bubbles){this.bubbles.visible=s.power.spa;this.bubbles.position.y=.018*Math.sin(t*8);this.bubbles.scale.y=1+.026*Math.cos(t*11)}
  // Culling inteligente por distancia, nivel y cerramientos (garaje cerrado / sótano oculto):
  // multiplica los FPS en 1440p y en PCs modestos sin perder ni un detalle visible en estancia.
  if(this.propGroups){
    const dProp2=prof.propDist*prof.propDist,dMid2=(prof.midDist||40)**2
    const garageClosed=!s.garage&&this.zone==='all'&&(z>26.8||y>3.7||x>14.5)&&x>2.2
    const hideOtherFloor=this.zone==='all'&&this.interior
    const walking=this.walking&&this.zone==='all'&&!this.renderer.shadowMap.needsUpdate
    const refresh=walking&&(!this.lastEye||this.lastEye.distanceToSquared(position)>.0225)
    // Los reflejos necesitan también las piezas situadas a espaldas del visitante.
    const direct=walking&&!this.mirrors.some(o=>o.visible)&&!this.reflection.visible
    if(direct){
      c.updateMatrixWorld()
      this.cullView??=new T.Frustum()
      this.cullMatrix??=new T.Matrix4()
      this.cullView.setFromProjectionMatrix(this.cullMatrix.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse))
    }
    if(refresh)this.lastEye=position.clone()
    if(!walking)this.lastEye=null
    for(const [idx,p] of this.propGroups.entries()){
      const dist2=position.distanceToSquared(p.pos)
      if((walking&&p.floor==='roof'&&this.interior&&y<10.1)||
         (p.room==='p0_garage'&&garageClosed)||
         (hideOtherFloor&&p.floor!=='ext'&&p.floor!==f&&Math.abs(p.pos.y-y)>3.35)||
         (p.tier==='prop'&&(dist2>dProp2||walking&&p.floor!=='ext'&&p.floor!==f&&dist2>64))||
         (p.tier==='mid'&&dist2>dMid2)){
        p.g.visible=false;p.checkEye=true;continue
      }
      if(direct&&!this.cullView.intersectsBox(this.catalog.placed[idx].bounds)){
        p.g.visible=false;p.checkEye=true;continue
      }
      if(refresh||walking&&p.checkEye){
        p.checkEye=false
        p.bounds=this.catalog.placed[idx].bounds
        p.blocked=dist2>6.25&&blocked(x,y,z,p)
      }
      if(walking&&p.blocked){p.g.visible=false;continue}
      p.g.visible=true
    }
  }
 }
 draw(){
  const culled=[]
  if(this.zone==='all'&&!this.renderer.shadowMap.needsUpdate){
    const x=this.camera.position.x+15,z=this.camera.position.z+17,y=this.camera.position.y
    const nearPatio=x>21&&z>7&&z<19,nearStairs=x>13.5&&x<20&&z>19&&z<27.5
    // El sótano queda oculto bajo forjado desde la calle o plantas altas (salvo junto al patio inglés o hueco de escalera)
    if(y>3.7||(y>0.2&&(z>27.2||z<7.2)&&!nearPatio&&!nearStairs))culled.push(this.groups['f-1'])
    else if(y<-0.4&&this.interior)culled.push(this.groups.f1,this.groups.f2,this.groups.roof)
    if(this.walking&&this.interior&&!nearStairs&&!nearPatio){
      // El intradós de la cubierta es el techo de toda la planta superior.
      for(const f of ['f-1','f0','f1','f2','roof'])if(f!==this.activeFloor&&!(f==='roof'&&this.activeFloor==='f2'))culled.push(this.groups[f])
      if(y<0&&x<13.2)culled.push(this.groups.ext,this.groups.coast)
    }
  }
  for(const g of culled)g.visible=false
  try{
    if(this.post)this.fx.render()
    else this.renderer.render(this.scene,this.camera)
  }finally{for(const g of culled)g.visible=true}
 }
}
