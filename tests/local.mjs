import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const proc=spawn('python',['-B','villa.py'],{env:{...process.env,VILLA_TEST:'1'},windowsHide:true})
const url=(await once(proc.stdout,'data'))[0].toString().trim().split('\n').at(-1)
try{
for(const channel of ['chrome','msedge']){
 const b=await chromium.launch({channel,headless:true,args:['--enable-gpu']})
 try{
  const p=await b.newPage({viewport:{width:1600,height:960}}),errors=[]
  p.setDefaultTimeout(120000)
  p.on('pageerror',m=>errors.push(String(m)))
  p.on('response',m=>{if(m.status()>=400)errors.push(m.url())})
  await p.goto(url+'?test')
  const click=x=>p.locator(x).filter({visible:true}).first().click()
  await click('nav [data-go=explore]')
  await p.waitForFunction(()=>window.stage?.catalog?.placed?.length>=600)
  await p.keyboard.press('b')
  await p.waitForSelector('#panel .look-grid')
  assert.equal(await p.locator('#panel .look-grid button').count(),18)
  await p.evaluate(()=>Promise.all([...document.querySelectorAll('.look-grid img')].map(i=>{i.loading='eager';return i.decode()})))
  await p.screenshot({path:'tests/'+channel+'-newpanel.jpg',quality:90})
  await click('#panel [data-look]')
  await p.waitForSelector('dialog.furnishing[open]')
  await p.evaluate(()=>Promise.all([...document.querySelectorAll('dialog img')].map(i=>i.decode())))
  await p.locator('#reveal').fill('37')
  assert.equal(await p.locator('.comparison').evaluate(e=>e.style.getPropertyValue('--reveal')),'37%')
  await p.screenshot({path:'tests/'+channel+'-newpair.jpg',quality:92})
  await click('dialog [data-look="1"]')
  await click('dialog [data-cam="piece-read"]')
  await p.waitForFunction(()=>stage.view==='piece-read')
  assert.deepEqual(await p.evaluate(()=>[stage.catalog.assets.length>=206,stage.catalog.placed.length>=600,stage.swatches.length,stage.catalog.failures.length]),[true,true,13,0])
  await click('[data-panel=places]')
  await click('[data-cam=ovens]')
  await p.keyboard.press('t')
  await p.locator('#luzZona').selectOption('p0_living')
  await click('[data-tone=honey]')
  await click('[data-program=silk]')
  await click('#panel .close')
  await p.waitForFunction(()=>stage.state.tones.p0_living?.key==='honey'&&stage.softLights.length&&stage.switches.filter(o=>o.label.startsWith('Horno')).length===2)
  await p.screenshot({path:'tests/'+channel+'-final.jpg',quality:92})
  await click('nav [data-go=walk]')
  await p.waitForFunction(()=>walk?.p)
  assert.deepEqual(errors,[])
  console.log(channel,'portada, visita, iluminación y mandos OK')
 }finally{await b.close()}
}
}finally{proc.kill()}
