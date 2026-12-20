import {createServer} from 'vite'
import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5218,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:process.argv[2]||'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:1600,height:960}})
 const errors=[]
 p.on('pageerror',m=>{console.error(m);errors.push(String(m))})
 p.on('response',m=>{if(m.status()>=400)errors.push(m.url())})
 p.setDefaultTimeout(150000)
 await p.goto('http://127.0.0.1:5218/?test')
 await p.waitForSelector('#cover img.on')
 await p.evaluate(()=>document.fonts.ready)
 const click=x=>p.locator(x).filter({visible:true}).first().click()
 const snap=async n=>p.screenshot({path:'tests/mood-'+n+'.jpg',quality:92})

 await click('nav [data-go=explore]')
 await p.waitForSelector('[data-panel=smart]',{timeout:95000})
 await p.keyboard.press('t')
 await p.locator('#luzZona').selectOption('p0_living')
 await p.locator('#pantalla').selectOption('p0_living')
 await click('[data-tone=marine]')
 await p.locator('#dimmer').fill('78')
 await click('[data-program=silk]')
 await p.evaluate(async()=>{
   stage.cameraTo({id:'p0_living',pos:[20.44,1.66,15.46],target:[24.23,1.947,16.18],fov:67})
   await stage.sky('night',false)
 })
 await p.waitForFunction(()=>stage.state.tones.p0_living?.level===78&&stage.channels.get('screenCinema/p0_living').mat.map.userData.update!==undefined)
 await p.evaluate(()=>document.querySelector('[data-panel=mood].close').parentElement.scrollTop=0);await snap('panel')
 const screens={p0_living:'silk',bm_gym:'pulse',p1_guest:'tidal',p2_master:'dusk'}
 for(const [key,program] of Object.entries(screens)){
   await p.locator('#pantalla').selectOption(key)
   await p.locator('#luzZona').selectOption(key)
   await click('[data-tone='+({p0_living:'marine',bm_gym:'jade',p1_guest:'copper',p2_master:'lilac'})[key]+']')
   await click('[data-program='+program+']')
   const tv='#panel [data-toggle="tv/'+key+'"]'
   await click(tv)
   await p.waitForFunction(k=>stage.channels.get('screenCinema/'+k).mat.emissiveIntensity===0,key)
   await click(tv)
 }
 await click('#panel .close')
 const state=await p.evaluate(()=>{
   const s=stage.state,names=Object.keys(s.screens)
   const mats=names.map(k=>stage.channels.get('screenCinema/'+k).mat)
   stage.update(.033)
   return [s.screens,new Set(mats.map(m=>m.map.uuid)).size,mats.every(m=>m.emissiveIntensity>0)]
 })
 assert.deepEqual(state,[screens,4,true])
 const snapView=async(key,pos,target,fov)=>{
   const data=await p.evaluate(({key,pos,target,fov})=>{
     stage.cameraTo({id:key,pos,target,fov});stage.update(1,4.27);stage.draw()
     return stage.canvas.toDataURL('image/jpeg',.92).split(',')[1]
   },{key,pos,target,fov})
   await (await import('node:fs/promises')).writeFile('tests/mood-'+key+'.jpg',Buffer.from(data,'base64'))
 }
 await snapView('salon',[19.08,1.45,17.92],[24.23,1.856,15.98],56)
 await snapView('suite',[9.01,8.48,15.86],[11.3,8.712,11.98],63)
 await snapView('gym',[20.32,-1.46,13.71],[18.88,-1.66,16.75],74)
 await snapView('terraza',[15.82,8.59,13.25],[17.67,8.02,18.05],69)
 await click('[data-panel=smart]');await click('[data-panel=mood]')
 await p.locator('#pantalla').selectOption('p1_guest')
 await p.locator('#fotoTv').selectOption('0')
 await p.waitForFunction(()=>stage.channels.get('screenCinema/p1_guest').mat.map.image.src?.includes('01_exterior'))
 await click('[data-panel=smart]')
 await click('[data-scene="6"]')
 await p.waitForFunction(()=>[...stage.channels].filter(([k])=>k.startsWith('screenCinema/')).every(([,a])=>!a.mat.emissiveIntensity))
 assert(await p.evaluate(()=>Object.keys(stage.state.tones).length===0))
 assert.deepEqual(errors,[])
 console.log('Cuatro OLED independientes, arte en movimiento, fotografía, paleta, intensidad y apagado verificados.')
}finally{await b.close();await server.close()}
