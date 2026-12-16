import * as T from 'three'

// Las medidas están expresadas en metros desde el lindero noroeste de la parcela.
export function finishRooms(e){
 const {models:m,groups:g,M}=e,{X}=m,BM=M.blackMetal,WM=M.woodDark,BR=M.brass
 const B=(f,x,y,z,w,h,d,mat)=>e.box(g[f],x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2,mat)
 const C=(f,x,y,z,r,h,mat)=>e.cyl(g[f],r,r,h,x,y,z,mat)
 const pi=Math.PI
 const joint=(p,from,to,r,mat)=>{
  const a=new T.Vector3(...from),b=new T.Vector3(...to),v=b.clone().sub(a)
  const o=m.cyl(p,r,r,v.length(),mat,...a.lerp(b,.5).toArray())
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
 }
 // Sótano. Tableros fonoabsorbentes, anclajes y regletas de luz.
 const bm='f-1'
 B(bm,9.34,-1.58,19.65,4.59,2.46,.064,M.woodDark)
 B(bm,28.93,-1.47,13.50,.058,2.7,4.35,M.slateBlack)
 B(bm,19.30,-1.60,10.135,7.64,2.64,.045,BM)
 B(bm,2.548,-1.37,18,.061,2.05,2.38,WM)
 B(bm,2.535,-1.51,13.05,.043,2.59,2.65,M.wallDarkAv)
 for(let j=0;j<20;j++)B(bm,2.581,-1.37,16.91+.114*j,.016,2.05,.024,BM)
 for(const x of [6.30,7.40]){
   C(bm,x,-.454,12.3,.005,.61,BM)
   C(bm,x,-.166,12.3,.044,.035,BR)
 }
 for(const z of [14,16])C(bm,12.2,-2.962,z,.239,.083,BM)
 m.reserve('bk_sofa_vip_led',B(bm,9.31,-2.952,18.96,4.57,.063,.87,BM))
 B(bm,14.444,-.85,13.50,.096,.06,.085,BM)
 C(bm,14.47,-.799,13.5,.015,.085,M.chrome)
 for(const z of [11.342,11.958])for(const x of [20.62,22.17])m.reserve('bespoke_gym_treadmill',C(bm,x,-2.984,z,.052,.044,X.rubberTire))
 const bike=m.place(g[bm],21.2,-3,13.75,-pi/2)
 m.reserve('bespoke_gym_bike',bike)
 for(const i of [-1,1]){
   m.box(bike,.55,.045,.112,X.rubberTire,0,.022,i*.494)
   joint(bike,[0,.052,i*.486],[0,.32,.045],.041,BM)
   joint(bike,[0,.31,.045],[0,.57,i*.303],.033,BM)
   joint(bike,[0,.33,.045],[i*.11,.33,.045],.018,M.chrome)
   joint(bike,[i*.115,.33,.045],[i*.115,.33+i*.139,.045+i*.08],.015,M.chrome)
   m.box(bike,.125,.027,.077,BM,.167*i,.33+i*.139,.045+i*.08)
 }
 m.cyl(bike,.105,.105,.076,X.rubberTire,0,.33,.045,0,0,pi/2)
 m.mesh(bike,new T.TorusGeometry(.23,.023,8,42),X.caliperRed,0,.48,-.34,0,pi/2)
 // Planta baja. Zócalos retranqueados, kit de carga y soportes del tendedero.
 m.reserve('bespoke_minotti_sofa_l',B('f0',18.80,.395,16.1,1.05,.056,4.09,BM))
 m.reserve('bk_sofa_cotton',B('ext',20,.36,9.8,3.2,.048,.8,WM),B('ext',21.2,.36,10.86,.8,.048,1.12,WM))
 e.cyl(g.f0,.49,.49,.095,10.146,1.97,24.6,BM,0,pi/2)
 for(const x of [4.5,7.8])B('f0',x,1.57,19.971,.24,.31,.113,BM)
 for(const z of [14.7,16.1]){
   B('f0',1.45,1.2,z,.575,.025,.025,M.chrome)
   B('f0',1.45,.052,z,.6,.078,.115,BM)
 }
 for(const z of [29,32])B('ext',25.2,.018,z,.21,.045,.15,M.porcelainW)
 // Planta primera. Trampas acústicas, cables de suspensión y colgadores de guitarras.
 B('f1',4.164,5.20,11.657,3.02,2.65,.079,M.wallDarkAv)
 B('f1',2.564,5.2,12.715,.061,2.64,2.14,M.wallDarkAv)
 for(const z of [12,13.29])B('f1',7.887,6.52,z,2.51,.049,.054,BM)
 for(const x of [6.83,8.94])for(const z of [12,13.29])C('f1',x,6.633,z,.007,.244,M.chrome)
 for(const z of [14.6,15.5]){
   B('f1',9.878,6.02,z,.078,.122,.16,WM)
   B('f1',9.816,6.02,z,.11,.027,.118,BM)
 }
 B('f1',10.244,5.64,14.385,.12,.454,1.21,M.wallDarkAv)
 for(const z of [12.3,15.39]){
   B('f1',19.185,4.282,z,.172,.12,.19,BM)
   C('f1',19.48,4.4,z,.081,.034,BR)
 }
 B('f2',11.368,7.762,22.10,.134,.184,1.28,WM)
 B('f2',11.511,7.77,22.10,.379,.135,1.266,BM)
 B('f2',11.703,7.77,22.10,.014,.009,1.213,BR)
 for(const [x,z,r] of [[5.55,17.35,1],[6.3,24.825,.8]]){
   const tid=x===5.55?'bk_table_noguchi':'bk_table_flatiron'
   for(const sign of [-1,1]){
     m.reserve(tid,
       B('f1',x+.51*sign,4.042,z,.128,.302,.47*r,WM),
       B('f1',x+.51*sign,3.874,z,.132,.047,.475*r,BR))
   }
   for(let j=0;j<3;j++){
     const book=m.place(g.f1,x-.274,4.267+j*.033,z,.06-.103*j)
     m.box(book,.369,.033,.257,[M.wallDarkAv,X.clothBurgundy,WM][j],0,0,0)
     m.box(book,.364,.023,.255,M.porcelainW,.006,0,-.004)
   }
   const cup=m.place(g.f1,x+.30,4.25,z)
   m.reserve('bk_coffee_set',cup)
   m.cyl(cup,.10,.082,.011,M.porcelainW,0,.006,0)
   m.cyl(cup,.054,.037,.083,M.porcelainW,0,.052,0)
   m.cyl(cup,.048,.048,.002,WM,0,.094,0)
   m.mesh(cup,new T.TorusGeometry(.026,.006,7,24),M.porcelainW,.055,.055,0)
 }
 for(const [x,z,w] of [[5.60,19.05,3.2],[6.30,26,2.6]]){
   for(const d of [-1,1]){
     const p=m.place(g.f1,x+d*(w/2-.39),4.47,z-.111,d*.244)
     m.reserve('bk_sofa_wade',p)
     m.box(p,.50,.44,.177,d===1?M.fabricLight:X.clothBurgundy,0,0,0,-.24)
   }
   for(const s of [-1,0,1]){
     const pad=B('f1',x+s*(w/3),4.284,z-.296,w/3-.01,.109,.62,M.fabricCharc)
     m.reserve('bk_sofa_wade',pad)
   }
 }
 roofAndTerraces(e,B,C)
}

