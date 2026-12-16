import {kitchen} from './kitchen.js'
import {buildOpenings} from './windows.js'
import {musicWalls,clubTable} from './joinery.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {base, floors,rooms,doors,walls,planeAt} from './site.js'
const V=T.Vector3,pi=Math.PI
let seed=314
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
export function panel(w,h,d,mat,m){
 const size=Math.min(w,h,d)
 if(size>.04 && [m.fabricCharc,m.fabricLight,m.fabricDark,m.porcelainW,m.kallaxTeal].includes(mat)){
   const soft=mat!==m.kallaxTeal && mat!==m.porcelainW || (h<.3&&w>.5&&d>.24&&mat===m.porcelainW)
   const g=new RoundedBoxGeometry(w,h,d,soft?3:1,soft?Math.min(.125,size*.43):.012)
   if(soft&&w>.3&&h>.1){
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),y=p.getY(i)
      p.setY(i,y+Math.sign(y)*Math.min(.023,h*.12)*(1-(2*x/w)**2)*(1-(2*z/d)**2)*(1+.4*Math.sin(x*53+z*4)))
    }
    g.computeVertexNormals()
   }
   return g
 }
 return new T.BoxGeometry(w,h,d)
}
function tube(m,g,points,r,mat) {
 return m.mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new V(...a))),12,r,6,false),mat)
}
export function tree(m,g){
 const p=[],uv=[]
 const color=[]
 for(let i=0;i<13;i++){
  const t=i*2.3999,s=Math.sqrt((i+.5)/13)
  const x=s*Math.cos(t)*.55,z=s*Math.sin(t)*.55,h=2.2-.63*s*s+rnd()*.23
  tube(m,g,[[0,.99,0],[x*.38,1.32+rnd()*.25,z*.42],[x,h,z]],.012+.012*rnd(),m.X.oliveTrunk)
  for(let j=0;j<175;j++){
   const a=rnd()*pi*2,R=.36*Math.sqrt(rnd()),b=rnd()*pi*2
   const x0=x+R*Math.cos(a),y=h+(rnd()-.55)*(.64-R),z0=z+R*Math.sin(a)
   const X=.065*Math.sin(b),Z=.065*Math.cos(b),v=(rnd()-.3)*.10
   p.push(x0-Z*.28,y,z0+X*.28,x0+Z*.28,y+.01,z0-X*.28,x0+X,y+v,z0+Z)
   uv.push(0,0,1,0,.5,1)
   const k=.3+rnd()*.9;for(let l=0;l<3;l++)color.push(k,k,k*(.8+rnd()*.4))
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,arr,k] of [['position',p,3],['uv',uv,2],['color',color,3]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,k))
 geo.computeVertexNormals()
 Object.assign(m.X.oliveLeaf,{vertexColors:true,side:T.DoubleSide})
 m.X.oliveLeaf.color.setHex(0x899553)
 const a=m.mesh(g,geo,m.X.oliveLeaf);a.userData.leaves=true
}
export function car(m,g,body){
 const X=m.X,M=m.M,red=body===M.carRed
 const box=(...a)=>m.box(g,...a)
 const sculpt=(tracks,mat)=>{
  const p=[],u=[],ids=[],n=32
  const lines=tracks[0].map((_,i)=>new T.CatmullRomCurve3(tracks.map(q=>new V(...q[i]))))
  for(let j=0;j<=32;j++) {
   let arc=new T.CatmullRomCurve3(lines.map(l=>l.getPoint(j/32)))
   for(let i=0;i<=n;i++){
    const v=arc.getPoint(i/n);p.push(v.x,v.y,v.z);u.push(i/n,j/32)
    let k=j*(n+1)+i
    if(i&&j)ids.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));geo.setIndex(ids);geo.computeVertexNormals()
  mat.side=T.DoubleSide;m.mesh(g,geo,mat)
 }
 let hood=[[-2.15,.82,.6],[-1.85,.99,.73],[-1.26,1.02,.82],[-.65,.96,.78],[.38,.95,.72],[1.23,.99,.743],[1.77,.955,.6],[2.12,.84,.42],[2.2,.73,.265]]
 sculpt(hood.map(([z,w,h])=>[[-w*.92,.17,z],[-w,h*.77,z],[-w*.87,h,z],[0,h-.065,z],[w*.87,h,z],[w,h*.77,z],[w*.92,.17,z]]),body)
 const roof=[[-1.77,.81,.76],[-1.18,.75,1.03],[-.68,.685,1.21],[.03,.65,1.22],[.42,.71,1.1],[1.10,.85,.67]]
 const line=roof.map(([z,w,h])=>[[-.89,.69,z],[-w,h-.055,z],[0,h+(red?0:.05),z],[w,h-.055,z],[.89,.69,z]])
 sculpt(line,M.glassSmoke)
 sculpt(line.slice(2,4).map(q=>q.slice(1,4).map(([x,y,z])=>[x,y+.018,z])),body)
 for(let s of [-1,1]){
  const path=line.map(q=>q[s===1?3:1])
  tube(m,g,path,.035,body)
  tube(m,g,[[s*.94,.22,-1.15],[s*.96,.17,0],[s*.97,.19,.98]],.045,M.blackMetal)
  box(.085,.25,.04,M.blackMetal,s*.446,.823,.335,-.28)
  box(.265,.059,.125,X.leatherBlack,s*.41,.477,-.12)
  box(.358,.268,.127,X.leatherBlack,s*.41,1.04,-.55,-.2)
  box(.29,.048,.036,M.blackMetal,s*.953,.568,-.42)
  tube(m,g,[[s*.808,.719,-.58],[s*.782,1.182,-.46],[s*.725,1.12,-.36],[s*.707,.702,-.29]],.025,M.blackMetal)
  tube(m,g,[[s*.935,.692,.56],[s*.804,.987,.309],[s*.723,1.148,.067],[s*.64,1.19,-.055]],.041,body)
  box(.47,.37,.45,X.leatherBlack,s*.41,.609,-.15)
  box(.48,.57,.17,X.leatherBlack,s*.41,.796,-.46,-.2)
  m.sph(g,.125,body,s*1.005,.83,.5,1.19,.47,.74)
  m.sph(g,.145,M.ledWhite,s*.69,.536,1.954,1.31,.28,1.05)
  box(.37,.042,.05,X.taillightRed,s*.61,.55,-2.16)
  box(.41,.123,.12,M.blackMetal,s*.59,.305,2.1)
  for(let z of [-1.32,1.32]){
   m.cyl(g,.356,.356,.243,X.rubberTire,s*.95,.36,z,0,0,pi/2,36)
   m.cyl(g,.268,.268,.045,X.leatherBlack,s*1.066,.36,z,0,0,pi/2,36)
   m.cyl(g,.22,.22,.047,X.alloyRim,s*1.069,.36,z,0,0,pi/2,36)
   m.mesh(g,new T.TorusGeometry(.255,.017,8,36),X.alloyRim,s*1.09,.36,z,0,pi/2)
   box(.055,.185,.063,X.caliperRed,s*1.086,.375,z-.16)
   for(let i=0;i<10;i++)box(.044,.24,.028,M.blackMetal,s*1.105,.36+.119*Math.cos(i*.628),z+.119*Math.sin(i*.628),i*.628)
   m.cyl(g,.054,.054,.047,M.chrome,s*1.12,.36,z,0,0,pi/2,16)
  }
 }
 box(1.51,.173,.35,M.blackMetal,0,.717,.623)
 box(.295,.141,.02,X.screenDavinci,0,.762,.441,-.255)
 box(.268,.167,1.38,X.leatherBlack,0,.479,-.13)
 box(.161,.021,.41,M.chrome,0,.565,-.035)
 box(1.71,.32,.115,body,0,.373,-2.105)
 box(1.77,.051,.23,M.blackMetal,0,.167,2.15)
 box(.812,.16,.069,M.blackMetal,0,.25,2.192)
 box(1.65,.102,3.98,M.blackMetal,0,.219,0)
 m.mesh(g,new T.TorusGeometry(.15,.021,8,24),X.leatherBlack,.43,.847,.38,.35)
}
export function makeAccess(e){
 const m=e.models,M=e.M
 doors.push({floor:'ext',id:'wicket',axis:'x',a:11.44,b:13.36,p:33.86,y0:.03,y1:2.24})
 for(const d of doors){
  const {axis,a,b,p,y0:y,y1}=d,x=axis==='x',w=b-a,H=y1-y-.025
  const root=m.place(e.groups[d.floor],x?a:p,y,x?p:a,x?0:-pi/2)
  const front=p===26.6&&d.floor==='f0'
  d.label=d.label||(d.id==='wicket'?'Puerta peatonal':front?'Puerta principal':d.sliding?'Corredera':'Puerta')
  d.open=false;d.amount=0;d.nodes=[]
  root.userData.moving=true
  d.center=[x?(a+b)/2:p,y+1,x?p:(a+b)/2]
  const n=d.sliding&&w>2?Math.max(3,Math.round(w/2.1)):1
  const material=d.glass?M.glassClear:(front||d.floor==='ext'?M.blackMetal:M.wallDarkAv)
  d.n=n
  for(let j=0;j<n;j++){
    const pivot=new T.Group();root.add(pivot);d.nodes.push(pivot)
    const span=w/n
    pivot.position.set(d.hingeEnd?w:j*span,0,0)
    m.box(pivot,span-.016,H,.047,material,span/2,H/2+.012,0,0,0,0,!d.glass)
    for(const boundary of [.019,span-.019])m.box(pivot,.036,H,.068,M.blackMetal,boundary,H/2,0)
    for(const h of [.035,H-.02])m.box(pivot,span,.043,.068,M.blackMetal,span/2,h,0)
    if(!d.glass||j===n-1)for(const side of [-1,1]){
      const h=front||d.glass?1.32:.24
      m.box(pivot,.026,h,.032,M.chrome,span-.115,1.08,side*.061)
      for(const end of [-1,1])m.box(pivot,.022,.024,.056,M.chrome,span-.115,1.08+end*(h*.5-.026),side*.032)
    }
  }
  if(d.hingeEnd)for(const o of d.nodes[0].children)o.position.x-=w
  d.apply=v=>{
   d.amount=v
   d.nodes.forEach((g,j)=>{
    if(n===1&&!d.sliding)g.rotation.y=(d.id==='wicket'||front||d.reverse||d.axis==='z'&&d.p===8.4?1:-1)*v*pi*.5
    else {
      g.position.x=j*w/n*(1-v)+v*(n===1?-w:.038*j)
      g.position.z=n===1?.106*v:(j-(n-1)/2)*.054*Math.min(1,v*6)
    }
   })
  }
 }
 for(const s of m.animatedShades){s.g.userData.moving=true;if(s.sheerMesh)s.sheerMesh.visible=false}
 for(const o of Object.values(m.garageRig).flat())if(o?.isObject3D)o.userData.moving=true
}

