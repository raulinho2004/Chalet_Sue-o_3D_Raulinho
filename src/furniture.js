import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Las piezas comparten geometrías y texturas. Todas las rutas apuntan al servidor local.
const PI=Math.PI, left=-PI/2, right=PI/2
// Cada cota Y indica el apoyo, medido en metros desde la calle. Rotación desde +Z.
const layout=[
 ...[14.5,15.5,16.5,17.5].flatMap(z=>[
   ['dining_chair_02','f0',13.45,.36,z,right,.975],
   ['dining_chair_02','f0',16.25,.36,z,left,.975]
 ]),
 // Planta baja y porche
 ['ceramic_vase_03','f0',10.396,1.165,24.18,-.07,1.06],
 ['potted_plant_04','f0',10.41,1.165,25.17,.73,.92],
 ['wooden_cutting_board','f0',11.046,1.31,17.14,.28,1.1],
 ['lemon','f0',11.11,1.355,17.13,1.2,.87],
 ['wooden_bowl_01','f0',8.49,1.33,19.12,.35,1.16],
 ['food_apple_01','f0',8.429,1.367,19.108,.58,.98],
 ['food_apple_01','f0',8.519,1.374,19.154,-1.7,.87],
 ['lemon','f0',8.531,1.38,19.06,.02,.97],
 ['lemon','f0',8.467,1.418,19.112,1.9,.84],
 ['throw_pillows_01','f0',20.027,.794,14.438,.04,.90],
 ['potted_plant_04','f0',21.453,.755,16.779,.16,.87],
 ['metal_tool_chest','f0',2.867,1.315,23.445,right,1],
 ['wicker_basket_02','f0',4.763,1.275,15.48,-.1,1.02],
 ['potted_plant_04','f0',3.391,1.275,15.446,.44,.9],
 ['throw_pillows_01','ext',19.06,.746,9.744,-.06,.82],
 ['wooden_cutting_board','ext',8.473,1.25,10.919,.15,1.1],
 ['potted_plant_04','ext',19.98,.69,10.95,1.1,1.05],
 ['wooden_bowl_01','ext',14.62,1.125,10.077,-.62,1.23],
 ['food_apple_01','ext',14.68,1.17,10.081,-.19,1.06],
 ['lemon','ext',14.57,1.17,10.103,-.8,1.1],
 ['lemon','ext',14.606,1.18,10.023,.18,.93],
 // Barra del club
 ['wine_bottles_01','f-1',4.152,-1.88,16.815,-.05,1],
 ['wooden_bowl_01','f-1',4.974,-1.88,16.56,-.1,.89],
 ['lemon','f-1',4.941,-1.852,16.579,.1,.76],
 ['lemon','f-1',5.022,-1.846,16.538,.21,.94],
 ['ceramic_vase_03','f-1',5.429,-1.88,18.742,right,.86],
 ['potted_plant_04','f-1',8.796,-2.60,17.431,.62,.94],
 // Estudio musical. La altura de las mesas conserva los libros y los servicios de café.
 ['SheenWoodLeatherSofa','f1',5.60,3.88,18.834,PI,[2.96,1.055,1.052]],
 ['modern_coffee_table_01','f1',5.55,3.88,17.35,right,[.688,.37,1.492]],
 ['modern_coffee_table_01','f1',6.30,3.86,24.825,right,[.537,.39,1.394]],
 ['vintage_video_camera','f1',6.292,4.25,24.79,1.753,1.29],
 ['gaming_console','f1',10.788,4.618,15.846,right,1],
 ['potted_plant_04','f1',10.951,4.618,12.902,-.62,.78],
 // Lámpara de pinza. El tornillo inferior queda por debajo de la superficie.
 ['desk_lamp_arm_01','f1',23.494,4.527,18.90,right,1],
 ['SheenChair','f1',23.588,3.873,12.473,-.84,1.18],
 ['side_table_01','f1',24.415,3.873,12.53,-.12,1],
 ['potted_plant_04','f1',24.405,4.424,12.534,-.25,1.06],
 ['modern_arm_chair_01','f1',19.72,3.85,9.62,PI-.42,.94],
 ['modern_arm_chair_01','f1',21.98,3.85,9.62,PI+.42,.94],
 // Planta de la suite
 ['mid_century_lounge_chair','f2',13.65,7.11,14.187,-.86,.94],
 ['potted_plant_04','f2',12.598,7.81,12.145,.74,1.29],
 ['ceramic_vase_03','f2',11.56,7.9,22.07,-.24,.836],
 ['wicker_basket_02','f2',4.371,7.11,18.632,.28,.96],
 ['side_table_01','f2',22.904,7.10,13.946,PI,1],
 ['potted_plant_04','f2',22.901,7.651,13.948,.04,.913],
 ['side_table_01','f2',22.904,7.10,16.381,PI,1]
]
const solid=new Set(['SheenChair','mid_century_lounge_chair','modern_arm_chair_01','modern_coffee_table_01','dining_chair_02','SheenWoodLeatherSofa','side_table_01'])
const trio=['wooden_bowl_01','food_apple_01','lemon']
const source=new GLTFLoader()
const keyOf=(id)=>'./collection/'+id+'.glb'
async function load(id){
 const root=(await source.loadAsync(keyOf(id))).scene
 const bounds=new T.Box3().setFromObject(root,true)
 const size=bounds.getSize(new T.Vector3())
 if(size.toArray().some(v=>!Number.isFinite(v)||v<.001||v>4))throw Error('Escala incorrecta de '+id)
 const center=bounds.getCenter(new T.Vector3())
 root.position.sub(new T.Vector3(center.x,bounds.min.y,center.z))
 const seen=new Set()
 root.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=true;o.receiveShadow=true
   const mat=o.material
   if(seen.has(mat))return
   seen.add(mat)
   for(const t of [mat.map,mat.normalMap,mat.roughnessMap,mat.metalnessMap])if(t)t.anisotropy=4
   // El paso de transmisión de pantalla completa no es necesario para el vidrio tintado del bar.
   if(mat.transmission>0){
     mat.transmission=0;mat.transparent=true;mat.opacity=.62;mat.depthWrite=false
     mat.forceSinglePass=true;mat.roughness=.14
   }
   if(id==='dining_chair_02')mat.color.multiply(new T.Color(.48,.62,.77))
   if(id==='modern_arm_chair_01'&&mat.name.includes('legs'))mat.color.multiplyScalar(.48)
   if(id==='SheenChair'&&mat.name.startsWith('fabric')){
     mat.color.setHex(0x986346);mat.sheenColor?.setHex(0xb18466)
   }
   if(id==='throw_pillows_01')mat.color.setHex(0xcdab9b)
   if(id==='SheenWoodLeatherSofa'&&mat.name==='Frame')mat.color.multiplyScalar(.49)
 })
 return {root,size}
}

