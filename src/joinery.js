import * as T from 'three'
const pi=Math.PI

// Prendas suspendidas con cuerpo hueco, pliegues, canesú y perchas.
export function wardrobe(m,g,w,h,palette){
 const {M}=m, rail=h-.62
 const high=h>2
 if(!high){
   return
 }
 m.cyl(g,.015,.015,w-.015,M.brass,0,rail,0,0,0,pi/2)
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
 const ball=m.sph(face,.022,M.chrome,0,.029,.33)
 ball.userData.moving=true
 ;(e.pinballs??=[]).push(ball)
}
export function musicWalls(m,parent,y){
 const g=m.place(parent,0,0,0)
 const {M}=m
 for(let j=0;j<3;j++){
   m.box(g,.061,2.65,.057,M.blackMetal,2.64+j*1.49,y+1.335,14.32)
   m.box(g,3.04,.05,.065,j===2?M.ledWarm:M.blackMetal,4.14,y+[.05,2.62,2.55][j],14.32)
 }
 for(let i=0;i<7;i++)m.box(g,.292,.075,1.57,i%2?M.fabricDark:M.woodDark,6.83+i*.353,y+2.67,12.65)
 m.box(g,2.68,.016,2.18,M.fabricCharc,4.19,y+.016,12.98)
}
