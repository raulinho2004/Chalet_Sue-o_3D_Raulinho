// Banco de sonidos original. Todo se sintetiza localmente una vez, fuera del hilo gráfico.
const rate=32000,tau=2*Math.PI,sin=Math.sin,exp=Math.exp
let seed=77841
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const clamp=x=>Math.min(1,Math.max(0,x))
const hz=n=>440*2**((n-69)/12)
function clip(name,duration,build,stereo=false,loop=false){
 const n=Math.round(duration*rate),l=new Float32Array(n),r=stereo?new Float32Array(n):l
 function event(time,len,gain,fn,pan=0){
   const start=Math.round(time*rate),N=Math.ceil(len*rate),a=gain*Math.sqrt(1-pan),b=gain*Math.sqrt(1+pan)
   for(let i=0;i<N;i++){
     let k=i+start
     if(k>=n&&!loop)break
     k%=n
     const v=fn(i/rate,i/N)*Math.min(1,(N-i)/Math.min(420,N*.18))
     l[k]+=a*v
     if(stereo)r[k]+=b*v
   }
 }
 // Fricción con dos cortes independientes, ruido de cuerpo y roce de alta frecuencia.
 const noise=(time,len,gain,lo,hi,attack=.02,decay=5,pan=0,mod=()=>1)=>{
   let lp=0,sub=0
   const a=1-exp(-tau*lo/rate),b=1-exp(-tau*hi/rate)
   event(time,len,gain,(t,p)=>{
     lp+=b*(rnd()*2-1-lp);sub+=a*(lp-sub)
     return (lp-sub)*clamp(p/attack)*exp(-decay*p)*mod(t)
   },pan)
 }
 const ring=(time,len,gain,f,dec=7,pan=0,bend=0)=>event(time,len,gain,(t,u)=>sin(tau*f*(t+bend*(1-exp(-45*t))/45))*Math.min(1,t*1200)*exp(-u*dec),pan)
 const impact=(at,f,g=.6)=>{
    ring(at,.11,g*.45,f,7,0,.24)
    ring(at,.061,g*.33,f*2.39,7)
    noise(at,.077,g,490,5400)
    noise(at,.152,g*.8,67,1030)
 }
 build({event,noise,ring,impact})
 const tracks=stereo?[l,r]:[l]
 for(const track of tracks){
   let dc=0
   for(let i=0;i<n;i++){dc+=.005*(track[i]-dc);track[i]-=dc}
 }
 let peak=.04
 for(const track of tracks)for(let i=0;i<n;i++)peak=Math.max(peak,Math.abs(track[i]))
 const normal=.88/peak
 for(const track of tracks)for(let j=0;j<n;j++)track[j]*=normal
 self.postMessage({name,rate,tracks},tracks.map(a=>a.buffer))
}
const surfaces={roble:[121,.78,.62],piedra:[178,1,.85],goma:[89,.28,.7],lana:[82,.13,1.3],cesped:[102,.21,1.85],cuarzo:[207,1.1,.68],agua:[74,.23,1.3]}
for(let i=0;i<5;i++)for(const [key,[pitch,hard,rustle]] of Object.entries(surfaces)){
 clip(key+i,.49,({noise,ring})=>{
   const f=pitch*(.91+.18*rnd()),heel=.024+rnd()*.021,toe=heel+.045+.036*rnd()
   noise(0,.122,.37*rustle,520,4900,.35,4)
   for(const [t,g] of [[heel,1],[toe,.39]]){
     noise(t,.169,g*1.86,65,400+190*hard,.072,5)
     noise(t,.084,g*hard*.73,1020,4500+2900*hard,.029,6)
     ring(t,.148,g*.27,f,6,0,.3)
     ring(t,.135,g*hard*.143,f*1.57,7,0,.18)
     noise(t+.014,.167,g*.92,81,275,.09,5)
   }
   noise(toe+.009,.247,.433*rustle,630,3600,.18,4)
   if(key==='roble'){
     ring(heel,.19,.139,94,5)
     noise(heel+.011,.247,.24,648,1510,.27,5,0,t=>.5+.47*sin(271*t))
   }
   if(key==='piedra'){
     ring(heel,.153,.083,415,6)
     noise(toe+.049,.085,.19,2200,7100,.26,4)
   }
   if(key==='cesped'||key==='lana')for(let j=0;j<68;j++)noise(.018+rnd()*.19,.01+rnd()*.054,rnd()*(key==='lana'?.068:.26),1100,3750)
   if(key==='agua'){
     noise(.021,.4,2.4,130,3200,.16,5)
     for(let j=0;j<42;j++)ring(.04+.29*rnd(),.03+rnd()*.077,.04+.18*rnd(),380+1600*rnd(),6,0,-.52)
   }
   if(key==='cuarzo')ring(heel,.27,.078,521,8)
 })
}
for(const [name,f] of [['switch',890],['latch',388],['cabinet',258],['door',131],['glass',550]]){
 clip(name,.49,({noise,ring,impact})=>{
   const hard=name==='switch'||name==='latch'
   impact(.003,f);impact(hard?.038:.073,f*.69,hard?.74:.43)
   if(!hard){noise(.004,.34,1.06,54,366,.066,5);ring(.02,.31,.16,f*.56,8)}
   if(name==='glass')for(const q of [4.1,6.42,8.7])ring(.024,.23,.043,q*f)
 })
}
for(const [name,d,hz,level] of [['motor',1.22,104,.14],['rail',.89,264,.05],['slat',1.13,141,.09],['drawer',.56,225,.039],['fabric',.93,228,0],['seat',.56,128,0]]){
 clip(name,d,({noise,event,impact})=>{
   const env=t=>clamp(t*10)*clamp((d-t)*8)
   noise(0,d,.84,145,level?1280:3550,.18,.65,0,t=>env(t)*(.72+.13*sin(43*t)+.18*sin(16*t)))
   noise(0,d,1.3,60,280,.13,.9,0,env)
   event(0,d,level,t=>env(t)*(sin(tau*hz*t+.22*sin(t*24))+.34*sin(tau*hz*2.03*t)))
   if(level){
     impact(.002,hz*2,.27);impact(d-.12,hz,.48)
     for(let j=0;j<Math.floor(d*22);j++)noise(j/22,.045,.045+rnd()*.11,1300,3600)
   }
 })
}
for(const [name,chord] of [['wake',[64,71,78]],['sleep',[71,64]],['arcade',[72,79,83,86,91]]])
 clip(name,1,({ring})=>chord.forEach((n,j)=>{ring(.014+j*.088,.62,.22,hz(n),6);ring(.014+j*.088,.33,.06,hz(n)*2.003,7)}))

