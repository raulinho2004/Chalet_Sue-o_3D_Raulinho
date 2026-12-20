import {doors,planeAt,walls} from './site.js'
const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(v,hi))
const room=(x,y,z)=>planeAt(x,z,y<0?'f-1':y<3.85?'f0':y<7.1?'f1':'f2')
const zones=[
 ['dj','dj',[3.98,-1.45,13.2],.96,6],
 ['music','music',[23.77,1.64,16],.57,5],
 ['music','music',[16.46,8.48,15.56],.55,4],
 ['fire','fire',[23.77,.82,16],.39,2.1],
 ['fire','fire',[16.55,7.77,15.72],.41,2.5],
 ['spa','spa',[22.27,.39,5.25],.54,2.8],
 ['water',null,[14,.06,3.8],.21,4.2],
 ['surf',null,[15,2,-5],.115,18],
 ['leaves','day',[25,2,28],.11,14],
 ['leaves','day',[27,-1,13],.09,3.4],
 ['room',null,[14,2,18],.044,36],
 ['room','studio',[6,5,13],.059,2.1],
 ['room','studio',[10.7,5,14.4],.069,2.1],
 ['room','studio',[5.3,5,23],.047,2.1],
 ['room','games',[10,-1.65,15],.046,3.6]
]
function material(p,id){
 if(p.y<0&&p.y>-1.31&&p.z<8)return 'agua'
 if(p.x>14.7&&p.x<19.1&&p.z>21&&p.z<26.49)return 'cuarzo'
 if(id==='bm_gym')return 'goma'
 if(id==='ext_front'&&p.x>15||p.x>26.7&&p.y>=0&&p.z<33)return 'cesped'
 if(id==='bm_games'&&p.z>16&&p.x>6.8||id==='p0_living'&&p.x>18.6&&p.z>13.6||id==='p2_master'&&p.x<12.5&&p.z>13)return 'lana'
 if(!id||id.startsWith('ext_')||/bath|_wc|garage|patio|tech|balcony|terrace|corr/.test(id))return 'piedra'
 return 'roble'
}
function partition(e,p,r,[X,Y,Z]){
 const src=room(X,Y,Z)
 if(src?.id===r?.id||!r&&!src)return 0
 if(src&&r&&src.floor!==r.floor)return 2.8
 let n=0
 for(const wall of walls){
   if(wall.floor!==(r?.floor||src?.floor))continue
   const x=wall.axis==='x',start=x?p.z:p.x
   const t=(wall.p-start)/((x?Z:X)-start)
   if(!(t>.002&&t<.997))continue
   const u=x?p.x+(X-p.x)*t:p.z+(Z-p.z)*t
   if(u<wall.a||u>wall.b)continue
   const o=wall.ops.find(a=>a.a<u&&u<a.b)
   if(!o){n+=1;continue}
   const d=[...doors,...e.windows].find(d=>d.ops===wall.ops&&d.a===o.a)
   n+=d?.open ? .08 : o.glass ? .63 : .9
 }
 return Math.min(3,n)
}
export class Ambience{
 enabled=false
 distance=0
 foot=0
 gain={volume:76,steps:79,effects:82,music:74,ambient:72}
 buffers=new Map()
 loops=[]
 memory=new Map()
 visible=true
 constructor(){
   this.worker=new Worker(new URL('./foley.worker.js',import.meta.url),{type:'module'})
   this.worker.onmessage=({data})=>{
     if(data.done){this.ready=true;this.worker.terminate();return}
     const b=new AudioBuffer({numberOfChannels:data.tracks.length,length:data.tracks[0].length,sampleRate:data.rate})
     data.tracks.forEach((v,i)=>b.copyToChannel(v,i))
     this.buffers.set(data.name,b)
     if(this.ctx)this.addLoops(data.name)
   }
 }
 init(){
   const c=this.ctx=new AudioContext({latencyHint:'interactive'})
   this.master=c.createGain();this.master.gain.value=0
   const limiter=c.createDynamicsCompressor()
   limiter.threshold.value=-12;limiter.knee.value=10;limiter.ratio.value=5
   limiter.attack.value=.004;limiter.release.value=.19
   limiter.connect(this.master);this.master.connect(c.destination)
   this.buses={}
   for(const name of ['steps','effects','music','ambient']){
     const bus=this.buses[name]=c.createGain()
     bus.connect(limiter);bus.gain.value=this.gain[name]/100
   }
   const ir=c.createBuffer(2,Math.floor(c.sampleRate*.86),c.sampleRate)
   for(let j=0;j<2;j++){
     const a=ir.getChannelData(j)
     for(let i=0;i<a.length;i++){
       const t=i/c.sampleRate
       if(t>.016)a[i]=(Math.random()*2-1)*Math.exp(-8.2*t)
     }
     for(const t of [.014,.026,.037,.059,.074])a[Math.floor((t+.001*j)*c.sampleRate)]=3
   }
   const reverb=c.createConvolver();reverb.buffer=ir
   this.wet=c.createGain();this.wet.gain.value=.18
   reverb.connect(this.wet);this.wet.connect(limiter)
   for(const bus of ['steps','effects','music'])this.buses[bus].connect(reverb)
   for(const k of this.buffers.keys())this.addLoops(k)
 }
 setVolume(key,v){
   this.gain[key]=clamp(v,0,100)
   if(!this.ctx)return
   if(key==='volume')this.show(this.visible)
   else this.buses[key].gain.setTargetAtTime(v/100,this.ctx.currentTime,.034)
 }
 show(v){
   this.visible=v
   if(this.ctx)this.master.gain.setTargetAtTime(this.enabled&&v?this.gain.volume/100:0,this.ctx.currentTime,.027)
 }
 async toggle(){
   if(!this.ctx)this.init()
   this.enabled=!this.enabled
   clearTimeout(this.timer)
   this.memory.clear()
   if(this.enabled)await this.ctx.resume()
   else this.timer=setTimeout(()=>{if(!this.enabled)this.ctx.suspend()},135)
   this.show(this.visible)
 }
 addLoops(name){
   const c=this.ctx
   for(const [sample,key,pos,level,radius] of zones){
     if(sample!==name)continue
     const src=c.createBufferSource(),gain=c.createGain(),pan=c.createStereoPanner(),eq=c.createBiquadFilter()
     src.buffer=this.buffers.get(name);src.loop=true
     const music=key==='dj'||key==='music'
     eq.type='lowpass';eq.Q.value=-.8;gain.gain.value=0
     src.connect(eq).connect(gain).connect(pan).connect(this.buses[music?'music':'ambient'])
     src.start(0,music?0:Math.random()*src.buffer.duration)
     this.loops.push({src,name,key,pos,level,radius,eq,gain,pan,music})
   }
 }
 play(name,vol,at=null,delay=0,pitch=1,side=0){
   if(!this.enabled||!this.visible||!this.buffers.has(name))return
   const c=this.ctx,o=c.createBufferSource(),gain=c.createGain()
   o.buffer=this.buffers.get(name);o.playbackRate.value=pitch*(.968+.064*Math.random())
   const spatial=Array.isArray(at),pan=spatial?c.createPanner():c.createStereoPanner()
   if(spatial){
     pan.panningModel='HRTF';pan.refDistance=1.6;pan.rolloffFactor=1.36
     pan.positionX.value=at[0];pan.positionY.value=at[1];pan.positionZ.value=at[2]
   }else pan.pan.value=side
   gain.gain.value=vol
   o.connect(gain).connect(pan).connect(this.buses[name.match(/\d$/)?'steps':'effects'])
   o.onended=()=>{o.disconnect();gain.disconnect();pan.disconnect()}
   o.start(c.currentTime+delay)
 }
 stride(d,p,id,fast){
   if(!this.enabled)return
   this.distance+=d
   const surface=material(p,id)
   if(this.surface!=='agua'&&surface==='agua')this.play('agua2',.52)
   this.surface=surface
   const stride=surface==='cuarzo'?.446:fast?.98:.757
   if(this.distance<stride)return
   this.distance%=stride;this.foot++
   const side=this.foot%2===0?1:-1
   const i=(1+(this.variant||0)+Math.floor(Math.random()*4))%5
   this.variant=i
   const v=({agua:.47,lana:.43,goma:.49,cesped:.57})[surface]||.61
   this.play(surface+i,v*(fast?1:.86),null,0,(fast?1.06:1)+.029*side,.125*side)
 }
 changes(e,p){
   const s=e.state,events=[]
   const observe=(id,value,at,name,level=.36,tail)=>{
     if(this.memory.has(id)&&this.memory.get(id)!==value){
       const d=Math.hypot(p.x-at[0],p.z-at[2],p.y+1.6-at[1])
       if(d<14&&Math.abs(p.y+1.6-at[1])<3)events.push({d,name,level,at,tail})
     }
     this.memory.set(id,value)
   }
   for(const d of [...doors,...e.windows])observe(d,d.open,d.center,d.sliding||d.kind?'rail':'latch',.42,d.open?null:d.sliding||d.kind?'glass':'door')
   e.models.animatedShades.forEach((o,i)=>observe(o,s.shades[i]??s.shade,[o.x,o.y0+o.height/2,o.z],o.kind==='blind'?'slat':'fabric',.49))
   for(const o of e.switches)observe(o,o.open,o.at,'drawer',.38,o.open?null:'cabinet')
   for(const o of e.keys)observe(o,e.roomLight(o.id),o.at,'switch',.48)
   observe('gate',s.gate,[6.1,1.3,33.8],'motor',.76,'door')
   observe('garage',s.garage,[6.1,2.2,26.6],'motor',.74,'latch')
   for(const [k,x,y,z] of [['games',10.4,-1.65,15],['studio',10.7,5,14.4],['studio',5.38,5,23.1],['studio',7.9,5,12.4],['spa',22.4,.54,5.2],['fire',24,1,16],['fire',16.5,8,15.8],['pool',19,.74,4.1],['dj',3.98,-1.68,13.2],['music',23.8,1.65,16],['music',16.4,8.52,15.3]]){
     observe(k+x,s.power[k],[x,y,z],k==='games'&&s.power[k]?'arcade':k==='studio'?(s.power[k]?'wake':'sleep'):'switch',.27)
   }
   for(const [id,x,y,z] of [['p0_living',24,2,16],['p2_master',11.25,8.7,12.25],['p1_guest',25.7,5.5,14]]){
     const on=s.tvs[id]??s.power.tv
     observe(id,on,[x,y,z],on?'wake':'sleep',.27)
   }
   for(const [i,o] of events.sort((a,b)=>a.d-b.d).slice(0,4).entries()){
     const level=o.level/(1+i*.7)
     this.play(o.name,level,o.at)
     if(o.tail)this.play(o.tail,level,o.at,o.name==='motor'?1.04:o.name==='rail'?.74:o.name==='drawer'?.44:.42)
   }
 }
 tick(e,p,yaw){
   if(!this.enabled||!this.visible)return
   const c=this.ctx,l=c.listener,t=c.currentTime
   l.positionX.value=p.x;l.positionY.value=p.y+1.6;l.positionZ.value=p.z
   l.forwardX.value=-Math.sin(yaw);l.forwardZ.value=-Math.cos(yaw)
   if(t-(this.last??-1)<.032)return
   this.last=t
   const r=room(p.x,p.y+.54,p.z),indoor=r&&!r.isExt
   const mix=(param,v)=>{param.setTargetAtTime(v,t,.074)}
   mix(this.wet.gain,indoor?(/bath|_wc|stairs|garage/.test(r.id)?.44:.24):.035)
   for(const a of this.loops){
     const [x,y,z]=a.pos,dx=x-p.x,dz=z-p.z
     const dist=Math.hypot(dx,y-p.y-1.6,dz)
     const on=a.key==='day'?['day','sunset'].includes(e.time):!a.key||e.state.power[a.key]
     const loss=a.key===null&&a.name==='room'?0:partition(e,p,r,a.pos)
     const dir=clamp((dx*Math.cos(yaw)-dz*Math.sin(yaw))/Math.max(dist,.8),-1,1)
     const level=on?a.level/(1+(dist/a.radius)**2)*.34**loss:0
     mix(a.gain.gain,level);mix(a.pan.pan,dir*(a.music?.57:.77))
     mix(a.eq.frequency,clamp(15100/(1+loss*7+dist*.037),460,15000))
   }
   this.changes(e,p)
 }
}
