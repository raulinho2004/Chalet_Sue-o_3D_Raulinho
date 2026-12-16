import {createServer} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const server=await createServer({server:{watch:null,host:'127.0.0.1',port:5196,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1123,height:794}})
 p.on('pageerror',console.error)
 p.on('response',m=>{if(m.status()>=400)console.error(m.url())})
 await p.emulateMedia({media:'print'})
 await p.goto('http://127.0.0.1:5196/tests/press.html')
 await p.waitForSelector('#book')
 const issues=await p.evaluate(async()=>{
  await document.fonts.ready
  await Promise.all([...document.images].map(i=>i.decode()))
  const bb=e=>e.getBoundingClientRect()
  return [...document.querySelectorAll('.sheet')].flatMap((page,i)=>{
   const foot=page.querySelector('footer')
   if(!foot)return []
   return [...page.children].filter(c=>c!==foot&&bb(c).bottom>bb(foot).top-5).map(c=>[i+1,c.className,bb(c).bottom-bb(foot).top])
  })
 })
 assert.deepEqual(issues,[])
 console.log(await p.locator('.sheet').count(),'láminas')
 await p.pdf({path:'public/Dosier-Villa-Sitges.pdf',printBackground:true,preferCSSPageSize:true,tagged:true,outline:true})
}finally{await b.close();await server.close()}
