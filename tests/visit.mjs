import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {readFile,writeFile} from 'node:fs/promises'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const browser=process.argv[2]||'chrome',full=process.argv.includes('full'),errors=[]
const proc=spawn('python',['-B','villa.py'],{env:{...process.env,VILLA_TEST:'1'},windowsHide:true})
const url=(await once(proc.stdout,'data'))[0].toString().trim().split('\n').at(-1)
console.log(url)
const profile=process.argv.includes('performance')?'performance':'ultra', prefix=profile==='ultra'?browser:browser+'-'+profile
const b=await chromium.launch({channel:browser,headless:true,args:['--enable-gpu','--disable-background-timer-throttling']})
try{
const p=await b.newPage({viewport:{width:1600,height:960},acceptDownloads:true})
p.setDefaultTimeout(120000)
p.on('pageerror',err=>{errors.push(err.message);console.log(String(err),err.stack?.slice(0,240))})
p.on('console',m=>{if(m.type()==='error'||/GL_INVALID|WebGL: INVALID|glTexImage3DRobustANGLE|context lost/i.test(m.text())){errors.push(m.text().slice(0,400));console.log(errors.at(-1))}})
p.on('response',m=>{if(m.status()>=400)errors.push(m.url())})
const click=s=>p.locator(s).filter({visible:true}).first().click(),nav=m=>click('nav [data-go="'+m+'"]')
const shot=async n=>p.screenshot({path:'tests/'+prefix+'-'+n+'.jpg',quality:92})
await p.goto(url+'?test&profile='+profile)
await p.waitForSelector('#cover img.on')
await p.evaluate(()=>document.fonts.ready)
if(!process.argv.includes('benchmark')){
await shot('home')
await nav('gallery');await p.waitForSelector('#galleryGrid img')
assert.equal(await p.locator('#galleryGrid img').count(),24)
await p.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('#galleryGrid img'),i=>{i.loading='eager';return i.decode()})))
await click('#galleryGrid button');await click('#compare');await shot('compare');await p.keyboard.press('Escape')
console.log('gallery ok')
await nav('plans')
await p.waitForSelector('#board svg');await shot('plans')
await click('[data-style=technical]')
for(const k of ['plot','f-1','f0','f1','f2','roof','grid'])await click('[data-floor="'+k+'"]')
for(const ext of ['svg','pdf']){
 const [d]=await Promise.all([p.waitForEvent('download'),click('[data-export='+ext+']')])
 const bytes=await readFile(await d.path())
 console.log(ext,bytes.length);assert(bytes.length>8000)
 await d.saveAs('tests/'+d.suggestedFilename())
 if(ext==='pdf')await d.saveAs('Planos técnicos Villa Sitges.pdf')
}
await click('[data-style=home]')
const [planPdf]=await Promise.all([p.waitForEvent('download'),click('[data-export=pdf]')])
await planPdf.saveAs('Planos Villa Sitges.pdf')
await nav('explore');await p.waitForSelector('#vui .float',{timeout:160000})
assert.equal(await p.evaluate(async()=>{
  for(const s of shots){
    const ref=new Image();ref.src=s.ref;await ref.decode()
    if(ref.naturalWidth!==1600||ref.naturalHeight!==900||!rooms.some(r=>r.id===s.roomId))throw Error(s.id)
  }
  return shots.length
}),24)
await click('[data-time=blue]');await click('[data-panel=smart]')
for(let j=0;j<7;j++)await click('[data-scene="'+j+'"]')
await click('[data-scene="0"]')
await click('#panel .close');await shot('3d')
console.log('scene ok')
await nav('tour');await click('[data-chapter="1"]');await click('#pause');await shot('tour')
}else{
 await nav('explore');await p.waitForSelector('#vui .float',{timeout:160000})
 await click('[data-panel=smart]');await click('[data-scene="0"]');await click('#panel .close')
}
await nav('walk');await p.keyboard.press('KeyM');await shot('walk')
await p.keyboard.down('w');await p.waitForFunction(()=>walk.p.z<34.6&&walk.aim()?.label().includes('peatonal'),null,{timeout:8500});await p.keyboard.up('w')
console.log('gate stop',await p.evaluate(()=>[walk.p,walk.aim()?.label()]))
await p.keyboard.press('e');await p.waitForTimeout(1450)
await p.keyboard.down('w');await p.waitForFunction(()=>walk.p.z<31.4,null,{timeout:8500});await p.keyboard.up('w')
assert(await p.evaluate(()=>walk.p.z<33.7))
console.log('gate walk',await p.evaluate(()=>[walk.p,walk.aim()?.label()]))
await p.keyboard.down('w');await p.waitForFunction(()=>walk.p.z<27.7&&walk.aim()?.label().includes('principal'),null,{timeout:8500});await p.keyboard.up('w')
console.log('main door',await p.evaluate(()=>[walk.p,walk.aim()?.label()]))
assert(await p.evaluate(()=>walk.aim()?.label().includes('principal')))
await p.keyboard.press('KeyE');await p.waitForTimeout(890)
await p.keyboard.down('w');await p.waitForFunction(()=>walk.p.z<25.5,null,{timeout:8500});await p.keyboard.up('w')
console.log('entered',await p.evaluate(()=>[walk.p,walk.room?.id]))
assert(await p.evaluate(()=>walk.p.z<26.58))
await p.keyboard.press("KeyM");await p.setViewportSize({width:2560,height:1440});await p.waitForTimeout(750)
const measure=async id=>p.evaluate(async id=>{
  walk.go(id)
  const g=stage.renderer.getContext(),stats=stage.renderer.info
  const gpu=g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
  const frame=()=>new Promise(requestAnimationFrame)
  for(let i=0;i<22;i++)await frame()
  const flush=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4))
  flush();const wall=performance.now(),first=stats.render.frame
  const t=await frame();let i=0,now=t
  while(now-t<2100){walk.yaw+=.009;now=await frame();i++}
  flush()
  const elapsed=performance.now()-wall
  return {id,gpu,actual:Math.round(i*10000/elapsed)/10,draws:stats.render.frame-first,width:g.drawingBufferWidth,height:g.drawingBufferHeight,fps:Math.round(i*10000/(now-t))/10}
},id)
assert.equal(await p.evaluate(()=>stage.profile),profile)
const perf=[]
if(!process.argv.includes('quick'))for(const id of ['entry','ext_front','p0_living','p1_gaming','p2_master','bm_games','ext_pool','bm_gym']){const a=await measure(id);console.log(JSON.stringify(a));perf.push(a)}
if(perf.length)await writeFile('tests/'+prefix+'-metrics.json',JSON.stringify(perf,null,2))
if(process.argv.includes('moving')){
 const route=await p.evaluate(async()=>{
  const frame=()=>new Promise(requestAnimationFrame)
  walk.go('entry')
  for(let i=0;i<30;i++)await frame()
  const gl=stage.renderer.getContext(),flush=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
  flush();const wall=performance.now()
  const t=await frame();let i=0,now=t
  const p={...walk.p}
  walk.keys.add('KeyW')
  while(walk.p.z>19.65&&now-t<11800){now=await frame();i++}
  walk.keys.clear()
  flush()
  return {actual:Math.round(i*10000/(performance.now()-wall))/10,start:p,end:{...walk.p},duration:now-t,frames:i,fps:Math.round(i*10000/(now-t))/10}
 })
 console.log('Movimiento real',route)
 assert(route.end.z<19.8 && route.start.z>34)
 await writeFile('tests/'+prefix+'-moving.json',JSON.stringify(route,null,2))
}
if(process.argv.includes('patio')){
 const patio=await p.evaluate(async()=>{
  const next=()=>new Promise(requestAnimationFrame)
  walk.go('ext_pool')
  walk.p={x:7.15,y:walk.height(7.15,7.94,.35),z:7.94}
  walk.eye=walk.p.y+1.63;walk.pitch=-.31;walk.yaw=0;walk.sync()
  for(let i=0;i<32;i++)await next()
  const gl=stage.renderer.getContext(),pixel=new Uint8Array(4)
  const flush=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
  flush()
  const start=performance.now(),frames=[]
  let t=await next()
  walk.keys.add('KeyD')
  while(walk.p.x<20.5&&performance.now()-start<11000){
    const now=await next();frames.push(now-t);t=now
  }
  walk.keys.clear();flush()
  const actual=frames.length*1000/(performance.now()-start)
  frames.sort((a,b)=>a-b)
  return {x:walk.p.x,z:walk.p.z,actual:+actual.toFixed(1),p95ms:+frames[Math.floor(frames.length*.95)].toFixed(2),frames:frames.length}
 })
 console.log('Paseo junto a la piscina',patio)
 await writeFile('tests/'+prefix+'-patio.json',JSON.stringify(patio,null,2))
 assert(patio.x>=20.5)
}
if(!process.argv.includes('benchmark')){
await p.setViewportSize({width:1440,height:900});await nav('explore')
await click('[data-panel=levels]')
for(const level of ['f-1','f0','f1','f2','roof','all'])await click('[data-level="'+level+'"]')
for (const id of ['#clipX','#clipZ'])await p.locator(id).press('ArrowLeft')
assert.equal(await p.evaluate(()=>stage.renderer.clippingPlanes.length),2)
await click('[data-level=all]')
await click('#panel .close')
await click('[data-panel=camera]')
const download=async(selector,n)=>{
 const [d]=await Promise.all([p.waitForEvent('download',{timeout:320000}),click(selector)])
 const bytes=await readFile(await d.path())
 assert(bytes.byteLength>150000)
 console.log('PNG',n,bytes.readUInt32BE(16),bytes.readUInt32BE(20),bytes.length)
 assert.equal(bytes.readUInt32BE(16),3840);assert.equal(bytes.readUInt32BE(20),2160)
 await d.saveAs('tests/'+prefix+'-'+n+'.png')
}
await download('[data-snap="4k"]','4k')
await click('#trace');await p.waitForFunction(()=>document.querySelector('#trace').textContent==='Cancelar')
await click('#trace');await p.waitForFunction(()=>document.querySelector('#stat').textContent.includes('cancelada'))
console.log('Cancel ok')
if(full)await download('#trace','traced')
await click('#panel .close')
await nav('walk')
await p.keyboard.press('v')
await p.waitForSelector('#estancia')
await p.locator('#estancia').selectOption('p1_guest')
await click('[data-toggle^="window/"]')
await p.waitForFunction(()=>stage.windows.some(w=>w.room==='p1_guest'&&w.amount>.93))
await click('[data-toggle="zone/p1_guest"]')
await p.waitForFunction(()=>stage.windows.every(w=>!w.open)&&stage.models.animatedShades.filter(s=>s.room==='p1_guest').every(s=>s.cur>.92))
await shot('windows')
await click('[data-toggle="zone/p1_guest"]')
await click('#panel .close')
await click('#sound');await p.waitForFunction(()=>walk.audio.enabled&&walk.audio.ready)
await click('[data-panel=smart]')
await p.locator('#mix-music').press('ArrowLeft')
assert.equal(await p.evaluate(()=>walk.audio.gain.music),73)
await click('[data-audio]');await p.waitForFunction(()=>!walk.audio.enabled)
await click('#panel .close')
await click('[data-panel=smart]')
await click('[data-toggle="zone/p0_living"]')
await click('[data-toggle=garage]');await click('[data-toggle=gate]')
await click('#panel .close')
await nav('gallery')
await click('#galleryGrid button:nth-child(5)')
await click('[data-walk=p0_kitchen]')
await p.waitForFunction(()=>walk.room?.id==='p0_living'&&walk.p.x<10)
await shot('kitchen')
}
console.log('errors',errors);assert.deepEqual(errors,[])
}finally{await b.close();proc.kill()}
