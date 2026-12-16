import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Bañadores de luz sobre el plano de los muros, agrupados en una sola malla.
export function grazers(e){
 const w=96,h=160,pixels=new Uint8Array(w*h*4)
 for(let i=0;i<w;i++)for(let j=0;j<h;j++){
   const k=4*(i+w*j),y=1-j/h,x=Math.abs((i+.5)/w-.5)*2
   const c=Math.exp(-((x/(.12+.68*y))**2)*2.1)*Math.pow(1-y,2.1)
   pixels.set([255,151,69,c*250],k)
 }
 const tex=new T.DataTexture(pixels,w,h)
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 const geos=[]
 const wall=(x,y,z,width,height)=>{
   const p=new T.PlaneGeometry(width,Math.abs(height))
   if(height<0)p.rotateZ(Math.PI)
   p.translate(x-15,y-height/2,z-17);geos.push(p)
 }
 for(const x of [2.4,9.8,11.2,13.6,21.5,29.8]){
  wall(x,1.82,34.125,.48,1.46);wall(x,1.91,34.125,.48,-.62)
 }
 for(const x of [2.889,9.947])wall(x,6.516,27.35,.86,2.25)
 for(const x of [10.96,14.18])wall(x,6.65,26.808,1.24,2.66)
 for(const x of [10.73,14.069])wall(x,3.323,26.829,1.45,2.99)
 for(const x of [19.78,24.78,25.79])wall(x,6.607,20.292,1.13,2.39)
 for(const x of [4.035,9.934])wall(x,9.94,25.754,.86,2.46)
 for(const x of [8.73,10.96,14.18])wall(x,9.946,25.204,1.14,2.79)
 for(const x of [15.36,18.55])wall(x,.4,26.632,.65,-7.95)
 for(const x of [2.81,9.49])wall(x,3.26,26.966,.52,2.83)
 for(const x of [2.75,9.63,11.21,13.57])wall(x,.36,26.773,.81,-2.62)
 const material=new T.MeshBasicMaterial({map:tex,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const mesh=new T.Mesh(mergeGeometries(geos),material)
 mesh.renderOrder=3;e.groups.ext.add(mesh)
 return mesh
}
export function darkSky(){
 const w=512,h=256,a=new Uint8Array(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const p=Math.max(0,(y/h-.5)*Math.PI)
   const f=Math.exp(-p*5.7),g=Math.max(0,Math.sin(x/w*Math.PI*2))**8
   const c=1+.1*Math.sin(x*.082+y*.46)*Math.sin(y*.34+x*.067)
   a.set([5+f*(21+128*g),14+f*72,41+(f*93+13)*c,255],(y*w+x)*4)
 }
 const t=new T.DataTexture(a,w,h)
 t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
