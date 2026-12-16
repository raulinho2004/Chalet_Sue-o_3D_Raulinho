import * as T from 'three'
import {elevations,floors,court,flight} from './site.js'
const pi=Math.PI
export function patio(e){
 const {M,models:m}=e,g=e.groups['f-1'],top=e.groups.ext
 const {x,edge,end,z,south}=court
 e.box(g,x,-3.22,z,end,-3,south,M.extTile)
 e.wallZ(g,z,south,-3,.12,end,.2,M.stuccoWhite)
 for(const line of [z,south])e.wallX(g,x,end,-3,.12,line,.2,M.stuccoWhite)
 e.box(g,x,-.21,z,edge,-.12,south,M.wallWhite,{ceilingOf:'f-1'})
 for(let i=0;i<32;i++){
   const u=23.57+.10*i
   e.box(g,u,-.276,z+.13,u+.064,-.208,south-.13,M.woodDark,{ceilingOf:'f-1'})
 }
 for(const u of [24.24,26.24])e.box(g,u,-.287,z+.15,u+.031,-.23,south-.15,M.ledWarm,{ceilingOf:'f-1'})
 e.box(g,edge-.16,-.32,z,edge,-.04,south,M.stuccoWhite)
 e.box(g,23.53,-3,z+.14,28.92,-2.974,south-.14,M.extTile)
 e.box(g,24.08,-2.73,15.01,26.36,-2.59,15.64,M.woodDark)
 e.box(g,24.12,-2.59,15.035,26.31,-2.48,15.59,M.fabricLight)
 for(const u of [24.21,26.08])e.box(g,u,-3,15.05,u+.081,-2.73,15.54,M.blackMetal)
 for(let i=0;i<2;i++)m.box(m.place(g,24.54+.53*i,-2.32,15.445),.45,.42,.18,i?M.fabricCharc:M.fabricLight,0,0,0,-.17,.13)
 e.box(g,27.23,-3,11.36,28.87,-2.79,15.63,M.slateBlack)
 e.box(g,27.27,-2.79,11.42,28.83,-2.76,15.57,M.extTile)
 for(let i=0;i<120;i++){
   const a=Math.sin(i*517.49),b=Math.cos(i*72.37)
   m.sph(g,.034+.011*a,i%3?M.porcelainW:M.industrial,13.07+.706*a,-2.756, -3.50+b*1.94,1.3,.57,.97)
 }
 m.buildPlanterTree(g,28,-2.76,12.59,1.03)
 for(let j=0;j<4;j++)m.buildPlanterTree(g,27.52+.33*j,-2.76,14.95+.25*Math.sin(j*3),.25+.14*Math.cos(j))
 for(let i=0;i<35;i++){
   const v=z+.2+i*.12
   e.box(g,28.82,-2.7,v,28.91,-.14,v+.036,M.woodDark)
 }
 for(const v of [11.77,13.68,15.18])m.buildWallSconce(g,28.79,-1.34,v,-pi/2)
 e.box(g,26.68,-2.973,z+.15,26.762,-2.964,south-.15,M.blackMetal)
 for(let j=0;j<41;j++)e.box(g,26.68,-2.964,z+.21+j*.10,26.762,-2.958,z+.22+j*.1,M.chrome)
 for(const mat of [M.glassSmoke,M.blackMetal]){
   const h=mat===M.glassSmoke?.06:1.094
   for(const u of [edge,end])e.box(top,u-.024,h,z,u+.024,1.12,south,mat)
   for(const v of [z,south])e.box(top,edge,h,v-.025,end,1.12,v+.025,mat)
 }
 for(const u of [edge,end])e.box(top,u-.09,0,z,u+.09,.12,south,M.stuccoWhite)
 for(const v of [z,south])e.box(top,edge,0,v-.09,end,.12,v+.09,M.stuccoWhite)
}
export function staircase(e){
 const {M,models:m}=e
 const {start:a,turn:b,finish:end,treads:n,west,east,left,right}=flight
 const dz=(b-a)/n
 e.stairs=[]
 for(let k=0;k<3;k++){
   const g=new T.Group();g.userData.stairs=k;e.groups[floors[k]].add(g);e.stairs.push(g)
   const bottom=elevations[k],top=elevations[k+1],half=(bottom+top)/2,rise=(top-bottom)/2/n
   const box=(...v)=>e.box(g,...v)
   // Cada tramo tiene un perfil de acero, revestimiento de cuarzo, canto y luz retranqueada.
   const incline=(lo,hi,z0,z1,h0,h1,depth,mat)=>{
     const obj=box(lo,(h0+h1)/2-depth,z0,hi,(h0+h1)/2,z1,mat)
     const p=obj.geometry.attributes.position
     for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)+p.getZ(j)*(h1-h0)/(z1-z0))
     obj.geometry.computeVertexNormals()
     return obj
   }
   for(const dir of [1,-1]){
     const l=dir>0?west:right,r=dir>0?left:east,x=dir>0?left:right
     const y=dir>0?bottom:top,H=z=>y+dir*(z-a)*rise/dz
     for(let i=0;i<n;i++){
       const z=a+dz*i,h=H(z)+(dir===1?rise:0),lip=dir>0?z:z+dz
       box(l+.04,h-.123,z+.019,r-.04,h-.049,z+dz-.019,M.blackMetal)
       box(l,h-.064,z+.002,r,h,z+dz-.002,M.porcelainW)
       box(l+.065,h-.085,lip+dir*.018,r-.065,h-.066,lip+dir*.035,M.ledWarm,{cast:false})
       for(let j=0;j<2;j++){
         const v=lip+dir*(.034+.013*j)
         box(l+.029,h,v,r-.029,h+.0017,v+.004,M.chrome)
       }
     }
     for(const u of [l+.23,r-.23])incline(u-.047,u+.047,a,b,y-.024,half-.024,.152,M.blackMetal)
     const outside=dir===1?l+.012:r-.012
     for(const u of [x,outside]){
       if(u===outside&&(dir===-1||k!==1))continue
       for(let i=0;i<3;i++){
          const p=a+i*(b-a)/3+.007,q=a+(i+1)*(b-a)/3-.007
          incline(u-.015,u+.015,p,q,H(p)+1.085,H(q)+1.085,1.07,M.glassSmoke)
       }
       incline(u-.028,u+.028,a,b,y+.186,half+.186,.083,M.blackMetal)
       incline(u-.03,u+.03,a,b,y+1.119,half+1.119,.043,M.woodDark)
       incline(u-.011,u+.011,a,b,y+1.076,half+1.076,.009,M.brass)
     }
     if(dir<0||k!==1){
       const rail=dir<0?18.714:15.039
       incline(rail-.027,rail+.027,a,b,y+1.065,half+1.065,.047,M.woodDark)
       for(let i=0;i<4;i++){
         const z=a+.25+i*.972
         m.cyl(g,.012,.012,.177,M.chrome,rail-15-dir*.075,H(z)+1.015,z-17,0,0,pi/2,10)
       }
     }
   }
   box(west,half-.196,b,east,half-.048,end,M.blackMetal)
   box(west,half-.05,b,east,half,end,M.porcelainW)
   box(left,half+.075,b-.025,right,half+.13,b+.022,M.blackMetal)
   box(left,half+.11,b-.019,right,half+1.089,b+.019,M.glassSmoke)
   box(left-.028,half+1.076,b-.029,right+.028,half+1.119,b+.029,M.woodDark)
   box(west,half+.01,end-.093,east,half+.098,end,M.slateBlack)
   box(west,half+.10,end-.081,east,half+.109,end-.053,M.ledWarm)
 }
}
export function landingGallery(e){
 const {M,models:m}=e,g=e.groups.core
 for(let k=0;k<3;k++){
   const h=(elevations[k]+elevations[k+1])/2
   m.buildFramedArt(g,18.8285,h+1.576,25.351,1.19,.86,-pi/2,['gold','teal','mono'][k])
 }
 for(const [i,y] of elevations.entries()){
   if(i===0)continue
   const edge=i===3?14.96:16.30
   e.box(e.groups[floors[i]],edge,y+1.071,21.072,17.488,y+1.118,21.128,M.woodDark)
 }
}
export function streetDetails(e){
 const {M}=e,g=e.groups.ext
 const band=(l,r,b,t,back,face)=>{
  e.box(g,l,b,back,r,t,face,M.stuccoWhite)
  e.box(g,l+.05,b-.026,face-.232,r-.05,b,face-.181,M.ledWarm)
  e.box(g,l+.08,t,back,r-.08,t+.043,face-.047,M.blackMetal)
 }
 band(1.63,10.43,3.40,4.36,26.79,28.03)
 band(2.04,10.45,6.53,7.49,26.74,28.02)
 band(3.12,14.82,9.97,10.64,25.19,26.65)
 // Vuelos del ala de invitados y marquesina del acceso de nogal.
 band(19.17,26.70,3.45,4.22,19.84,20.72)
 band(19.17,26.70,6.62,7.094,19.49,20.72)
 band(10.43,14.95,3.34,3.74,27.01,28.21)
 e.box(g,14.58,.22,26.63,15.13,10.98,27.31,M.stuccoWhite)
 e.box(g,18.78,.22,26.63,19.33,10.98,27.31,M.stuccoWhite)
 e.box(g,15.13,10.09,26.34,18.78,10.98,27.31,M.stuccoWhite)
 for(const u of [15.16,18.68])e.box(g,u,.36,26.57,u+.058,10.08,26.663,M.ledWarm)
 e.box(g,19.3,4.13,19.95,20.36,6.68,20.27,M.slateBlack)
 e.box(g,24.28,4.13,19.95,26.22,6.68,20.27,M.slateBlack)
 // Un solo peto de vidrio sobre el canto útil de la terraza.
 e.box(g,19.24,7.06,19.43,26.15,7.117,19.485,M.blackMetal)
 // Fábrica a junta fina con machones en profundidad en los bordes del estudio.
 for(const [l,r,lo,hi,z] of [[2.52,3.23,4.31,6.60,26.8],[9.61,10.28,4.31,6.59,26.8],[3.77,4.31,7.18,10,25.2],[9.61,10.28,7.18,10,25.2]]){
   e.box(g,l,lo,z,r,hi,z+.53,M.slateBlack)
   for(let h=lo+.25;h<hi;h+=.263)e.box(g,l,h,z+.525,r,h+.009,z+.54,M.blackMetal)
 }
 e.box(g,2.77,.34,26.82,2.94,3.38,26.948,M.blackMetal)
 e.box(g,9.38,.34,26.82,9.55,3.38,26.948,M.blackMetal)
 e.box(g,2.94,3.31,26.72,9.38,3.365,26.958,M.ledWarm)
 for(let i=0;i<22;i++){
    const u=i<11?10.26+.112*i:13.33+.108*(i-11)
    e.box(g,u,.35,26.746,u+.037,3.21,26.81,M.woodDark)
 }
}
