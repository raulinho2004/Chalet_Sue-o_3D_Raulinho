import {createServer} from 'vite'
import {chromium} from 'playwright'
import {readdir,writeFile} from 'node:fs/promises'
const server=await createServer({server:{watch:null,host:'127.0.0.1',port:5267,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1140,height:950}})
p.on('pageerror',console.error)
p.on('console',m=>{if(m.type()!=='debug')console.log(m.text().slice(0,200))})
await p.goto('http://127.0.0.1:5267/censo.html')
const src=(await readdir('public/collection')).filter(x=>x.endsWith('.glb'))
const out=await p.evaluate(async src=>{
 const T=await import('/node_modules/three/build/three.module.js')
 const {GLTFLoader}=await import('/node_modules/three/examples/jsm/loaders/GLTFLoader.js')
 const scene=new T.Scene(),loader=new GLTFLoader(),cam=new T.PerspectiveCamera(39,1,.005,12)
 const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(190,190)
 const sun=new T.DirectionalLight(0xffeddb,2.4);sun.position.set(1,3,2)
 scene.add(sun,new T.HemisphereLight(0xffffff,0xddddef,2.1));scene.background=new T.Color(0xdcdad4)
 const c=document.createElement('canvas');c.width=1140;c.height=760;const ctx=c.getContext('2d')
 for(const [i,name] of src.entries()){
   const g=(await loader.loadAsync('/collection/'+name)).scene
   scene.add(g);const box=new T.Box3().setFromObject(g,true),mid=box.getCenter(new T.Vector3()),d=box.getSize(new T.Vector3())
   const pos=[.56,.53,1.51]
   cam.position.copy(mid).addScaledVector(new T.Vector3(...pos),Math.max(...d.toArray()))
   cam.lookAt(mid);r.render(scene,cam)
   const x=(i%6)*190,y=Math.floor(i/6)*190
   ctx.drawImage(r.domElement,x,y);ctx.fillStyle='#101010';ctx.font='13px sans-serif';ctx.fillText(name.split('.')[0],x+4,y+183)
   scene.remove(g)
   console.log(name,d.toArray().map(a=>a.toFixed(3)).join(' '),g.children.map(o=>o.name).join(' ').slice(0,70))
 }
 return c.toDataURL('image/jpeg',.92).split(',')[1]
},src)
await writeFile('tests/catalog.jpg',Buffer.from(out,'base64'))
}finally{await b.close();await server.close()}
