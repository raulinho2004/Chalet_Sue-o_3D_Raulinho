import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const server=await createServer({server:{watch:null,host:'127.0.0.1',port:5203,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage()
await p.route('**/censo.html',route=>route.fulfill({contentType:'text/html',body:'<meta charset="utf-8">'}))
await p.goto('http://127.0.0.1:5203/censo.html')
const list=await p.evaluate(async()=>{
 const {Architecture}=await import('/src/villa-3d.js')
 const e=new Architecture()
 e.channels=new Map();e.solids=[]
 const {collect}=await import('/src/furniture.js')
 const place=await collect(e)
 place()
 if(e.catalog.failures.length)throw Error(e.catalog.failures.join(','))
 const seen=[],nodes=[],bins=new Map()
 const names=new Map(Object.entries({...e.M,...e.models.X}).map(([name,value])=>[value,name]))
 e.scene.updateMatrixWorld(true)
 const root=i=>{while(nodes[i]!==i)i=nodes[i];return i}
 const join=(i,j)=>{i=root(i);j=root(j);nodes[Math.max(i,j)]=Math.min(i,j)}
 for(const [floor,g] of Object.entries(e.groups)){
   if(floor==='coast')continue
   g.traverse(o=>{
     if(!o.isMesh||!o.visible||o.userData.leaves)return
     if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
     const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
     b.min.x+=15;b.max.x+=15;b.min.z+=17;b.max.z+=17
     const {min:a,max:c}=b
     const i=seen.length
     seen.push({b,floor,name:names.get(o.material)||o.material.name||o.material.type})
     nodes.push(i)
     const grown=b.clone().expandByScalar(.012)
     for(let x=Math.floor(a.x-.012);x<=Math.floor(c.x+.012);x++){
       for(let z=Math.floor(a.z-.012);z<=Math.floor(c.z+.012);z++){
         if(x<0||x>30||z<0||z>34)continue
         const key=100*x+z
         if(!bins.has(key))bins.set(key,[])
         for(const j of bins.get(key))if(grown.intersectsBox(seen[j].b))join(i,j)
         bins.get(key).push(i)
       }
     }
   })
 }
 const sets=new Map()
 for(const [i,v] of seen.entries()){
   const j=root(i)
   if(!sets.has(j))sets.set(j,{b:v.b.clone(),mats:new Set(),floor:v.floor,n:0})
   const s=sets.get(j);s.b.union(v.b);s.mats.add(v.name);s.n++
 }
 const round=n=>+n.toFixed(3)
 return Array.from(sets.entries()).map(([group,{b,n,mats,floor}])=>{
   const {min:a,max:c}=b
   const size=[c.x-a.x,c.y-a.y,c.z-a.z].map(round)
   return {group,floor,n,mats:[...mats].slice(0,7).join(','),center:[(a.x+c.x)/2,(a.y+c.y)/2,(a.z+c.z)/2].map(round),size}
 }).filter(q=>q.center[0]>0&&q.center[0]<30&&q.center[2]>0&&q.center[2]<34&&q.center[1]>-4.4&&q.n<3500).sort((a,b)=>Math.max(...b.size)-Math.max(...a.size)).map(({group,...v})=>{
 const box=sets.get(group).b
 const near={}
 for(let i=0;i<seen.length;i++){
  if(root(i)===group)continue
  const p=seen[i],b=p.b
  for(const a of ['x','y','z']){
   let d=Math.max(b.min[a]-box.max[a],box.min[a]-b.max[a])
   if(d<.01||d>1.3||'xyz'.split('').some(k=>k!==a&&(b.min[k]>box.max[k]||b.max[k]<box.min[k])))continue
   const dir=a+(b.min[a]>box.max[a]?'+':'-')
   if(!near[dir]||near[dir][0]>d)near[dir]=[round(d),p.name]
  }
 }
 return {...v,near}
})
})
await writeFile('tests/'+(process.argv[2]||'actual')+'-sueltos.json',JSON.stringify(list))
console.log('Piezas sin apoyo aparente',list.length)
}finally{await b.close();await server.close()}
