import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5202,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1260,height:800}})
const errors=[];p.on('pageerror',err=>errors.push(err.message))
await p.goto('http://127.0.0.1:5202/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})



const prefix=process.argv[2]||'actual'
const capture=async (name,...args)=>{
 const data=await p.evaluate(({name,args})=>window.checkPhoto(name,...args),{name,args})
 await writeFile('tests/'+prefix+'-'+name+'.jpg',Buffer.from(data,'base64'))
}
const result=await p.evaluate(async()=>{
 const T=await import('/node_modules/three/build/three.module.js')
 const e=stage
 const frames=e.models.mounts.map(({g,...a})=>({...a,f:g.parent.name,kind:a.kind||'art'}))
 const excluded=new Set()
 for(const {g} of e.models.mounts)g.traverse(o=>excluded.add(o))
 const supports=frames.map((o,i)=>{
   const {x,y,z,rotY:r,w,h}=o
   const dir=new T.Vector3(-Math.sin(r),0,-Math.cos(r))
   const hits=[]
   for(const u of [-.39,0,.39])for(const v of [-.33,.33]){
     const pos=new T.Vector3(x-15+Math.cos(r)*w*u,y+v*h,z-17-Math.sin(r)*w*u)
     const ray=new T.Raycaster(pos.addScaledVector(dir,-.012),dir,.0001,2.1)
     const target=ray.intersectObjects(Object.values(e.groups),true).find(row=>!excluded.has(row.object)&&['wallWhite','wallGym','wallGaming','slateBlack','woodDark','stuccoWhite','wallDarkAv','calacatta'].includes(row.object.material?.name))
     hits.push(target?Math.round(target.distance*1000)-12:9999)
   }
   return {i,...o,hits}
 })
 window.checkPhoto=(name,pos,target,fov=64,floor='all',mode='day',clip=[100,100])=>{
   e.cameraTo({id:name,pos,target,fov});e.floor(floor);e.section(...clip)
   e.update(1,1.52);e.draw()
   return e.canvas.toDataURL('image/jpeg',.92).split(',')[1]
 }
 return supports
})
console.log(result.map(({f,i,x,y,z,hits})=>[f,i,x,z,...hits].join(' ')).join('\n'))
await writeFile('tests/'+prefix+'-supports.json',JSON.stringify(result,null,2))
for(const [name,...args] of [
 ['east',[41,6.42,19.1],[19,5.3,18.4],50],
 ['west',[-4,6.6,17],[8,5.13,18.4],86],
 ['north',[15,6.61,-8],[14,5,14],48],
 ['sw',[1.03,8.5,34.8],[13,5.8,24.3],64],
 ['se',[31.1,10.48,33],[16,5.72,22.09],56],
 ['tower',[23.45,8.58,19.01],[18.88,7.68,22.85],82],
 ['spa-west',[2.7,8.75,26.24],[3.5,8.42,14],70],
 ['porch',[17.67,8.64,17.26],[19.9,8.33,19.4],86],
 ['dressing',[3.97,8.62,20.9],[8.65,8.36,23.2],88],
 ['landing',[12.38,8.75,22.76],[15.48,8.5,21.04],86],
 ['hall1',[14.57,5.55,20.6],[14.5,5.52,17.3],84],
 ['foyer',[12.34,2,20.6],[16.4,1.88,23.8],78],
 ['f-1',[14,26,22],[14,-3,15],47,'f-1'],
 ['f0',[13,26,26],[14,0,17],52,'f0'],
 ['f1',[16,27,30],[14,4,19],53,'f1'],
 ['f2',[20,29,30],[15,7,19],52,'f2'],
 ['pergola',[15.67,8.47,16.32],[17.31,8.26,19.37],77],
 ['roof',[13.4,15.54,8.75],[12,10.36,15.8],77],
 ['music',[6.46,5.25,15.66],[5.53,5.02,19.18],68],
 ['balcony',[23.29,5.17,10.74],[20,4.52,9.52],68],
 ['club',[10.88,-1.47,16.455],[8.95,-1.94,19.34],83],
 ['shower',[20.59,2.02,21.5],[22.33,1.97,24.3],74],
 ['cut',[26.8,10.3,28.7],[13,5,18],67,'f1','day',[62,73]]
])await capture(name,...args)
for(const {x,y,z,w,f,rotY:r,i} of result){
 let dist=f==='core'?1.77:Math.min(w+1,2.45),offset=f==='core'?.08:1.05
 await capture('art'+i,[x+Math.sin(r)*dist+Math.cos(r)*offset,y+.13,z+Math.cos(r)*dist-Math.sin(r)*offset],[x,y,z],74)
}
console.log(errors)
assert.deepEqual(errors,[])
assert.equal(result.length,21)
assert.ok(result.every(o=>o.hits.every(v=>Math.abs(v-o.depth*1000)<=6)),JSON.stringify(result.filter(o=>o.hits.some(v=>Math.abs(v-o.depth*1000)>6))))
}finally{await b.close();await server.close()}
