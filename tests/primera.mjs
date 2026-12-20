import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const server=await createServer({server:{watch:null,hmr:false,host:'127.0.0.1',port:5243,strictPort:true},
 plugins:process.argv.includes('--aislada')?[{
  name:'solo-planta-primera',
  transform(code,id){
   if(id.endsWith('/src/furniture.js'))return code.replace('const layout=[...retained,...additions(e)]',"const layout=[...retained,...additions(e)].filter(row=>row[1]==='f1')")
  }
 }]:[]})
await server.listen()
console.log('Servidor de prueba de primera planta iniciado')
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:990,height:660}})
 const errors=[]
 p.on('pageerror',err=>{errors.push(err.message);console.error(err)})
 await p.goto('http://127.0.0.1:5243/tests/preview.html?profile=performance')
 await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})
 console.log('Modelo cargado')
 const views=[
 ['guitars',[7.13,5.25,15.46],[9.86,5.3,15.46],78],
 ['musicdesk',[7.9,5.94,13.89],[7.9,4.73,12.41],63],
 ['musicwall',[6,5.42,15.46],[5.3,5,19.7],60],
 ['kit',[5.49,5.48,15.06],[4.02,4.84,12.76],72],
 ['musicseat',[8.99,5.29,14.53],[7.89,4.72,12.79],57],
 ['filmclose',[3.8,5.44,23.1],[5.4,5.33,23.1],41],
 ['filming',[2.93,5.12,23.13],[5.49,5.24,23.10],82],
 ['filming2',[7.83,5.76,23.05],[3.57,5.22,23.2],70],
 ['avdesk',[7.57,5.74,24.26],[9.8,4.84,22.69],60],
 ['gaming',[12.18,5.7,14.4],[10.23,5.26,14.4],72],
 ['mouse',[11.233,5.19,14.166],[10.942,4.67,14.18],56],
 ['kallax',[11.24,5.30,14.35],[15.35,5,14.35],58],
 ['guestbed',[23.64,5.39,14.13],[19.1,4.79,14],56],
 ['guestwardrobe',[21.83,5.48,15.66],[25.5,5.12,17.33],63],
 ['guestopen',[23.29,5.41,18.525],[25.65,5.13,18.525],74],
 ['guestdoors',[21.28,5.44,17.61],[19.13,5.06,17.83],74],
 ['hall',[13.42,5.4,18.55],[8.49,5.26,18.68],70]
 ]
 for(const [name,pos,target,fov] of views){
   const data=await p.evaluate(({name,pos,target,fov})=>{
     if(name==='guestopen'){
       walk.p={x:24.06,y:3.85,z:18.525};walk.eye=5.48
       walk.pitch=Math.atan2(5.14-walk.eye,1.32);walk.yaw=-Math.PI/2;walk.sync()
       const closet=stage.switches.find(o=>o.label==='Armario de invitados')
       if(!walk.aim()?.label().includes(closet.label))throw Error('No se puede apuntar al armario')
       walk.use()
       if(!closet.open)throw Error('El armario no abre')
     }
     stage.cameraTo({id:name,pos,target,fov})
     stage.update(1,1);stage.draw()
     return stage.canvas.toDataURL('image/jpeg',.94).split(',')[1]
   },{name,pos,target,fov})
   await writeFile('tests/primera-'+name+'.jpg',Buffer.from(data,'base64'))
 }
 assert.deepEqual(errors,[])
}finally{await b.close();await server.close()}
