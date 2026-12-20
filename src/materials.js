import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {doors,base, planeAt, floors} from './site.js'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
const cache = {}
const loader=new T.TextureLoader()
const texture=(id,s)=>cache[id+s]??=loader.loadAsync('./assets/'+id+'_'+s+'.jpg').then(t=>{
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
 if(s.startsWith('diff'))t.colorSpace=T.SRGBColorSpace
 return t
})
const hdrs={day:'kloofendal_48d_partly_cloudy_puresky',sunset:'venice_sunset',blue:'kloppenheim_06_puresky',night:'dikhololo_night'}
export function environment(time){
 return cache[time]??=new HDRLoader().loadAsync('./assets/'+hdrs[time]+'.hdr').then(t=>{
 t.mapping=T.EquirectangularReflectionMapping;return t
 })
}
// Conjuntos fotográficos locales (Poly Haven + ambientCG 2K CC0): albedo, normales OpenGL y rugosidad.
async function finishes(e){
 const {M,models:{X}}=e
 const sheets=[
   ['smoked_walnut_veneer',1,.48,[M.woodDark],0x95624b],
   ['slate_floor',2.29,.43,[M.slateBlack],0x9ca9bb],
   ['rubber_tiles',2,.65,[M.gymRubber],0xc0c6d1],
   ['leather_white',.30,.65,[X.leatherBlack]],
   ['rough_linen',.271,.39,[X.clothNavy,X.clothBurgundy]]
 ]
 e.swatches=[]
 await Promise.all(sheets.map(async ([id,meters,normal,materials,tint])=>{
   const [map,normalMap,roughnessMap]=await Promise.all(['Diffuse','nor_gl','Rough'].map(async key=>{
     const tex=await loader.loadAsync('./collection/'+id+'_'+key+'.jpg')
     tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8
     if(key==='Diffuse')tex.colorSpace=T.SRGBColorSpace
     return tex
   }))
   for(const mat of materials){
     if(!mat)continue
     Object.assign(mat,{map,normalMap,roughnessMap})
     mat.userData.meters=meters
     mat.normalScale.setScalar(normal)
     if(tint)mat.color.setHex(tint)
     if(id==='rough_linen')mat.color.multiply(new T.Color(2.42,1.66,1.23))
     mat.needsUpdate=true
   }
   e.swatches.push(id)
 }))
 // Materiales PBR 2K CC0 de ambientCG para mármoles reales, textiles bouclé, metal cepillado y pavimentos.
 const pbrs=[
   ['acg_calacatta',2.4,.22,[M.calacatta],0xf7f7f5,{roughness:.24,metalness:.06}],
   ['acg_nero_marquina',2.2,.20,[M.neroMarquina],0x484b54,{roughness:.22,metalness:.10}],
   ['acg_boucle_light',.55,.42,[M.fabricLight,X.clothBeige],0xe8e3da,{roughness:.93}],
   ['acg_fabric_charcoal',.55,.44,[M.fabricCharc,M.fabricDark,X.curtainDark],0x484d57,{roughness:.92}],
   ['acg_metal_black',1.4,.28,[M.blackMetal],0x2b3038,{roughness:.34,metalness:.78,hasMetal:true}],
   ['acg_limestone_tile',2.7,.28,[M.extTile],0xdedbd4,{roughness:.76,metalness:.04}],
   ['acg_grass_med',3.6,.48,[M.grass],0xa2c18a,{roughness:.94,metalness:0}],
   ['acg_concrete_arch',3.2,.30,[M.industrial,M.garageEpoxy],null,{roughness:.54,metalness:.08}]
 ]
 await Promise.all(pbrs.map(async ([id,meters,normal,materials,tint,opts])=>{
   const keys=['Color','NormalGL','Roughness']
   if(opts.hasMetal)keys.push('Metalness')
   const loaded=await Promise.all(keys.map(async k=>{
     const tex=await loader.loadAsync('./collection/pbr/'+id+'_'+k+'.jpg')
     tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8
     if(k==='Color')tex.colorSpace=T.SRGBColorSpace
     return tex
   }))
   const [map,normalMap,roughnessMap,metalnessMap]=loaded
   for(const mat of materials){
     if(!mat)continue
     mat.map=map;mat.normalMap=normalMap;mat.roughnessMap=roughnessMap
     if(metalnessMap)mat.metalnessMap=metalnessMap
     mat.userData.meters=meters
     mat.normalScale.setScalar(normal)
     if(tint)mat.color.setHex(tint)
     if(mat===M.garageEpoxy){mat.color.setHex(0x88909c);mat.roughness=.32;mat.metalness=.18}
     else if(mat===M.fabricDark){mat.color.setHex(0x2d323b);mat.roughness=.92}
     else if(mat===X.curtainDark){mat.color.setHex(0x373c46);mat.roughness=.94}
     else{
       if(opts.roughness!==undefined)mat.roughness=opts.roughness
       if(opts.metalness!==undefined)mat.metalness=opts.metalness
     }
     mat.needsUpdate=true
   }
   e.swatches.push(id)
 }))
}
export async function surface(e){
 const M=e.M,X=e.models.X
 for(const [key,mat] of Object.entries({...M,...X}))mat.name=key
 const oled=await loader.loadAsync('./assets/mediterraneo.png')
 oled.colorSpace=T.SRGBColorSpace;oled.anisotropy=4
 X.screenCinema.map=X.screenCinema.emissiveMap=oled;X.screenCinema.roughness=.38
 const bind=async(mat,id,meters,normal=1,map=true,tint)=>{
    mat.userData.meters=meters
    const [n,r,d]=await Promise.all([texture(id,'nor_gl_1k'),texture(id,'rough_1k'),map?texture(id,'diff_2k'):null])
    mat.normalMap=n;mat.normalScale.setScalar(normal);mat.roughnessMap=r
    if(d)mat.map=d
    if(tint)mat.color.setHex(tint)
    mat.needsUpdate=true
 }
 await Promise.all([
   bind(M.stuccoWhite,'rough_plaster_03',3,.16,false,0xf5f2eb),
   bind(M.wallWhite,'rough_plaster_03',3,.1,false,0xeeeae4),
   ...(e.basic?[
   bind(M.slateBlack,'concrete_wall_004',2.55,.65,true,0x45454a),
   bind(M.woodDark,'dark_wood',2,.52,true,0xf4ccaf),
   bind(M.industrial,'concrete_wall_004',3,.42),
   bind(M.calacatta,'marble_01',2.15,.28),
   bind(M.neroMarquina,'marble_01',2.15,.16,false),
   bind(M.extTile,'concrete_wall_004',3.6,.18,false),
   bind(M.grass,'grass_path_2',4,.48,true,0x9ec889),
   ...[M.fabricLight,M.fabricDark,M.fabricCharc,X.curtainDark].map(t=>bind(t,'fabric_pattern_05',1.45,.42,false))
   ]:[finishes(e)]),
   bind(M.parquetGray,'brown_planks_03',3,.28),
   bind(M.hedge,'aerial_grass_rock',1.8,.65,true,0x639f57),
   bind(M.paveRoad,'asphalt_02',6,.35,true,0xcacbd4),
   bind(X.volcanicTile,'rock_wall_10',2,.57,true,0x343436),
 ])
 M.woodDark.roughness=.91;M.slateBlack.roughness=.96
 if(e.basic){
   // En modo básico conservamos las losas y mármoles procedurales de referencia.
   const tiles=document.createElement('canvas');tiles.width=tiles.height=1024
   const face=tiles.getContext('2d'),image=face.createImageData(1024,1024)
   let seed=341
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
     const i=(y*1024+x)*4,u=x%256,v=y%256
     const grain=rand()*11-5+(rand()>.986?-26:0)
     const tone=192+grain+3.1*Math.cos((x>>8)*4.761+(y>>8)*3.11)
       +1.71*Math.sin(x*.087+y*.061)+2.2*Math.cos(x*.012-y*.038)
     const brightness=u<1||v<1?tone-53:u===1||v===1?tone+9:tone
     image.data[i]=brightness+5;image.data[i+1]=brightness+3
     image.data[i+2]=brightness;image.data[i+3]=255
   }
   face.putImageData(image,0,0)
   const stone=new T.CanvasTexture(tiles)
   stone.colorSpace=T.SRGBColorSpace;stone.wrapS=stone.wrapT=T.RepeatWrapping;stone.anisotropy=8
   M.extTile.map.dispose();M.extTile.map=stone;M.extTile.roughness=.86
   M.extTile.bumpMap=stone;M.extTile.bumpScale=.003
   M.neroMarquina.map.repeat.set(1,1)
   for(const mat of [M.calacatta,M.neroMarquina]){
     const dark=mat===M.neroMarquina
     const c=document.createElement('canvas');c.width=c.height=1536
     const ctx=c.getContext('2d')
     ctx.fillStyle=dark?'#17171a':'#eeeef1';ctx.fillRect(0,0,1536,1536)
     for(let j=0;j<48;j++)for(let y=0;y<1536;y++){
      const u=y/1536*Math.PI*2,v=j*11.34
      const px=1536*j/48+Math.sin(u+v)*234+Math.sin(3*u+v)*36+Math.sin(14*u+v)*7+Math.sin(62*u+v)*2+Math.cos(81*u-v)*1.6+Math.sin(v*550)*100+Math.sin(5*u+v*1.54)*23+Math.sin(u*287+v)*1.42
      const w=1.2+Math.sin(3*u+v)
      for(const scale of [1,4,13]){
       ctx.fillStyle=dark?'rgba(234,236,245,'+(.34/scale)+')':'rgba(57,61,72,'+(.33/scale)+')'
       if(j%4&&scale===1)continue
       const r=scale*w*(dark?.55:1)
       for(const a of [-1536,0,1536])ctx.fillRect(px+a-r,y,r*2,1)
      }
     }
     const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;mat.map=t
   }
 }
 M.parquetGray.roughness=.88
 for(const [mat,negative] of [[M.parquetGray,false]]){
   // La misma veta física en dos acabados. Trabajar en color lineal.
   if(negative)mat.map=M.calacatta.map
   mat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n'+(negative?'diffuseColor.rgb=vec3(0.009)+0.4*pow(max(vec3(0.),0.86-diffuseColor.rgb),vec3(4.));':'diffuseColor.rgb=vec3(clamp(dot(diffuseColor.rgb,vec3(.25,.60,.15))*1.18+.13,.09,.6))*vec3(1.,.98,.96);'))}
   mat.customProgramCacheKey=()=>negative?'nero':'plank'
 }
 const water=X.darkPoolWater
 water.color.setHex(0x102436);water.roughness=.092;water.metalness=.29;water.opacity=.55;water.envMapIntensity=.9
 water.bumpMap=water.map;water.map=null;water.bumpScale=.21;water.depthWrite=false
 for(const mat of [M.glassClear,M.glassSmoke,M.glassFrosted]){mat.depthWrite=false;mat.forceSinglePass=true}
 M.glassFrosted.opacity=.965;M.glassFrosted.roughness=.85
 M.glassDarkOpaque.metalness=.62;M.glassDarkOpaque.color.setHex(0x1e3447)
}
function mapUV(m,geo){
 const k=m.material.userData.meters
 if(!k)return
 const {position:p,normal:n,uv}=geo.attributes
 for(let j=0;j<p.count;j++){
   const Y=Math.abs(n.getY(j)),X=Math.abs(n.getX(j))
   let a=X>.68?p.getZ(j):p.getX(j),b=Y>.68?p.getZ(j):p.getY(j)
   if(m.material.name==='woodDark'&&Y<.68)[a,b]=[b,a]
   uv.setXY(j,a/k,b/k)
 }
}
// Fusionar sólo piezas que comparten sistema de coordenadas y movimiento.
function mergeParts(pivot) {
 if(!pivot)return
 const bins=new Map()
 for(const o of pivot.children){
   if(!o.isMesh||o.children.length||!o.visible)continue
   if(!bins.has(o.material))bins.set(o.material,[])
   bins.get(o.material).push(o)
 }
 for(const [mat,parts] of bins){
   if(parts.length<2)continue
   const geo=mergeGeometries(parts.map(o=>{
    o.updateMatrix()
    return (o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix)
   }))
   const obj=new T.Mesh(geo,mat)
   obj.castShadow=parts[0].castShadow;obj.receiveShadow=true
   pivot.remove(...parts);pivot.add(obj)
 }
}