function roofAndTerraces(e,B,C){
 const {models:m,groups:g,M}=e,metal=M.blackMetal
 const line=new T.MeshStandardMaterial({color:0x546476,metalness:.61,roughness:.48})
 line.name='solarJoints'
 // Cada módulo descansa en dos guías, con marco exterior de aluminio.
 for(const z of [14,17.2])for(let x=5.825;x<17.5;x+=1.9){
  for(const s of [-1,1]){
   B('roof',x+s*.563,10.485,z,.069,.083,1.79,metal)
   B('roof',x+s*.824,10.581,z,.028,.137,2.037,metal)
   B('roof',x,10.581,z+s,1.65,.137,.028,metal)
  }
  for(let i=-2;i<=2;i++)B('roof',x+i*.275,10.642,z,.005,.004,1.975,line)
  for(let i=-4;i<=4;i++)B('roof',x,10.642,z+i*.2,1.62,.004,.005,line)
 }
 for(const [x,z,w] of [[19.72,9.62,-.42],[21.98,9.62,.42]]){
   const p=m.place(g.f1,x,3.85,z,w+Math.PI)
   m.reserve('bk_armchair_soave_arms',p)
   for(const i of [-1,1]){
     for(const j of [-1,1])m.box(p,.054,.526,.054,M.woodDark,i*.4,.26,j*.325)
     m.box(p,.066,.047,.82,M.woodDark,i*.4,.54,0)
   }
   m.box(p,.86,.066,.82,M.woodDark,0,.262,0)
   m.box(p,.734,.17,.737,M.fabricLight,0,.36,0)
   m.box(p,.743,.517,.17,M.fabricLight,0,.568,-.312,-.182)
   m.box(p,.415,.232,.145,M.fabricCharc,0,.536,-.161,-.24)
 }
 m.reserve('ph_coffee_table_round',
   C('f1',20.85,4.278,9.73,.37,.036,M.neroMarquina),
   C('f1',20.85,4.06,9.73,.186,.421,metal))
 C('f1',20.85,4.3,9.73,.162,.012,M.brass)
 for(let j=0;j<2;j++)C('f1',20.76+.15*j,4.38,9.73,.043,.15,M.glassClear)
 for(const [f,x,y,z,w,d] of [['f1',16.35,4.90,8.625,19.7,.05],['f1',6.525,4.90,10,.05,2.8],['f1',26.175,4.90,10,.05,2.8],['f2',20.60,8.15,11.825,11.2,.05],['f2',26.175,8.15,15.60,.05,7.6],['f2',22.60,8.15,19.375,7.2,.05]]){
   B(f,x,y,z,w,.017,d,metal)
   B(f,x,y-1.024,z,w,.058,d,metal)
   for(let j=1,n=Math.ceil(Math.max(w,d)/1.53);j<n;j++){
     const a=x+(w>d?w*(j/n-.5):0),b=z+(d>w?d*(j/n-.5):0)
     B(f,a,y-.953,b,.069,.149,.069,metal)
     B(f,a,y-.512,b,w>d?.008:.051,1,d>w?.008:.051,line)
   }
 }
 // Testero exterior de la escalera. Juntas rehundidas y celosía vertical bajo la cornisa.
 for(const y of [6.64,8.28,9.91])B('ext',19.177,y,23.058,.009,.014,6.584,line)
 for(const z of [21.37,23.06,24.75])B('ext',19.177,6.92,z,.009,6.13,.014,line)
 B('ext',19.18,6.92,25.39,.029,6.14,1.144,M.slateBlack)
 for(let i=0;i<10;i++)B('ext',19.236,6.92,24.91+.106*i,.095,6.14,.047,M.woodDark)
 for(const z of [24.818,25.965])B('ext',19.201,6.92,z,.017,6.14,.012,M.ledWarm)
 // Celosía y jardinera de la pérgola.
 B('f2',17.01,8.594,19.386,3.70,2.986,.04,M.slateBlack)
 for(let i=0;i<40;i++)B('f2',15.22+i*.0918,8.597,19.331,.053,2.975,.081,M.woodDark)
 for(const x of [15.49,18.54]){
   B('f2',x,8.795,19.277,.081,1.541,.054,M.brass)
   B('f2',x,8.795,19.244,.031,1.442,.017,M.ledWarm)
 }
 B('f2',17.02,7.28,19.013,3.34,.365,.552,M.slateBlack)
 B('f2',17.02,7.46,19.013,3.257,.015,.485,M.wallDarkAv)
 B('f2',17.02,7.192,18.735,3.322,.008,.01,M.brass)
 for(const [x,scale] of [[15.8,.69],[16.27,.45],[16.78,1],[17.31,.61],[17.87,.74],[18.33,.49]])agave(m,g.f2,x,7.457,19.012,scale)
}

