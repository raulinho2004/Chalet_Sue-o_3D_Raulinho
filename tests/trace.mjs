import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{watch:null,host:'127.0.0.1',port:5198,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:2560,height:1440}})
p.on('pageerror',console.error);p.on('console',m=>{if(['log','error'].includes(m.type()))console.log(m.text().slice(0,500))})
await p.goto('http://127.0.0.1:5198/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:35000})


await p.evaluate(async()=>{
 const {capture}=await import('/src/photo.js')
 await shoot(1);const t=performance.now()
 let last='';const b=await capture(stage,'trace',2,(k,msg)=>{if(msg!==last)console.log(msg,performance.now()-t);last=msg},()=>false)
 console.log('Traced',b.size)
})
await p.screenshot({path:'tests/trace.jpg'})
}finally{await b.close();await server.close()}
