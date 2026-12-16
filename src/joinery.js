import * as T from 'three'
const pi=Math.PI

// Prendas suspendidas con cuerpo hueco, pliegues, canesú y perchas.
export function wardrobe(m,g,w,h,palette){
 const {M}=m, rail=h-.62
 const high=h>2
 if(!high){
   for(let j=0;j<Math.floor(w/.5);j++)for(let i=0;i<4;i++){
    const x=-w/2+.28+j*.5
    m.box(g,.382,.078,.42,palette[(j+i)%palette.length],x,.86+.083*i,0)
    m.box(g,.215,.009,.009,M.brass,x,.86+.083*i,-.211)
   }
   return
 }
 m.cyl(g,.015,.015,w-.015,M.brass,0,rail,0,0,0,pi/2)
 const bays=Math.ceil(w/1.1),n=Math.floor(w/bays/.145)
 for(let b=0;b<bays;b++)for(let i=0;i<n;i++){
   const x=-w/2+w/bays*(b+(i+.5)/n),p=b*n+i
   const mat=palette[Math.floor((p+2)/3)%palette.length],length=.78+.12*(p%4)
   const coat=new T.CylinderGeometry(1,1,1,18,8,false)
   const a=coat.attributes.position
   for(let k=0;k<a.count;k++){
     const v=.5-a.getY(k),u=a.getZ(k),x=a.getX(k)
     const waves=.011*Math.sin(u*11+v+p*.11)+.004*Math.sin(24*u-2*v)
     const shoulder=Math.sin(pi*Math.min(v/.19,1)/2)
     a.setXYZ(k,x*(.043+.013*v+waves)*(.56+.44*shoulder),-v*length+.009*Math.sin(u*6)*v,u*(.065+.159*shoulder))
   }
   coat.computeVertexNormals()
   m.mesh(g,coat,mat,x,rail-.085,0)
   m.mesh(g,new T.TorusGeometry(.026,.004,5,12,pi*1.65),M.brass,x,rail,0,.2,pi/2)
   m.cyl(g,.003,.004,.064,M.brass,x,rail-.055,0,0,0,0,6)
   for(const s of [-1,1]){
    m.box(g,.017,.021,.194,M.woodDark,x,rail-.132,s*.098,.36*s)
    m.box(g,.034,.119,.047,mat,x+.04,rail-.156,s*.053,.44*s)
   }
 }
}
// Pequeñas esculturas cerámicas en las vitrinas.
export function figure(m,g,z,y,i,mat){
 const p=new T.Group();g.add(p);p.position.set(-.035,y-.02,z)
 p.rotation.y=-pi/2+.15*Math.sin(i)
 const {M}=m,body=i%3?mat:M.porcelainW
 m.cyl(p,.135,.14,.026,M.blackMetal,0,.014,0)
 m.sph(p,.092,body,0,.17,0,.96,1.22,.84)
 m.sph(p,.115,body,0,.319,0,1.17,.92,.92)
 m.sph(p,.09,M.blackMetal,0,.32,.052,1.28,.78,.77)
 for(const s of [-1,1]){
   m.sph(p,.032,M.brass,s*.136,.32,0,.67,1.25,1.1)
   m.sph(p,.012,M.ledWarm,s*.046,.322,.115,1,1.55,1)
   m.sph(p,.044,body,s*.055,.068,.024,1.02,1,1.38)
   m.sph(p,.037,body,s*.113,.169,0,1,1.62,1).rotation.z=s*.31
 }
 m.mesh(p,new T.TorusGeometry(.074,.011,5,16),M.brass,0,.225,0,pi/2)
 m.cyl(p,.006,.007,.054,M.brass,0,.438,0)
 m.sph(p,.016,M.kallaxTeal,0,.467,0)
}
export function instruments(m,g){
 const {M}=m
 for(const [x,y,z,rad,angle] of [[-.18,.8,.02,.15,.18],[.19,.78,.02,.17,-.18],[.56,.48,-.24,.22,0]]){
   const f=new T.Group();g.add(f);f.position.set(x,y,z);f.rotation.set(angle?.35:0,0,angle)
   const h=angle?.12:.21
   for(const s of [-1,1])m.mesh(f,new T.TorusGeometry(rad,.009,5,24),M.chrome,0,h*s,0,pi/2)
   m.cyl(f,rad-.01,rad-.01,.012,M.porcelainW,0,h,0)
   for(let j=0;j<8;j++)m.cyl(f,.006,.006,h*1.68,M.chrome,(rad+.003)*Math.sin(j*pi/4),0,(rad+.003)*Math.cos(j*pi/4),0,0,0,6)
 }
 for(const s of [-1,1])m.cyl(g,.004,.008,.38,m.X.clothBeige,-.4,.785,-.33,1.53,s*.22,0,8)
}
export function chess(m,g){
 const {M}=m
 for(let a=0;a<8;a++)for(let b=0;b<8;b++){
   const x=(a-3.5)*.094,z=(b-3.5)*.094
   m.box(g,.094,.009,.094,(a+b)%2?M.calacatta:M.blackMetal,x,.775,z)
   if(a>=2&&a<6)continue
   const mat=a<2?M.brass:M.chrome,type=a===1||a===6?0:[1,2,3,4,5,3,2,1][b],h=[.046,.058,.068,.076,.085,.096][type]
   m.cyl(g,.025,.031,.013,mat,x,.786,z)
   m.cyl(g,.009,.022,h-.02,mat,x,.79+(h-.02)/2,z,0,0,0,12)
   m.cyl(g,.02,.015,.009,mat,x,.775+h,z,0,0,0,12)
   if(type===1)m.cyl(g,.022,.021,.015,mat,x,.783+h,z)
   else m.sph(g,.015,mat,x,.79+h,z,type===2?1.5:1,type===3?1.45:1,1)
   if(type===5){m.box(g,.005,.024,.005,mat,x,.813+h,z);m.box(g,.005,.005,.02,mat,x,.816+h,z)}
 }
}
export function clubTable(e,m,p,i){
 const {M}=m
 const face=new T.Group();p.add(face);face.rotation.x=.08;face.position.y=1.044
 m.box(face,.548,.008,1.145,M.slateBlack)
 for(const s of [-1,1]){
   m.box(face,.022,.067,1.15,M.chrome,.286*s,.012,0)
   m.box(face,.194,.028,.034,M.porcelainW,.124*s,.035,.43,0,-s*.44)
   m.box(face,.15,.038,.023,M.brass,.21*s,.028,.24,0,-s*.73)
   m.cyl(p,.034,.036,.034,m.X.caliperRed,.331*s,.9,.42,0,0,pi/2)
   for(let j=0;j<6;j++)m.cyl(face,.014,.014,.013,i?M.ledBlue:M.pinLight,s*.235,.018,-.22+.076*j,0,0,0,8)
 }
 for(const [x,z] of [[-.135,-.22],[0,-.116],[.14,-.201],[-.098,.089],[.128,.087]]){
   m.cyl(face,.051,.056,.042,M.chrome,x,.027,z)
   m.cyl(face,.041,.045,.009,i?M.ledBlue:M.pinLight,x,.054,z)
 }
 const ball=m.sph(face,.022,M.chrome,0,.029,.33)
 ball.userData.moving=true
 ;(e.pinballs??=[]).push(ball)
}
export function musicWalls(m,parent,y){
 const g=m.place(parent,0,0,0)
 const {M}=m
 for(let j=0;j<4;j++){
   const z=11.97+j*.64
   m.box(g,.092,1.64,.57,j%2?M.fabricCharc:M.fabricDark,2.63,y+1.52,z)
   for(let i=0;i<6;i++)m.box(g,.028,1.62,.042,M.woodDark,2.686,y+1.52,z-.229+i*.092)
 }
 for(let j=0;j<3;j++){
   m.box(g,.061,2.65,.057,M.blackMetal,2.64+j*1.49,y+1.335,14.32)
   m.box(g,3.04,.05,.065,j===2?M.ledWarm:M.blackMetal,4.14,y+[.05,2.62,2.55][j],14.32)
 }
 for(let i=0;i<7;i++)m.box(g,.292,.075,1.57,i%2?M.fabricDark:M.woodDark,6.83+i*.353,y+2.67,12.65)
 m.box(g,2.68,.016,2.18,M.fabricCharc,4.19,y+.016,12.98)
}
