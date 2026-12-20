// Coordenadas métricas, vistas desde la calle. Ancho de hueco de obra.
export const axes=[6.15,12.40]
const hole=(floor,column,w,y0,h,name,glass)=>{
 const center=axes[column]
 return {floor,column,center,w,h,name,a:+(center-w/2).toFixed(3),b:+(center+w/2).toFixed(3),y0,y1:+(y0+h).toFixed(3),glass}
}
export const front=[
 hole('f0',0,6.1,.35,3.02,'Garaje'),
 hole('f0',1,1.7,.35,2.68,'Entrada'),
 hole('f1',0,3,5.2,1.15,'Audiovisual','opaque'),
 hole('f1',1,2.5,5.2,1.15,'Baño de estudios','frosted'),
 hole('f2',0,3,8.90,.85,'Vestidor','frosted'),
 hole('f2',1,2.5,8,1.75,'Vestíbulo','clear')
]
export const streetPane={a:15.7,b:18.2,y0:.35,y1:10.1}
export function southFloor(e,id){
 const {M,models:m}=e,g=e.groups[id],one=id==='f1'
 const y=one?3.85:7.1,top=one?6.75:10.1,z=one?26.6:25,left=one?2.4:3.6
 const openings=front.filter(o=>o.floor===id)
 e.wallX(g,left,14.8,y,top,z,.28,M.stuccoWhite,openings)
 // Aplacado exterior independiente de la cara interior enlucida.
 const face=z+.19
 const tile=(a,b,lo,hi)=>e.box(g,a,lo,z+.14,b,hi,face,M.slateBlack)
 let cur=left
 for(const o of openings){
  tile(cur,o.a,y,top);tile(o.a,o.b,y,o.y0);tile(o.a,o.b,o.y1,top)
  cur=o.b
  e.addWindowFrameX(g,o.a,o.b,o.y0,o.y1,z+.13,.103,M.blackMetal)
  e.box(g,o.a-.05,o.y0-.025,z+.21,o.b+.05,o.y0,z+.31,M.chrome)
  m.addMotorizedBlinds(g,o.center,o.y0,z+.221,o.w,o.h,'X')
 }
 tile(cur,14.8,y,top)
 const end=one?27.69:25.85
 e.box(g,9.82,y,z+.168,10.33,top,z+.395,M.slateBlack)
 e.box(g,left-.58,top-.08,z-.22,one?10.32:14.81,top+.35,end,M.stuccoWhite)
 e.box(g,left-.55,top-.097,end-.14,one?10.29:14.77,top-.072,end-.086,M.ledWarm)
 if(!one)m.addPleatedCurtains(g,12.77,y,24.75,2.04,2.88,'X')
}
export const n2=x=>Number(x).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})
export function elevation(guides=true){
 const X=x=>36+34*x,Y=y=>467-34*y
 let html='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1010 550" role="img" aria-label="Alzado sur sin valla, cotas en metros"><rect width="1010" height="550" fill="#faf8f3"/>'
 const rect=(a,y,b,h,c,stroke='#424640')=>html+='<rect x="'+X(a)+'" y="'+Y(y+h)+'" width="'+(b-a)*34+'" height="'+34*h+'" fill="'+c+'" stroke="'+stroke+'" stroke-width=".95"/>'
 const line=(a,y,b,h,c='#424640',dash='')=>html+='<line x1="'+X(a)+'" y1="'+Y(y)+'" x2="'+X(b)+'" y2="'+Y(h)+'" stroke="'+c+'" stroke-width="1.25" stroke-dasharray="'+dash+'"/>'
 const txt=(a,y,t,color='#333937',size=13)=>html+='<text x="'+X(a)+'" y="'+Y(y)+'" text-anchor="middle" fill="'+color+'" font-family="Helvetica, sans-serif" font-size="'+size+'">'+t+'</text>'
 const white='#fffefa',slate='#3c4143',tint='#acbfca',black='#202527'
 rect(2.4,.35,10,3.2,slate);rect(10,.35,14.8,3.2,'#9b795a')
 for(let x=10.14;x<14.8;x+=.12)line(x,.35,x,3.55,'#735541')
 rect(2.4,3.85,14.8,2.9,slate);rect(3.6,7.1,14.8,3,slate)
 rect(19,.35,23.2,3.2,slate);rect(20.1,2.2,22.5,.8,'#e1e6e5')
 rect(19,3.85,26.2,2.9,slate);rect(20.4,4.9,24.2,1.45,tint)
 rect(19.36,7.3,26.25,.99,'#c7d4da')
 line(22.3,4.9,22.3,6.35);line(21.3,2.2,21.3,3)
 for(const [a,y,b,h] of [[1.63,3.4,10.43,.96],[10.43,3.34,14.95,.4],[2.04,6.53,10.45,.96],[10.45,6.75,14.8,.35],[3.12,9.97,14.82,.67],[19.15,3.45,26.7,.77],[19.17,6.62,26.7,.474],[19,10.1,22.6,.38],[22.35,7.1,22.6,3]])rect(a,y,b,h,white)
 rect(14.58,.22,19.33,10.76,white);rect(15.13,.35,18.78,9.75,slate)
 const p=streetPane
 rect(p.a,p.y0,p.b,p.y1-p.y0,'#1c2a35')
 for(let y of [2.05,3.65,5.3,6.95,8.51])line(p.a,y,p.b,y,'#10151a')
 for(const [i,o] of front.entries()){
  rect(o.a,o.y0,o.b,o.h,['#333839',black,black,'#dcdedc','#8fa1af',tint][i],black)
  if(i>=2)line(o.center,o.y0,o.center,o.y1,'#34393b')
  if(i===0)for(let j=1;j<5;j++)line(o.a,.35+.49*j,o.b,.35+.49*j,'#858d90')
  if(i===1)line(o.b-.2,.88,o.b-.2,2.56,'#b4aba2')
 }
 line(.5,0,26.9,0);line(2,.35,26.2,.35)
 if(guides){
  for(const [j,x] of axes.entries()){
   line(x,-.48,x,11.38,'#c78c42','8 4')
   txt(x,11.72,(j?'B':'A')+'   /   '+n2(x)+' m','#85572e',16)
  }
  for(const y of [.35,3.85,7.1,10.45]){
    line(.9,y,2.12,y,'#9b795a');txt(.69,y+.19,'+'+n2(y),'#885a31')
  }
  for(const o of front)txt(o.center,o.y0+(o.floor==='f0'?1.26:-.43),n2(o.w)+' × '+n2(o.h),'#fff7dd',12)
  txt(16.95,11.72,'Vidrio opaco   /   2,50 m','#85572e',15)
 }
 txt(13.45,-1.47,'FACHADA SUR   /   VISTA SIN CERRAMIENTO DE PARCELA    ·    METROS    ·    ESQUEMA DE INTENCIÓN','#645c51',13)
 return html+'</svg>'
}
