import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Detalles al alcance de la mano.
export function furnishing(e){
 const {models:m,groups:g,M}=e,{X}=m
 const {brass:b,woodDark:w,blackMetal:k,porcelainW:white}=M
 const box=(p,x,y,z,a,h,d,t)=>m.box(p,a,h,d,t,x,y,z)
 const disk=(p,x,y,z,r,h,t)=>m.cyl(p,r,r,h,t,x,y,z)
 const books=(p,x,y,z,n=2)=>{
   for(let j=0;j<n;j++){
     const vol=new T.Group();p.add(vol)
     vol.position.set(x,y+.017+j*.033,z);vol.rotation.y=.048*j-.093
     const t=[X.clothNavy,X.clothBeige,w][j%3]
     box(vol,0,0,0,.24,.034,.176,t)
     box(vol,.002,0,.005,.235,.026,.172,white)
     box(vol,0,.017,.024,.126,.002,.006,b)
   }
 }
 const moss=new T.MeshStandardMaterial({name:'linenOlive',color:0x696b50,roughness:.96})
 const ochre=new T.MeshStandardMaterial({name:'ochre',color:0xaf633e,roughness:.87})
 // Acolchado, pespuntes en el plaid y mesillas.
 for(const guest of [true,false]){
   const y=guest?3.85:7.10,p=guest?m.place(g.f1,19.36,y,14,Math.PI/2):m.place(g.f2,11.25,y,19.22,Math.PI)
   if(guest){
     for(const i of [-1,1]){
       for(let j=0;j<7;j++)box(p,i*(1.191+j*.082),1.221,-.166,.046,2.4,.081,w)
       box(p,i*1.72,1.22,-.164,.013,2.407,.112,M.ledWarm)
     }
     box(p,0,1.385,-.082,2.651,.019,.02,M.ledWarm)
   }
   const bedId=guest?'bespoke_guest_bed':'bespoke_master_bed'
   for(const i of [-1,1]){
     const h=guest?.85:.812
     const p1=box(p,i*.498,h,.362,.779,.432,.228,guest?X.clothBeige:M.fabricLight);p1.rotation.x=-.26
     const p2=box(p,i*.414,h-.031,.551,.572,.357,.191,i===1?moss:M.fabricCharc);p2.rotation.x=-.245
     m.reserve(bedId,p1,p2)
     if(!guest){
       box(p,i*1.58,.45,.576,.574,.174,.02,w)
       box(p,i*1.58,.45,.588,.21,.012,.014,b)
       disk(p,i*1.58,1.268,.36,.036,.063,b)
       disk(p,i*1.58,2.98,.36,.084,.045,k)
     }
   }
   const p3=box(p,0,(guest?.804:.76),.704,.594,.227,.162,ochre);p3.rotation.x=-.187
   const throwY=guest?.753:.667
   const thr=box(p,0,throwY,1.931,2.06,.062,.589,moss)
   m.reserve(bedId,p3,thr)
   for(const edge of [1.745,2.125])for(let n=0;n<3;n++)m.reserve(bedId,box(p,0,throwY+.032,edge+n*.012,1.96,.002,.005,X.clothBeige))
   if(!guest)books(p,-1.561,.56,.431,2)
 }
 // Consola para lectura, estación de carga y cuadernos del estudio.
 const lounge=m.place(g.f2,13.3,7.1,13.28)
 m.reserve('bk_table_round_walnut',
   disk(lounge,0,.018,0,.229,.036,k),
   disk(lounge,0,.287,0,.03,.544,b),
   disk(lounge,0,.575,0,.303,.039,w))
 books(lounge,0,.593,0)
 const edit=m.place(g.f1,22.3,3.85,18.95,Math.PI)
 books(edit,.896,.765,.236,2)
 disk(edit,.72,.84,.231,.054,.15,X.clothBeige)
 for(let j=-2;j<=2;j++)disk(edit,.72+j*.015,.888,.231,.005,.219,j%2?b:k)
 const foyer=m.place(g.f2,11.56,7.90,22.1,Math.PI/2)
 books(foyer,.39,0,0,3);m.reserve('ph_bronze_ray',...foyer.children.slice(-3))
 disk(foyer,-.286,.021,.01,.129,.042,b)
 m.mesh(foyer,new T.TorusGeometry(.04,.005,7,26),k,-.275,.047,.01,Math.PI/2)
 // Bandejas agrupadas por lavabo. Un frasco ámbar y dos dosificadores de gres.
 for(const [f,x,y,z,rot,W] of [['f-1',22.65,-3,19.28,-1,2.38],['f0',21.95,.35,19.95,0,1.65],['f1',14.65,3.85,24.7,-1,1.55],['f1',15.96,3.85,15.10,1,2.05],['f2',7.66,7.1,17.2,-1,2.75]]){
   const p=m.place(g[f],x,y+.897,z,rot*Math.PI/2),a=W>2.6?0:W*.34
   box(p,a,.009,.39,.273,.018,.155,k)
   for(const j of [-1,0,1]){
     const h=.126+.038*j
     disk(p,a+.083*j,.017+h/2,.397,.034,h,[white,X.bottleAmber,moss][j+1])
     disk(p,a+.083*j,.03+h,.397,.018,.029,b)
     disk(p,a+.083*j,.023+.4*h,.397,.0345,.034,X.clothBeige)
   }
 }
 // Útiles y almacenaje del garaje.
 const garage=m.place(g.f0,8.91,.35,19.945)
 box(garage,0,.765,.028,1.904,1.53,.092,M.wallDarkAv)
 for(let j=0;j<4;j++){
   box(garage,0,.183+.371*j,.159,1.856,.352,.246,j===3?w:k)
   box(garage,0,.242+.371*j,.288,.92,.026,.025,M.chrome)
 }
 box(garage,0,1.551,.15,1.907,.054,.34,M.industrial)
 for(let i=0;i<5;i++){
   const x=-.721+i*.145
   disk(garage,x,1.708,.159,.05,.261,i%2?M.carRed:M.industrial)
   disk(garage,x,1.86,.159,.035,.046,k)
 }
}