function bed(name,duration,fn){
 clip(name,duration,ctx=>{
   for(let side of [-.56,.56])fn(ctx,side)
 },true,true)
}
bed('water',8,({noise,ring},p)=>{
 for(let j=0;j<18;j++)noise(j*8/18,1.65,.3,180,2100,.32,2.6,p)
 for(let j=0;j<410;j++)ring(rnd()*8,.02+rnd()*.085,.011+rnd()**5*.088,430+rnd()*1740,6,p,-.52)
})
bed('spa',7,({noise,ring},p)=>{
 for(let i=0;i<28;i++)noise(i*.25,1.1,.54,68,1270,.24,2.6,p)
 for(let j=0;j<870;j++)ring(rnd()*7,.095,.037+rnd()*.12,168+rnd()*870,6,p,-.47)
})
bed('surf',19,({noise},p)=>{
 for(let i=0;i<8;i++){
   const at=i*19/8
   noise(at,7,1.1,53,404,.36,2,p)
   noise(at+.38,6,.22,480,3990,.3,3,p)
 }
})
bed('leaves',16,({noise,event},p)=>{
 for(let i=0;i<16;i++)noise(i,3,.51,180,2600,.51,2.6,p)
 for(const at of [.4,2.3,11.42,12.9])if(rnd()>.25){
   for(let j=0;j<3;j++){
     const f=1930+380*rnd()+j*93
     event(at+.149*j,.126,.046,(t,u)=>sin(tau*(f*t+42*sin(16*t)+1.4*sin(64*t)))*sin(Math.PI*u)**2,p)
   }
 }
})
bed('fire',10,({noise,ring},p)=>{
 for(let i=0;i<20;i++)noise(i*.5,1.6,.79,65,480,.26,2.3,p)
 for(let i=0;i<138;i++){
   const t=rnd()*10,g=.073+rnd()**4*.51
   noise(t,.014+.085*rnd(),g,700,5800,.01,8,p)
   ring(t,.022,.23*g,655+rnd()*630,6,p)
 }
})
bed('room',8,({noise},p)=>{
 for(let i=0;i<16;i++)noise(i*.5,2,.81,47,322,.29,2.1,p)
})