export function outfit(e){
 const {models:m,groups:g,M}=e
 const X=m.X
 const B=(f,x,y,z,w,h,d,mat)=>e.box(g[f],x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2,mat)
 // Descansillos, transición al jardín y cierre del núcleo.
 for(const [i,y] of [.35,3.85,7.1].entries()){
   const f='f'+i
   B(f,16.9,y+.001,20.45,4.2,.018,1.3,M.parquetGray)
   if(i===2)B(f,16.9,y+.001,19.664,4.2,.018,.272,M.parquetGray)
   B(f,16.89,y+.53,21.10,1.14,1.04,.04,M.glassSmoke)
   B(f,14.794,y+.53,23.79,.037,1.05,5.34,M.glassSmoke)
   if(i===2)B(f,15.53,y+.53,21.1,1.55,1.04,.037,M.glassSmoke)
 }
 B('f1',14.8,5.3,24.85,.18,2.9,3.5,M.wallWhite)
 B('f2',14.87,8.6,23.1,.2,3,3.8,M.wallWhite)

 B('f2',16.904,8.6,19.515,4.032,3,.23,M.wallWhite)
 B('f2',14.9,7.09,15.65,.21,.03,7.6,M.parquetGray)
 B('ext',12.4,.09,27.17,2.5,.18,.55,M.extTile)
 B('ext',12.4,.175,26.8,2.5,.35,.37,M.extTile)
 B('ext',2.16,.11,13.7,.45,.22,1.3,M.extTile)
 B('f-1',15.8,-1.7,7.65,.18,3.25,.84,M.wallGym)

 B('f-1',13.49,-1.6,11.02,.52,2.8,.14,M.wallGym)
 B('f-1',13.2,-1.58,10.38,.22,2.84,.76,M.wallGym)
 B('f-1',19.03,-1.54,24.83,.23,2.92,3.24,M.wallWhite)
 B('f-1',19.12,-1.57,19.83,.21,2.84,.25,M.wallWhite)
 for(let i=0;i<5;i++){
  const p=10.6+i*1.52
  B('f-1',p,-3.62,3.58,.85,1.22,.42,i===0?M.wallGym:M.porcelainW)
  B('f-1',p,-3.4,3.8,.36,.065,.022,X.ledGreen)
 }
 const plant=g['f-1']
 for(const x of [11.4,14,16.6]){
   const u=x-15
   tube(m,plant,[[u,-2.62,-11.8],[u,-2.38,-11.91],[u,-2.38,-12.32],[u,-2.38,-13.72]],.051,M.chrome)
   for(const y of [-4.26,-3.91,-3.16,-3.03])m.cyl(plant,.491,.491,.032,M.chrome,u,y,-11.8)
   m.cyl(plant,.218,.221,.111,M.blackMetal,u,-2.982,-11.8)
   for(const y of [-2.895,-2.733])m.cyl(plant,.103,.103,.042,M.brass,u,y,-11.8)
   m.cyl(plant,.028,.028,.28,M.chrome,u,-2.799,-11.693,Math.PI/2)
   m.cyl(plant,.093,.093,.044,M.chrome,u,-2.799,-11.531,Math.PI/2)
   m.cyl(plant,.079,.079,.015,M.porcelainW,u,-2.799,-11.502,Math.PI/2)
   m.box(plant,.008,.062,.007,X.caliperRed,u+.012,-2.776,-11.491,0,0,-.415)
   B('f-1',x,-3.586,5.689,.278,.175,.017,M.industrial)
   for(let j=0;j<3;j++)B('f-1',x,-3.533-.04*j,5.701,.215-j*.029,.009,.006,M.blackMetal)
 }
 for(let i=0;i<5;i++){
   const x=10.6+i*1.52
   B('f-1',x,-3.045,3.641,.793,.048,.29,M.blackMetal)
   for(let j=0;j<7;j++)B('f-1',x,-3.76-.041*j,3.797,.638,.015,.017,M.wallGym)
   B('f-1',x,-2.71,3.49,.082,.595,.08,M.industrial)
 }
 B('f-1',14,-2.416,3.452,7.12,.129,.15,M.industrial)
 for(const x of [11.55,16.73])B('f-1',x,-2.065,5.22,2.33,.028,.090,M.ledWhite)
 musicWalls(m,g.f1,3.85)
 // Armarios, textiles y objetos
 for(let j=0;j<4;j++){
  const x=18.83,z=14.5+j*1.06
  tube(m,g.f0,[[x-15-.43,.785,z-17-.415],[x-15,.798,z-17-.43],[x-15+.535,.795,z-17-.415],[x-15+.55,.79,z-17+.38]],.006,M.fabricCharc)
 }
 for(const [f,x,y,z] of [['f1',19.9,4.60,13.47],['f1',19.9,4.60,14.48]]){
  const gp=B(f,x,y,z,.48,.21,.84,M.fabricLight);gp.rotation.z=.22
  m.reserve('bespoke_guest_bed',gp)
 }
 for(const [f,x,y,z,w,d] of [['f2',11.25,7.69,17.62,2.21,1.31],['f1',20.85,4.515,14,1.43,2.28]]){
  const fold=new T.PlaneGeometry(w,d,72,48)
  fold.rotateX(-pi/2)
  const p=fold.attributes.position
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getZ(i)
   const drop=.26*(Math.abs(2*(f==='f2'?u/w:v/d)))**28
   p.setY(i,.035-drop+.016*Math.sin(u*25+Math.cos(6*v))+.009*Math.sin(v*24-u*9))
  }
  fold.computeVertexNormals()
  const fabric=M.fabricLight.clone();fabric.side=T.DoubleSide
  m.reserve(f==='f2'?'bespoke_master_bed':'bespoke_guest_bed',m.mesh(g[f],fold,fabric,x-15,y,z-17))
 }
 for(const [f,x,y,z,rot] of [['f0',21.95,.35,19.95,0],['f-1',22.65,-3,19.28,-pi/2],['f1',14.65,3.85,24.7,-pi/2],['f1',15.96,3.85,15.1,pi/2],['f2',7.66,7.1,17.2,-pi/2]]){
  const p=m.place(g[f],x,y,z,rot)
  for(let i=0;i<3;i++){
    const xx=.4+.079*i
    m.cyl(p,.028,.034,.14+i*.018,i===0?X.bottleAmber:i===1?M.blackMetal:M.porcelainW,xx,.969,.25)
    m.cyl(p,.013,.014,.035,M.brass,xx,1.05+i*.009,.25)
    m.cyl(p,.054,.053,.31,M.fabricLight,-.46,.937,.15+i*.109,0,0,pi/2)
  }
  for(const s of [-1,1])m.box(p,.022,1.36,.018,M.ledWarm,s*.561,1.64,.075)
  m.box(p,1.12,.025,.02,M.ledWarm,0,2.31,.075)
  const drawer=m.box(p,1.17,.23,.46,M.blackMetal,0,.62,.319)
  m.box(drawer,1.15,.011,.022,M.brass,0,.07,.238)
  e.switches.push({label:'Cajón',at:[x+Math.sin(rot)*.6,y+.69,z+Math.cos(rot)*.6],node:drawer,move:v=>drawer.position.z=.319+.32*v})
 }
 for(const c of m.closets)e.switches.push({label:'Armario',at:[c.x,8.42,c.z],node:c.pane,move:v=>{c.pane.scale.x=1-v*.93;c.pane.position.x=-v*c.w*.465}})
 for(let i=0;i<6;i++){
  const z=14.48+i*.56
  const p=B('f0',7.563,.835,z,.025,.8,.545,M.wallDarkAv)
  e.switches.push({label:'Gaveta',at:[7.65,.83,z],node:p,move:v=>{p.position.x=7.563-15+v*.39}})
  m.box(p,.43,.042,.53,M.blackMetal,-.215,-.355,0)
  for(let j=0;j<4;j++)m.cyl(p,.105,.093,.025,M.porcelainW,-.18,-.31+.025*j,.07)
 }
 for(let i=0;i<8;i++){
  const x=14.85+(i%2?.72:-.72),z=14.5+Math.floor(i/2)
  for(const dir of [-1,1])B('f0',x,1.168,z+dir*.158,.212,.008,.016,M.chrome)
 }
 for(let j=0;j<3;j++){
   const k=m.place(g.f0,7.33,1.33,14.55+j*.14)
   m.cyl(k,.048,.042,.103,M.porcelainW,0,.052,0)
   m.mesh(k,new T.TorusGeometry(.032,.009,6,16),M.porcelainW,.052,.054,0)
 }
 for(const [f,x,y,z] of [['f1',10.48,4.59,14.4],['f1',7.6,4.58,12.12],['f1',9.87,4.6,22.9]])tube(m,g[f],[[x-15,y,z-17],[x-14.91,y-.29,z-16.88],[x-14.95,y-.67,z-16.58],[x-14.71,y-.43,z-16.34]],.01,M.blackMetal)
 for(let i=0;i<3;i++)B('f-1',2.56,-1.5,12.05+i, .045,2.46,.018,M.ledPurple)
 for(let i=0;i<16;i++)B('f1',2.73+i*.19,5.2,11.72,.051,2.65,.074,M.blackMetal)
 // Objetos domésticos, libros, luminarias y detalles de mesa.
 function vase(f,x,y,z,s=1){
  const k=m.place(g[f],x,y,z)
  k.scale.setScalar(s)
  const shape=[[.002,0],[.076,0],[.094,.035],[.112,.137],[.057,.196],[.048,.266],[.038,.265],[.036,.218]]
  m.mesh(k,new T.LatheGeometry(shape.map(([x,y])=>new T.Vector2(x,y)),24),M.porcelainW)
  for(let i=0;i<7;i++){
    const a=2.4*i,r=.17*rnd()+.09,h=.445+.24*rnd(),dx=r*Math.cos(a),dz=r*Math.sin(a)
    tube(m,k,[[0,.208,0],[dx*.3,.38,dz*.26],[dx,h,dz]],.0025,X.oliveTrunk)
    for(let j=0;j<4;j++){
      const leaf=m.sph(k,.018,X.oliveLeaf,dx*(.55+j*.14),.38+(h-.38)*(.45+.17*j),dz*(.55+j*.14),1.2,2.4,.42)
      leaf.rotation.set(.71,a,1.27*j)
      leaf.material=M.hedge
    }
  }
  return k
 }
 for(const a of [['f0',11.19,1.31,14.74],['f0',14.85,1.156,15.03,.82],['f0',21.72,.826,15.69,.55],['f1',21.256,4.615,19,.58],['f2',12.834,7.669,18.75,.71]]){
  const v=vase(...a)
  if(a[1]===21.72)m.reserve('bk_sculpture_couple_book',v)
 }
 for(let j=0;j<4;j++){
  const leg=m.place(g.f0,10.96+j*.093,1.31,17.13)
  m.cyl(leg,.035,.038,.157,j%2?X.bottleAmber:M.blackMetal,0,.078,0)
  m.cyl(leg,.028,.028,.025,M.brass,0,.166,0)
  m.cyl(leg,.039,.039,.063,M.porcelainW,0,.067,0)
 }
 for(const [x,z] of [[11.18,14.74],[11.03,17.17]])B('f0',x,1.316,z,.53,.013,.37,M.woodDark)
 for(let i=0;i<4;i++){
   const k=m.place(g.f0,21.14,.818+i*.024,16.48,i*.063)
   m.reserve('bk_open_book',k)
   m.box(k,.289,.021,.205,i===3?M.slateBlack:i===1?M.woodDark:M.porcelainW,0,0,0)
   m.box(k,.125,.003,.022,M.brass,-.049,.011,.041)
 }
 
 for(let i=0;i<6;i++)for(const dz of [-.20,.20]){
   const x=6.42+i*.35
   const hand=B('f2',x,8.079,22.2+dz,.0025,.001,.052,M.brass)
   hand.rotation.y=i*.33
   m.reserve('bk_watch_rolex',
     B('f2',x,8.04,22.2+dz,.052,.017,.26, i%2?X.leatherBlack:M.woodDark),
     e.cyl(g.f2,.033,.033,.008,x,8.073,22.2+dz,i%2?M.porcelainW:M.blackMetal),
     hand)
 }
 // Dos rieles de luz y pasamanos de la escalera de instalaciones.
 for(const x of [13.746,15.448]){
  tube(m,g['f-1'],[[x-15,-3.39,-9.6],[x-15,-2.05,-7.15]],.031,M.chrome)
  for(let j=0;j<3;j++)B('f-1',x,-3.84+j*.67,7.40+j*1.225,.034,.952,.034,M.chrome)
  for(let i=0;i<8;i++)B('f-1',x,-4.334+(i+1)*1.35/8,7.35+i*.35,.044,.055,.12,M.ledWarm)
 }
 for(const [f,x,y,z,w,h,ang] of [['f1',11,5.46,17.5215,1.3,1.1,0],['f1',14.68,5.46,17.5215,1.3,1.1,0],['f-1',17.95,-1.47,17.1315,1.4,.91,0]]){
   m.buildFramedArt(g[f],x,y,z,w,h,ang,x<13?'teal':'mono')
 }
 const dj=m.place(g['f-1'],3.55,-3,13.2,pi/2)
 m.box(dj,.42,.175,.028,M.blackMetal,0,1.187,-.019)
 m.box(dj,1.64,.053,.13,M.blackMetal,0,1.077,.134)
 e.meters=[]
 for(let i=0;i<16;i++){
   const a=m.box(dj,.013,.073,.014,i%3?M.ledBlue:M.ledPurple,-.172+.023*i,1.195,0)
   a.userData.moving=true;e.meters.push(a)
 }
 for(const dir of [-1,1])for(let i=0;i<5;i++){
   m.cyl(dj,.017,.016,.028,i%3?M.chrome:M.ledOrange,dir*(.354+i*.086),1.12,.131)
 }
 buildOpenings(e)
 kitchen(e)
 for(const c of e.switches)c.node.userData.moving=true
 // Teclados de pared y correspondencia con los huecos de cada estancia.
 e.keys=[]
 for(const d of doors){
  if(d.glass||!d.t||d.b+.34>d.ops.reduce((end,op)=>op.a>d.b?Math.min(end,op.a):end,Infinity))continue
  for(const sign of [-1,1]){
    const u=d.hingeEnd?d.a-.22:d.b+.221
    let v=d.p+sign*(d.t*.5+.022)
    if(d.floor==='f1'&&d.axis==='x'&&d.p===17.4&&sign<0)v=17.195
    if(d.floor==='f1'&&d.axis==='x'&&d.p===19.8&&sign>0)v=20.041
    const x=d.axis==='x'?u:v,z=d.axis==='x'?v:u,y=d.y0+1.23,r=planeAt(x,z,d.floor)
    if(!r||r.isExt)continue
    const p=m.place(g[d.floor],x,y,z,(d.axis==='x'?0:pi/2)+(sign>0?0:pi))
    m.box(p,.117,.164,.04,M.blackMetal,0,0,-.023)
    m.box(p,.132,.181,.019,M.blackMetal,0,0,0)
    m.box(p,.107,.136,.011,M.wallDarkAv,0,0,.012)
    for(const dy of [-.04,0,.04])m.box(p,.065,.005,.009,M.ledWhite,0,dy,.021)
    e.keys.push({at:[x,y,z],id:r.id,name:r.short})
  }
 }
 // Acera sur, parcelas contiguas y horizonte.
 const n='coast'
 // Jardines, terrazas y bocacalle de la urbanización.
 B(n,-27.5,-.011,18,55,.018,36,M.grass)
 B(n,57.5,-.011,18,55,.018,36,M.grass)
 B(n,15,-.011,81.7,140,.018,70,M.grass)
 B(n,15,-.067,79,140,.086,75,M.paveRoad)
 for(const x of [-15,45]){
  B(n,x,.015,17,5.6,.06,34,M.extTile)
  B(n,x+6,.02,16,6.1,.04,3.8,M.extTile)
  for(const sign of [-1,1]){
   B(n,x+sign*7.9,.75,33.5,9.7,1.5,.4,M.stuccoWhite)
   B(n,x+sign*7.9,1.69,33.5,9.66,.47,.35,M.hedge)
   B(n,x+sign*7.9,.63,15,9.66,1.3,.55,M.hedge)
  }
 }
 for(const x of [-36,-7,19,43,69]){
   B(n,x-.5,.04,52.3,5.9,.12,11.3,M.extTile)
   for(const sign of [-1,1]){
    B(n,x+sign*7.65,.85,48,9,1.75,.41,M.stuccoWhite)
    B(n,x+sign*7.65,1.84,48,9.01,.44,.47,M.hedge)
    B(n,x+sign*12.2,1.13,63,.58,2.4,30,M.hedge)
   }
 }
 for(const x of [-24,-5,35,54])for(const z of [1,32,50,73]){
  const p=m.place(g.coast,x,0,z)
  p.rotation.y=x*z*.16
  p.scale.set(3.21,2.52,3.21)
  m.cyl(p,.066,.094,1.27,X.oliveTrunk,0,.628,0,.024,0,.08)
  tree(m,p)
 }
 B(n,15,.025,35.28,125,.09,2.46,M.extTile)
 B(n,15,.025,45.46,125,.09,2.5,M.extTile)
 for(let i=-12;i<=12;i++)B(n,15+i*5,.003,40.5,2.35,.01,.095,M.stuccoWhite)
 for(const [x,z] of [[-13,24],[-15,5],[45,3],[46,27],[-7,63],[19,65],[43,61],[-30,-20],[55,-17]]){
  let h=5.8+rnd()*2.9
  B(n,x,h/2,z,16,h,13,M.stuccoWhite)
  // Huecos retranqueados, aleros y muros de piedra en las parcelas vecinas.
  for(const sign of [-1,1]){
    B(n,x+sign*7.85,h*.5,z+4.96,.58,h+.03,1.64,M.slateBlack)
    B(n,x+sign*6.19,h*.5,z+6.53,1.93,h,.16,M.woodDark)
    B(n,x+sign*8.46,h*.511,z-.69,1.54,.21,10.48,M.stuccoWhite)
    B(n,x+sign*9.169,h*.511+.561,z-.69,.047,.99,10.3,M.glassSmoke)
    for(const i of [-1,1]){
      B(n,x+sign*8.32,h*.763,z+4.32*i,.67,h*.506,.61,M.slateBlack)
      B(n,x+sign*5.01,h*.77,z+6.65,.24,h*.484,.31,M.slateBlack)
    }
    for(let i=-3;i<=3;i++){
      B(n,x+sign*8.059,.48*h,z+i*1.25,.04,h*.84,.065,M.blackMetal)
      B(n,x+i*1.37,.48*h,z+sign*6.56,.065,.84*h,.04,M.blackMetal)
    }
  }
  B(n,x+.7,h*.52,z+4,17,.34,7.6,M.stuccoWhite)
  B(n,x-.5,h,z,17.5,.34,14.9,M.stuccoWhite)
  for(const s of [-1,1]){
    for(let k=0;k<2;k++){
     B(n,x+8.02*s,h*(k?.73:.24),z, .06,2.17,8.3,M.glassDarkOpaque)
     B(n,x,h*(k?.73:.24),z+s*6.52,10,2.18,.07,M.glassDarkOpaque)
    }
    B(n,x+s*10,1,z,1.1,2.3,16,M.hedge)
    m.buildPlanterTree(g.coast,x+s*8,0,z+8,2.4)
  }
 }
 const sea=new T.MeshStandardMaterial({color:0x327681,metalness:.26,roughness:.27})
 B(n,15,-.72,-160,530,.41,220,sea)
 B(n,15,-.72,217,530,.41,200,sea)
 for(const x of [-155,185])B(n,x,-.72,33.5,190,.41,167,sea)
 B(n,15,.01,-25.1,140,.018,49.8,M.grass)
 B(n,15,.008,-44.68,139,.073,4.56,M.extTile)
 B(n,15,.012,-47.18,139,.208,.51,M.stuccoWhite)
 for(let i=0;i<19;i++){
   const x=-49+7.13*i
   const c=m.place(g.coast,x,0,-38.7+Math.sin(i*3.23))
   c.scale.set(3.68,1.32+Math.sin(i*.72)*.34,2.96)
   m.cyl(c,.041,.092,1.38,X.oliveTrunk,0,.7,0)
   tree(m,c)
 }
 for(let j=0;j<20;j++){
   const x=-60+j*8
   B(n,x,.32,-39,6.7,.67,2.65,M.hedge)
   if(j%2)m.buildPlanterTree(g.coast,x,.05,-23,2)
 }
 for(const [x,y,z,w] of [[6.2,3.48,26.8,7.3],[8.6,6.65,26.88,11],[9.2,10.03,25.32,10.7],[15,3.538,11.91,15.9],[16.4,6.736,10.98,19.5],[18,10.09,11.48,5.06]])B('ext',x,y,z,w,.032,.066,M.ledWarm)
 // Líneas de sombra de las placas de pizarra y foseados del alero.
 for(const [a,b] of [[.42,2.1],[10.13,10.94],[13.93,29.52]]){
  for(let y=.53;y<(a>13?.86:2.1);y+=.53)B('ext',(a+b)*.5,y,34.003,b-a,.008,.005,M.fabricDark)
  for(let x=a+1.12;x<b;x+=1.12)B('ext',x,a>13?.424:1.076,34.004,.008,a>13?.846:2.145,.005,M.fabricDark)
 }
 for(const [x,y,z,w] of [[8.39,3.588,27.008,12.54],[8.39,6.785,27.008,12.54],[8.83,10.134,25.505,11.31],[16.36,3.694,8.589,19.5],[21.44,6.78,10.893,10.16],[12.35,3.484,28.2,4.04],[21.4,3.561,24.804,4.13]])B('ext',x,y,z,w,.03,.021,M.ledWarm)
 B('ext',15.11,5.25,26.629,.032,9.61,.024,M.ledWarm)
 B('ext',18.79,5.25,26.629,.032,9.61,.024,M.ledWarm)
 for(const x of [15.37,18.48])for(let y=1.05;y<10.1;y+=.76)B('ext',x,y,26.624,.63,.009,.006,M.fabricDark)
 const mist=new T.BufferGeometry(),dots=[]
 for(let j=0;j<520;j++)dots.push(5.8+rnd()*2.58,.525+rnd()*.068,-12.9+rnd()*1.97)
 mist.setAttribute('position',new T.Float32BufferAttribute(dots,3))
 e.bubbles=new T.Points(mist,new T.PointsMaterial({color:0xfffaff,size:.034,transparent:true,opacity:.66,depthWrite:false}))
 g.ext.add(e.bubbles)
 B('ext',22.1,.35,6.41,2.67,.42,.025,X.darkPoolWater)
 for(let i=0;i<2;i++){
  const p=m.place(g['f-1'],9.85+i*1.2,-3,15)
  clubTable(e,m,p,i)
  m.box(p,.59,.56,.035,i?X.screenGaming:X.artTeal,0,1.44,-.389)
 }
 for(let j=0;j<12;j++){
  const x=j*8-35
  m.buildPlanterTree(g.coast,x,0,-12-rnd()*9,1.6+rnd()*1.5)
 }
 for(let j=0;j<16;j++)B('ext',14.25+j*.993,1.579,33.83,1.001,1.29+.036*Math.cos(j*2.35),.403+.023*Math.sin(j),M.hedge)
 for(let j=0;j<8;j++){
  B('ext',4+j*.65,.015,31,.018,.014,5.8,M.blackMetal)
 }
}