export function batch(e){
 const {models:m,groups,scene}=e
 scene.updateMatrixWorld(true)
 e.solids=[];e.specular=[];e.channels=new Map();e.fires=[]
 const classified=new Map()
 const fg=(mat,id)=>{
   const key=mat.name+'/'+id
   if(!classified.has(key)){
    const c=mat.clone();c.name=mat.name
    classified.set(key,c)
    e.channels.set(key,{mat:c,room:id,power:c.emissiveIntensity,color:c.color.clone(),glow:c.emissive.clone()})
   }
   return classified.get(key)
 }
 const fixed=m.ball;if(fixed)fixed.userData.moving=true
 for(const [floor,g] of Object.entries(groups)){
   const grouped=new Map(),skip=new Set(e.roofCeilingMeshes[floor]),remove=[]
   const visit=(o,moving=false,stairs=false)=>{
    moving=moving||!!o.userData.moving||!!o.userData.mounted
    stairs=stairs||o.userData.stairs!==undefined
    if(o.isMesh&&o.visible){
     const mat=o.material
     o.geometry.computeBoundingBox()
     const bounds=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
     const [a,b]=[bounds.min,bounds.max]
     const x=(a.x+b.x)*.5+15,z=(a.z+b.z)*.5+17
     const room=o.userData.room||planeAt(x,z,floor==='ext'?'f0':floor)?.id || floor
     if(mat===e.M.mirror){
       // El frente de la pieza y el plano que refleja comparten la misma geometría.
       const sign=['bm_wc','p1_sbath','p2_bath'].includes(room)?-1:1
       const side=b.x-a.x<b.z-a.z
       const normal=new T.Vector3(side?sign:0,0,side?0:sign)
       const pos=bounds.getCenter(new T.Vector3()).addScaledVector(normal,(side?b.x-a.x:b.z-a.z)/2+.002)
       e.specular.push({room,floor,pos,normal,w:side?b.z-a.z:b.x-a.x,h:b.y-a.y,round:o.geometry.type==='CylinderGeometry'})
     }
     if(!moving&&!stairs&&!o.userData.walkSurface&&floor!=='coast'&&!o.userData.leaves&&!skip.has(o)&&mat!==m.X.darkPoolWater&&mat!==e.M.fireGlow&&mat!==m.poolLedMat){
       if(b.y-a.y>.012 && (b.z-a.z>.07||b.x-a.x>.07)&&!(b.x-a.x>8&&b.z-a.z>6&&b.y-a.y<.51)){
         e.solids.push({floor,x1:a.x+15,x2:b.x+15,z1:a.z+17,z2:b.z+17,lo:a.y,hi:b.y,name:mat.name})
       }
     }
     if(mat.emissive?.getHex()&&mat!==m.poolLedMat)o.material=fg(mat,room)
     if(mat===e.M.fireGlow){e.fires.push(o);moving=true}
     if(moving||stairs||skip.has(o)||o===e.poolMesh||o.userData.leaves)return
     if(mat.transparent&&mat===m.X.darkPoolWater)return
     const key=o.material
     const geo=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld)
     mapUV(o,geo)
     if(!grouped.has(key))grouped.set(key,[])
     grouped.get(key).push(geo)
     remove.push(o)
    }
    else for(const child of o.children)visit(child,moving,stairs)
   }
   visit(g)
   for(const o of remove)o.removeFromParent()
   for(const [mat,arr] of grouped){
     const mesh=new T.Mesh(mergeGeometries(arr),mat)
     mesh.castShadow=!mat.transparent&&floor!=='coast';mesh.receiveShadow=true
     g.add(mesh)
   }
 }

 const rig=m.garageRig
 for(const o of [rig.leftLeaf,rig.rightLeaf,...rig.housePanels,...e.stairs,...doors.flatMap(d=>d.nodes),...m.animatedShades.flatMap(s=>s.slatGroup?[s.g,s.slatGroup]:[s.g]),...e.windows.flatMap(w=>[w.root,...w.nodes]),...m.mounts.map(w=>w.g)])mergeParts(o)
 for(const [k,list] of Object.entries(e.roofCeilingMeshes)){
   const pivot=new T.Group()
   groups[k].add(pivot)
   for(const mesh of list)pivot.add(mesh)
   mergeParts(pivot)
   e.roofCeilingMeshes[k]=[pivot]
 }
}

