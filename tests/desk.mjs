import {createServer} from 'vite'
import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5198,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:process.argv[2]||'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:1600,height:960}})
 const errors=[]
 p.on('pageerror',m=>{console.error(m);errors.push(String(m))})
 p.on('response',m=>{if(m.status()>=400)errors.push(m.url())})
 p.setDefaultTimeout(150000)
 await p.goto('http://127.0.0.1:5198/?test')
 await p.waitForSelector('#cover img.on')
 await p.evaluate(()=>document.fonts.ready)
 const click=x=>p.locator(x).filter({visible:true}).first().click()
 const snap=async n=>p.screenshot({path:'tests/project-'+n+'.jpg',quality:92})
 await click('nav [data-go=brief]')
 const loaded=()=>p.evaluate(()=>Promise.all([...document.querySelectorAll('#brief img')].map(i=>i.decode())))
 await loaded();await snap('main')
 await click('[data-source=ref]')
 await loaded();await p.locator('#pairSlider').press('ArrowLeft')
 assert.equal(await p.locator('.lightPair').evaluate(e=>e.style.getPropertyValue('--divide')),'49%')
 await click('#axes');await click('#axes')
 const [svg]=await Promise.all([p.waitForEvent('download'),click('#saveFront')])
 assert.match(await readFile(await svg.path(),'utf8'),/12,40 m/)
 await p.locator('#frontPlane').scrollIntoViewIfNeeded();await snap('drawing')
 for(const w of [1366,1212,1024,944,820,390]){
  await p.setViewportSize({width:w,height:w<620?810:920})
  assert(await p.evaluate(()=>{
   const [brand,nav,tools]=['.brand','nav','.tools'].map(s=>document.querySelector(s).getBoundingClientRect())
   return (nav.top>=brand.bottom-4||nav.left>brand.right&&nav.right<tools.left)&&document.documentElement.scrollWidth<=innerWidth+1
  }),String(w))
  if(w===390){await p.evaluate(()=>window.scrollTo(0,0));await snap('phone')}
 }
 await p.setViewportSize({width:1600,height:960})
 for(const k of ['pool','program','palette','rooms']){await click('[data-chapterid='+k+']');await loaded();await snap(k)}
 const ids=await p.locator('#roomChoice option').evaluateAll(o=>o.map(x=>x.value))
 assert.equal(ids.length,34)
 for(const id of ids){
  await p.locator('#roomChoice').selectOption(id)
  await loaded()
  assert.equal(await p.locator('#brief [data-specplan]').getAttribute('data-specplan'),id)
  assert(!/undefined|NaN/.test(await p.locator('#briefContent').innerText()))
 }
 await p.locator('#roomChoice').selectOption('p0_living');await loaded();await snap('living')
 await click('#brief [data-specplan=p0_living]')
 await click('#planInfo [data-spec=p0_living]')
 await click('#brief [data-walk=p0_living]')
 await p.waitForSelector('[data-panel=smart]',{timeout:95000})
 await click('[data-panel=smart]')
 for(const k of [18,19,20,'coast']){
  await click('[data-channel="'+k+'"]');await p.waitForSelector('[data-channel="'+k+'"].selected')
 }
 await click('[data-toggle="tv/p0_living"]')
 assert(await p.evaluate(()=>stage.state.tvs.p0_living===false&&stage.state.power.tv))
 await click('#panel .close');await click('[data-here]')
 assert.equal(await p.locator('#roomChoice').inputValue(),'p0_living')
 await click('nav [data-go=gallery]')
 for(const n of [1,19,2,20]){
  await click('#galleryGrid button:nth-child('+n+')');await click('#modal [data-pair]')
  assert.equal(await p.locator('#projectTabs .selected').getAttribute('data-chapterid'),n===1||n===19?'south':'pool')
  await click('nav [data-go=gallery]')
 }
 console.log('34 fichas, 4 accesos desde galería, TV, planos, alzado SVG y 6 anchos de pantalla.')
 assert.deepEqual(errors,[])
}finally{await b.close();await server.close()}