// La carga falla de forma aislada. El objeto de reserva sigue en su posición si falta su GLB.
export async function collect(e){
 const ids=[...new Set(layout.map(p=>p[0]))],assets=new Map(),failures=[]
 const queue=[...ids]
 async function worker(){
  while(queue.length){
   const id=queue.shift()
   try{assets.set(id,await load(id))}
   catch(error){failures.push(id);console.warn('Modelo no disponible',id,error)}
  }
 }
 if(!e.basic)await Promise.all(Array.from({length:4},worker))
 if(!trio.every(k=>assets.has(k)))for(const k of trio)assets.delete(k)
 for(const [id,piece] of e.models.reserves)if(assets.has(id))piece.removeFromParent()
 e.models.reserves.length=0
 e.catalog={assets:[...assets.keys()],placed:[],failures}
 return ()=>{
   if(assets.has('SheenChair')){
     const rug=e.models.place(e.groups.f1,23.918,3.862,12.686)
     const weave=e.M.fabricLight.clone()
     weave.color.setHex(0xe4caa2)
     const top=e.models.cyl(rug,.947,.95,.012,weave,0,.005,0,0,0,0,80,false)
     top.geometry=top.geometry.clone()
     const uv=top.geometry.attributes.uv
     for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*7,uv.getY(i)*7)
     for(const r of [.843,.863,.906])e.models.mesh(rug,new T.TorusGeometry(r,.003,6,104),e.M.fabricCharc,0,.011,0,PI/2,0,0,false)
   }
   for(const [id,floor,x,y,z,rotY,dimensions] of layout){
     const asset=assets.get(id)
     if(!asset)continue
     const {root,size}=asset
     const g=e.models.place(e.groups[floor],x,y,z,rotY)
     g.name=id
     if(Array.isArray(dimensions))g.scale.fromArray(dimensions).divide(size)
     else g.scale.setScalar(dimensions)
     g.add(root.clone(true))
     if(id==='throw_pillows_01'&&floor==='f0')g.traverse(o=>{
       if(o.isMesh){
         o.material=o.material.clone()
         o.material.color.setHex(0x59716c)
       }
     })
     g.updateWorldMatrix(true,true)
     const bounds=new T.Box3().setFromObject(g,true),a=bounds.min,b=bounds.max
     e.catalog.placed.push({id,floor,x,y,z,bounds})
     if(solid.has(id))e.solids.push({floor,x1:a.x+15,x2:b.x+15,z1:a.z+17,z2:b.z+17,lo:a.y,hi:b.y,name:id})
     if(id==='desk_lamp_arm_01'||id==='gaming_console')g.traverse(o=>{
       if(!o.isMesh||(!o.material.emissiveMap&&!o.material.name.includes('light')))return
       const mat=o.material=o.material.clone(),room=id==='gaming_console'?'p1_gaming':'p1_guest'
       mat.emissive.setHex(id==='gaming_console'?0x71d6ff:0xffe6bd)
       e.channels.set('ledWarm/'+room+'/'+id,{mat,room,power:1.55,glow:mat.emissive.clone(),color:mat.color.clone()})
     })
   }
 }
}