// Irradiancia difusa de primer rebote. Se integra la luz de cada foco
// sobre un suelo lambertiano y se tabula por planta en coordenadas métricas.
export function bake(e){
 e.maps=[]
 for(const floor of floors){
   const w=120,h=136,pixels=new Uint8Array(w*h*4),samples=[]
   const y=base(floor)
   const sources=e.sources.filter(l=>l.pos.y>y&&l.pos.y<y+3.33)
   for(let z=1;z<34;z+=.75)for(let x=1;x<30;x+=.75){
    const r=planeAt(x,z,floor)
    if(!r||r.isExt)continue
    const rgb=new T.Color(0)
    for(const l of sources)if(l.room===r.id){
      const dh=l.pos.y-y-.53
      const d2=(x-15-l.pos.x)**2+(z-17-l.pos.z)**2+dh*dh
      const flux=l.strength*dh/Math.pow(d2,1.5)
      rgb.add(new T.Color(l.color).multiplyScalar(flux*.42*.75*.75/Math.PI))
    }
    if(rgb.r+rgb.g+rgb.b>0)samples.push({x,z,r,rgb})
   }
   const byRoom=new Map()
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const x=(i+.5)/4,z=(j+.5)/4,r=planeAt(x,z,floor)
    if(!r||r.isExt)continue
    const col=new T.Color(0)
    for(const p of samples)if(p.r===r){
     const d2=(x-p.x)**2+(z-p.z)**2+1.69
     if(d2<28){const f=1.69/(d2*d2);col.r+=p.rgb.r*f;col.g+=p.rgb.g*f;col.b+=p.rgb.b*f}
    }
    const idx=4*(j*w+i)
    for(const [k,value] of [col.r,col.g,col.b,1].entries())pixels[idx+k]=Math.min(255,Math.round(value*255))
    if(!byRoom.has(r.id))byRoom.set(r.id,[])
    byRoom.get(r.id).push(idx)
   }
   const light=new T.DataTexture(pixels,w,h)
   light.minFilter=light.magFilter=T.LinearFilter;light.needsUpdate=true
   e.maps.push({light,byRoom,data:pixels.slice(),last:{}})
   for(const o of e.groups[floor].children){
    if(!o.isMesh||!['wallWhite','parquetGray','calacatta','slateBlack','fabricCharc','wallGym','stuccoWhite','wallDarkAv','fabricLight'].includes(o.material.name))continue
    const m=o.material
    o.material=m.clone();o.material.onBeforeCompile=m.onBeforeCompile;o.material.customProgramCacheKey=m.customProgramCacheKey
    const p=o.geometry.attributes.position,arr=new Float32Array(p.count*2)
    for(let i=0;i<p.count;i++){arr[i*2]=(p.getX(i)+15)/30;arr[i*2+1]=(p.getZ(i)+17)/34}
    o.geometry.setAttribute('uv1',new T.BufferAttribute(arr,2))
    light.channel=1;o.material.lightMap=light;o.material.lightMapIntensity=1.42
   }
 }
}
