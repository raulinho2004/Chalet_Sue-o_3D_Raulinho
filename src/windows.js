import * as T from 'three'
import {doors,rooms} from './site.js'

// El marco, el hueco de paso, los textiles y el mando se derivan de la misma abertura.
export function buildOpenings(e){
 const {models:m,groups,M}=e
 const fabrics=m.animatedShades
 const materials={clear:M.glassClear,frosted:M.glassFrosted,opaque:M.glassDarkOpaque,smoke:M.glassSmoke}
 for(const w of e.windows){
   const X=w.axis==='x',span=w.b-w.a,h=w.y1-w.y0
   const frame=w.root=m.place(groups[w.floor],X?w.a:w.p,w.y0,X?w.p:w.a,X?0:-Math.PI/2)
   frame.userData.moving=true
   w.open=false;w.amount=0;w.nodes=[]
   const n=span>3.9?3:2,leaf=(span-.036)/n
   for(const y of [.015,h-.015])m.box(frame,span,.03,.146,M.blackMetal,span/2,y,0)
   for(const x of [.012,span-.012])m.box(frame,.024,h,.146,M.blackMetal,x,h/2,0)
   for(let j=0;j<n;j++){
     const g=new T.Group();frame.add(g);w.nodes.push(g)
     g.position.z=(j-(n-1)/2)*.049
     m.box(g,leaf-.036,h-.093,.012,materials[w.glass],0,h/2,0,0,0,0,false)
     for(const x of [-1,1])m.box(g,.032,h-.051,.044,M.blackMetal,x*(leaf-.018)/2,h/2,0)
     for(const y of [.042,h-.042])m.box(g,leaf,.032,.044,M.blackMetal,0,y,0)
     if(j===n-1)for(const dir of [-1,1]){
       const cx=leaf/2-.045,cy=Math.min(h/2,.56)
       for(const y of [-.069,.069])m.box(g,.014,.017,.032,M.chrome,cx,cy+y,dir*.031)
       m.box(g,.016,.155,.014,M.chrome,cx,cy,dir*.047)
     }
   }
   w.apply=v=>{
     w.amount=v
     w.nodes.forEach((g,j)=>g.position.x=.018+leaf/2+j*(leaf*(1-v)+.032*v))
   }
   w.apply(0)
 }
 e.apertures=[...e.windows,...doors.filter(d=>d.sliding)]
 for(const w of e.apertures){
   const [x,,z]=w.center,X=w.axis==='x'
   const dist=r=>Math.hypot(Math.max(0,Math.abs(x-r.x-r.w/2)-r.w/2),Math.max(0,Math.abs(z-r.z-r.d/2)-r.d/2))
   const room=rooms.filter(r=>r.floor===w.floor&&!r.isExt).sort((a,b)=>dist(a)-dist(b))[0]
   w.room=room.id
   const side=X?(z>room.z+room.d/2?1:-1):(x>room.x+room.w/2?1:-1)
   const booth=w.t<.15
   w.face=booth?'Cabina':X?(side>0?'Sur':'Norte'):(side>0?'Este':'Oeste')
   const belongs=s=>s.g.parent===groups[w.floor]&&Math.hypot(s.x-x,s.z-z)<.48&&s.axis===w.axis.toUpperCase()
   if(!booth&&!fabrics.some(s=>s.kind==='blind'&&belongs(s))){
     m.addMotorizedBlinds(groups[w.floor],x+(X?0:side*.25),w.y0,z+(X?side*.25:0),w.b-w.a,w.y1-w.y0,w.axis.toUpperCase())
   }
   w.shades=[]
   fabrics.forEach((s,i)=>{
     if(!belongs(s))return
     s.g.userData.moving=true;s.room=w.room;s.owner=w.id
     if(s.kind==='blind'){
       const dz=(X?s.z-z:s.x-x),reach=Math.abs(dz)-w.t/2+.028
       if(reach>0)for(const edge of [-1,1])for(const offset of [.095,w.y1-w.y0-.062]){
         m.box(s.g,.048,.045,reach,e.M.blackMetal,edge*(w.b-w.a)/2,offset,-Math.sign(dz)*reach/2)
       }
     }
     w.shades.push(i)
   })
 }
}
