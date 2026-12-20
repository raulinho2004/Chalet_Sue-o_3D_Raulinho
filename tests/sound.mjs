import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5208,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--autoplay-policy=no-user-gesture-required']})
try{
const p=await b.newPage({viewport:{width:960,height:600}})
const errors=[];p.on('pageerror',err=>errors.push(err.message))
await p.goto('http://127.0.0.1:5208/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})



await p.waitForFunction(()=>walk.audio.ready,null,{timeout:150000})
const data=await p.evaluate(async()=>{
 const A=walk.audio
 await A.toggle()
 const out={buffers:A.buffers.size,sources:A.loops.length,samples:{},scenes:{},differences:[]}
 const point=(x,y,z)=>({x,y,z})
 let pos=point(5,-3,13)
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 const c=A.ctx,an=c.createAnalyser()
 an.fftSize=8192;A.master.connect(an)
 let mx=0,all=[]
 const arr=new Float32Array(an.fftSize)
 function measure(){
   an.getFloatTimeDomainData(arr)
   let sum=0
   for(const a of arr){mx=Math.max(mx,Math.abs(a));sum+=a*a}
   return Math.sqrt(sum/arr.length)
 }
 for(const [name,b] of A.buffers){
   const arr=b.getChannelData(0)
   let v=0
   for(const a of arr)v+=a*a
   out.samples[name]=Math.sqrt(v/arr.length)
 }
 let timer=setInterval(()=>A.tick(stage,pos,.4),34)
 async function check(k,x,y,z,fn){
   pos=point(x,y,z);stage.update(1)
   await wait(550)
   let rms=0
   for(let j=0;j<10;j++){fn?.(j);await wait(96);rms+=measure()}
   out.scenes[k]=rms/10
 }
 await check('club',5,-3,13)
 await check('pasillo',14.3,-3,18)
 await check('spa',22,.04,5)
 stage.state.power.music=true
 await check('musica',21,.35,16)
 await check('pasos',12.46,.35,23,i=>{if(i%4===0)A.stride(.96,pos,'p0_foyer',false)})
 await check('puerta',12.4,.35,25.8,i=>{if(i===0||i===6)doors.find(d=>d.p===26.6&&d.floor==='f0').open=i===0})
 await check('persiana',22.4,3.85,18.3,i=>{if(i===0)stage.setShade(8,true)})
 await check('teclado',13.5,3.85,16.9,i=>{if(i%3===0)stage.state.lamps.p1_gaming=!stage.roomLight('p1_gaming')})
 clearInterval(timer)
 A.show(false);await wait(450)
 out.mute=measure();out.peak=mx
 await A.toggle();await wait(200);out.suspended=c.state
 return out
})
console.log(JSON.stringify({...data,samples:undefined,errors}))
await writeFile('tests/sound.json',JSON.stringify({...data,errors},null,2))
assert.deepEqual(errors,[])
assert.equal(data.suspended,'suspended')
assert(data.mute<.0005&&data.peak<.97&&data.peak>.025)
assert(data.buffers>50&&Object.values(data.samples).every(n=>Number.isFinite(n)&&n>.002))
assert(data.scenes.club>data.scenes.pasillo*2)
assert(Object.values(data.scenes).every(n=>n>.00001))
}finally{await b.close();await server.close()}