// Dos arreglos a compás completo. Las colas se suman al inicio del bucle.
function score(name,bpm,bars,club){
 const beat=60/bpm
 clip(name,bars*4*beat,({event,noise,ring})=>{
   const harmony=club?[[38,53,57,60,64],[34,53,57,60,62],[41,52,55,57,60],[36,52,55,58,62]]:
     [[41,52,55,57,60],[40,50,55,59,62],[38,53,57,60,64],[36,52,55,60,62]]
   const duck=t=>club?.42+.58*clamp((t%beat)/(.54*beat)):1
   const phrase=club?[[76,72,69,67],[65,69,72,74],[76,79,81,76],[74,72,67,69]]:[[72,76,79,81],[79,76,74,71],[69,72,76,79],[74,72,67,64]]
   function keys(at,midi,length,g,pan,bright=false){
     const f=tau*hz(midi)
     event(at,length,g,(t,u)=>{
       const a=f*t,amp=Math.min(1,t*(bright?250:48))*exp(-(bright?5:3.3)*u)
       const key=sin(a+.66*exp(-6*t)*sin(2.001*a))+.24*sin(a*2.002)+.22*sin(a*.997)+.092*sin(a*3.003)
       return duck(at+t)*amp*key
     },pan)
   }
   for(let j=0;j<bars;j++){
     const bar=j*beat*4,idx=j%4,[root,...tones]=harmony[idx],rest=club&&(j===7||j===15||j===24)
     for(let k=0;k<4;k++){
       const t=bar+k*beat
       if(!rest&&(club||k===0||k===2)){
         ring(t,.4,club?.76:.33,49,6,0,2.8)
         noise(t,.066,.24,1700,4200,.014,7)
       }
       if(k%2===1&&(!rest||k===1)){
         for(const offset of [0,.013,.028])noise(t+offset,.092,.23,880,6400,.018,6,.12)
         noise(t+.024,.245,.35,920,5900,.04,5,-.15)
         ring(t,.147,.13,192,7)
       }
       if(!rest){
         noise(t+beat*.51,k%2?.13:.23,club?.159:.071,4800,13800,.019,6,.36)
         for(let q=0;q<4;q++)if((q+j)%3)noise(t+beat*(q*.25+(q%2?.032:0)),.068,.064+.015*q,5300,11900,.02,6,-.41)
       }
     }
     if(j%4===0)noise(bar,1.64,.18,3300,11900,.01,6,.11)
     if(j%8===7)noise(bar+beat*2.5,beat*1.5,.126,1570,7200,.86,.35,-.28)
     for(const [offset,n,len] of club?[[0,0,.81],[.81,12,.48],[1.54,0,.58],[2.5,0,.66],[3.32,7,.33],[3.76,12,.23]]:[[0,0,2.59],[2.64,7,.9]]){
       if(rest&&offset>1)continue
       const at=bar+beat*offset,f=tau*hz(root+n-(root>=40?12:0))
       event(at,len*beat,.36,(t,u)=>duck(t+at)*Math.min(1,t*97)*exp(-1.85*u)*(sin(f*t)+.36*sin(2*f*t)+.16*sin(3*f*t)))
     }
     for(const off of club?[0,1.54,2.79]:[0,2.57])tones.forEach((m,k)=>{
       keys(bar+off*beat+k*.014,m,beat*(off?1.57:3),off?.068:.092,(k-1.5)*.29)
     })
     if(j%8!==5)for(let k=0;k<4;k++){
       if((j+k)%6===1)continue
       const t=bar+beat*([.51,1.27,2.52,3.54][k]+(j%2&&k===1?.26:0))
       const note=phrase[idx][j%8<4?k:3-k]
       for(let echo=0;echo<3;echo++)keys(t+echo*beat*.75,note,beat*1.48,[.105,.036,.014][echo],[-.15,.62,-.54][echo],true)
     }
   }
 },true,true)
}
score('dj',120,32,true)
score('music',84,16,false)
self.postMessage({done:true})