// Reflejo difuso local de las tiras sobre las superficies próximas. Se apaga con cada zona.
export function practicals(e){
 const N=128,bytes=new Uint8Array(N*N*4)
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const d=((i+.5)/64-1)**2+((j+.5)/64-1)**2
   bytes.set([255,255,255,Math.round(255*Math.max(0,1-d)**2.4)],4*(i+N*j))
 }
 const texture=new T.DataTexture(bytes,N,N)
 texture.magFilter=texture.minFilter=T.LinearFilter;texture.needsUpdate=true
 const parts=new Map(),layers=[]
 const add=(room,x,y,z,w,h,axis='floor')=>{
   const geo=new T.PlaneGeometry(w,h)
   if(axis==='floor')geo.rotateX(-Math.PI/2)
   else geo.rotateY(axis*Math.PI/2)
   geo.translate(x-15,y,z-17)
   if(!parts.has(room))parts.set(room,[])
   parts.get(room).push(geo)
 }
 add('p2_master',11.25,7.118,12.25,4.35,1.91)
 add('p2_master',11.25,7.131,17.92,4.2,3.6)
 for(const x of [9.67,12.83])add('p2_master',x,8.231,19.083,1.61,2.11,2)
 for(const z of [12.42,15.58])add('p1_guest',19.426,4.627,z,1.12,1.84,1)
 add('p1_guest',20.49,3.891,14,4.3,3.95)
 add('p0_living',7.54,.369,16.10,1.43,6.96)
 add('p0_living',7.27,1.337,16.10,1.52,6.54)
 add('p0_living',8.179,1.676,19.525,2.26,1.15,2)
 add('p0_living',24.37,2.24,16,5.28,3.5,-1)
 add('p2_master',11.25,8.77,11.948,4.96,3.42,0)
 add('p1_guest',26.051,5.395,14,4.06,2.71,-1)
 add('bm_games',2.621,-1.313,17.98,3.42,3.38,1)
 add('p2_terrace',17.01,7.107,18.814,4.63,1.81)
 for(const [room,geos] of parts){
   const mat=new T.MeshBasicMaterial({map:texture,color:0xff9f4b,transparent:true,opacity:.204,depthWrite:false,blending:T.AdditiveBlending})
   const mesh=new T.Mesh(mergeGeometries(geos),mat)
   const f=room.startsWith('bm')?'f-1':'f'+room[1]
   e.groups[f].add(mesh)
   layers.push({mesh,mat,room})
   for(const g of geos)g.dispose()
 }
 return layers
}
