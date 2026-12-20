import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const server=await createServer({server:{watch:null,hmr:false,host:'127.0.0.1',port:5236,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:950,height:590}})
 p.on('pageerror',err=>console.error(err))
 await p.goto('http://127.0.0.1:5236/tests/preview.html')
 await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})
 for(const [name,pos,target] of [
   ['panel',[12.38,5.48,14.4],[10.23,5.54,14.4]],
   ['side',[6.21,1.56,23.36],[5.3,1.3,23.36]],
   ['side2',[2.97,1.56,23.36],[3.72,1.3,23.36]],
   ['closet',[8.38,8.5,22.69],[7.60,8.3,19.65]],
   ['WC',[13.46,5.21,24.92],[13.70,4.53,26.14]],
   ['WC-club',[21.39,-1.7,21.38],[21.04,-2.36,22.62]],
   ['WC-baja',[20.58,1.67,22.49],[19.42,.97,22.8]],
   ['WC-invitados',[17.11,5.13,15.71],[17.4,4.5,16.86]],
   ['WC-spa',[6.26,8.48,13.21],[7.38,7.73,12.9]]
 ]){
   const data=await p.evaluate(async ({name,pos,target})=>{
     const {Raycaster,Vector2}=await import('/node_modules/three/build/three.module.js')
     stage.cameraTo({id:name,pos,target,fov:57})
     stage.update(1,1);stage.draw()
     const ray=new Raycaster(),hits=[]
     for(const u of [-.3,0,.3])for(const v of [0,.16,.34]){
       ray.setFromCamera(new Vector2(u,v),stage.camera)
       const h=ray.intersectObjects(Object.values(stage.groups).filter(g=>g.visible),true).find(h=>{
         for(let o=h.object;o;o=o.parent)if(!o.visible)return false
         return h.object.isMesh
       })
       if(h)hits.push(h.object.material.name+' '+h.distance.toFixed(2))
     }
     return {hits,img:stage.canvas.toDataURL('image/jpeg',.94).split(',')[1]}
   },{name,pos,target})
   console.log(name,data.hits.join(','))
   await writeFile('tests/check-'+name+'.jpg',Buffer.from(data.img,'base64'))
 }
}finally{await b.close();await server.close()}
