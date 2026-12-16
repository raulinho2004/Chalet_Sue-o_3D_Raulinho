import * as T from 'three'

export const televisions=[['p0_living','Salón'],['p1_guest','Invitados'],['p2_master','Suite'],['bm_gym','Gimnasio']]
export const motion=[['silk','Seda ámbar'],['tidal','Marea'],['dusk','Horizonte'],['pulse','Pulso']]
export const themes={
 original:['Original','#ffdeba'],honey:['Miel','#ffad60'],copper:['Cobre','#ff754a'],
 marine:['Océano','#43c6ff'],lilac:['Lavanda','#b491ff'],jade:['Jade','#51ebc1'],
 moon:['Luna','#b0d1ff'],linen:['Lino','#fff2dd']
}
export function nuance(key='original',level=100){
 const shade=key==='original'?null:new T.Color(themes[key][1])
 const k=level/100
 return {key,level,k,shade,rgb:shade?shade.toArray().map(c=>k*(.08+1.18*c)):[k,k,k]}
}
export const neutral=nuance()

// Los cuatro programas se dibujan localmente y cada textura se comparte entre televisores.
export function liveArt(key){
 const canvas=document.createElement('canvas'),w=canvas.width=960,h=canvas.height=540
 const c=canvas.getContext('2d',{alpha:false}),tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 const {sin,cos,PI}=Math
 const bg=(...colors)=>{
   const g=c.createLinearGradient(0,0,0,h)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
   c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 function disc(x,y,r,color){
   c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
 }
 function hills(t){
   bg('#1e244f','#a54c64','#ffbf71','#532652')
   const glow=c.createRadialGradient(610,250,27,610,250,243)
   glow.addColorStop(0,'#ffec93ee');glow.addColorStop(1,'#ff945500')
   disc(610,250,243,glow)
   disc(610,250,68,'#fff8c4')
   for(let j=0;j<90;j++)disc((j*91.672+2*t)%w,18+152*(.5+.5*sin(j*77)),.63+.56*sin(t+j),'#fcf9eb')
   for(let i=0;i<8;i++){
     c.fillStyle=['#bd6469','#984967','#743967','#532c5b','#342059','#251a48','#141536','#0a1028'][i]
     c.beginPath();c.moveTo(0,h)
     for(let j=0;j<=241;j++){
       const x=4*j,a=x+5*t*(1+i)
       c.lineTo(x,245+36*i+36*sin(.007*a+i*2.9)+14*cos(.024*a+i)+5*sin(a*.05))
     }
     c.lineTo(w,h);c.fill()
   }
 }
 function ribbons(t,blue){
   bg(...(blue?['#060e22','#062444','#071220']:['#1b0c1a','#331819','#100714']))
   const g=c.createLinearGradient(0,0,w,0)
   ;(blue?['#2643ab','#4fc6ee','#c4fbe0','#278bd4','#615bef']:['#ad3d35','#ff9943','#ffe8a2','#df6230','#fdabab']).forEach((col,j)=>g.addColorStop(j*.25,col))
   c.strokeStyle=g;c.lineWidth=1.5;c.globalCompositeOperation='lighter'
   for(let k=-48;k<49;k++){
     const a=k*.016
     c.beginPath();c.globalAlpha=.12+.48*(.5+.5*sin(k*.19+t))**4
     for(let x=0;x<=w;x+=6){
       const f=x*.007,xx=f+t*.39
       const y=275+91*sin(xx+a)+75*cos(.71*xx-1.6*a)+30*cos(1.82*f+t*.82+3*a)+a*67
       c.lineTo(x,y)
     }
     c.stroke()
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over'
   for(let i=0;i<114;i++)disc((i*97.21+6*t)%w,(i*183.931+6*sin(3*i+t))%h,.92+.42*cos(i),blue?'#c9fffa71':'#ffeebd70')
 }
 function pulse(t){
   bg('#131323','#170c18','#090c1f')
   for(let k=0;k<166;k++){
     const a=k*.038,amp=66+61*(.5+.5*sin(6*a+t*3))*cos(t*3-2*a)
     c.lineWidth=4;c.strokeStyle='hsl('+(172+68*sin(a+1.3*t))+',80%,60%)'
     c.beginPath();c.moveTo(480+119*cos(a),270+119*sin(a));c.lineTo(480+(118+amp)*cos(a),270+(118+amp)*sin(a));c.stroke()
   }
   c.textAlign='center';c.fillStyle='#edfff9';c.font='600 28px sans-serif';c.fillText('P U L S O',480,272)
   c.font='13px sans-serif';c.fillStyle='#91ddd9';c.fillText('S I T G E S    /    0 4',480,303)
 }
 let frame=-1
 tex.userData.update=t=>{
   if(frame===Math.floor(t*15))return
   frame=Math.floor(15*t)
   if(key==='dusk')hills(t)
   else if(key==='pulse')pulse(t)
   else ribbons(t,key==='tidal')
   tex.needsUpdate=true
 }
 tex.userData.update(0)
 return tex
}
