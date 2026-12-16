import * as T from 'three'

export function kitchen(e){
 const m=e.models,{M,X}=m,f=e.groups.f0,{PI}=Math
 const black=M.blackMetal,steel=M.chrome,wood=M.woodDark,brass=M.brass,white=M.porcelainW
 const iron=new T.MeshStandardMaterial({name:'anthracite',color:0x343338,roughness:.46,metalness:.37})
 const clay=new T.MeshStandardMaterial({name:'terracotta',color:0xad5d38,roughness:.78})
 const linen=new T.MeshStandardMaterial({name:'linen',color:0xba9e78,roughness:.91})
 const sage=new T.MeshStandardMaterial({name:'sage',color:0x526554,roughness:.7})
 const B=(g,x,y,z,w,h,d,mat)=>m.box(g,w,h,d,mat,x,y,z)
 const C=(g,x,y,z,r,h,mat)=>m.cyl(g,r,r,h,mat,x,y,z)
 const rim=(g,x,y,z,r,t,mat)=>m.mesh(g,new T.TorusGeometry(r,t,6,36),mat,x,y,z,PI/2)
 const pot=(g,x,y,z,r,h,mat)=>{
  m.cyl(g,r,r*.75,h,mat,x,y+h/2,z)
  C(g,x,y+h,z,r*.95,.005,wood)
  for(let i=0;i<24;i++){
   const a=i*2.39,d=r*(.22+i*.043),v=h*(1.68+.54*Math.sin(i*8.15))
   const leaf=m.sph(g,.028,i%3?sage:M.hedge,x+d*Math.cos(a),y+v,z+d*Math.sin(a),.68,3.98,.86)
   leaf.rotation.order='YXZ';leaf.rotation.y=PI/2-a;leaf.rotation.x=.16+.03*i
   const dest=new T.Vector3(d*Math.cos(a),v-h,d*Math.sin(a))
   const stalk=C(g,x+dest.x/2,y+h+dest.y/2,z+dest.z/2,.002,dest.length(),sage)
   stalk.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dest.normalize())
  }
 }
 // Torre. Origen en el frente, con +Z hacia el pasillo de trabajo.
 const tower=m.place(f,7.56,.35,18.16,PI/2)
 for(const x of [-.4,.4])B(tower,x,1.473,-.397,.051,2.77,.80,wood)
 B(tower,0,1.47,-.737,.77,2.78,.122,black)
 for(const [h,y] of [[.62,.39],[.99,2.354]]){
  B(tower,0,y,-.339,.753,h,.675,black)
  B(tower,0,y,-.003,.741,h-.013,.025,iron)
  B(tower,0,y-h*.5+.039,.012,.67,.008,.012,brass)
 }
 for(const [y,h] of [[.708,.51],[1.365,.355]]){
   const top=y+h
   B(tower,0,y-.012,-.339,.754,.033,.678,steel)
   B(tower,0,top+.068,-.339,.754,.138,.682,iron)
   B(tower,0,top+.072,.007,.749,.126,.016,black)
   for(const sign of [-1,1]){
     const x=sign*.25
     for(const [r,z,d,mat] of [[.046,.026,.031,steel],[.038,.047,.03,iron]])m.cyl(tower,r,r,d,mat,x,top+.072,z,PI/2,0,0,36)
     B(tower,x,top+.095,.063,.003,.021,.004,white)
     B(tower,sign*.369,y+h/2,-.323,.019,h,.637,iron)
     B(tower,sign*.329,y+h*.54,-.342,.009,.017,.527,steel)
   }
   for(const v of [.18,.52]){
     B(tower,0,y+h*v,-.314,.722,.018,.481,iron)
     for(let q=-7;q<=7;q++)B(tower,q*.042,y+h*v+.014,-.314,.005,.01,.472,steel)
   }
   B(tower,0,top-.016,-.426,.641,.037,.038,black)
   B(tower,0,top-.041,-.426,.628,.019,.027,M.ledWarm)
   for(let j=0;j<21;j++)B(tower,(j-10)*.029,top+.145,.009,.02,.008,.009,black)
   // Display digital de siete segmentos, legible desde el pasillo.
   B(tower,0,top+.072,.018,.185,.07,.009,X.leatherBlack)
   for(const [i,digit] of ['06','0123456','012456'].entries()){
     for(const n of digit){
       const [dx,dy]=[[1,1],[-1,1],[0,2],[0,0],[-1,-1],[0,-2],[1,-1]][n]
       B(tower,(i-1)*.032+dx*.009,top+.072+dy*.01,.024,dx?.003:.018,dx?.017:.003,.003,M.ledWarm)
     }
   }
   const door=new T.Group();tower.add(door);door.position.set(0,y,.024)
   const frame=iron
   for(const i of [-1,1]){
     B(door,.333*i,h/2,0,.076,h,.041,frame)
     B(door,0,h/2+i*(h/2-.039),0,.596,.078,.041,frame)
     B(door,.281*i,h-.052,.055,.022,.031,.083,steel)
   }
   B(door,0,h/2,0,.59,h-.151,.023,M.glassSmoke)
   B(door,0,h-.052,.088,.64,.027,.026,steel)
   B(door,0,h-.052,.102,.573,.011,.003,iron)
   e.switches.push({label:h>.4?'Horno':'Horno compacto',at:[7.66,.35+top-.052,18.16],node:door,move:t=>door.rotation.x=t*PI*.486})
 }
 const k=m.place(f,0,.35,0)
 B(k,7.11,.042,16.76,.658,.086,5.51,black)
 B(k,7.426,.079,15.87,.021,.016,3.731,M.ledWarm)
 B(k,6.796,1.307,15.865,.082,.658,3.73,M.neroMarquina)
 // Vitrina central abierta de nogal y vajilla a torno.
 B(k,6.791,2.254,15.915,.095,1.203,1.642,wood)
 for(const z of [15.116,16.714])B(k,7.018,2.25,z,.419,1.20,.029,wood)
 for(const y of [1.667,2.065,2.44,2.824]){
  B(k,7.022,y,15.916,.42,.036,1.59,wood)
  B(k,7.191,y-.022,15.916,.014,.011,1.538,M.ledWarm)
 }
 for(let i=0;i<4;i++){
   const z=15.335+.38*i
   for(let j=0;j<4+i;j++)m.cyl(k,.138,.104,.021,white,7.058,1.696+j*.022,z,0,0,0,35)
   for(let j=0;j<2;j++){
    const a=2.118+j*.069
    m.cyl(k,.119,.062,.074,i%2?sage:white,7.021,a,z)
    C(k,7.021,a+.037,z,.107,.002,iron)
    rim(k,7.021,a+.036,z,.117,.004,brass)
   }
   const h=.181+.038*(i%3)
   C(k,7.043,2.457+h/2,z,.088,h,i%2?white:clay)
   C(k,7.043,2.466+h,z,.092,.02,wood)
   C(k,7.043,2.487+h,z,.017,.024,brass)
 }
 for(const z of [14.283,14.834,16.992,17.503]){
   B(k,7.232,2.251,z,.026,1.185,.524,iron)
   B(k,7.247,1.69,z,.012,.009,.473,brass)
 }
 // Preparación, aceites, molinillos y hierbas frescas.
 for(const [j,z] of [16.87,17.07].entries()){
   const x=6.911+j*.065,h=.392-j*.083
   B(k,x,.98+h/2,z,.033,h,.288,j?wood:linen)
   B(k,x,.998+h,z,.035,.092,.063,j?wood:linen)
   m.cyl(k,.013,.013,.037,black,x,1.02+h,z,0,0,PI/2)
 }
 for(const [i,z] of [16.75,16.906,17.045].entries()){
   const h=i?.158:.19
   C(k,7.19,.98+h/2,z,.045,h,i?X.bottleAmber:X.bottleGreen)
   m.cyl(k,.016,.045,.045,X.bottleAmber,7.19,.998+h,z)
   C(k,7.19,1.049+h,z,.016,.067,brass)
   C(k,7.19,1.05,z,.046,.069,i?linen:white)
 }
 pot(k,7.18,.978,17.429,.115,.182,clay)
 B(k,7.19,.992,15.999,.525,.01,.77,steel)
 B(k,7.19,.999,15.999,.503,.008,.743,iron)
 C(k,7.19,1.004,16.125,.038,.004,steel)
 C(k,7.19,1.007,16.125,.029,.003,black)
 C(k,6.965,1.054,16.513,.044,.148,X.bottleAmber)
 C(k,6.965,1.143,16.513,.015,.04,steel)
 B(k,6.995,1.167,16.513,.074,.009,.008,steel)
 for(let i=0;i<8;i++)B(k,7.165,.988,15.245+i*.032,.355,.009,.006,steel)
 for(const z of [14.264,14.672]){
   C(k,6.997,1.128,z,.089,.296,iron)
   rim(k,6.997,1.267,z,.089,.006,brass)
   C(k,6.997,1.286,z,.09,.019,wood)
 }
 // Rinconera del café, con dos surtidores, tazas y bandeja ranurada (reservada para la cafetera profesional GLB).
 const coffeeCorner=new T.Group();k.add(coffeeCorner);m.reserve('bespoke_espresso_machine',coffeeCorner)
 for(const x of [7.829,7.977]){
   C(coffeeCorner,x,1.143,18.826,.018,.079,steel)
   C(coffeeCorner,x,1.058,18.811,.046,.077,white)
   C(coffeeCorner,x,1.097,18.811,.041,.002,wood)
   m.mesh(coffeeCorner,new T.TorusGeometry(.023,.005,6,21),white,x+.049,1.06,18.811)
 }
 B(coffeeCorner,7.9,1,18.82,.38,.04,.176,iron)
 for(let i=0;i<13;i++)B(coffeeCorner,7.736+.027*i,1.021,18.82,.006,.003,.15,steel)
 for(let i=0;i<4;i++)m.cyl(coffeeCorner,.01,.01,.012,M.ledWhite,7.817+.055*i,1.22,18.845,PI/2)
 B(k,8.205,1.682,19.571,1.171,1.405,.072,wood)
 B(k,8.205,1.54,19.362,1.17,.029,.383,wood)
 B(k,8.205,1.52,19.22,1.08,.015,.022,M.ledWarm)
 for(let j=0;j<6;j++){
   const x=7.752+j*.164
   C(k,x,1.632,19.354,.064,.155,j%2?linen:white)
   C(k,x,1.721,19.354,.067,.023,wood)
 }
 pot(k,8.448,1.556,19.331,.112,.192,sage)
 // Mantelería del comedor. Servilletas plegadas, anillos y copas con pie.
 B(k,14.85,.798,16,.47,.007,3.92,linen)
 for(let j=0;j<4;j++)for(const d of [-1,1]){
   const x=14.85+.72*d,z=14.50+j
   C(k,x,.822,z,.105,.011,white)
   rim(k,x,.828,z,.102,.0023,brass)
   B(k,x,.837,z,.176,.018,.074,sage)
   B(k,x,.846,z,.029,.008,.079,brass)
   const a=x-d*.26,b=z+.157*d
   C(k,a,.802,b,.037,.006,steel)
   C(k,a,.841,b,.004,.079,steel)
   m.cyl(k,.047,.014,.091,M.glassClear,a,.918,b)
   rim(k,a,.964,b,.046,.0016,steel)
 }
}
