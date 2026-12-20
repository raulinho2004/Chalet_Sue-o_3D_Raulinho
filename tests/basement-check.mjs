import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const server=await createServer({server:{watch:null,hmr:false,host:'127.0.0.1',port:5241,strictPort:true}})
let browser
try {
 await server.listen()
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
 const p=await browser.newPage({viewport:{width:960,height:600}})
 p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:5241/tests/preview.html')
 await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})
 const report=await p.evaluate(()=>{
   const gate=doors.find(d=>d.floor==='f-1'&&d.axis==='x'&&d.p===10&&d.a===14)
   const closed=walk.hit(14.6,-3,10)===gate.id
   gate.open=true
   gate.apply(1)
   const blocked=[]
   let steps=0
   function run(y,...pts){
     for(let i=1;i<pts.length;i++){
       const [x0,z0]=pts[i-1],[x1,z1]=pts[i],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.04)
       for(let j=0;j<=n;j++){
         const x=x0+(x1-x0)*j/n,z=z0+(z1-z0)*j/n,prev=y
         y=walk.height(x,z,y)
         const obstacle=walk.hit(x,y,z)
         if(!Number.isFinite(y)||Math.abs(y-prev)>.39||obstacle){blocked.push({x,y,z,obstacle});break}
         steps++
       }
     }
   }
   run(-3,[4.84,13.2],[4.84,15.04],[3.07,15.04],[3.07,11.26],[4.84,11.26],[4.84,13.2])
   run(-3,[4.84,13.2],[4.84,15.04],[6.02,15.04],[6.02,15.95],[6.86,15.95],[6.86,18.42],[6.5,18.42])
   run(-3,[14.6,11.75],[14.6,6.1],[14.6,11.75])
   walk.p={x:3.07,y:-3,z:13.2}
   walk.eye=-1.37
   walk.yaw=-Math.PI/2
   walk.pitch=-.43
   walk.sync()
   const before=stage.state.power.dj
   walk.use()
   const activated=stage.state.power.dj!==before
   walk.use()
   return {blocked,steps,closed,activated,extra:doors.some(d=>d.floor==='f-1'&&d.axis==='x'&&d.p===7.2),keys:stage.keys.filter(k=>k.id==='bm_tech').length}
 })
 console.log(JSON.stringify(report))
 if(process.argv.includes('--photos'))for(const [id,pos,target] of [
   ['mix',[2.91,-1.37,13.2],[3.98,-1.96,13.2]],
   ['bar',[4.50,-1.37,14.9],[4.33,-1.36,19.4]],
   ['desk',[5,-1.35,14.84],[3.4,-1.94,13.2]],
   ['stairs',[14.6,-1.45,11.23],[14.6,-3.48,6.11]],
   ['return',[14.6,-2.74,6.18],[14.6,-1.61,10.4]],
   ['gym',[18,-1.37,15],[19,-1.45,10]],
   ['club',[11.6,-1.37,16.3],[6.5,-1.7,14]],
   ['arcade',[7.28,-1.37,16.22],[6.5,-1.75,19.1]],
   ['patio',[24.2,-1.37,11.77],[26.5,-1.65,14.9]],
   ['hall',[16.2,-1.37,19.2],[13.84,-1.65,18.51]],
   ['tech',[14.6,-2.73,6.83],[14,-3.3,4.35]]
 ]){
   const data=await p.evaluate(({id,pos,target})=>{
     stage.cameraTo({id,pos,target,fov:72})
     stage.update(1,1.5)
     stage.draw()
     return stage.canvas.toDataURL('image/jpeg',.92).split(',')[1]
   },{id,pos,target})
   await writeFile('tests/basement-'+id+'.jpg',Buffer.from(data,'base64'))
 }
 assert.deepEqual(report.blocked,[])
 assert(report.closed&&!report.extra&&report.keys===1&&report.activated)
} finally {
 await browser?.close()
 await server.close()
}
