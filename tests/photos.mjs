import {createServer} from 'vite'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5195,strictPort:true}})
await server.listen()
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1600,height:900}})
p.on('pageerror',console.error)
p.on('console',m=>{if(m.type()!=='debug')console.log(m.text().slice(0,600))})
await p.goto('http://127.0.0.1:5195/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:95000})
const args=process.argv.slice(2)
const more=await p.evaluate(()=>rooms.filter(r=>!r.renderId).map(r=>r.id))
for(const i of (args.length?args:[...Array.from({length:24},(_,i)=>i+1),...more])){
 const res=await p.evaluate(i=>window.shoot(+i||i),i)
 await writeFile((['ext_west','ext_east'].includes(i)?'tests/':'public/refs/')+(+i?'r'+String(i).padStart(2,'0'):i)+'.jpg',Buffer.from(res,'base64'))
 console.log(i,res.length,await p.evaluate(()=>stage.renderer.info.render.calls))
}
}finally{await b.close();await server.close()}