// Rosetas carnosas. Cada hoja se pliega sobre el nervio central.
function agave(m,g,x,y,z,scale){
 const pot=m.place(g,x,y,z),v=[],uv=[],idx=[]
 pot.scale.setScalar(scale)
 for(let n=0;n<27;n++){
   const a=n*2.399+x,c=Math.cos(a),s=Math.sin(a),q=n/27
   const l=(.41-q*.361)*(.90+.14*Math.cos(n*3.41)),h=(.225+q*.478)*(.85+.16*Math.cos(n*4.01))
   for(let i=0;i<=7;i++){
     const t=i/7,r=.02+l*t**1.33,w=.052*(.58+.42*Math.sin(t*3.36))*(1-t**4)
     for(const j of [-1,0,1]){
       v.push(c*r-j*w*s,h*t**.82-.16*t**3*(1-q)+(j?0:w*.41)-.02,s*r+j*w*c)
       uv.push((j+1)/2,t)
       const k=v.length/3-1
       if(i&&j!==-1)idx.push(k-4,k-3,k,k-4,k,k-1)
     }
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 m.agave??=new T.MeshStandardMaterial({color:0x588273,side:T.DoubleSide,roughness:.61})
 m.agave.name='agave'
 m.mesh(pot,geo,m.agave)
}
