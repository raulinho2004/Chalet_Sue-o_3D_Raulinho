import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome',headless:true})
try {
 const p=await b.newPage({viewport:{width:1366,height:930}})
 const errors=[]
 p.on('pageerror',m=>errors.push(String(m)))
 await p.goto(pathToFileURL('Revisión del modelo 3D.html').href)
 await p.evaluate(()=>Promise.all(Array.from(document.images,m=>m.decode())))
 assert.equal(await p.locator('img').count(),64)
 assert.equal(await p.locator('.view').count(),12)
 await p.screenshot({path:'tests/revision-desk.jpg'})
 for(const view of await p.locator('.view').all()){
   for(const btn of await view.locator('button').all()){
     await btn.click()
     assert((await view.locator('img:visible').getAttribute('alt')).endsWith(await btn.textContent()))
   }
 }
 await p.setViewportSize({width:390,height:830})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log('64 capturas, 12 comparadores y móvil verificados')
}finally{await b.close()}
