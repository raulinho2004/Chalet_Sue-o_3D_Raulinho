import * as T from 'three'

// Láminas originales de la casa. Cada imagen ocupa el formato real del marco.
const inks=[
 ['#17232d','#d5aa64','#de7956','#425962','#dadbd1'],
 ['#102f33','#4da59a','#c39350','#d37943','#e4decb'],
 ['#e7ddd0','#20383e','#798980','#ab734b','#d0b59b'],
 ['#ede7d8','#1f2c2d','#967143','#515755','#bd7054'],
 ['#dcdacb','#375265','#638388','#a37452','#fff6df'],
 ['#e8e5de','#21343c','#7c848a','#72583d','#c5b7a3']
]
export function lithograph(n,w,h){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 const W=canvas.width=960,H=canvas.height=Math.round(W*h/w)
 const [paper,a,b,d,e]=inks[n%inks.length]
 let seed=(n+1)*18761
 const rnd=()=>(seed=seed*16807%2147483647)/2147483647
 function block(x,y,l,q,col){c.fillStyle=col;c.fillRect(W*x,H*y,l*W,q*H)}
 function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x*W,y*H,r*H,0,Math.PI*2);c.fill()}
 function stroke(x1,y1,x2,y2,t,col){c.beginPath();c.moveTo(x1*W,y1*H);c.lineTo(x2*W,y2*H);c.lineWidth=t*H;c.strokeStyle=col;c.stroke()}
 block(0,0,1,1,paper)
 if([0,5,11].includes(n)){
   const shift=n===0?.37:n===5?.49:.68
   disc(shift,.39,.255,a);disc(shift,.39,.149,paper)
   for(let j=0;j<46;j++){
     c.beginPath()
     for(let i=0;i<241;i++){
       let u=i/240,y=.505+j*.008+.081*Math.sin(u*6+n*.51+j*.049)+.02*Math.sin(u*13-j*.09)
       if(!i)c.moveTo(u*W,y*H)
       else c.lineTo(u*W,y*H)
     }
     c.strokeStyle=j%11===0?b:j<5?d:a;c.lineWidth=j%11===0?3.5:1.55;c.stroke()
   }
 }else if([2,4,8,9,10,12].includes(n)){
   const sky=c.createLinearGradient(0,0,0,H)
   sky.addColorStop(0,paper);sky.addColorStop(1,e);block(0,0,1,1,sky)
   disc(.24+.5*rnd(),.324,.16,b)
   for(let j=0;j<3;j++){
     c.beginPath();c.moveTo(0,H)
     for(let i=0;i<251;i++){
       let u=i/250
       c.lineTo(u*W,H*(.404+j*.113+.082*Math.cos(4*u+j+n)+.063*Math.sin(10*u+n+j)+.024*Math.sin(17*u+6*j+n)+rnd()*.009))
     }
     c.lineTo(W,H);c.fillStyle=[e,d,a][j];c.fill()
   }
   for(let j=0;j<235;j++){
     const x=rnd(),y=.732+rnd()*.27
     c.globalAlpha=.17+.49*rnd();stroke(x,y,x+.044*rnd(),y,.0018,j%4?paper:b)
   }
   c.globalAlpha=1
   for(let i=0;i<3;i++){
     let x=.23+i*.226+.03*rnd(),h=.774+.047*rnd(),v=.14-.027*i
     c.fillStyle=paper;c.beginPath();c.moveTo(x*W,h*H);c.lineTo(x*W,(h-v)*H);c.lineTo((x+v*.296)*W,h*H);c.fill()
     stroke(x-.01,h+.01,x+v*.34,h+.01,.007,b)
   }
 }else{
   const offset=.22+.12*rnd()
   block(offset,.105,.23,.801,a);disc(offset,.33,.23,a)
   block(.526,.236,.319,.564,d)
   disc(.575,.41,.275,b);disc(.575,.41,.142,paper)
   for(let i=0;i<24;i++)stroke(.148,.641+.009*i,.542,.632+.009*i,.003,e)
   stroke(.088,.917,.824,.074,.006,e)
   for(let i=0;i<100;i++){const x=.67+rnd()*.202,y=.082+rnd()*.75;disc(x,y,.002+rnd()*.005,a)}
 }
 const data=c.getImageData(0,0,W,H)
 for(let i=0;i<data.data.length;i+=4){
   const grain=(rnd()+rnd()-1)*21
   for(let j=0;j<3;j++)data.data[i+j]+=grain
 }
 c.putImageData(data,0,0)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const mat=new T.MeshStandardMaterial({map,roughness:.79})
 mat.name='print-'+n
 return mat
}
export function displayArt(m,parent,x,y,z,w,h,rotY=0){
 const g=m.place(parent,x,y,z,rotY),M=m.M
 const frames=m.frames??=[],n=frames.length
 const item={x,y,z,w:w+.08,h:h+.08,rotY,f:parent.name}
 frames.push(item)
 ;(m.mounts??=[]).push({g,...item,depth:.023})
 g.userData.mounted=true
 // Trasera maciza y perfil perimetral. El punto de anclaje es el centro del soporte.
 m.box(g,w+.068,h+.068,.032,M.blackMetal,0,0,-.006)
 m.box(g,w+.031,h+.031,.009,M.porcelainW,0,0,.014)
 const colour=n%3===0?M.brass:M.blackMetal
 for(const s of [-1,1]){
   m.box(g,w+.08,.016,.046,colour,0,s*(h/2+.032),.002)
   m.box(g,.016,h+.048,.046,colour,s*(w/2+.032),0,.002)
 }
 const wh=w-.056,ht=h-.056
 m.mesh(g,new T.PlaneGeometry(wh,ht),lithograph(n,wh,ht),0,0,.02,0,0,0,false)
 const led=Math.min(.76,w*.56)
 m.box(g,.123,.062,.025,M.blackMetal,0,h/2+.148,-.01)
 m.box(g,.023,.021,.131,M.brass,0,h/2+.145,.064)
 m.cyl(g,.019,.019,led,M.blackMetal,0,h/2+.14,.129,0,0,Math.PI/2,20)
 m.box(g,led-.042,.01,.021,M.ledWarm,0,h/2+.121,.129,-.42)
 return g
}
